#!/usr/bin/env python3
"""Build the Family-A sample: one timing plan drives both the HyperFrames composition and the audio mix.

Usage: .venv/bin/python _sample/build_sample.py   (then: cd _sample/project && hyperframes render .)
Reads  _sample/build/vo.wav, _assets/sfx/*.wav, _sample/index.tpl.html
Writes _sample/project/{index.html, plan.json, assets/mix.wav}
"""
import json
import shutil
from pathlib import Path

import numpy as np
import pyloudnorm as pyln
import soundfile as sf
from scipy.signal import resample_poly

ROOT = Path(__file__).resolve().parent
SFX = ROOT.parent / "_assets" / "sfx"
PROJ = ROOT / "project"
SR = 48000
F = 1 / 30

# --------------------------------------------------------------------------- timing plan (seconds, film clock)
# Caption copy is edited per the style (lowercase as spoken, proper nouns capitalised, no punctuation, one word per
# state); its times come from Whisper on vo.wav, aligned by characters so misheard/merged tokens still map.
SCRIPT = ("think Claude can't edit videos | watch this | step one write the script Claude turns it into a shot list | step two the tools | "
          "HyperFrames for motion | FFmpeg for the cuts | Whisper for captions | and yt-dlp to download | "
          "Claude runs all of them | step three comment EDIT and I'll send you the workflow").replace("|", "").split()
SAYS = {"one": "1", "two": "2", "three": "3", "yt-dlp": "ytdlp"}  # how Whisper writes what is said


def norm(s):
    return "".join(ch for ch in s.lower() if ch.isalnum())


def align_captions(words):
    """Map each script word to the Whisper start time of the character it aligns to."""
    import difflib
    wc, wmap = "", []
    for i, w in enumerate(words):
        n = norm(w["word"])
        wc += n
        wmap += [i] * len(n)
    sc, starts = "", []
    for s in SCRIPT:
        starts.append(len(sc))
        sc += norm(SAYS.get(s, s))
    sm = difflib.SequenceMatcher(None, sc, wc, autojunk=False)
    cmap = {}
    for a, b, size in sm.get_matching_blocks():
        for k in range(size):
            cmap[a + k] = b + k
    times = []
    for k, s in enumerate(SCRIPT):
        span = range(starts[k], starts[k] + len(norm(SAYS.get(s, s))))
        hit = next((cmap[c] for c in span if c in cmap), None)
        times.append(words[wmap[hit]]["start"] if hit is not None else None)
    for k, t in enumerate(times):  # unmatched words: interpolate between neighbours
        if t is None:
            prev = next(times[j] for j in range(k - 1, -1, -1) if times[j] is not None)
            nxt = next((times[j] for j in range(k + 1, len(times)) if times[j] is not None), prev + 0.3)
            times[k] = round((prev + nxt) / 2, 3)
    return list(zip(times, SCRIPT))


def make_plan(caps, vo_end):
    def at(word, nth=1):
        hits = [t for t, w in caps if w == word]
        return hits[nth - 1]
    tools = [at("HyperFrames"), at("FFmpeg"), at("Whisper"), at("yt-dlp")]
    arrows0 = at("Claude", 3) - 0.08
    travels = [round(at("step", k) - 0.22, 3) for k in (1, 2, 3)]  # transition leads the clause by ~220 ms
    head = lambda tr, card: dict(kicker=tr + 0.44, heading=tr + 0.54, underline=tr + 0.86, card=card)
    return dict(
        duration=round(vo_end + 0.36, 2),  # end ~0.35 s after the last word, no end card [01]
        captions_end=round(vo_end + 0.16, 2),
        accent_words=["EDIT"],
        # page centres on the canvas (world px); camera keeps the active page centred
        nodes=[[540, 960], [1500, 2060], [540, 3160], [1600, 4700]],
        # canvas travel = zoom-out 15 f + pan 24 f (+3 f) + zoom-in 16 f (+15 f)
        travels=travels,
        hook=dict(card=0.0, type_start=0.05, type_cps=21, prompt="can claude edit my videos?",
                  send=at("watch") + 0.03, tile=at("this") - 0.08),
        n1=dict(head(travels[0], at("write") - 0.11), lines=at("turns") - 0.05),
        n2=dict(head(travels[1], None), boxes=[round(t - 0.04, 3) for t in tools],
                labels=[at("motion"), at("cuts"), at("captions"), at("download")],
                arrows=[round(arrows0 + i * 0.12, 3) for i in range(4)], tile=round(arrows0 + 0.40, 3),
                videos=round(arrows0 + 0.70, 3)),
        n3=dict(head(travels[2], None), bar=travels[2] + 0.64, type_start=at("EDIT"), type_frames_per_char=4,
                word="EDIT", send=round(at("EDIT") + 0.51, 3), dm=at("send")),
    )


