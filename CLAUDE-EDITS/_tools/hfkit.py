"""Shared helpers for building style videos: caption alignment and the audio mix.

align_captions(script_words, whisper_words, says)  -> [(start_s, caption_word), ...]
build_mix(vo_path, cues, duration, sfx_dir)         -> (stereo float32 array, stats); cues = [(t, sfx, peak_dBFS)]
Mix targets (EDITING_STYLE_GUIDE.md §7.1): voice -16 LUFS, master -15 LUFS, true peak <= -1 dBTP.
"""
import difflib
from pathlib import Path

import numpy as np
import pyloudnorm as pyln
import soundfile as sf
from scipy.signal import resample_poly

SR = 48000


def norm(s):
    return "".join(ch for ch in s.lower() if ch.isalnum())


def align_captions(script_words, words, says=None):
    """Give each edited caption word the Whisper start time of the speech it aligns to (by characters, so
    misheard, merged or numeral tokens still map). `says` maps a caption word to how Whisper spells it."""
    says = says or {}
    wc, wmap = "", []
    for i, w in enumerate(words):
        n = norm(w["word"])
        wc += n
        wmap += [i] * len(n)
    sc, starts = "", []
    for s in script_words:
        starts.append(len(sc))
        sc += norm(says.get(s, s))
    cmap = {}
    for a, b, size in difflib.SequenceMatcher(None, sc, wc, autojunk=False).get_matching_blocks():
        for k in range(size):
            cmap[a + k] = b + k
    times = []
    for k, s in enumerate(script_words):
        span = range(starts[k], starts[k] + len(norm(says.get(s, s))))
        hit = next((cmap[c] for c in span if c in cmap), None)
        times.append(words[wmap[hit]]["start"] if hit is not None else None)
    for k, t in enumerate(times):  # unmatched: interpolate between neighbours
        if t is None:
            prev = next((times[j] for j in range(k - 1, -1, -1) if times[j] is not None), 0.0)
            nxt = next((times[j] for j in range(k + 1, len(times)) if times[j] is not None), prev + 0.3)
            times[k] = round((prev + nxt) / 2, 3)
    for k in range(1, len(times)):  # keep captions strictly increasing
        times[k] = max(times[k], times[k - 1] + 0.04)
    return [(round(t, 3), w) for t, w in zip(times, script_words)]


def load_mono(path):
    y, sr = sf.read(str(path), dtype="float32", always_2d=True)
    y = y.mean(1)
    return resample_poly(y, SR, sr).astype(np.float32) if sr != SR else y


def true_peak_db(y):
    return 20 * np.log10(np.abs(resample_poly(y, 4, 1)).max() + 1e-12)


def build_mix(vo_path, cues, duration, sfx_dir, voice_lufs=-16.0, master_lufs=-15.0, bed=None):
    """Loudness is measured on the dual-mono stereo file that ships (a mono measurement reads 3 dB low).
    cues: (t, sfx, peak_dBFS[, {"align": "peak"|"start", "dur": s}]). bed: optional dict(path, lufs, fade_in,
    fade_out, duck=[(t0, t1, dB)]) — a music bed held under the voice (guide: 8-15 dB below, no sidechain)."""
    meter = pyln.Meter(SR)
    lufs = lambda m: meter.integrated_loudness(np.stack([m, m], 1))
    n = int(duration * SR)
    vo = load_mono(vo_path)
    vo = vo * 10 ** ((voice_lufs - lufs(vo)) / 20)
    mix = np.zeros(n, np.float32)
    mix[:min(n, len(vo))] += vo[:n]
    if bed:
        b = load_mono(bed["path"])
        b = np.tile(b, int(np.ceil(n / len(b))) + 1)[:n]
        b = b * 10 ** ((bed["lufs"] - lufs(b)) / 20)
        g = np.ones(n, np.float32)
        fi, fo = int(bed.get("fade_in", 0.3) * SR), int(bed.get("fade_out", 0.8) * SR)
        g[:fi] = np.linspace(0, 1, fi)
        g[n - fo:] *= np.linspace(1, 0, fo)
        for t0, t1, d in bed.get("duck", []):  # music moves: drops/breaks, not sidechain ducking
            a, z = int(t0 * SR), int(t1 * SR)
            ramp = int(0.08 * SR)
            seg = np.full(max(0, z - a), 10 ** (d / 20), np.float32)
            seg[:ramp] = np.linspace(1, 10 ** (d / 20), min(ramp, len(seg)))
            seg[-ramp:] = np.linspace(10 ** (d / 20), 1, min(ramp, len(seg)))
            g[a:z] *= seg[: len(g[a:z])]
        mix += b * g
    cache = {}
    for cue in cues:
        t, name, peak_db = cue[:3]
        opts = cue[3] if len(cue) > 3 else {}
        s = cache.setdefault(name, load_mono(Path(sfx_dir) / f"{name}.wav"))
        if opts.get("dur"):  # trim long recordings (typing beds, impacts) with a 40 ms fade-out
            s = s[: int(opts["dur"] * SR)].copy()
            fade = min(len(s), int(0.04 * SR))
            s[-fade:] *= np.linspace(1, 0, fade)
        s = s * (10 ** (peak_db / 20) / (np.abs(s).max() + 1e-9))
        if opts.get("align") == "peak":  # movement sounds: land the loudest moment on t, not the onset
            env = np.convolve(s ** 2, np.ones(480) / 480, "same")
            t -= int(np.argmax(env)) / SR
        a = int(round(max(0.0, t) * SR))
        b = min(n, a + len(s))
        if a < n:
            mix[a:b] += s[: b - a]
    gain = master_lufs - lufs(mix)
    mix *= 10 ** (gain / 20)
    if true_peak_db(mix) > -1.0:  # soft-knee limiter towards -1 dBTP
        ceil = 10 ** (-1.2 / 20)
        knee = ceil * 0.7
        mix = np.where(np.abs(mix) > knee,
                       np.sign(mix) * (knee + (ceil - knee) * np.tanh((np.abs(mix) - knee) / (ceil - knee))), mix)
    tp = true_peak_db(mix)
    if tp > -1.0:
        mix *= 10 ** ((-1.05 - tp) / 20)
    stats = dict(master_lufs=round(float(lufs(mix)), 2), true_peak_dbtp=round(float(true_peak_db(mix)), 2))
    return np.stack([mix, mix], 1).astype(np.float32), stats
