#!/usr/bin/env python3
"""IMG_0125 "Brand vs Branding": KraitiveSon talking head, cut tight, KS design system overlays.

Usage: .venv/bin/python _videos/img0125/build.py   then   cd _videos/img0125/project && hyperframes render .
Inputs: cut/footage.mp4, cut/voice.wav, cut/words.json, cut/cuts.json (from scripts/cut_pauses.py).
"""
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

import soundfile as sf

ROOT = Path(__file__).resolve().parent
BASE = ROOT.parents[1]
SKILL = BASE / ".claude" / "skills" / "ks-video-editor"
sys.path.insert(0, str(SKILL / "scripts"))
from hfkit import SR, build_mix  # noqa: E402

PROJ = ROOT / "project"
CUT = ROOT / "cut"
SFX = BASE / "_assets" / "sfx_real"
BED = BASE / "_assets" / "music" / "Dusty_Mirror_Layers_01.wav"
ACCENT = {"difference", "emotional", "feeling", "reputation", "physical", "recognize"}

THEMES = {  # harmonious, analogous gradients; no white glare on dark (user preference)
    "midnight": dict(grad=["#1A2034", "#0F111D"], blobs=["#0F45DA", "#171C2A", "#262C3D"], blob_a=[0.35, 0.8, 0.6],
                     ink="#F6F2EA", accent="#ED6C25", tag_bg="#ED6C25", tag_fg="#0F111D", tag_sq="#0F111D",
                     chip_bg="#262C3D", chip_fg="#F6F2EA"),
    "ivory": dict(grad=["#F8F4EC", "#EDE6D8"], blobs=["#E9E2D4", "#F6F2EA", "#E6F1FF"], blob_a=[0.9, 0.9, 0.55],
                  ink="#171C2A", accent="#ED6C25", tag_bg="#171C2A", tag_fg="#F6F2EA", tag_sq="#ED6C25",
                  chip_bg="#FFFFFF", chip_fg="#171C2A"),
    "blue": dict(grad=["#0F45DA", "#0176FD"], blobs=["#4A97FE", "#0F45DA", "#0176FD"], blob_a=[0.55, 0.6, 0.5],
                 ink="#FFFFFF", accent="#171C2A", tag_bg="#0F45DA", tag_fg="#FFFFFF", tag_sq="#ED6C25",
                 chip_bg="#4A97FE", chip_fg="#FFFFFF"),
}


def clean(w):
    w = re.sub(r"[^\w'’-]", "", w)
    return w if w in ("I'm", "I") else w.lower()


