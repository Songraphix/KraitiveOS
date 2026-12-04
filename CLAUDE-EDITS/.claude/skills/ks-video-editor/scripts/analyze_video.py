#!/usr/bin/env python3
"""Turn one video into data an editor-agent can inspect: frames, motion, stems, words, sound events.

Usage:
  .venv/bin/python _tools/analyze_video.py <video> <out_dir> [--stages hf,motion,stems,asr,audio,merge] [--force]

Writes into <out_dir>:
  probe.json, hf_*.json, sheets/, strips/                HyperFrames measurements and frame pictures
  motion.csv, motion_summary.json, plots/motion_*.png    per-frame metrics computed on every frame
  audio/{mix,vocals,drums,bass,other,no_vocals}.wav      Demucs htdemucs stems
  transcript.json, words.tsv, transcript.srt             mlx-whisper word timestamps (vocal stem)
  audio_analysis.json, plots/audio_*.png                 loudness, ducking, SFX onsets, tempo, speech gaps, sync
  timeline_draft.md                                      everything above merged on one clock

Conventions: time in seconds on a constant 30 fps clock (frame = round(t*30)); pixel values in the
source's 1080x1920 space; pan_x/pan_y = how far frame content moved this frame (+x right, +y down);
scale = content scale change this frame (>1 = zooming in).
"""
import argparse
import csv
import json
import math
import subprocess
import sys
from pathlib import Path

import numpy as np

FPS = 30
AW, AH = 270, 480  # analysis frame size, 1/4 of 1080x1920
PX = 1080 / AW     # analysis px -> source px
SR = 44100
HOP = 441          # 10 ms audio hop
STAGES = ["hf", "motion", "stems", "asr", "audio", "merge"]


def log(msg):
    print(msg, flush=True)


def load_json(p):
    p = Path(p)
    return json.loads(p.read_text()) if p.exists() and p.stat().st_size else None


def dump_json(obj, p):
    Path(p).write_text(json.dumps(obj, indent=1, default=lambda o: o.item() if hasattr(o, "item") else str(o)))


def run_to_file(cmd, cwd, out_name):
    with open(Path(cwd) / out_name, "w") as f:
        r = subprocess.run(cmd, cwd=cwd, stdout=f, stderr=subprocess.PIPE, text=True)
    if r.returncode:
        log(f"  ! {' '.join(cmd[:3])} exited {r.returncode}: {r.stderr.strip()[-300:]}")


# ----------------------------------------------------------------------------- hf

def stage_hf(video, out):
    run_to_file(["ffprobe", "-v", "error", "-print_format", "json", "-show_format", "-show_streams", video], out, "probe.json")
    jobs = [
        (["hyperframes", "measure", "probe", video], "hf_probe.json"),
        (["hyperframes", "measure", "cuts", video], "hf_cuts.json"),
        (["hyperframes", "measure", "events", "--map", video, "--out", "hf_events"], "hf_events.json"),
        (["hyperframes", "measure", "look", video, "--fps", "2"], "hf_look.json"),
    ]
    for cmd, name in jobs:
        run_to_file(cmd, out, name)
    # hyperframes `frames --every/--events/--at` (v0.9.79) mislabel time (pictures drift ~1.2x late), so overview
    # sheets come from ffmpeg on the true clock and event strips from `frames --range`, which is frame-accurate.
    sheets = out / "sheets"
    sheets.mkdir(exist_ok=True)
    label = ("drawtext=fontfile=/System/Library/Fonts/Supplemental/Arial.ttf:fontsize=26:fontcolor=white:box=1:"
             "boxcolor=black@0.7:x=6:y=6:text='f%{eif\\:t*30\\:d}  %{eif\\:t\\:d}.%{eif\\:mod(t*100\\,100)\\:d\\:2}s'")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", video, "-vf",
                    f"fps={FPS},fps=4,scale=360:-2,{label},tile=6x4:padding=4:color=0x202020",
                    str(sheets / "every-0.25s-%02d.jpg")], check=True)
    windows = (load_json(out / "hf_events.json") or {}).get("windows", [])
    strips = []
    for i, w in enumerate(windows, 1):
        name = f"window-{i:02d}-{w['start']:.3f}s"
        r = subprocess.run(["hyperframes", "measure", "frames", video, "--range", f"{w['start']},{w['end']}",
                            "--max", "12", "--out", f"strips/{name}"], cwd=out, capture_output=True, text=True)
        strips.append(dict(start=w["start"], end=w["end"], what=w.get("what"), dir=f"strips/{name}",
                           ok=r.returncode == 0))
    dump_json(dict(note="sheets: ffmpeg fps=4 on the true 30 fps clock, label = seconds and frame; strips: "
                        "`hyperframes measure frames --range` per events window", windows=strips), out / "strips.json")


def hf_cut_frames(out):
    cuts = load_json(out / "hf_cuts.json") or {}
    return sorted({int(c["frame"]) for c in cuts.get("cuts", [])})


def hf_event_list(out):
    ev = load_json(out / "hf_events.json") or {}
    mp = load_json(ev.get("file", "")) if ev.get("file") else None
    return (mp or {}).get("events", []), ev


# ----------------------------------------------------------------------------- motion

FEAT = dict(maxCorners=400, qualityLevel=0.01, minDistance=6, blockSize=7)


