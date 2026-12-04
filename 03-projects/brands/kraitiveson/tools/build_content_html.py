#!/usr/bin/env python3
"""Build content-hub.html from the content calendar and the series day files.

The markdown files stay the source. This turns them into one web page Joseph
can open anywhere, with copy buttons on every post, caption and slide.

Run from anywhere:  python3 tools/build_content_html.py
"""
import html
import re
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CALENDAR = ROOT / "content-calendar.md"
DAY_DIRS = [ROOT / "series-1-brand-foundation"]
OUT = ROOT / "content-hub.html"


# ---------- inline ----------

def inline(text):
    t = html.escape(text, quote=False)
    t = re.sub(r"`([^`]+)`", r"<code>\1</code>", t)
    t = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", t)
    t = re.sub(r"(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])", r"<em>\1</em>", t)

    def link(m):
        label, href = m.group(1), m.group(2)
        day = re.search(r"day-(\d+)\.md", href)
        if day:
            return f'<a href="#day-{day.group(1)}">{label}</a>'
        if href.startswith("http"):
            return f'<a href="{href}" target="_blank" rel="noopener">{label}</a>'
        return label
    return re.sub(r"\[([^\]]+)\]\(([^)]+)\)", link, t)


def copy_box(label, text):
    words = len(text.split())
    return (
        '<div class="copybox">'
        f'<div class="copybox-head"><span class="label">{inline(label)}</span>'
        f'<span class="meta">{words} words</span>'
        '<button class="copy" type="button">Copy</button></div>'
        f'<pre class="copytext">{html.escape(text.rstrip())}</pre></div>'
    )


# ---------- tables ----------

def split_row(line):
    return [c.strip() for c in line.strip().strip("|").split("|")]


def render_table(rows):
    header, body = rows[0], rows[2:] if len(rows) > 1 and set(rows[1].replace("|", "").strip()) <= set("-: ") else rows[1:]
    head = split_row(header)
    cells = [split_row(r) for r in body]
    lower = [h.lower() for h in head]

    if "slide text" in lower:
        i = lower.index("slide text")
        cards = "".join(
            f'<div class="slide"><span class="num">{html.escape(c[0])}</span>'
            f'<p>{inline(c[i])}</p><button class="copy small" type="button" data-text="{html.escape(c[i])}">Copy</button></div>'
            for c in cells
        )
        all_text = "\n\n".join(f"Slide {c[0]}: {c[i]}" for c in cells)
        return (f'<div class="slides-bar"><button class="copy" type="button" data-text="{html.escape(all_text)}">Copy all slides</button></div>'
                f'<div class="slides">{cards}</div>')

    if lower[:2] == ["part", "time"]:
        steps = ""
        for c in cells:
            c += [""] * (len(head) - len(c))
            board = f'<div class="board"><span>Board</span>{inline(c[3])}</div>' if c[3] else ""
            steps += (f'<div class="step"><div class="step-head"><strong>{inline(c[0])}</strong>'
                      f'<span class="time">{inline(c[1])}</span></div>'
                      f'<p class="say">{inline(c[2])}</p>{board}</div>')
        return f'<div class="steps">{steps}</div>'

    th = "".join(f"<th>{inline(h)}</th>" for h in head)
    trs = ""
    for c in cells:
        c += [""] * (len(head) - len(c))
        tds = ""
        for h, v in zip(lower, c):
            cell = inline(v)
            if h == "c" and v == "C":
                cell = '<span class="chip carousel">Carousel</span>'
            elif h == "draft" and v:
                kind = "done" if v.startswith("Approved") else "ok"
                cell = f'<span class="chip {kind}">{cell}</span>'
            elif h == "day" and v.isdigit():
                cell = f'<a class="daylink" href="#day-{int(v):02d}">{v}</a>' if int(v) in DAYS_WITH_FILES else v
            tds += f'<td data-col="{html.escape(h)}">{cell}</td>'
        trs += f"<tr>{tds}</tr>"
    return f'<div class="tablewrap"><table><thead><tr>{th}</tr></thead><tbody>{trs}</tbody></table></div>'


# ---------- blocks ----------

