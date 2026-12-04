#!/usr/bin/env python3
"""Build a one-page recording sheet for a batch of series days.

For each day it pulls the hook (word for word), the board cue for every
middle part, the "Try this today" line and the sign-off from the reel
script guide in the day file. Print it A4 landscape and keep it next to
the whiteboard.

Run from anywhere:  python3 tools/build_recording_sheet.py 1 7
"""
import html
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DAY_DIR = ROOT / "series-1-brand-foundation"


def unquote(text):
    text = text.strip()
    if len(text) > 1 and text[0] == '"' and text[-1] == '"':
        return text[1:-1]
    return text


def read_day(n):
    md = (DAY_DIR / f"day-{n:02d}.md").read_text()
    title = re.search(r"^# Day \d+: (.+)$", md, re.M).group(1)
    date = re.search(r"^(\w{3} \d+ \w{3}) \d{4}", md, re.M).group(1)
    setup = re.search(r"\*\*Board before you start:\*\* (.+)", md)
    rows = []
    for line in md.split("## Reel", 1)[1].split("**Caption", 1)[0].splitlines():
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if len(cells) == 4 and cells[0] not in ("Part", "---"):
            rows.append(dict(part=cells[0], time=cells[1], say=cells[2], board=cells[3]))
    return dict(n=n, title=title, date=date,
                setup=setup.group(1) if setup else "", rows=rows)


def card(day):
    e = html.escape
    rows = day["rows"]
    hook = next(r for r in rows if r["part"] == "Hook")
    close = next((r for r in rows if r["part"] == "Try this today"), None)
    nxt = next((r for r in rows if r["part"] == "Next step"), None)
    middle = [r for r in rows if r not in (hook, close, nxt)]
    beats = "".join(
        f'<li><b>{e(r["part"])}</b>{" → " + e(r["board"]) if r["board"] else ""}</li>'
        for r in middle)
    out = [f'<article class="card"><header><span class="num">Day {day["n"]}</span>'
           f'<span class="date">{e(day["date"])}</span></header>',
           f'<h2>{e(day["title"])}</h2>',
           f'<p class="setup">Board: {e(day["setup"])}</p>',
           f'<p class="label">Hook, 3 s</p><p class="hook">{e(unquote(hook["say"]))}</p>',
           f'<ol class="beats">{beats}</ol>']
    if close:
        out.append(f'<p class="label">Try this today</p><p class="close">{e(unquote(close["say"]))}</p>')
    if nxt:
        out.append(f'<p class="next">{e(unquote(nxt["say"]))}</p>')
    out.append('<p class="tick">☐ Take 1 &nbsp; ☐ Take 2 &nbsp; ☐ Keeper</p></article>')
    return "".join(out)


TIPS = """<article class="card tips"><h2>Before you press record</h2>
<ol class="beats">
<li><b>Hook in 3 seconds.</b> If it runs long, cut words and go again.</li>
<li><b>Say it your way.</b> The sheet gives the points, not the script.</li>
<li><b>Draw as you talk.</b> The board notes show what to draw at each point.</li>
<li><b>End every reel the same:</b> "Try this today", then "Follow. Tomorrow, Day X".</li>
<li><b>Wipe the board</b> and write the new "DAY X / 21" before each take.</li>
</ol>
<p class="setup">Full guides, captions and posts: content-hub.html</p></article>"""


TEMPLATE = """<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Recording Sheet, Days {a} to {b}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Alan+Sans:wght@400;600;800&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet">
<style>
:root {{ --midnight:#0F111D; --navy:#171C2A; --royal:#0F45DA; --ember:#ED6C25; --sky:#CDE4FF; --ivory:#F6F2EA; --slate:#627182; --sand:#E9E2D4; }}
* {{ box-sizing:border-box; margin:0; }}
body {{ font-family:"Alan Sans", system-ui, -apple-system, "Segoe UI", sans-serif; color:var(--navy); background:var(--ivory); padding:16px; font-size:12.5px; line-height:1.35; }}
.top {{ display:flex; justify-content:space-between; align-items:baseline; margin-bottom:10px; }}
.top h1 {{ font-size:20px; font-weight:800; }}
.top span {{ font-family:"JetBrains Mono", ui-monospace, monospace; font-size:11px; color:var(--slate); }}
.grid {{ display:grid; grid-template-columns:repeat(auto-fill, minmax(250px, 1fr)); gap:10px; }}
.card {{ background:#fff; border:1px solid var(--sand); border-top:4px solid var(--royal); border-radius:8px; padding:10px 11px; display:flex; flex-direction:column; gap:4px; }}
.card header {{ display:flex; justify-content:space-between; font-family:"JetBrains Mono", ui-monospace, monospace; font-size:11px; }}
.num {{ color:var(--royal); font-weight:500; }}
.date {{ color:var(--slate); }}
.card h2 {{ font-size:14px; font-weight:800; line-height:1.2; }}
.setup {{ font-size:11px; color:var(--slate); }}
.label {{ font-family:"JetBrains Mono", ui-monospace, monospace; font-size:9.5px; text-transform:uppercase; letter-spacing:.06em; color:var(--ember); margin-top:3px; }}
.hook {{ font-weight:600; font-size:13px; background:var(--sky); border-radius:5px; padding:5px 7px; }}
.beats {{ padding-left:16px; font-size:11.5px; display:flex; flex-direction:column; gap:2px; }}
.close {{ font-size:11.5px; border-left:3px solid var(--ember); padding-left:7px; }}
.next {{ font-size:11px; color:var(--slate); font-style:italic; }}
.tick {{ margin-top:auto; padding-top:4px; font-size:11px; color:var(--slate); border-top:1px dashed var(--sand); }}
.tips {{ border-top-color:var(--ember); background:var(--navy); color:var(--ivory); }}
.tips .setup {{ color:var(--sky); margin-top:auto; }}
@page {{ size:A4 landscape; margin:7mm; }}
@media print {{
  body {{ background:#fff; padding:0; font-size:10px; }}
  .grid {{ grid-template-columns:repeat(4, 1fr); gap:5px; }}
  .card {{ padding:6px 7px; gap:2px; break-inside:avoid; }}
  .card h2 {{ font-size:11.5px; }}
  .hook {{ font-size:10.5px; padding:3px 5px; }}
  .beats, .close {{ font-size:9.3px; }}
  .setup, .next, .tick {{ font-size:8.8px; }}
  .top {{ margin-bottom:4px; }} .top h1 {{ font-size:15px; }}
  .tips {{ -webkit-print-color-adjust:exact; print-color-adjust:exact; }}
  .hook {{ -webkit-print-color-adjust:exact; print-color-adjust:exact; }}
}}
</style></head><body>
<div class="top"><h1>Recording sheet · Days {a} to {b}</h1><span>Brand Foundation · built from the day files</span></div>
<main class="grid">{cards}{tips}</main>
</body></html>
"""


def main():
    a, b = (int(x) for x in sys.argv[1:3]) if len(sys.argv) >= 3 else (1, 7)
    cards = "".join(card(read_day(n)) for n in range(a, b + 1))
    out = DAY_DIR / f"recording-sheet-days-{a:02d}-{b:02d}.html"
    out.write_text(TEMPLATE.format(a=a, b=b, cards=cards, tips=TIPS))
    print(f"Wrote {out}")


if __name__ == "__main__":
    main()
