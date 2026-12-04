#!/usr/bin/env python3
""""3 Design Mistakes" in the approved Family-A canvas style, skinned with the KraitiveSon design system.

Usage: .venv/bin/python _videos/design-mistakes/build.py   then   cd _videos/design-mistakes/project && hyperframes render .
Every visual and sound event is anchored to a spoken word (Whisper on build/vo.wav), so a new voice re-times it.
"""
import json
import shutil
import sys
from pathlib import Path

import soundfile as sf

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT.parents[1] / "_tools"))
from hfkit import SR, align_captions, build_mix  # noqa: E402

PROJ = ROOT / "project"
SFX = ROOT.parents[1] / "_assets" / "sfx"
F = 1 / 30

# Caption copy: one word per state, lowercase as spoken, proper nouns capitalised, no punctuation.
SCRIPT = """most Ghanaian businesses look good but still struggle to get customers
here are three design mistakes that could be costing you sales
mistake number one inconsistent branding
different colours different fonts and different styles on every post
it makes your business look unprofessional and difficult to recognize
mistake number two crowded designs
too much text too many elements and no clear focus
people get confused and scroll past your content
mistake number three no clear call to action
a beautiful flyer is not enough
tell people what to do next
should they call order book or send you a message
here is the fix
keep your branding consistent your designs clean and your message clear
most importantly guide your audience toward the next step
if you want a brand that looks professional and helps your business grow let's work together
follow for more practical branding tips
my name is KraitiveSon the brand strategist
see you in the next one""".split()
SAYS = {"KraitiveSon": "creativesun", "colours": "colors"}
ACCENT_CAPTIONS = ["customers", "sales", "fix", "together", "KraitiveSon"]

# Design-system themes (user's palette): background, headline, accent serif, caption, tag colours.
THEMES = {
    "midnight": dict(bg="#0F111D", ink="#F6F2EA", accent="#ED6C25", cap="#F6F2EA", tag_bg="#ED6C25",
                     tag_fg="#0F111D", tag_sq="#0F111D"),
    "ivory": dict(bg="#F6F2EA", ink="#171C2A", accent="#ED6C25", cap="#171C2A", tag_bg="#171C2A",
                  tag_fg="#F6F2EA", tag_sq="#ED6C25"),
    "blue": dict(bg="#0176FD", ink="#FFFFFF", accent="#171C2A", cap="#FFFFFF", tag_bg="#0F45DA",
                 tag_fg="#FFFFFF", tag_sq="#ED6C25"),
    "orange": dict(bg="#ED6C25", ink="#FFFFFF", accent="#171C2A", cap="#FFFFFF", tag_bg="#171C2A",
                   tag_fg="#FFFFFF", tag_sq="#ED6C25"),
}


def make_plan(caps, vo_end):
    def at(word, nth=1):
        return [t for t, w in caps if w == word][nth - 1]

    starts = [at("mistake", 1), at("mistake", 2), at("mistake", 3), at("here", 2), at("if"), at("follow")]
    travels = [round(s - 0.22, 3) for s in starts]  # transition leads the clause by ~220 ms
    tag = lambda k: round(travels[k] + 0.44, 3)
    return dict(
        duration=round(vo_end + 0.45, 2), captions_end=round(vo_end + 0.25, 2),
        accent_captions=ACCENT_CAPTIONS, themes=THEMES,
        # page centres on the canvas; zig-zag so neighbours never bleed into frame
        nodes=[[540, 960], [1600, 2160], [540, 3360], [1600, 4560], [540, 5760], [1600, 6960], [540, 8160]],
        page_themes=["midnight", "ivory", "ivory", "ivory", "blue", "orange", "midnight"],
        badges=[None, "01", "02", "03", None, None, None],
        travels=travels,
        hook=dict(tag=0.0, l1=at("look"), l2=at("struggle"), out=round(at("here") - 0.14, 3), three=at("three"),
                  design=at("design"), sales=at("costing")),
        m1=dict(tag=tag(0), l1=at("inconsistent"), l2=at("branding", 1),
                cards=[at("colours"), at("fonts"), at("styles")], wobble=at("unprofessional"),
                chips=[at("unprofessional") + 0.1, at("recognize")]),
        m2=dict(tag=tag(1), l1=at("crowded"), l2=at("designs", 1), flyer=round(at("too") - 0.12, 3),
                lines=at("text"), stickers=at("elements"), shake=at("focus"), qs=at("confused"),
                swipe=at("scroll")),
        m3=dict(tag=tag(2), l1=at("no", 2), l2=at("call", 1), flyer=at("beautiful"), dim=at("enough"),
                buttons=[at("call", 2), at("order"), at("book"), at("message")]),
        fix=dict(tag=tag(3), l1=at("here", 2), l2=at("fix"),
                 rows=[at("consistent"), at("clean"), at("clear", 3)], button=at("next", 2)),
        cta=dict(l1=at("professional"), l2=at("grow"), out=round(at("let's") - 0.14, 3), l3=at("let's"),
                 l4=at("together"), button=round(at("together") + 0.3, 3)),
        outro=dict(follow=at("follow"), l1=at("practical"), l2=at("tips") - 0.3, card=at("my"),
                   name=at("KraitiveSon"), role=at("brand", 2)),
    )


