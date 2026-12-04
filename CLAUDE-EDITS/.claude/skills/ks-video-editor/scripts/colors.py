#!/usr/bin/env python3
"""Exact colours from one video frame: dominant palette of a region, or pixels at given points.

Usage:
  .venv/bin/python _tools/colors.py <video> --at 3.2 [--roi x,y,w,h] [--k 6] [--points "540,300;100,1700"]

Coordinates are in the video's own pixels (1080x1920). Points are sampled as the median of a 5x5 patch.
"""
import argparse
import subprocess

import cv2
import numpy as np


def frame_at(video, t):
    png = subprocess.run(["ffmpeg", "-v", "error", "-ss", str(t), "-i", video, "-frames:v", "1", "-f", "image2pipe",
                          "-vcodec", "png", "-"], capture_output=True, check=True).stdout
    return cv2.imdecode(np.frombuffer(png, np.uint8), cv2.IMREAD_COLOR)


def hexc(bgr):
    b, g, r = (int(v) for v in bgr)
    return f"#{r:02x}{g:02x}{b:02x}"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("--at", type=float, required=True)
    ap.add_argument("--roi")
    ap.add_argument("--k", type=int, default=6)
    ap.add_argument("--points")
    a = ap.parse_args()
    img = frame_at(a.video, a.at)
    h, w = img.shape[:2]
    print(f"frame {w}x{h} at {a.at}s")
    if a.points:
        for p in a.points.split(";"):
            x, y = (int(v) for v in p.split(","))
            patch = img[max(0, y - 2):y + 3, max(0, x - 2):x + 3].reshape(-1, 3)
            print(f"  point ({x},{y}): {hexc(np.median(patch, 0))}")
    x, y, rw, rh = (int(v) for v in a.roi.split(",")) if a.roi else (0, 0, w, h)
    px = img[y:y + rh, x:x + rw].reshape(-1, 3).astype(np.float32)
    if len(px) > 60000:
        px = px[np.random.default_rng(0).choice(len(px), 60000, replace=False)]
    _, labels, centers = cv2.kmeans(px, a.k, None, (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 30, 0.5), 3,
                                     cv2.KMEANS_PP_CENTERS)
    share = np.bincount(labels.reshape(-1), minlength=a.k) / len(labels)
    print(f"  palette of roi {x},{y},{rw},{rh}:")
    for i in np.argsort(-share):
        print(f"    {hexc(centers[i])}  {share[i] * 100:5.1f}%")


if __name__ == "__main__":
    main()