def global_motion(cv2, g0, g1):
    """Similarity transform (scale, rotation, pan) that best maps frame g0's content onto g1."""
    p0 = cv2.goodFeaturesToTrack(g0, **FEAT)
    if p0 is None or len(p0) < 12:
        return {}
    p1, st, _ = cv2.calcOpticalFlowPyrLK(g0, g1, p0, None, winSize=(21, 21), maxLevel=3)
    ok = st.reshape(-1) == 1
    if ok.sum() < 12:
        return {}
    M, inl = cv2.estimateAffinePartial2D(p0[ok], p1[ok], method=cv2.RANSAC, ransacReprojThreshold=1.0,
                                         maxIters=2000, confidence=0.99)
    if M is None:
        return {}
    n_in = int(inl.sum())
    res = dict(tracked=int(ok.sum()), inliers=n_in)
    if n_in < 10 or n_in / ok.sum() < 0.4:
        return res
    a, b = M[0, 0], M[1, 0]
    s = math.hypot(a, b)
    cx, cy = AW / 2, AH / 2
    res.update(scale=round(s, 5), rot=round(math.degrees(math.atan2(b, a)), 3),
               pan_x=round((a * cx - b * cy + M[0, 2] - cx) * PX, 2),
               pan_y=round((b * cx + a * cy + M[1, 2] - cy) * PX, 2))
    if abs(s - 1) > 0.002:  # zoom anchor = the transform's fixed point
        try:
            c = np.linalg.solve(np.eye(2) - M[:, :2], M[:, 2])
            if -0.5 <= c[0] / AW <= 1.5 and -0.5 <= c[1] / AH <= 1.5:
                res.update(anchor_x=round(c[0] / AW, 3), anchor_y=round(c[1] / AH, 3))
        except np.linalg.LinAlgError:
            pass
    return res


