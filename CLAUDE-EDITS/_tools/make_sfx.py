#!/usr/bin/env python3
"""Synthesise the style's SFX vocabulary (EDITING_STYLE_GUIDE.md §7.3 / §10.2) as deterministic one-shots.

Usage: .venv/bin/python _tools/make_sfx.py <out_dir>
Every file is 48 kHz mono, peak-normalised to -3 dBFS; placement levels are set in the mix.
"""
import sys
from pathlib import Path

import numpy as np
import soundfile as sf
from scipy.signal import butter, istft, sosfilt, stft

SR = 48000
rng = np.random.default_rng(7)


def t_axis(sec):
    return np.arange(int(SR * sec)) / SR


def env_ad(sec, attack, decay_tau, curve=2.0):
    """Attack ramp (power curve) then exponential decay with time constant decay_tau."""
    t = t_axis(sec)
    a = np.clip(t / max(attack, 1e-4), 0, 1) ** curve
    d = np.where(t > attack, np.exp(-(t - attack) / decay_tau), 1.0)
    return a * d


def band_sweep_noise(sec, f_path, width_oct=1.2):
    """White noise whose spectrum is a moving Gaussian band (centre in Hz over time = f_path(t in 0..1))."""
    n = rng.standard_normal(int(SR * sec))
    f, tt, Z = stft(n, SR, nperseg=1024)
    centres = np.array([f_path(x) for x in np.linspace(0, 1, Z.shape[1])])
    logf = np.log2(np.maximum(f, 20))[:, None]
    mask = np.exp(-0.5 * ((logf - np.log2(centres)[None, :]) / (width_oct / 2)) ** 2)
    _, y = istft(Z * mask, SR, nperseg=1024)
    return y[: int(SR * sec)]


def sine_sweep(sec, f0, f1, tau):
    t = t_axis(sec)
    f = f1 + (f0 - f1) * np.exp(-t / tau)
    return np.sin(2 * np.pi * np.cumsum(f) / SR)


def hp(y, hz, order=4):
    return sosfilt(butter(order, hz, "highpass", fs=SR, output="sos"), y)


def lp(y, hz, order=4):
    return sosfilt(butter(order, hz, "lowpass", fs=SR, output="sos"), y)


def norm(y, peak_db=-3.0):
    return (y / (np.abs(y).max() + 1e-9) * 10 ** (peak_db / 20)).astype(np.float32)


def whoosh(sec=0.55, attack=0.26, lo=900, hi=5500):
    y = band_sweep_noise(sec, lambda x: lo * (hi / lo) ** np.sin(np.pi * min(x * 1.15, 1) / 2) if x < 0.5
                         else hi * (lo * 1.6 / hi) ** ((x - 0.5) / 0.5))
    return y * env_ad(sec, attack, sec * 0.28, curve=1.6)


def thump(sec=0.45):
    body = sine_sweep(sec, 95, 42, 0.05) * env_ad(sec, 0.004, 0.13)
    click = lp(rng.standard_normal(int(SR * sec)), 900) * env_ad(sec, 0.001, 0.012)
    return body + 0.35 * click