def sfx_cues(p):
    """(time, sfx name, peak dBFS in the pre-master mix). Rules from EDITING_STYLE_GUIDE.md §7.3-7.4."""
    c = []
    h = p["hook"]
    for i in range(len(h["prompt"])):  # typing clicks ~21 chars/s, frame-locked
        c.append((h["type_start"] + i / h["type_cps"], "key", -31))
    c += [(h["send"], "tick", -24), (h["tile"], "pop", -20)]
    for t in p["travels"]:  # big whoosh + low thump, +100 ms after the move starts [01]
        c.append((t + 0.10, "travel", -13))
    for n in ("n1", "n2", "n3"):  # hand-drawn underline: marker tick +60 ms, stroke +157 ms [08]
        c += [(p[n]["underline"] + 0.06, "marker_tick", -24), (p[n]["underline"] + 0.157, "marker_stroke", -22)]
    c.append((p["n1"]["card"], "pop", -21))
    c.append((p["n3"]["bar"], "pop", -21))
    for t in p["n2"]["boxes"]:  # pop on the box's first frame
        c.append((t, "pop", -19))
    for t in p["n2"]["labels"]:  # handwritten label: pen touch
        c.append((t + 0.03, "marker_tick", -25))
    for t in p["n2"]["arrows"]:  # short whoosh leading the arrow by ~70 ms
        c.append((t - 0.07, "whoosh_short", -25))
    c += [(p["n2"]["tile"], "boom", -12), (p["n2"]["videos"], "shimmer", -27)]
    n3 = p["n3"]
    for i in range(len(n3["word"])):
        c.append((n3["type_start"] + i * n3["type_frames_per_char"] * F, "key", -28))
    c += [(n3["send"], "tick", -23), (n3["dm"], "pop", -19), (n3["dm"] + 0.02, "chime", -19)]
    return sorted(c)


def load_mono(path):
    y, sr = sf.read(str(path), dtype="float32", always_2d=True)
    y = y.mean(1)
    return resample_poly(y, SR, sr).astype(np.float32) if sr != SR else y


def true_peak_db(y):
    return 20 * np.log10(np.abs(resample_poly(y, 4, 1)).max() + 1e-12)


def build_mix(cues, duration):
    """Voice at -16 LUFS, SFX at their peak levels, master -15 LUFS / <= -1 dBTP. Loudness is measured on the
    dual-mono stereo file that ships (mono measurement would read 3 dB low)."""
    meter = pyln.Meter(SR)
    lufs = lambda m: meter.integrated_loudness(np.stack([m, m], 1))
    n = int(duration * SR)
    vo = load_mono(ROOT / "build" / "vo.wav")
    vo = vo * 10 ** ((-16 - lufs(vo)) / 20)
    mix = np.zeros(n, np.float32)
    mix[:min(n, len(vo))] += vo[:n]
    cache = {}
    for t, name, peak_db in cues:
        s = cache.setdefault(name, load_mono(SFX / f"{name}.wav"))
        s = s * (10 ** (peak_db / 20) / (np.abs(s).max() + 1e-9))
        a = int(round(t * SR))
        b = min(n, a + len(s))
        mix[a:b] += s[: b - a]
    gain = -15 - lufs(mix)
    mix *= 10 ** (gain / 20)
    if true_peak_db(mix) > -1.0:  # soft-knee limiter towards -1 dBTP
        ceil = 10 ** (-1.2 / 20)
        knee = ceil * 0.7
        over = np.abs(mix) > knee
        mix = np.where(over, np.sign(mix) * (knee + (ceil - knee) * np.tanh((np.abs(mix) - knee) / (ceil - knee))), mix)
    tp = true_peak_db(mix)
    if tp > -1.0:  # inter-sample peaks can still poke through the knee
        mix *= 10 ** ((-1.05 - tp) / 20)
    stats = dict(master_lufs=round(float(lufs(mix)), 2), true_peak_dbtp=round(float(true_peak_db(mix)), 2),
                 master_gain_db=round(float(gain), 2))
    return np.stack([mix, mix], 1), stats


def main():
    PROJ.mkdir(exist_ok=True)
    (PROJ / "assets").mkdir(exist_ok=True)
    words = json.loads((ROOT / "build" / "words.json").read_text())["words"]
    vo_end = json.loads((ROOT / "build" / "sentences.json").read_text())[-1]["end"]
    caps = align_captions(words)
    PLAN = make_plan(caps, vo_end)
    plan = dict(PLAN, captions=caps)
    cues = sfx_cues(PLAN)
    plan["sfx"] = cues
    (PROJ / "plan.json").write_text(json.dumps(plan, indent=1))
    html = (ROOT / "index.tpl.html").read_text().replace("/*PLAN*/null", json.dumps(plan))
    html = html.replace("__DURATION__", str(PLAN["duration"]))
    html = html.replace("/*FONTS*/", (ROOT / "fonts" / "fonts.css").read_text())
    shutil.copytree(ROOT / "fonts", PROJ / "assets" / "fonts", dirs_exist_ok=True)
    (PROJ / "index.html").write_text(html)
    mix, stats = build_mix(cues, PLAN["duration"])
    sf.write(str(PROJ / "assets" / "mix.wav"), mix, SR, subtype="PCM_24")
    for f in ("hyperframes.json", "meta.json"):
        src = ROOT.parent / "_setup" / "hf-smoke-test" / f
        if src.exists() and not (PROJ / f).exists():
            shutil.copy(src, PROJ / f)
    print(f"{len(caps)} caption states, {len(cues)} SFX cues, duration {PLAN['duration']}s, mix {stats}")


if __name__ == "__main__":
    main()