def nan_smooth(x, w=5):
    x = np.asarray(x, float)
    ok = ~np.isnan(x)
    k = np.ones(w)
    num = np.convolve(np.where(ok, x, 0), k, "same")
    den = np.convolve(ok.astype(float), k, "same")
    with np.errstate(invalid="ignore", divide="ignore"):
        y = num / den
    y[den < max(2, w // 2)] = np.nan
    return y


def sign_runs(x, thr, min_len):
    res, start, sign = [], None, 0
    for i, v in enumerate(list(x) + [np.nan]):
        s = 0 if (np.isnan(v) or abs(v) <= thr) else (1 if v > 0 else -1)
        if s != sign:
            if sign and i - start >= min_len:
                res.append((start, i, sign))
            start, sign = (i, s) if s else (None, 0)
    return res


EASES = {
    "linear": lambda t: t,
    "power1.in (quad-ish)": lambda t: t ** 2,
    "power1.out": lambda t: 1 - (1 - t) ** 2,
    "power1.inOut / sine.inOut": lambda t: 0.5 - 0.5 * np.cos(np.pi * t),
    "power2.in (cubic)": lambda t: t ** 3,
    "power2.out": lambda t: 1 - (1 - t) ** 3,
    "power2.inOut": lambda t: np.where(t < 0.5, 4 * t ** 3, 1 - (-2 * t + 2) ** 3 / 2),
    "power3.out": lambda t: 1 - (1 - t) ** 4,
    "power4.out / expo.out": lambda t: 1 - (1 - t) ** 5,
    "power3.inOut": lambda t: np.where(t < 0.5, 8 * t ** 4, 1 - (-2 * t + 2) ** 4 / 2),
}


def closest_ease(progress):
    """progress: cumulative 0..1 over the move. Returns (name, rmse)."""
    n = len(progress)
    if n < 3:
        return None, None
    t = np.linspace(0, 1, n)
    best = min(((np.sqrt(np.mean((f(t) - progress) ** 2)), k) for k, f in EASES.items()))
    return best[1], round(float(best[0]), 3)


def describe_moves(rows, cut_frames, n):
    """Zoom / pan / rotation moves of the whole frame, per shot, with total amount and closest ease."""
    cut_set = set(cut_frames)
    get = lambda k: np.array([np.nan if (r.get(k) is None or r["frame"] in cut_set) else r[k] for r in rows], float)
    series = {
        "zoom": (np.log(get("scale")), 0.0006, lambda v: f"{(math.exp(v) - 1) * 100:+.1f}%"),
        "pan_x": (get("pan_x"), 1.5, lambda v: f"{v:+.0f}px"),
        "pan_y": (get("pan_y"), 1.5, lambda v: f"{v:+.0f}px"),
        "rot": (get("rot"), 0.04, lambda v: f"{v:+.2f}deg"),
    }
    moves = []
    for kind, (raw, thr, fmt) in series.items():
        sm = nan_smooth(raw, 5)
        for a, b, sign in sign_runs(sm, thr, 4):
            seg = np.nan_to_num(raw[a:b])
            total = float(seg.sum())
            cum = np.cumsum(seg)
            prog = cum / total if abs(total) > 1e-9 else np.linspace(0, 1, len(seg))
            ease, err = closest_ease(np.clip(prog, -0.2, 1.2))
            peak = int(np.argmax(np.abs(seg)))
            after = np.nan_to_num(raw[b:b + 8])
            back = float(-after[np.sign(after) == -sign].sum()) if len(after) else 0.0
            overshoot = round(abs(back / total) * 100, 1) if total and abs(back / total) > 0.08 else 0
            m = dict(kind=kind, start=round(a / FPS, 3), end=round(b / FPS, 3), frames=b - a,
                     start_frame=a, total=round(total, 5), amount=fmt(total),
                     peak_rate_at=round(peak / max(1, len(seg) - 1), 2), closest_ease=ease, ease_rmse=err,
                     settle_back_pct=overshoot)
            if kind == "zoom":
                ax = [rows[i].get("anchor_x") for i in range(a, b) if rows[i].get("anchor_x") is not None]
                ay = [rows[i].get("anchor_y") for i in range(a, b) if rows[i].get("anchor_y") is not None]
                if ax:
                    m["anchor"] = [round(float(np.median(ax)), 2), round(float(np.median(ay)), 2)]
            moves.append(m)
    return sorted(moves, key=lambda m: m["start"])


def shake_segments(rows, cut_frames):
    cut_set = set(cut_frames)
    px = np.array([np.nan if r["frame"] in cut_set else r.get("pan_x", np.nan) for r in rows], float)
    py = np.array([np.nan if r["frame"] in cut_set else r.get("pan_y", np.nan) for r in rows], float)
    res_x, res_y = px - nan_smooth(px, 9), py - nan_smooth(py, 9)
    mag = np.sqrt(np.nan_to_num(res_x) ** 2 + np.nan_to_num(res_y) ** 2)
    rms = np.sqrt(np.convolve(mag ** 2, np.ones(15) / 15, "same"))
    segs = []
    for a, b, _ in sign_runs(rms, 2.5, 8):
        segs.append(dict(start=round(a / FPS, 3), end=round(b / FPS, 3), rms_px=round(float(rms[a:b].mean()), 1)))
    return segs


def stage_motion(video, out):
    import cv2
    cut_frames = hf_cut_frames(out)
    proc = subprocess.Popen(["ffmpeg", "-v", "error", "-i", video, "-vf", f"fps={FPS},scale={AW}:{AH}:flags=area",
                             "-f", "rawvideo", "-pix_fmt", "bgr24", "-"], stdout=subprocess.PIPE)
    nbytes = AW * AH * 3
    rows, prev = [], None
    while True:
        buf = proc.stdout.read(nbytes)
        if len(buf) < nbytes:
            break
        bgr = np.frombuffer(buf, np.uint8).reshape(AH, AW, 3)
        gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)
        hsv = cv2.cvtColor(bgr, cv2.COLOR_BGR2HSV)
        hist = cv2.calcHist([hsv], [0, 1, 2], None, [16, 8, 8], [0, 180, 0, 256, 0, 256])
        cv2.normalize(hist, hist)
        i = len(rows)
        r = dict(frame=i, t=round(i / FPS, 3), luma=round(float(gray.mean()), 2),
                 sat=round(float(hsv[..., 1].mean()), 2), sharp=round(float(cv2.Laplacian(gray, cv2.CV_64F).var()), 1))
        if prev is not None:
            pg, ph = prev
            r["diff"] = round(float(cv2.absdiff(gray, pg).mean()), 3)
            r["hist_dist"] = round(float(cv2.compareHist(ph, hist, cv2.HISTCMP_BHATTACHARYYA)), 4)
            r.update(global_motion(cv2, pg, gray))
        rows.append(r)
        prev = (gray, hist)
    proc.wait()
    n = len(rows)
    cols = ["frame", "t", "diff", "hist_dist", "scale", "rot", "pan_x", "pan_y", "anchor_x", "anchor_y",
            "tracked", "inliers", "luma", "sat", "sharp"]
    with open(out / "motion.csv", "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=cols, extrasaction="ignore")
        w.writeheader()
        w.writerows(rows)

    luma = np.array([r["luma"] for r in rows])
    sharp = np.array([r["sharp"] for r in rows])
    diff = np.array([r.get("diff", 0) for r in rows])
    hd = np.array([r.get("hist_dist", 0) for r in rows])
    flashes = []
    for i in range(3, n):
        base = np.median(luma[max(0, i - 4):i])
        if luma[i] - base > 15 and (i + 1 >= n or luma[i] >= luma[i + 1] - 1):
            back = next((j for j in range(i + 1, min(n, i + 12)) if luma[j] - base < 5), None)
            flashes.append(dict(t=round(i / FPS, 3), frame=i, luma_jump=round(float(luma[i] - base), 1),
                                recovers_after_frames=(back - i) if back else None))
    shots = []
    bounds = [0] + cut_frames + [n]
    for a, b in zip(bounds[:-1], bounds[1:]):
        if b <= a:
            continue
        sm = float(np.median(sharp[a:b])) or 1.0
        blur = [i for i in range(a, b) if sharp[i] < 0.4 * sm and diff[i] > 3]
        shots.append(dict(start=round(a / FPS, 3), end=round(b / FPS, 3), seconds=round((b - a) / FPS, 3),
                          mean_diff=round(float(diff[a + 1:b].mean()) if b - a > 1 else 0, 2),
                          mean_luma=round(float(luma[a:b].mean()), 1),
                          blur_frames=[round(i / FPS, 3) for i in blur][:30]))
    lens = np.array([s["seconds"] for s in shots]) if shots else np.array([0.0])
    own_cuts = [round(i / FPS, 3) for i in range(1, n - 1) if hd[i] > 0.3 and diff[i] > 10
                and hd[i] >= hd[i - 1] and hd[i] >= hd[i + 1]]
    summary = dict(
        frames=n, seconds=round(n / FPS, 3), hf_cut_frames=cut_frames,
        shot_length=dict(count=len(shots), mean=round(float(lens.mean()), 3), median=round(float(np.median(lens)), 3),
                         min=round(float(lens.min()), 3), max=round(float(lens.max()), 3)),
        cuts_per_minute=round(len(cut_frames) / (n / FPS / 60), 1) if n else 0,
        shots=shots, moves=describe_moves(rows, cut_frames, n), shake=shake_segments(rows, cut_frames),
        flashes=flashes, own_cut_candidates=own_cuts,
        notes="moves = whole-frame motion fitted from tracked features (RANSAC similarity). Animated graphics on a "
              "static background show up as HF events, not moves; use `hyperframes measure curve --roi` for those.")
    dump_json(summary, out / "motion_summary.json")
    plot_motion(rows, summary, out)


def plot_motion(rows, summary, out):
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    (out / "plots").mkdir(exist_ok=True)
    t = np.array([r["t"] for r in rows])
    g = lambda k, d=np.nan: np.array([r.get(k, d) if r.get(k) is not None else d for r in rows], float)
    diff, hd, luma, sharp = g("diff", 0), g("hist_dist", 0), g("luma"), g("sharp")
    scale, panx, pany, rot = g("scale"), g("pan_x"), g("pan_y"), g("rot")
    cuts = [c / FPS for c in summary["hf_cut_frames"]]
    # cumulative zoom within each shot
    cz = np.ones(len(rows))
    bounds = set(summary["hf_cut_frames"])
    acc = 1.0
    for i in range(len(rows)):
        if i in bounds:
            acc = 1.0
        elif not np.isnan(scale[i]):
            acc *= scale[i]
        cz[i] = acc
    total = t[-1] if len(t) else 0
    for c0 in np.arange(0, max(total, 0.01), 20):
        c1 = min(c0 + 20, total + 1 / FPS)
        m = (t >= c0) & (t <= c1)
        fig, ax = plt.subplots(4, 1, figsize=(16, 9), sharex=True)
        ax[0].plot(t[m], diff[m], lw=0.8, label="frame diff (0-255)")
        ax[0].plot(t[m], hd[m] * 100, lw=0.8, label="hist dist x100")
        ax[0].legend(loc="upper right", fontsize=7)
        ax[1].plot(t[m], (cz[m] - 1) * 100, lw=1, color="purple", label="cumulative zoom in shot (%)")
        ax[1].plot(t[m], rot[m] * 10, lw=0.7, color="grey", label="rotation x10 (deg/frame)")
        ax[1].legend(loc="upper right", fontsize=7)
        ax[2].plot(t[m], panx[m], lw=0.8, label="pan_x px/frame")
        ax[2].plot(t[m], pany[m], lw=0.8, label="pan_y px/frame")
        ax[2].set_ylim(-60, 60)
        ax[2].legend(loc="upper right", fontsize=7)
        ax[3].plot(t[m], luma[m], lw=0.8, color="k", label="luma")
        ax3b = ax[3].twinx()
        ax3b.plot(t[m], sharp[m], lw=0.6, color="tab:orange", label="sharpness")
        ax[3].legend(loc="upper left", fontsize=7)
        ax3b.legend(loc="upper right", fontsize=7)
        for a in ax:
            for c in cuts:
                if c0 <= c <= c1:
                    a.axvline(c, color="red", lw=0.8, alpha=0.7)
            a.grid(alpha=0.25)
        for mv in summary["moves"]:
            if mv["end"] >= c0 and mv["start"] <= c1:
                row = 1 if mv["kind"] in ("zoom", "rot") else 2
                ax[row].axvspan(mv["start"], mv["end"], color="gold", alpha=0.25)
                ax[row].text(mv["start"], ax[row].get_ylim()[1] * 0.85, f'{mv["kind"]} {mv["amount"]}', fontsize=6)
        ax[3].set_xlim(c0, c1)
        ax[3].set_xticks(np.arange(c0, c1 + 0.01, 1))
        ax[3].set_xticks(np.arange(c0, c1, 0.2), minor=True)
        fig.suptitle(f"{out.name} motion {c0:.0f}-{c1:.0f}s (red = cuts, gold = detected whole-frame moves)", fontsize=10)
        fig.tight_layout()
        fig.savefig(out / "plots" / f"motion_{int(c0):03d}-{int(c1):03d}s.png", dpi=100)
        plt.close(fig)


# ----------------------------------------------------------------------------- stems

def stage_stems(video, out):
    import soundfile as sf
    import torch
    from demucs.apply import apply_model
    from demucs.pretrained import get_model
    ad = out / "audio"
    ad.mkdir(exist_ok=True)
    mix = ad / "mix.wav"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", video, "-vn", "-ac", "2", "-ar", str(SR), "-c:a", "pcm_s16le",
                    str(mix)], check=True)
    torch.set_num_threads(8)
    model = get_model("htdemucs")
    model.eval()
    data, sr = sf.read(str(mix), dtype="float32", always_2d=True)
    wav = torch.from_numpy(data.T.copy())
    ref = wav.mean(0)
    mu, sd = ref.mean(), ref.std() + 1e-8
    with torch.no_grad():
        src = apply_model(model, ((wav - mu) / sd)[None], device="cpu", shifts=1, split=True, overlap=0.25,
                          progress=False)[0]
    src = src * sd + mu
    stems = {name: src[i].numpy().T for i, name in enumerate(model.sources)}
    stems["no_vocals"] = sum(v for k, v in stems.items() if k != "vocals")
    for name, arr in stems.items():
        sf.write(str(ad / f"{name}.wav"), np.clip(arr, -1, 1), SR, subtype="PCM_16")


