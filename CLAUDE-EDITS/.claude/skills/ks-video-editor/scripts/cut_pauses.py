#!/usr/bin/env python3
"""Tighten a recorded talking-head clip: remove dead air between words, keep natural breaths, clean the voice.

Usage: .venv/bin/python cut_pauses.py <video> <out_dir> [--max-gap 0.32] [--pad-in 0.08] [--pad-out 0.16]
Writes <out_dir>/
  footage.mp4    1080x1920 30 fps CFR H.264, picture only (audio is mixed separately)
  voice.wav      cut + cleaned voice (48 kHz mono): high-pass 80 Hz, light denoise, gentle compression
  words.json     Whisper words re-timed onto the cut timeline (+ the raw transcript)
  cuts.json      kept segments (source in/out -> output in/out) and the cut points on the output clock
Rules (EDITING_STYLE_GUIDE.md §3.4 + user preference "don't rush"): a gap longer than --max-gap is cut down to
pad-out + pad-in (~240 ms); shorter gaps stay untouched. Boundaries snap to the 30 fps frame grid.
"""
import argparse
import json
import subprocess
from pathlib import Path

FPS = 30


def snap(t):
    return round(t * FPS) / FPS


def transcribe(wav):
    import mlx_whisper
    r = mlx_whisper.transcribe(str(wav), path_or_hf_repo="mlx-community/whisper-large-v3-turbo",
                               word_timestamps=True, condition_on_previous_text=False)
    words = [dict(word=w["word"].strip(), start=round(w["start"], 3), end=round(w["end"], 3))
             for s in r["segments"] for w in s.get("words", [])]
    return r, words


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("out")
    ap.add_argument("--max-gap", type=float, default=0.32)
    ap.add_argument("--pad-in", type=float, default=0.08)
    ap.add_argument("--pad-out", type=float, default=0.16)
    a = ap.parse_args()
    out = Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    raw = out / "raw.wav"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", a.video, "-vn", "-ac", "1", "-ar", "48000", str(raw)], check=True)
    res, words = transcribe(raw)
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", a.video],
                               capture_output=True, text=True).stdout)

    # Pauses come from the audio level, not from Whisper (its word boundaries are contiguous by construction).
    import numpy as np
    import soundfile as sf
    y, sr = sf.read(str(raw), dtype="float32")
    hop = sr // 100
    rms = np.sqrt(np.convolve(y ** 2, np.ones(hop * 3) / (hop * 3), "same"))[::hop]
    db = 20 * np.log10(rms + 1e-9)
    voiced = db[db > np.percentile(db, 30)]
    thr = max(-55.0, float(np.median(voiced)) - 24)  # ~24 dB under typical speech = silence / room tone
    quiet = db < thr
    first, last = max(0.0, words[0]["start"] - 0.3), min(dur, words[-1]["end"] + 0.35)
    cuts, i = [], 0
    while i < len(quiet):
        if quiet[i]:
            j = i
            while j < len(quiet) and quiet[j]:
                j += 1
            t0, t1 = i / 100, j / 100
            if t1 - t0 > a.max_gap and t0 > first and t1 < last:
                cuts.append((t0 + a.pad_out, t1 - a.pad_in))
            i = j
        else:
            i += 1
    edges = [first] + [x for c in cuts for x in c] + [last]
    segs = [[snap(edges[k]), snap(edges[k + 1])] for k in range(0, len(edges), 2)]
    segs = [s for s in segs if s[1] - s[0] > 0.1]

    kept, t = [], 0.0
    for x, y in segs:
        kept.append(dict(in_start=x, in_end=y, out_start=round(t, 3), out_end=round(t + y - x, 3)))
        t += y - x
    remap = lambda tt: next((k["out_start"] + tt - k["in_start"] for k in kept if k["in_start"] - 0.05 <= tt <= k["in_end"] + 0.05), None)
    new_words = []
    for w in words:
        s, e = remap(w["start"]), remap(w["end"])
        if s is None and e is not None:  # Whisper starts words early; if the onset fell in a cut gap, snap to the kept audio
            k = next(k for k in kept if k["in_start"] - 0.05 <= w["end"] <= k["in_end"] + 0.05)
            s = k["out_start"]
        if s is not None:
            new_words.append(dict(word=w["word"], start=round(s, 3), end=round(e if e is not None else s + 0.2, 3)))

    # one filter graph: trims on the frame grid, 8 ms audio fades at every joint so cuts never click
    n = len(kept)
    fv = "".join(f"[0:v]trim=start={k['in_start']}:end={k['in_end']},setpts=PTS-STARTPTS[v{i}];" for i, k in enumerate(kept))
    fa = "".join(f"[0:a]atrim=start={k['in_start']}:end={k['in_end']},asetpts=PTS-STARTPTS,"
                 f"afade=t=in:d=0.008,afade=t=out:st={k['in_end'] - k['in_start'] - 0.008:.3f}:d=0.008[a{i}];"
                 for i, k in enumerate(kept))
    cat = "".join(f"[v{i}][a{i}]" for i in range(n)) + f"concat=n={n}:v=1:a=1[cv][ca];"
    post = ("[cv]fps=30,scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,format=yuv420p[vo];"
            "[ca]highpass=f=80,afftdn=nf=-28,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120,"
            "aresample=48000[ao]")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", a.video, "-filter_complex", fv + fa + cat + post,
                    "-map", "[vo]", "-c:v", "libx264", "-crf", "16", "-preset", "medium", "-an", str(out / "footage.mp4"),
                    "-map", "[ao]", "-ac", "1", str(out / "voice.wav")], check=True)
    # Words = the full-take transcription remapped onto the cut clock (re-transcribing the cut audio was less
    # accurate: a choppier input gives Whisper less context and it drifts).
    (out / "words.json").write_text(json.dumps(dict(language=res.get("language"), raw_text=res.get("text"),
                                                    words=new_words), indent=1))
    (out / "cuts.json").write_text(json.dumps(dict(source=str(a.video), source_seconds=round(dur, 3),
                                                   output_seconds=round(t, 3), segments=kept,
                                                   cut_points=[k["out_start"] for k in kept[1:]]), indent=1))
    print(f"{dur:.2f}s -> {t:.2f}s, {n} segments, {n - 1} cuts, {len(new_words)} words")


if __name__ == "__main__":
    main()