def render(md):
    lines = md.split("\n")
    out, i, h2 = [], 0, ""
    pending_label = None
    while i < len(lines):
        line = lines[i]
        s = line.strip()
        if not s:
            i += 1
            continue
        if s.startswith("```"):
            j = i + 1
            while j < len(lines) and not lines[j].strip().startswith("```"):
                j += 1
            text = "\n".join(lines[i + 1:j])
            out.append(copy_box(pending_label or h2 or "Copy", text))
            pending_label = None
            i = j + 1
            continue
        pending_label = None
        if s.startswith("#"):
            level = len(s) - len(s.lstrip("#"))
            title = s[level:].strip()
            if level == 1:
                i += 1
                continue  # the section header is built separately
            if level == 2:
                h2 = title
            out.append(f"<h{level}>{inline(title)}</h{level}>")
            i += 1
            continue
        if s.startswith("|"):
            j = i
            while j < len(lines) and lines[j].strip().startswith("|"):
                j += 1
            out.append(render_table([l.strip() for l in lines[i:j]]))
            i = j
            continue
        if re.match(r"^(- |\d+\. )", s):
            ordered = bool(re.match(r"^\d+\. ", s))
            items = []
            while i < len(lines) and re.match(r"^(- |\d+\. |- \[[ x]\] )", lines[i].strip()):
                item = re.sub(r"^(- |\d+\. )", "", lines[i].strip())
                box = re.match(r"^\[([ x])\] ", item)
                if box:
                    mark = "✓" if box.group(1) == "x" else ""
                    item = f'<span class="tick">{mark}</span>' + inline(item[4:])
                else:
                    item = inline(item)
                items.append(f"<li>{item}</li>")
                i += 1
            tag = "ol" if ordered else "ul"
            out.append(f"<{tag}>{''.join(items)}</{tag}>")
            continue
        # paragraph
        j = i
        para = []
        while j < len(lines) and lines[j].strip() and not re.match(r"^(#|\||```|- |\d+\. )", lines[j].strip()):
            para.append(lines[j].strip())
            j += 1
        text = " ".join(para)
        if re.fullmatch(r"\*\*[^*]+\*\*:?", text) and j < len(lines):
            # a bold-only line labels the copy box that follows
            k = j
            while k < len(lines) and not lines[k].strip():
                k += 1
            if k < len(lines) and lines[k].strip().startswith("```"):
                pending_label = text.strip("*: ").rstrip(":*")
                i = j
                continue
        cls = ' class="meta-line"' if re.match(r"^(Type:|Version|Tue|Wed|Thu|Fri|Sat|Sun|Mon) ", text) else ""
        out.append(f"<p{cls}>{inline(text)}</p>")
        i = j
    return "\n".join(out)


# ---------- sections ----------

def day_files():
    files = []
    for d in DAY_DIRS:
        files += sorted(d.glob("day-*.md"))
    return files


DAYS_WITH_FILES = {int(re.search(r"day-(\d+)", f.stem).group(1)) for f in day_files()}


def section(sid, md, nav_label):
    title = re.search(r"^# (.+)$", md, re.M).group(1)
    status = re.search(r"Status: ([^\n·]+)", md)
    label = status.group(1).strip() if status else ""
    kind = "done" if label.lower().startswith("approved") else "status"
    chip = f'<span class="chip {kind}">{html.escape(label)}</span>' if status else ""
    body = render(md)
    return (f'<section id="{sid}" data-nav="{html.escape(nav_label)}">'
            f'<header class="sec-head"><h1>{inline(title)}</h1>{chip}</header>{body}</section>')


def main():
    sections = [section("calendar", CALENDAR.read_text(), "Calendar")]
    nav = ['<a href="#calendar">Calendar</a>']
    for f in day_files():
        md = f.read_text()
        n = re.search(r"day-(\d+)", f.stem).group(1)
        title = re.search(r"^# (.+)$", md, re.M).group(1)
        short = title.split(":", 1)[1].strip() if ":" in title else title
        sections.append(section(f"day-{n}", md, title))
        nav.append(f'<a href="#day-{n}"><span class="navday">Day {int(n)}</span>{html.escape(short)}</a>')

    page = TEMPLATE.replace("{{NAV}}", "\n".join(nav)) \
                   .replace("{{SECTIONS}}", "\n".join(sections)) \
                   .replace("{{BUILT}}", date.today().strftime("%d %b %Y"))
    OUT.write_text(page)
    print(f"Wrote {OUT} ({len(sections)} sections)")


