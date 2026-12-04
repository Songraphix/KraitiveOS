#!/usr/bin/env python3
"""Join voice clips with controlled pauses (style rule: sentence pauses 150-250 ms, none >= 270 ms) and
transcribe the result to word timestamps.

Usage: .venv/bin/python _tools/assemble_vo.py <clips_dir> <out_dir> --gaps 0.15,0.25,...
  clips: s01.wav, s02.wav, ... in order; --gaps has one value per joint (len = clips - 1).
Writes <out_dir>/vo.wav (48 kHz mono), sentences.json (clip start/end on the vo clock) and words.json
(Whisper word timestamps, OpenAI-Whisper-like JSON that `hyperframes transcribe words.json` can import).
"""
import argparse
import json
from pathlib import Path

import numpy as np
import soundfile as sf
from scipy.signal import resample_poly

SR = 48000


def trim(y, sr, floor_db=-40, pad=0.03):
    """Cut leading/trailing silence below floor_db (relative to full scale), keeping `pad` seconds."""
    win = int(sr * 0.01)
    rms = np.sqrt(np.convolve(y ** 2, np.ones(win) / win, "same"))
    on = np.where(20 * np.log10(rms + 1e-9) > floor_db)[0]
    if not len(on):
        return y
    a, b = max(0, on[0] - int(pad * sr)), min(len(y), on[-1] + int(pad * sr))
    return y[a:b]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("clips")
    ap.add_argument("out")
    ap.add_argument("--gaps", required=True)
    a = ap.parse_args()
    clips = sorted(Path(a.clips).glob("s*.wav"))
    gaps = [float(g) for g in a.gaps.split(",")]
    assert len(gaps) == len(clips) - 1, f"need {len(clips) - 1} gaps, got {len(gaps)}"
    out = Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    parts, sents, t = [], [], 0.0
    for i, c in enumerate(clips):
        y, sr = sf.read(str(c), dtype="float32", always_2d=True)
        y = y.mean(1)
        if sr != SR:
            y = resample_poly(y, SR, sr).astype(np.float32)
        y = trim(y, SR)
        sents.append(dict(clip=c.name, start=round(t, 3), end=round(t + len(y) / SR, 3)))
        parts.append(y)
        t += len(y) / SR
        if i < len(gaps):
            parts.append(np.zeros(int(gaps[i] * SR), np.float32))
            t += gaps[i]
    vo = np.concatenate(parts)
    vo *= 10 ** (-1.5 / 20) / (np.abs(vo).max() + 1e-9)  # peak -1.5 dBFS; loudness is set in the mix
    sf.write(str(out / "vo.wav"), vo, SR, subtype="PCM_16")
    (out / "sentences.json").write_text(json.dumps(sents, indent=1))

    import mlx_whisper
    res = mlx_whisper.transcribe(str(out / "vo.wav"), path_or_hf_repo="mlx-community/whisper-large-v3-turbo",
                                 word_timestamps=True, condition_on_previous_text=False, language="en")
    words = [dict(word=w["word"].strip(), start=round(w["start"], 3), end=round(w["end"], 3))
             for s in res["segments"] for w in s.get("words", [])]
    (out / "words.json").write_text(json.dumps(dict(text=res["text"], segments=res["segments"], words=words),
                                               indent=1, default=float))
    print(f"vo.wav {t:.2f}s, {len(words)} words")
    for s in sents:
        print(s)


if __name__ == "__main__":
    main()