# ----------------------------------------------------------------------------- asr

def srt_time(s):
    ms = int(round(s * 1000))
    return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"


def stage_asr(video, out):
    import mlx_whisper
    import soundfile as sf
    vocals = out / "audio" / "vocals.wav"
    v, _ = sf.read(str(vocals), dtype="float32", always_2d=True)
    level = 20 * math.log10(float(np.sqrt(np.mean(v ** 2))) + 1e-9)
    if level < -50:
        dump_json(dict(has_voice=False, vocal_rms_dbfs=round(level, 1), segments=[], words=[]), out / "transcript.json")
        (out / "words.tsv").write_text("start\tend\tword\tprob\n")
        return
    res = mlx_whisper.transcribe(str(vocals), path_or_hf_repo="mlx-community/whisper-large-v3-turbo",
                                 word_timestamps=True, condition_on_previous_text=False, verbose=None,
                                 hallucination_silence_threshold=1.0)
    segs, words = [], []
    for s in res.get("segments", []):
        if s.get("no_speech_prob", 0) > 0.6 and s.get("avg_logprob", 0) < -1.0:
            continue
        ws = [dict(word=w["word"].strip(), start=round(w["start"], 3), end=round(w["end"], 3),
                   prob=round(w.get("probability", 0), 3)) for w in s.get("words", [])]
        segs.append(dict(start=round(s["start"], 3), end=round(s["end"], 3), text=s["text"].strip(), words=ws))
        words += ws
    dump_json(dict(has_voice=bool(words), vocal_rms_dbfs=round(level, 1), language=res.get("language"),
                   segments=segs, words=words), out / "transcript.json")
    with open(out / "words.tsv", "w") as f:
        f.write("start\tend\tword\tprob\n")
        for w in words:
            f.write(f'{w["start"]}\t{w["end"]}\t{w["word"]}\t{w["prob"]}\n')
    with open(out / "transcript.srt", "w") as f:
        for i, s in enumerate(segs, 1):
            f.write(f"{i}\n{srt_time(s['start'])} --> {srt_time(s['end'])}\n{s['text']}\n\n")


