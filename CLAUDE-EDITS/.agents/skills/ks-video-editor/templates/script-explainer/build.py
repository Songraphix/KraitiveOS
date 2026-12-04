#!/usr/bin/env python3
""""Your logo is not your brand" in the approved Family-A canvas style, KraitiveSon design system.

Usage: .venv/bin/python _videos/logo-not-brand/build.py   then   cd _videos/logo-not-brand/project && hyperframes render .
Real recorded SFX (Mixkit, _assets/sfx_real), Apple Loops music bed, Wikimedia Commons images (CC0 / public domain).
"""
import json
import shutil
import sys
from pathlib import Path

import soundfile as sf

ROOT = Path(__file__).resolve().parent
BASE = ROOT.parents[1]  # project root (videos live in <project>/_videos/<name>/)
SKILL = BASE / ".claude" / "skills" / "ks-video-editor"
sys.path.insert(0, str(SKILL / "scripts"))
from hfkit import SR, align_captions, build_mix  # noqa: E402

PROJ = ROOT / "project"
SFX = SKILL / "assets" / "sfx"
BED = SKILL / "assets" / "music" / "Dusty_Mirror_Layers_01.wav"  # Apple Loops (royalty-free), 99 BPM
F = 1 / 30

SCRIPT = """your logo is not your brand
most business owners get a logo and three colours and think they're done
anyone can get a logo now AI can make one in a minute
picture a Coca-Cola bottle with no label and no red
you still know it's Coca-Cola the shape tells you
cover your logo what still tells people it's you
follow for more brand strategy in plain English""".split()
SAYS = {"colours": "colors", "AI": "i", "Coca-Cola": "cocacola"}
ACCENT_CAPTIONS = ["brand", "done", "minute", "Coca-Cola", "shape", "you", "English"]

THEMES = {
    "midnight": dict(bg="#0F111D", grad=["#1B2133", "#0F111D"], blobs=["#0F45DA", "#0176FD", "#ED6C25"],
                     blob_a=[0.45, 0.28, 0.12], ink="#F6F2EA", accent="#ED6C25", cap="#F6F2EA",
                     tag_bg="#ED6C25", tag_fg="#0F111D", tag_sq="#0F111D"),
    "ivory": dict(bg="#F6F2EA", grad=["#FBF8F2", "#ECE5D8"], blobs=["#CDE4FF", "#E9E2D4", "#ED6C25"],
                  blob_a=[0.85, 0.9, 0.10], ink="#171C2A", accent="#ED6C25", cap="#171C2A",
                  tag_bg="#171C2A", tag_fg="#F6F2EA", tag_sq="#ED6C25"),
    "sky": dict(bg="#CDE4FF", grad=["#E6F1FF", "#C2DCFF"], blobs=["#FFFFFF", "#4A97FE", "#0F45DA"],
                blob_a=[0.85, 0.30, 0.10], ink="#0F45DA", accent="#171C2A", cap="#171C2A",
                tag_bg="#0F45DA", tag_fg="#FFFFFF", tag_sq="#ED6C25"),
    "blue": dict(bg="#0176FD", grad=["#0F45DA", "#0176FD"], blobs=["#4A97FE", "#CDE4FF", "#0F111D"],
                 blob_a=[0.65, 0.30, 0.25], ink="#FFFFFF", accent="#171C2A", cap="#FFFFFF",
                 tag_bg="#0F45DA", tag_fg="#FFFFFF", tag_sq="#ED6C25"),
    "orange": dict(bg="#ED6C25", grad=["#F27A36", "#E1601C"], blobs=["#FFB27A", "#ED6C25", "#171C2A"],
                   blob_a=[0.55, 0.4, 0.16], ink="#FFFFFF", accent="#171C2A", cap="#FFFFFF",
                   tag_bg="#171C2A", tag_fg="#FFFFFF", tag_sq="#ED6C25"),
}


def make_plan(caps, vo_end):
    def at(word, nth=1):
        return [t for t, w in caps if w == word][nth - 1]

    starts = [at("most"), at("anyone"), at("picture"), at("cover"), at("follow")]
    travels = [round(s - 0.22, 3) for s in starts]
    tag = lambda k: round(travels[k] + 0.44, 3)
    return dict(
        duration=round(vo_end + 2.0, 2), captions_end=round(vo_end + 0.3, 2),
        accent_captions=ACCENT_CAPTIONS, themes=THEMES,
        nodes=[[540, 960], [1600, 2160], [540, 3360], [1600, 4560], [540, 5760], [1600, 6960]],
        page_themes=["midnight", "ivory", "sky", "blue", "orange", "midnight"],
        travels=travels,
        hook=dict(tag=0.0, logo=at("logo"), l1=at("your"), l2=at("not"), strike=at("not") + 0.05),
        p1=dict(tag=tag(0), logo=at("logo", 2), swatches=[at("three"), at("colours") - 0.12, at("colours") + 0.12],
                eq=at("and", 2), branded=at("think"), bar=at("done") - 0.1, l1=at("think"), l2=at("done")),
        p2=dict(tag=tag(1), type_start=at("anyone"), l1=at("AI"), l2=at("minute"), grid=at("make"),
                timer=at("minute") - 0.2),
        p3=dict(tag=tag(2), photo=at("bottle"), l1=at("label"), l2=at("red"), known=at("still"),
                l3=at("shape") - 0.1, l4=at("tells", 1), patent=at("shape")),
        p4=dict(tag=tag(3), logo=round(travels[3] + 0.5, 3), cover=at("cover") + 0.25, l1=at("cover"),
                l2=at("what"), chips=[at("still", 2), at("tells", 2), at("people"), at("it's", 2)],
                xp=round(at("you", 3) + 0.25, 3)),
        p5=dict(follow=at("follow"), l1=at("brand", 2), l2=at("plain"), card=round(vo_end + 0.1, 3)),
    )