def main():
    out = Path(sys.argv[1] if len(sys.argv) > 1 else "_assets/sfx")
    out.mkdir(parents=True, exist_ok=True)
    s = {}
    # big whoosh + low thump for canvas/step travel [01]: thump lands ~0.2 s in
    w = whoosh(0.6, 0.22, 700, 7000)
    th = np.zeros_like(w)
    th0 = int(0.2 * SR)
    tk = thump(0.4)
    th[th0:th0 + len(tk)] = tk[: len(th) - th0]
    s["travel"] = w + 0.9 * th
    s["whoosh"] = whoosh(0.5, 0.2, 1200, 6500)
    s["whoosh_short"] = whoosh(0.28, 0.1, 1800, 8000)
    # riser: rising noise band 1 -> 12 kHz with crescendo, ends at its peak
    sec = 1.0
    s["riser"] = band_sweep_noise(sec, lambda x: 1000 * 12 ** x, 1.0) * (t_axis(sec) / sec) ** 2.5
    # pop: 0.6-2 kHz blip with fast pitch drop, decay ~90 ms
    sec = 0.18
    s["pop"] = sine_sweep(sec, 1500, 700, 0.02) * env_ad(sec, 0.003, 0.035) + \
        0.05 * lp(hp(rng.standard_normal(int(SR * sec)), 900), 3000) * env_ad(sec, 0.001, 0.006)
    # tick: 4-12 kHz click, decay ~35 ms
    sec = 0.07
    s["tick"] = lp(hp(rng.standard_normal(int(SR * sec)), 4000), 10000) * env_ad(sec, 0.0008, 0.008) + \
        0.4 * np.sin(2 * np.pi * 5200 * t_axis(sec)) * env_ad(sec, 0.0008, 0.012)
    # key: typing click (two transients 12 ms apart)
    sec = 0.08
    k = lp(hp(rng.standard_normal(int(SR * sec)), 3500), 9000) * env_ad(sec, 0.0005, 0.006)
    k2 = np.zeros_like(k)
    k2[int(0.012 * SR):] = 0.55 * k[: len(k) - int(0.012 * SR)]
    s["key"] = k + k2
    # chime: "done" state, staggered harmonic partials + faint sparkle, ~0.65 s decay
    sec = 1.1
    t = t_axis(sec)
    ch = np.zeros_like(t)
    for f, amp, delay in [(1046.5, 1.0, 0), (1568, 0.7, 0.06), (2093, 0.45, 0.06), (3136, 0.25, 0.06)]:
        e = np.where(t >= delay, np.exp(-(t - delay) / 0.3) * np.clip((t - delay) / 0.004, 0, 1), 0)
        ch += amp * np.sin(2 * np.pi * f * t) * e
    ch += 0.06 * hp(rng.standard_normal(len(t)), 8000) * env_ad(sec, 0.002, 0.05)
    s["chime"] = ch
    # marker tick (pen touches paper, ~3.5 kHz) and marker stroke (felt-tip drag, ~3.1 kHz, 160 ms attack) [08]
    sec = 0.06
    s["marker_tick"] = band_sweep_noise(sec, lambda x: 3500, 0.8) * env_ad(sec, 0.001, 0.01)
    sec = 0.45
    grain = 1 + 0.35 * np.sin(2 * np.pi * 23 * t_axis(sec)) * rng.uniform(0.6, 1.0)
    s["marker_stroke"] = band_sweep_noise(sec, lambda x: 2600 + 900 * x, 0.9) * env_ad(sec, 0.16, 0.12, 1.3) * grain
    # boom: sub impact for payoffs / things landing (Claude tile)
    sec = 0.9
    s["boom"] = sine_sweep(sec, 120, 46, 0.06) * env_ad(sec, 0.003, 0.25) + \
        0.3 * lp(rng.standard_normal(int(SR * sec)), 400) * env_ad(sec, 0.002, 0.05)
    # shimmer: 8-16 kHz sparkle for accent reveals
    sec = 0.3
    sp = np.zeros(int(SR * sec))
    for i in range(14):
        at = int(rng.uniform(0, 0.2) * SR)
        f = rng.uniform(7000, 14000)
        g = np.sin(2 * np.pi * f * t_axis(0.06)) * env_ad(0.06, 0.002, 0.015)
        sp[at:at + len(g)] += g[: len(sp) - at] * rng.uniform(0.4, 1)
    s["shimmer"] = sp
    for name, y in s.items():
        sf.write(str(out / f"{name}.wav"), norm(y), SR, subtype="PCM_16")
    print(f"wrote {len(s)} SFX to {out}: {', '.join(sorted(s))}")


if __name__ == "__main__":
    main()