# ----------------------------------------------------------------------------- audio

def classify_sfx(f):
    """Heuristic label from envelope + the spectrum of the energy that is new at the onset. Verify on the plots."""
    if f["attack_ms"] >= 400 and f["rise_db"] >= 4:
        return "riser/swell"
    if f["attack_ms"] >= 120 and f["flatness"] >= 0.2 and f["centroid_hz"] >= 900:
        return "whoosh/swoosh"
    if f["low_ratio"] >= 0.6 and f["decay_ms"] >= 120:
        return "boom/sub-hit"
    if f["decay_ms"] <= 70 and f["centroid_hz"] >= 2500:
        return "click/tick"
    if f["flatness"] < 0.06 and f["decay_ms"] >= 200 and f["centroid_hz"] >= 1200:
        return "ding/chime (tonal)"
    if f["decay_ms"] <= 160 and 600 <= f["centroid_hz"] < 4500:
        return "pop/tap"
    if f["flatness"] >= 0.25:
        return "noise-hit/impact"
    return "hit/other"


def db(x):
    return 20 * np.log10(np.maximum(x, 1e-9))


def stage_audio(video, out):
    import librosa
    import pyloudnorm as pyln
    import soundfile as sf
    ad = out / "audio"
    stems = {}
    stereo = {}
    for name in ["mix", "vocals", "drums", "bass", "other", "no_vocals"]:
        d, _ = sf.read(str(ad / f"{name}.wav"), dtype="float32", always_2d=True)
        stereo[name] = d
        stems[name] = d.mean(1)
    meter = pyln.Meter(SR)
    loud = {}
    for name in ["mix", "vocals", "no_vocals"]:
        try:
            lufs = meter.integrated_loudness(stereo[name])
        except Exception:
            lufs = float("nan")
        loud[name] = dict(integrated_lufs=round(float(lufs), 1) if np.isfinite(lufs) else None,
                          peak_dbfs=round(float(db(np.abs(stereo[name]).max())), 1))
    rms = {k: db(librosa.feature.rms(y=v, frame_length=2048, hop_length=HOP)[0]) for k, v in stems.items()}
    nfr = len(rms["mix"])
    tt = np.arange(nfr) * HOP / SR

    tr = load_json(out / "transcript.json") or {}
    words = tr.get("words", [])
    speech = np.zeros(nfr, bool)
    for w in words:
        speech[int(max(0, w["start"] - 0.05) * 100):int((w["end"] + 0.05) * 100) + 1] = True

    nv = stems["no_vocals"]
    oenv = librosa.onset.onset_strength(y=nv, sr=SR, hop_length=HOP, max_size=3)
    onset_frames = librosa.onset.onset_detect(onset_envelope=oenv, sr=SR, hop_length=HOP, pre_max=3, post_max=3,
                                              pre_avg=10, post_avg=10, delta=0.05, wait=3)
    S = np.abs(librosa.stft(nv, n_fft=2048, hop_length=HOP)) ** 2
    freqs = librosa.fft_frequencies(sr=SR, n_fft=2048)
    band = (freqs >= 100) & (freqs <= 16000)
    a_weight = 10 ** (librosa.A_weighting(freqs) / 10)
    centroid = librosa.feature.spectral_centroid(S=np.sqrt(S), sr=SR)[0]
    music = stems["bass"] + stems["other"] + stems["drums"]
    tempo, beats = librosa.beat.beat_track(y=music, sr=SR, hop_length=HOP, units="time")
    tempo = float(np.atleast_1d(tempo)[0])
    r = rms["no_vocals"]
    onsets = []
    omax = float(oenv.max()) or 1.0
    for k in onset_frames:
        k = int(k)
        p = k + int(np.argmax(r[k:k + 15])) if k < nfr else k
        p = min(p, nfr - 1)
        pre = float(np.median(r[max(0, k - 15):max(1, k - 2)]))
        j = p
        while j > 0 and p - j < 150 and r[j - 1] < r[j] + 0.5 and r[j] > r[p] - 24:
            j -= 1
        q = p
        while q < nfr - 1 and q - p < 200 and r[q] > r[p] - 12 and not (r[q + 1] > r[q] + 1.5):
            q += 1
        # spectrum of what is new at the onset: peak frame minus the bed just before it
        spec = np.clip(S[:, p] - np.median(S[:, max(0, k - 15):max(1, k - 2)], axis=1), 0, None)
        if spec.sum() < 0.05 * S[:, p].sum():
            spec = S[:, p]
        mag = np.sqrt(spec)
        spec_a = spec * a_weight  # perceptual weighting so music bass does not swamp the ratios
        nb = np.sqrt(spec_a[band])
        nb = np.maximum(nb, nb.max() * 1e-3 + 1e-12)
        att = slice(j, p + 1)
        cslope = float(np.polyfit(np.arange(p + 1 - j), centroid[att], 1)[0] * 100) if p - j >= 3 else 0.0
        share = {s: float(np.mean(10 ** (rms[s][k:k + 10] / 20))) for s in ("drums", "bass", "other")}
        st = sum(share.values()) or 1
        f = dict(t=round(k * HOP / SR, 3), frame=int(round(k * HOP / SR * FPS)), strength=round(float(oenv[k]) / omax, 3),
                 peak_dbfs=round(float(r[p]), 1), rise_db=round(float(r[p] - pre), 1),
                 attack_ms=int((p - j) * 10), decay_ms=int((q - p) * 10),
                 centroid_hz=int((freqs * mag).sum() / (mag.sum() + 1e-12)), centroid_slope_hz_s=int(cslope),
                 flatness=round(float(np.exp(np.mean(np.log(nb))) / np.mean(nb)), 3),
                 low_ratio=round(float(mag[freqs < 200].sum() / (mag.sum() + 1e-12)), 2),
                 high_ratio=round(float(spec_a[freqs > 5000].sum() / (spec_a.sum() + 1e-12)), 2),
                 stem_share={s: round(v / st, 2) for s, v in share.items()},
                 during_speech=bool(speech[k]) if k < nfr else False,
                 on_beat=bool(len(beats) and np.min(np.abs(np.asarray(beats) - k * HOP / SR)) <= 0.05))
        f["sfx_candidate"] = bool(f["rise_db"] >= 6 or (f["attack_ms"] >= 120 and f["rise_db"] >= 4))
        f["label_guess"] = classify_sfx(f)
        onsets.append(f)

    # music ducking: no-vocals level while voice is on vs off (excluding SFX moments)
    sfx_mask = np.zeros(nfr, bool)
    for o in onsets:
        if o["sfx_candidate"]:
            i = int(o["t"] * 100)
            sfx_mask[max(0, i - 15):i + 40] = True
    bed = db(10 ** (rms["bass"] / 20) + 10 ** (rms["other"] / 20))
    on = speech & ~sfx_mask & (bed > -70)
    off = ~speech & ~sfx_mask & (bed > -70)
    duck = dict(bed_db_while_voice=round(float(np.median(bed[on])), 1) if on.any() else None,
                bed_db_without_voice=round(float(np.median(bed[off])), 1) if off.any() else None)
    if duck["bed_db_while_voice"] is not None and duck["bed_db_without_voice"] is not None:
        duck["difference_db"] = round(duck["bed_db_without_voice"] - duck["bed_db_while_voice"], 1)
    voice_db = float(np.median(rms["vocals"][speech])) if speech.any() else None
    duck["voice_db_median"] = round(voice_db, 1) if voice_db is not None else None
    if voice_db is not None and duck["bed_db_while_voice"] is not None:
        duck["voice_over_bed_db"] = round(voice_db - duck["bed_db_while_voice"], 1)

    music_present = float(np.mean(bed[~sfx_mask] > -45)) if (~sfx_mask).any() else 0.0
    silences, s0 = [], None
    for i, v in enumerate(list(rms["mix"]) + [0]):
        if v < -55 and s0 is None:
            s0 = i
        elif v >= -55 and s0 is not None:
            if i - s0 >= 15:
                silences.append(dict(start=round(s0 / 100, 2), end=round(i / 100, 2)))
            s0 = None
    sp = {}
    if words:
        gaps = np.array([b["start"] - a["end"] for a, b in zip(words[:-1], words[1:])])
        dur = words[-1]["end"] - words[0]["start"]
        sp = dict(words=len(words), first_word_at=words[0]["start"], last_word_end=words[-1]["end"],
                  wpm=round(len(words) / (dur / 60), 1) if dur > 0 else None,
                  gap_median_ms=int(np.median(gaps) * 1000) if len(gaps) else None,
                  gap_p90_ms=int(np.percentile(gaps, 90) * 1000) if len(gaps) else None,
                  gap_max_ms=int(gaps.max() * 1000) if len(gaps) else None,
                  gaps_over_250ms=int((gaps > 0.25).sum()), gaps_over_500ms=int((gaps > 0.5).sum()),
                  language=tr.get("language"))
    sync = sfx_sync(onsets, out)
    res = dict(loudness=loud, ducking=duck, music_present_share=round(music_present, 2),
               tempo_bpm_librosa=round(tempo, 1), beats=[round(float(b), 3) for b in beats],
               speech=sp, silences=silences, sfx_sync=sync,
               sfx_candidates=[o for o in onsets if o["sfx_candidate"]],
               onsets_all=onsets,
               notes="Onsets are detected on the no_vocals stem (music + effects). label_guess is a heuristic from "
                     "attack/decay/spectrum; check it against plots/audio_*.png. rms values are dBFS (not LUFS).")
    dump_json(res, out / "audio_analysis.json")
    plot_audio(out, stems, rms, tt, onsets, beats, words)