def sfx_cues(p):
    """(time, sfx, peak dBFS pre-master) per EDITING_STYLE_GUIDE.md §7.4: hits frame-locked, movement leads."""
    c = [(t + 0.10, "travel", -13) for t in p["travels"]]
    h, m1, m2, m3, fx, ct, o = (p[k] for k in ("hook", "m1", "m2", "m3", "fix", "cta", "outro"))
    c += [(h["tag"] + 0.03, "tick", -26), (h["l2"], "shimmer", -25), (h["out"] - 0.05, "whoosh_short", -25),
          (h["three"], "boom", -12), (h["sales"], "shimmer", -25)]
    for k in ("m1", "m2", "m3", "fix"):
        c.append((p[k]["tag"], "tick", -26))
    c += [(t, "pop", -19) for t in m1["cards"]]
    c += [(m1["wobble"] - 0.06, "whoosh_short", -24)] + [(t, "pop", -21) for t in m1["chips"]]
    c += [(m2["flyer"], "pop", -20)] + [(m2["lines"] + i * 2 * F, "key", -30) for i in range(9)]
    c += [(m2["stickers"] + i * 3 * F, "pop", -24) for i in range(6)]
    c += [(m2["shake"], "tick", -22)] + [(m2["qs"] + i * 3 * F, "pop", -24) for i in range(3)]
    c += [(m2["swipe"] - 0.08, "whoosh", -16)]
    c += [(m3["flyer"], "pop", -20)] + [(t, "pop", -19) for t in m3["buttons"]]
    c += [(fx["l2"], "shimmer", -24)] + [(t + 0.1, "tick", -21) for t in fx["rows"]]
    c += [(fx["button"], "pop", -19), (fx["button"] + 0.03, "chime", -20)]
    c += [(ct["l2"], "shimmer", -25), (ct["out"] - 0.05, "whoosh_short", -25), (ct["l4"], "boom", -12),
          (ct["button"], "pop", -20)]
    c += [(o["follow"], "pop", -20), (o["follow"] + 0.35, "tick", -22), (o["card"], "pop", -20),
          (o["role"], "chime", -23)]
    return sorted(c)


def main():
    (PROJ / "assets").mkdir(parents=True, exist_ok=True)
    words = json.loads((ROOT / "build" / "words.json").read_text())["words"]
    vo_end = json.loads((ROOT / "build" / "sentences.json").read_text())[-1]["end"]
    caps = align_captions(SCRIPT, words, SAYS)
    plan = make_plan(caps, vo_end)
    plan["captions"] = caps
    cues = sfx_cues(plan)
    plan["sfx"] = cues
    (PROJ / "plan.json").write_text(json.dumps(plan, indent=1))
    html = (ROOT / "index.tpl.html").read_text()
    html = html.replace("/*PLAN*/null", json.dumps(plan)).replace("__DURATION__", str(plan["duration"]))
    html = html.replace("/*FONTS*/", (ROOT / "fonts" / "fonts.css").read_text())
    (PROJ / "index.html").write_text(html)
    shutil.copytree(ROOT / "fonts", PROJ / "assets" / "fonts", dirs_exist_ok=True)
    for f in ("hyperframes.json", "meta.json"):
        src = ROOT.parents[1] / "_setup" / "hf-smoke-test" / f
        if src.exists() and not (PROJ / f).exists():
            shutil.copy(src, PROJ / f)
    mix, stats = build_mix(ROOT / "build" / "vo.wav", cues, plan["duration"], SFX)
    sf.write(str(PROJ / "assets" / "mix.wav"), mix, SR, subtype="PCM_24")
    print(f"{len(caps)} captions, {len(cues)} SFX cues, {plan['duration']}s, travels {plan['travels']}, mix {stats}")


if __name__ == "__main__":
    main()