def sfx_cues(p):
    """Real recorded SFX. (t, name, peak dBFS pre-master[, {align, dur}]). Movement sounds peak-aligned."""
    c = [(t + 0.5, "whoosh_cinematic", -15, dict(align="peak")) for t in p["travels"]]
    h, p1, p2, p3, p4, p5 = (p[k] for k in ("hook", "p1", "p2", "p3", "p4", "p5"))
    c += [(h["tag"] + 0.02, "click_ui", -24), (h["logo"], "pop_long", -19),
          (h["strike"] + 0.12, "sweep_small", -19, dict(align="peak")), (h["l2"] + 0.3, "pop_whoosh", -25)]
    for k in ("p1", "p2", "p3", "p4"):
        c.append((p[k]["tag"], "click_ui", -25))
    c += [(p1["logo"], "pop_long", -20)] + [(t, "pop_bubble", -21) for t in p1["swatches"]]
    c += [(p1["branded"], "pop_hard", -21), (p1["bar"], "click_select", -24), (p1["bar"] + 0.45, "pop_whoosh", -24)]
    c += [(p2["type_start"], "typing", -27, dict(dur=0.9))]
    c += [(p2["grid"] + i * 2 * F, "pop_whoosh", -25) for i in range(9)] + [(p2["timer"] + 0.25, "game_coin", -20)]
    c += [(p3["photo"], "whoosh_air", -24, dict(align="peak", dur=1.4)),
          (p3["known"], "impact", -15, dict(dur=1.6)), (p3["known"] + 0.08, "correct", -19),
          (p3["patent"], "sweep_small", -21, dict(align="peak")), (p3["patent"] + 0.3, "pop_long", -22)]
    c += [(p4["logo"], "pop_long", -21), (p4["cover"], "pop_hard", -17)]
    c += [(t, "game_coin", -23) for t in p4["chips"]] + [(p4["xp"], "game_bonus", -18)]
    c += [(p5["follow"] + 0.3, "click_select", -20), (p5["card"], "achievement_bell", -20)]
    return sorted(c, key=lambda x: x[0])


def main():
    (PROJ / "assets").mkdir(parents=True, exist_ok=True)
    words = json.loads((ROOT / "build" / "words.json").read_text())["words"]
    vo_end = json.loads((ROOT / "build" / "sentences.json").read_text())[-1]["end"]
    caps = align_captions(SCRIPT, words, SAYS)
    plan = make_plan(caps, vo_end)
    plan["captions"] = caps
    cues = sfx_cues(plan)
    plan["sfx"] = [list(c[:3]) for c in cues]
    (PROJ / "plan.json").write_text(json.dumps(plan, indent=1))
    html = (ROOT / "index.tpl.html").read_text()
    html = html.replace("/*PLAN*/null", json.dumps(plan)).replace("__DURATION__", str(plan["duration"]))
    html = html.replace("/*FONTS*/", (SKILL / "assets" / "fonts" / "fonts.css").read_text())
    (PROJ / "index.html").write_text(html)
    shutil.copytree(SKILL / "assets" / "fonts", PROJ / "assets" / "fonts", dirs_exist_ok=True)
    shutil.copytree(ROOT / "images", PROJ / "assets" / "images", dirs_exist_ok=True)
    for f in ("hyperframes.json", "meta.json"):
        src = SKILL / "templates" / f
        if src.exists() and not (PROJ / f).exists():
            shutil.copy(src, PROJ / f)
    p3 = plan["p3"]
    bed = dict(path=BED, lufs=-29, fade_in=0.2, fade_out=1.2,
               duck=[(plan["travels"][2] + 0.2, p3["known"] - 0.02, -16)])  # break before the reveal
    mix, stats = build_mix(ROOT / "build" / "vo.wav", cues, plan["duration"], SFX, bed=bed)
    sf.write(str(PROJ / "assets" / "mix.wav"), mix, SR, subtype="PCM_24")
    print(f"{len(caps)} captions, {len(cues)} SFX, {plan['duration']}s, travels {plan['travels']}, mix {stats}")


if __name__ == "__main__":
    main()