def visual_events(out):
    evs, _ = hf_event_list(out)
    pts = [dict(t=e["t"], type=e["type"], cells=e.get("cells"), magnitude=e.get("magnitude"))
           for e in evs if e["type"] in ("appear", "disappear", "change", "cut", "flash") and (e.get("magnitude") or 0) >= 4]
    cuts = load_json(out / "hf_cuts.json") or {}
    pts += [dict(t=c["t"], type="cut") for c in cuts.get("cuts", [])]
    ms = load_json(out / "motion_summary.json") or {}
    pts += [dict(t=m["start"], type=f'{m["kind"]}-move', amount=m["amount"]) for m in ms.get("moves", [])]
    return sorted(pts, key=lambda p: p["t"])


def sfx_sync(onsets, out):
    vis = visual_events(out)
    rows = []
    for o in onsets:
        if not o["sfx_candidate"]:
            continue
        near = [v for v in vis if abs(v["t"] - o["t"]) <= 0.25]
        best = min(near, key=lambda v: abs(v["t"] - o["t"])) if near else None
        rows.append(dict(sfx_t=o["t"], label_guess=o["label_guess"], rise_db=o["rise_db"],
                         nearest_visual=best, offset_ms=int(round((o["t"] - best["t"]) * 1000)) if best else None))
    offs = [r["offset_ms"] for r in rows if r["offset_ms"] is not None]
    return dict(pairs=rows, matched=len(offs), unmatched=len(rows) - len(offs),
                median_offset_ms=int(np.median(offs)) if offs else None,
                note="offset_ms = sound time - visual event time (negative = sound leads the picture).")