def main():
    words = json.loads((CUT / "words.json").read_text())["words"]
    cuts = json.loads((CUT / "cuts.json").read_text())
    caps = [(w["start"], clean(w["word"])) for w in words]
    for k in range(1, len(caps)):
        caps[k] = (max(caps[k][0], caps[k - 1][0] + 0.04), caps[k][1])

    def at(word, nth=1):
        return [t for t, w in caps if w == word][nth - 1]

    foot_end = cuts["output_seconds"]
    plan = dict(
        duration=round(foot_end + 1.9, 2), footage_end=foot_end, cut_points=cuts["cut_points"],
        captions=caps, captions_end=round(foot_end, 2), accent=sorted(ACCENT), themes=THEMES,
        # layout states: full-frame talking head vs split (canvas on top, presenter panel below)
        split=[[round(at("a") - 0.22, 3), round(at("anything") - 0.25, 3), "midnight"],
               [round(at("branding", 2) - 0.22, 3), round(at("so", 2) - 0.25, 3), "ivory"],
               [round(at("so", 2) - 0.25, 3), round(at("follow") - 0.2, 3), "blue"]],
        hook=dict(tag=0.25, brand=at("brand"), branding=at("branding"), diff=at("difference"), out=at("break") - 0.1),
        a=dict(h1=at("brand", 2), not_=at("physical"), emotional=at("emotional"), feeling=at("feeling"),
               reputation=at("reputation"), people=at("feeling", 3), satisfaction=at("satisfaction")),
        full2=dict(bubble=at("what", 2), payoff=at("that", 5)),
        b=dict(h1=at("branding", 2), items=[at("appearance"), at("show"), at("see"), at("recognize")]),
        c=dict(brand=at("brand", 8),
               emotional=at("emotional", 3), branding=at("branding", 4), physical=at("physical", 3)),
        outro=dict(card=at("follow"), tap=round(at("more") + 0.35, 3), following=round(at("more") + 0.5, 3)),
    )
    cues = []
    for s0, s1, _ in plan["split"]:
        cues.append((s0 + 0.25, "whoosh_cinematic", -17, dict(align="peak")))
    h, A, f2, B, C, o = plan["hook"], plan["a"], plan["full2"], plan["b"], plan["c"], plan["outro"]
    cues += [(h["tag"], "click_ui", -25), (h["brand"], "pop_bubble", -21), (h["branding"], "pop_bubble", -21),
             (h["diff"], "pop_hard", -20), (h["out"], "sweep_small", -24, dict(align="peak"))]
    cues += [(A["h1"], "pop_whoosh", -24), (A["not_"], "pop_long", -22), (A["not_"] + 0.35, "sweep_small", -22, dict(align="peak"))]
    for k in ("emotional", "feeling", "reputation", "people", "satisfaction"):
        cues += [(A[k], "pop_long", -22), (A[k] + 0.12, "game_coin", -25)]
    cues += [(f2["bubble"], "pop_bubble", -20), (f2["payoff"], "pop_hard", -19)]
    cues += [(B["h1"], "pop_whoosh", -24)] + [(t, "click_select", -22) for t in B["items"]]
    cues += [(t + 0.15, "game_coin", -25) for t in B["items"]]
    cues += [(C["brand"], "pop_hard", -20), (C["branding"], "pop_hard", -20), (C["physical"] + 0.2, "correct", -20)]
    cues += [(o["card"] - 0.05, "whoosh_air", -22, dict(align="peak", dur=1.2)), (o["tap"], "click_select", -18),
             (o["following"], "achievement_bubbly", -21, dict(dur=1.8))]
    cues.sort(key=lambda c: c[0])
    plan["sfx"] = [list(c[:3]) for c in cues]

    (PROJ / "assets").mkdir(parents=True, exist_ok=True)
    shutil.copy(CUT / "footage.mp4", PROJ / "assets" / "footage.mp4")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-sseof", "-0.1", "-i", str(CUT / "footage.mp4"), "-frames:v", "1",
                    str(PROJ / "assets" / "lastframe.jpg")], check=True)
    shutil.copytree(BASE / "_videos" / "design-mistakes" / "fonts", PROJ / "assets" / "fonts", dirs_exist_ok=True)
    for f in ("hyperframes.json", "meta.json"):
        src = BASE / "_setup" / "hf-smoke-test" / f
        if src.exists() and not (PROJ / f).exists():
            shutil.copy(src, PROJ / f)
    (PROJ / "plan.json").write_text(json.dumps(plan, indent=1))
    html = (ROOT / "index.tpl.html").read_text()
    html = html.replace("/*PLAN*/null", json.dumps(plan)).replace("__DURATION__", str(plan["duration"]))
    html = html.replace("__FOOT__", str(foot_end))
    html = html.replace("/*FONTS*/", (BASE / "_videos" / "design-mistakes" / "fonts" / "fonts.css").read_text())
    (PROJ / "index.html").write_text(html)
    bed = dict(path=BED, lufs=-30, fade_in=0.4, fade_out=1.4)
    mix, stats = build_mix(CUT / "voice.wav", cues, plan["duration"], SFX, bed=bed)
    sf.write(str(PROJ / "assets" / "mix.wav"), mix, SR, subtype="PCM_24")
    print(f"{len(caps)} captions, {len(cues)} SFX, {plan['duration']}s, splits {plan['split']}, mix {stats}")


if __name__ == "__main__":
    main()