TEMPLATE = r"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>KraitiveSon Content</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Alan+Sans:wght@400;600;700&family=Instrument+Serif:ital@1&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
<style>
:root {
  --midnight:#0F111D; --navy:#171C2A; --royal:#0F45DA; --electric:#0176FD; --ember:#ED6C25;
  --sky:#CDE4FF; --ivory:#F6F2EA; --slate:#627182; --sand:#E9E2D4; --mist:#E6F1FF;
  --bg:var(--ivory); --surface:#fff; --text:var(--midnight); --muted:var(--slate); --line:var(--sand);
  --accent:var(--royal); --code-bg:#FBF9F5;
  --sans:"Alan Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
  --serif:"Instrument Serif", Georgia, serif;
  --mono:"JetBrains Mono", ui-monospace, Menlo, monospace;
}
@media (prefers-color-scheme: dark) {
  :root { --bg:var(--midnight); --surface:var(--navy); --text:#EEF0F5; --muted:#8D9AAB; --line:#262C3D; --accent:#4A97FE; --code-bg:#12172A; }
}
* { box-sizing:border-box; }
html, body { margin:0; background:var(--bg); color:var(--text); font-family:var(--sans); font-size:16px; line-height:1.55; }
a { color:var(--accent); }
.layout { display:grid; grid-template-columns:260px 1fr; min-height:100vh; }
nav { position:sticky; top:0; height:100vh; overflow-y:auto; padding:28px 18px; border-right:1px solid var(--line); background:var(--surface); }
.brand { font-family:var(--mono); font-size:12px; letter-spacing:.08em; text-transform:uppercase; color:var(--muted); margin-bottom:4px; }
.brand-title { font-family:var(--serif); font-style:italic; font-size:28px; color:var(--ember); margin:0 0 22px; line-height:1.1; }
nav a { display:block; padding:9px 12px; border-radius:8px; color:var(--text); text-decoration:none; font-size:14.5px; margin-bottom:2px; }
nav a:hover { background:var(--mist); }
@media (prefers-color-scheme: dark) { nav a:hover { background:#262C3D; } }
nav a.active { background:var(--accent); color:#fff; }
.navday { display:block; font-family:var(--mono); font-size:11px; opacity:.7; }
.built { font-family:var(--mono); font-size:11px; color:var(--muted); margin-top:20px; }
main { padding:40px 48px 80px; max-width:1040px; width:100%; }
section { display:none; }
section.show { display:block; }
.sec-head { display:flex; flex-wrap:wrap; align-items:center; gap:12px; margin-bottom:8px; }
h1 { font-size:34px; line-height:1.15; margin:0; letter-spacing:-.01em; }
h2 { font-size:22px; margin:40px 0 12px; padding-top:20px; border-top:1px solid var(--line); }
h3 { font-size:17px; margin:28px 0 10px; }
p.meta-line { font-family:var(--mono); font-size:13px; color:var(--muted); }
code { font-family:var(--mono); font-size:.88em; background:var(--code-bg); padding:1px 5px; border-radius:4px; }
.chip { display:inline-block; font-family:var(--mono); font-size:11.5px; padding:3px 9px; border-radius:999px; white-space:nowrap; }
.chip.status { background:var(--ember); color:#fff; }
.chip.carousel { background:var(--sky); color:var(--royal); }
.chip.ok { background:#DDF3E4; color:#1D6B3A; }
.chip.done { background:#1D6B3A; color:#fff; }
.tablewrap { overflow-x:auto; margin:12px 0 20px; border:1px solid var(--line); border-radius:12px; background:var(--surface); }
table { border-collapse:collapse; width:100%; font-size:14.5px; }
th { text-align:left; font-family:var(--mono); font-size:11.5px; text-transform:uppercase; letter-spacing:.05em; color:var(--muted); padding:10px 12px; border-bottom:1px solid var(--line); }
td { padding:10px 12px; border-bottom:1px solid var(--line); vertical-align:top; }
tr:last-child td { border-bottom:none; }
td[data-col="date"] { white-space:nowrap; font-family:var(--mono); font-size:13px; }
.daylink { display:inline-block; min-width:28px; text-align:center; background:var(--accent); color:#fff; border-radius:6px; padding:1px 6px; text-decoration:none; font-weight:600; }
ul, ol { padding-left:22px; }
li { margin:5px 0; }
.tick { display:inline-block; width:16px; height:16px; border:1.5px solid var(--muted); border-radius:4px; margin-right:8px; vertical-align:-3px; text-align:center; font-size:11px; line-height:13px; }
/* copy boxes */
.copybox { border:1px solid var(--line); border-radius:12px; background:var(--surface); margin:14px 0 22px; overflow:hidden; }
.copybox-head { display:flex; align-items:center; gap:10px; padding:10px 14px; border-bottom:1px solid var(--line); background:var(--code-bg); }
.copybox-head .label { font-weight:600; font-size:14px; flex:1; }
.copybox-head .meta { font-family:var(--mono); font-size:11.5px; color:var(--muted); }
pre.copytext { margin:0; padding:18px 20px; white-space:pre-wrap; word-wrap:break-word; font-family:var(--sans); font-size:15.5px; line-height:1.6; }
button.copy { font-family:var(--mono); font-size:12px; border:none; background:var(--accent); color:#fff; padding:6px 12px; border-radius:7px; cursor:pointer; }
button.copy:hover { filter:brightness(1.1); }
button.copy.done { background:#1D6B3A; }
button.copy.small { padding:4px 9px; font-size:11px; }
/* reel steps */
.steps { display:grid; gap:10px; margin:14px 0 20px; }
.step { background:var(--surface); border:1px solid var(--line); border-left:4px solid var(--ember); border-radius:10px; padding:14px 16px; }
.step-head { display:flex; justify-content:space-between; gap:10px; margin-bottom:6px; }
.time { font-family:var(--mono); font-size:12px; color:var(--muted); white-space:nowrap; }
.say { margin:0 0 8px; font-size:15.5px; }
.board { font-size:14px; color:var(--muted); background:var(--code-bg); border-radius:7px; padding:7px 10px; }
.board span { font-family:var(--mono); font-size:10.5px; text-transform:uppercase; letter-spacing:.06em; margin-right:8px; color:var(--ember); }
/* carousel */
.slides-bar { margin:10px 0; }
.slides { display:grid; grid-template-columns:repeat(auto-fill, minmax(190px, 1fr)); gap:12px; margin-bottom:22px; }
.slide { position:relative; aspect-ratio:4/5; background:var(--navy); color:var(--ivory); border-radius:12px; padding:18px 16px 44px; display:flex; flex-direction:column; justify-content:center; }
.slide:first-child { background:var(--royal); }
.slide p { margin:0; font-size:15px; line-height:1.4; }
.slide .num { position:absolute; top:12px; left:14px; font-family:var(--mono); font-size:11px; color:var(--ember); }
.slide button { position:absolute; bottom:12px; right:12px; background:rgba(255,255,255,.14); }
.slide strong { color:var(--sky); }
/* mobile */
@media (max-width: 820px) {
  .layout { grid-template-columns:1fr; }
  nav { position:sticky; top:0; z-index:5; height:auto; display:flex; gap:6px; overflow-x:auto; padding:10px 16px; border-right:none; border-bottom:1px solid var(--line); }
  .brand, .brand-title, .built { display:none; }
  nav a { white-space:nowrap; margin:0; }
  .navday { display:inline; margin-right:6px; }
  main { padding:24px 16px 60px; }
  h1 { font-size:27px; }
}
@media print { nav { display:none; } .layout { display:block; } section { display:block !important; page-break-after:always; } button { display:none; } }
</style>
</head>
<body>
<div class="layout">
<nav>
<div class="brand">KraitiveSon</div>
<p class="brand-title">Content</p>
{{NAV}}
<div class="built">Built {{BUILT}}</div>
</nav>
<main>
{{SECTIONS}}
</main>
</div>
<script>
function show(id) {
  id = id || (location.hash || "#calendar").slice(1);
  const target = document.getElementById(id) ? id : "calendar";
  document.querySelectorAll("section").forEach(s => s.classList.toggle("show", s.id === target));
  document.querySelectorAll("nav a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + target));
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", () => show());
window.addEventListener("popstate", () => show());
// Switch sections on click too, so it works where the hash can't change
document.addEventListener("click", e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  e.preventDefault();
  const id = a.getAttribute("href").slice(1);
  try { history.pushState(null, "", "#" + id); } catch (err) {}
  show(id);
});
show();

function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
  const ta = document.createElement("textarea");
  ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
  document.body.appendChild(ta); ta.select();
  try { document.execCommand("copy"); } finally { document.body.removeChild(ta); }
  return Promise.resolve();
}
document.addEventListener("click", e => {
  const b = e.target.closest("button.copy");
  if (!b) return;
  const text = b.dataset.text ?? b.closest(".copybox").querySelector(".copytext").innerText;
  copyText(text).then(() => {
    const old = b.textContent;
    b.textContent = "Copied"; b.classList.add("done");
    setTimeout(() => { b.textContent = old; b.classList.remove("done"); }, 1400);
  });
});
</script>
</body>
</html>
"""

if __name__ == "__main__":
    main()