def plot_audio(out, stems, rms, tt, onsets, beats, words):
    import librosa
    import librosa.display
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    (out / "plots").mkdir(exist_ok=True)
    nv = stems["no_vocals"]
    mel = librosa.power_to_db(librosa.feature.melspectrogram(y=nv, sr=SR, n_fft=2048, hop_length=HOP, n_mels=128,
                                                             fmax=16000), ref=np.max)
    mix = stems["mix"]
    total = len(mix) / SR
    vis = visual_events(out)
    colors = {"riser/swell": "magenta", "whoosh/swoosh": "deepskyblue", "boom/sub-hit": "purple",
              "click/tick": "orange", "ding/chime (tonal)": "gold", "pop/tap": "limegreen",
              "noise-hit/impact": "red", "hit/other": "grey"}
    for c0 in np.arange(0, total, 10):
        c1 = min(c0 + 10, total)
        fig, ax = plt.subplots(4, 1, figsize=(16, 9), sharex=True, gridspec_kw=dict(height_ratios=[1.2, 2.2, 1.4, 1.0]))
        a, b = int(c0 * SR), int(c1 * SR)
        seg = mix[a:b]
        step = max(1, len(seg) // 4000)
        x = np.arange(0, len(seg) - step, step)
        mx = np.array([seg[i:i + step].max() for i in x])
        mn = np.array([seg[i:i + step].min() for i in x])
        ax[0].fill_between(c0 + x / SR, mn, mx, color="0.35", lw=0)
        ax[0].set_ylim(-1.05, 1.6)
        lvl = 0
        for w in words:
            if c0 <= w["start"] < c1:
                ax[0].text(w["start"], 1.05 + 0.18 * (lvl % 3), w["word"], fontsize=7, color="navy")
                ax[0].axvline(w["start"], color="navy", lw=0.3, alpha=0.4)
                lvl += 1
        ax[0].set_ylabel("mix + words", fontsize=8)
        f0, f1 = int(c0 * 100), int(c1 * 100) + 1
        librosa.display.specshow(mel[:, f0:f1], sr=SR, hop_length=HOP, x_axis="time", y_axis="mel", fmax=16000,
                                 ax=ax[1], x_coords=tt[f0:f1] if f1 <= len(tt) else None, cmap="magma")
        ax[1].set_ylabel("no-vocals stem\n(music+SFX) mel", fontsize=8)
        m = (tt >= c0) & (tt <= c1)
        for k, col in [("vocals", "tab:blue"), ("drums", "tab:orange"), ("bass", "tab:purple"), ("other", "tab:green")]:
            ax[2].plot(tt[m], rms[k][m], lw=0.8, color=col, label=k)
        ax[2].set_ylim(-70, 0)
        ax[2].set_ylabel("stem RMS dBFS", fontsize=8)
        ax[2].legend(loc="upper right", fontsize=7, ncol=4)
        for bt in beats:
            if c0 <= bt <= c1:
                ax[3].axvline(bt, color="0.7", lw=0.6, ls=":")
        for o in onsets:
            if c0 <= o["t"] <= c1:
                if o["sfx_candidate"]:
                    ax[3].scatter([o["t"]], [0.65], color=colors[o["label_guess"]], s=26, zorder=3)
                    ax[3].text(o["t"], 0.78, o["label_guess"].split("/")[0], fontsize=6, rotation=45)
                else:
                    ax[3].scatter([o["t"]], [0.45], color="0.6", s=6)
        sym = {"appear": ("^", "green"), "disappear": ("v", "0.4"), "change": (".", "tab:blue"),
               "flash": ("*", "gold")}
        for v in vis:
            if not (c0 <= v["t"] <= c1):
                continue
            if v["type"] == "cut":
                for a_ in ax:
                    a_.axvline(v["t"], color="red", lw=0.9, alpha=0.8)
            elif v["type"].endswith("-move"):
                ax[3].scatter([v["t"]], [0.12], marker="s", color="gold", s=14)
            else:
                mk, col = sym.get(v["type"], (".", "k"))
                ax[3].scatter([v["t"]], [0.25], marker=mk, color=col, s=16)
        ax[3].set_ylim(0, 1.1)
        ax[3].set_yticks([0.12, 0.25, 0.45, 0.65])
        ax[3].set_yticklabels(["frame move", "visual event", "onset", "SFX cand."], fontsize=7)
        ax[3].set_xlim(c0, c1)
        ax[3].set_xticks(np.arange(c0, c1 + 0.01, 0.5))
        ax[3].set_xticks(np.arange(c0, c1, 0.1), minor=True)
        for a_ in ax:
            a_.grid(alpha=0.2, axis="x", which="both")
        fig.suptitle(f"{out.name} audio {c0:.0f}-{c1:.0f}s  (red = cuts; dotted = beats; ▲ appear, ▼ disappear, "
                     f"• change, ★ flash, ■ zoom/pan move)", fontsize=10)
        fig.tight_layout()
        fig.savefig(out / "plots" / f"audio_{int(c0):03d}-{int(c1):03d}s.png", dpi=100)
        plt.close(fig)


# ----------------------------------------------------------------------------- merge

def stage_merge(video, out):
    rows = []
    cuts = load_json(out / "hf_cuts.json") or {}
    for c in cuts.get("cuts", []):
        rows.append((c["t"], "CUT", f'hard cut (change {c.get("change")})'))
    for c in cuts.get("not_cuts", []):
        rows.append((c["t"], "NOT-CUT", c.get("kind", "")))
    evs, _ = hf_event_list(out)
    for e in evs:
        if e["type"] in ("appear", "disappear", "flash") or (e["type"] == "change" and (e.get("magnitude") or 0) >= 8):
            rows.append((e["t"], f'VIS-{e["type"]}', f'cells {",".join(e.get("cells", []))} for {e.get("frames")}f, '
                                                    f'roi {e.get("roi")}, magnitude {e.get("magnitude")}'))
    ms = load_json(out / "motion_summary.json") or {}
    for m in ms.get("moves", []):
        anchor = f', anchor {m["anchor"]}' if m.get("anchor") else ""
        rows.append((m["start"], f'MOVE-{m["kind"]}', f'{m["amount"]} over {m["frames"]}f, ease~{m["closest_ease"]} '
                                                     f'(rmse {m["ease_rmse"]}), settle-back {m["settle_back_pct"]}%{anchor}'))
    for f in ms.get("flashes", []):
        rows.append((f["t"], "FLASH", f'luma +{f["luma_jump"]}, recovers in {f["recovers_after_frames"]}f'))
    for s in ms.get("shake", []):
        rows.append((s["start"], "SHAKE", f'until {s["end"]}s, residual {s["rms_px"]}px'))
    aa = load_json(out / "audio_analysis.json") or {}
    for o in aa.get("sfx_candidates", []):
        rows.append((o["t"], "SFX?", f'{o["label_guess"]}: rise {o["rise_db"]}dB, attack {o["attack_ms"]}ms, decay '
                                     f'{o["decay_ms"]}ms, centroid {o["centroid_hz"]}Hz, flatness {o["flatness"]}, '
                                     f'stems {o["stem_share"]}{", on beat" if o["on_beat"] else ""}'))
    for s in aa.get("silences", []):
        rows.append((s["start"], "SILENCE", f'until {s["end"]}s'))
    tr = load_json(out / "transcript.json") or {}
    for s in tr.get("segments", []):
        rows.append((s["start"], "SPEECH", f'[{s["start"]}-{s["end"]}] {s["text"]}'))
    rows.sort(key=lambda r: (r[0], r[1]))
    lines = [f"# Machine timeline draft: {out.name}", "",
             "Generated by _tools/analyze_video.py. Everything here is measured, not seen: verify against sheets/ and "
             "strips/ before trusting a row. SFX? rows are onset candidates on the music+effects stem.", "",
             "| t (s) | frame | source | details |", "|---|---|---|---|"]
    for t, src, det in rows:
        lines.append(f"| {t:.3f} | {int(round(t * FPS))} | {src} | {det.replace('|', '/')} |")
    (out / "timeline_draft.md").write_text("\n".join(lines) + "\n")


# ----------------------------------------------------------------------------- main

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("out")
    ap.add_argument("--stages", default=",".join(STAGES))
    ap.add_argument("--force", action="store_true")
    a = ap.parse_args()
    video = str(Path(a.video).resolve())
    out = Path(a.out).resolve()
    out.mkdir(parents=True, exist_ok=True)
    (out / "source.txt").write_text(Path(video).name + "\n")
    done = {"hf": "hf_look.json", "motion": "motion_summary.json", "stems": "audio/no_vocals.wav",
            "asr": "transcript.json", "audio": "audio_analysis.json", "merge": "timeline_draft.md"}
    for st in [s for s in a.stages.split(",") if s]:
        if not a.force and (out / done[st]).exists():
            log(f"[{out.name}] {st}: cached")
            continue
        log(f"[{out.name}] {st} ...")
        globals()[f"stage_{st}"](video, out)
    log(f"[{out.name}] done")


if __name__ == "__main__":
    sys.exit(main())
