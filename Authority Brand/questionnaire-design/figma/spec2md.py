"""Writes the master-text markdown for a template from its Figma spec (docs/<CODE>.json or canvases/<CODE>.json).
Usage: spec2md.py CODE OUTPUT.md"""
import json, sys
from pathlib import Path
H = Path(__file__).parent
code, out = sys.argv[1], sys.argv[2]
p = H / "docs" / f"{code}.json"
if not p.exists(): p = H / "canvases" / f"{code}.json"
s = json.load(open(p)); L = []
def items_md(it):
    t = it.get("t")
    if t in ("box",):
        L.append(f"**{it['label']}**" + (f": {it['prompt']}" if it.get("prompt") else ""))
        if it.get("ex"): L.append(f"  - Example: {it['ex']}")
        for k in ("rows", "checks", "chips"):
            if it.get(k): L.append("  - " + " · ".join(it[k]))
        if it.get("cards"): L.append("  - " + " · ".join(f"{a} ({b})" for a, b in it["cards"]))
        if it.get("big"): L.append(f"  - {it['big']}")
    elif t == "table":
        L.append("| " + " | ".join(it["cols"]) + " |"); L.append("|" + "---|" * len(it["cols"]))
        rows = it.get("rows")
        if isinstance(rows, list): body = [[str(c) for c in r] for r in rows]
        else: body = [[r] + [""] * (len(it["cols"]) - 1) for r in (it.get("rowLabels") or [""] * (rows or 0))]
        for r in body: L.append("| " + " | ".join(r) + " |")
    elif t == "sec":
        L.append(f"### {it['code']} · {it['title']}" + (f" · *{it['sub']}*" if it.get("sub") else ""))
        if it.get("intro"): L.append(it["intro"])
    elif t == "q": L.append(f"**{it['n']} · {it['title']}**: {it.get('hint','')}")
    elif t == "field": L.append(f"**{it['label']}**" + (f": {it['ph']}" if it.get("ph", "").strip() else ""))
    elif t == "fields":
        for f in it["items"]: items_md({"t": "field", **f})
    elif t in ("text", "h", "eyebrow"): L.append(("#### " if t != "text" else "") + it["text"])
    elif t == "tip": lab = it.get("label") or "Strategist's Tip"; L.append(f"> **{lab}:** {it['text']}")
    elif t == "checks": L.extend("- [ ] " + (c if isinstance(c, str) else " · ".join(x for x in c if x)) for c in it["items"])
    elif t == "cards": L.extend(f"- **{c.get('title','')}**: {c.get('text','')}" for c in it["items"])
    elif t == "profile": L.append("*Joseph's photo card: Your strategist · Joseph Digba · Authority Brand Strategist, KraitiveSon*")
if "items" in s:
    L += [f"# {s['code']} · {s['name']} (canvas)", "", f"A3 landscape strategy canvas. Figma page: {s.get('figmaPage','04 Canvases')}.", "", f"**Subtitle:** {s['sub']}", "", f"**Instruction:** {s['instruction']}", ""]
    for it in s["items"]: items_md(it); L.append("")
else:
    L += [f"# {s['code']} · {s['title']}", "", f"A4 template. Figma page: {s['figmaPage']}.", ""]
    for i, pg in enumerate(s["pages"], 1):
        L += [f"## Page {i:02d} · {pg['name']}", ""]
        if pg.get("cover"): L += [f"Cover: {pg['eyebrow']} · {pg['title']} {pg.get('accent','')} · {pg['sub']}", ""]; continue
        for b in pg["blocks"]: items_md(b); L.append("")
L.append("*Generated from the Figma spec by `questionnaire-design/figma/spec2md.py`. Edit the spec, then regenerate.*")
Path(out).write_text("\n".join(L)); print(out)
