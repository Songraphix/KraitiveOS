"""
Turn the guide and the twin's .md files into easy-to-read HTML pages.

Run from the Digital_Twin folder after you edit any .md file:
    uv run --with markdown python build_html.py
Then open html/index.html in your browser.
"""

import html
import re
from pathlib import Path

import markdown

ROOT = Path(__file__).parent
OUT = ROOT / "html"

# (source file, output page, title in the menu, short description)
PAGES = [
    ("GUIDE.md", "guide.html", "Build & ship guide", "Every step from your laptop to the web, WhatsApp and Telegram, for free."),
    ("CHAT-APPS.md", "chat-apps.html", "WhatsApp (Meta) & Telegram", "Connect your twin without Twilio: Meta Cloud API and a Telegram bot."),
    ("my-twin/persona.md", "persona.html", "persona.md", "Who your twin is, how it talks and what it refuses."),
    ("my-twin/knowledge/about-me.md", "about-me.html", "knowledge/about-me.md", "Your story: childhood, Accra, design, Konnected Minds, faith."),
    ("my-twin/knowledge/my-work.md", "my-work.html", "knowledge/my-work.md", "What you do, who you help, services, how you work, contact."),
    ("my-twin/knowledge/opinions.md", "opinions.html", "knowledge/opinions.md", "Your beliefs about brand, strategy, design and growth."),
    ("my-twin/knowledge/faq.md", "faq.html", "knowledge/faq.md", "Ready answers to the questions people ask most."),
    ("my-twin/README.md", "readme.html", "README.md", "The front page of your GitHub repo."),
]

CSS = """
:root{--bg:#faf9f6;--panel:#fff;--ink:#1d1d1b;--muted:#6b6860;--line:#e6e2d9;--accent:#c2410c;
--accent-soft:#fff1e8;--code:#f3f1ec;--ok:#15803d;--sidebar:260px}
@media (prefers-color-scheme:dark){:root{--bg:#141412;--panel:#1c1c1a;--ink:#ecebe6;--muted:#a19e95;
--line:#2f2e2a;--accent:#fb923c;--accent-soft:#2a1d12;--code:#25241f;--ok:#4ade80}}
*{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:24px}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.65 -apple-system,BlinkMacSystemFont,"Segoe UI",Inter,sans-serif}
a{color:var(--accent)}
.layout{display:grid;grid-template-columns:var(--sidebar) minmax(0,1fr);min-height:100vh}
nav.side{position:sticky;top:0;height:100vh;overflow:auto;padding:28px 20px;border-right:1px solid var(--line);background:var(--panel)}
nav.side .brand{font-weight:700;font-size:15px;letter-spacing:.02em;margin-bottom:4px}
nav.side .sub{color:var(--muted);font-size:13px;margin-bottom:22px}
nav.side h4{font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:var(--muted);margin:22px 0 8px}
nav.side a{display:block;text-decoration:none;color:var(--ink);font-size:14px;padding:6px 10px;border-radius:8px;line-height:1.35}
nav.side a:hover{background:var(--code)}
nav.side a.on{background:var(--accent-soft);color:var(--accent);font-weight:600}
nav.side .toc a{font-size:13px;color:var(--muted);padding:4px 10px}
nav.side .toc a.done::after{content:" ✓";color:var(--ok)}
main{padding:48px clamp(20px,5vw,72px) 120px;max-width:860px}
.progress{position:sticky;top:0;z-index:5;background:var(--bg);padding:10px 0 12px;margin:-48px 0 24px;border-bottom:1px solid var(--line);font-size:13px;color:var(--muted);display:flex;gap:12px;align-items:center}
.bar{flex:1;height:6px;background:var(--line);border-radius:99px;overflow:hidden}
.bar i{display:block;height:100%;width:0;background:var(--ok);transition:width .3s}
h1{font-size:clamp(30px,4vw,40px);line-height:1.15;letter-spacing:-.02em;margin:8px 0 12px}
h2{font-size:24px;letter-spacing:-.01em;margin:56px 0 12px;padding-top:8px;display:flex;align-items:center;gap:12px}
h3{font-size:19px;margin:32px 0 8px}
h2 .check{margin-left:auto;font:600 13px/1 inherit;color:var(--muted);display:flex;gap:6px;align-items:center;cursor:pointer;user-select:none;white-space:nowrap}
h2 .check input{width:18px;height:18px;accent-color:var(--ok);cursor:pointer}
h2.is-done{color:var(--muted)}
hr{border:0;border-top:1px solid var(--line);margin:40px 0}
p,li{max-width:70ch}
code{font:14px/1.5 ui-monospace,SFMono-Regular,Menlo,monospace;background:var(--code);padding:2px 6px;border-radius:6px}
pre{position:relative;background:var(--code);border:1px solid var(--line);border-radius:12px;padding:16px 18px;overflow:auto}
pre code{background:none;padding:0;font-size:14px}
pre button{position:absolute;top:8px;right:8px;font:600 12px inherit;border:1px solid var(--line);background:var(--panel);color:var(--ink);border-radius:8px;padding:5px 10px;cursor:pointer}
pre button:hover{border-color:var(--accent);color:var(--accent)}
table{border-collapse:collapse;width:100%;font-size:15px;margin:16px 0;display:block;overflow-x:auto}
th,td{border-bottom:1px solid var(--line);padding:10px 12px;text-align:left;vertical-align:top}
th{font-size:13px;text-transform:uppercase;letter-spacing:.05em;color:var(--muted)}
blockquote{margin:20px 0;padding:14px 18px;border-left:4px solid var(--accent);background:var(--accent-soft);border-radius:0 12px 12px 0}
blockquote p{margin:0}
.note{margin:0 0 28px;padding:16px 20px;border:1px dashed var(--accent);border-radius:12px;background:var(--accent-soft);font-size:15px;white-space:pre-line}
.note b{display:block;margin-bottom:4px;color:var(--accent)}
.src{color:var(--muted);font-size:13px;margin:0 0 28px}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px;margin-top:28px}
.card{display:block;text-decoration:none;color:var(--ink);background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:18px 20px}
.card:hover{border-color:var(--accent)}
.card b{display:block;font-size:17px;margin-bottom:4px}
.card span{color:var(--muted);font-size:14px}
.menu-btn{display:none}
@media (max-width:860px){.layout{grid-template-columns:1fr}
nav.side{position:fixed;inset:0 25% 0 0;z-index:20;transform:translateX(-105%);transition:transform .2s;box-shadow:0 0 40px rgba(0,0,0,.2)}
nav.side.open{transform:none}
.menu-btn{display:inline-block;position:fixed;bottom:18px;right:18px;z-index:30;border:0;border-radius:99px;padding:12px 18px;background:var(--accent);color:#fff;font-weight:700}
main{padding-top:56px}}
@media print{nav.side,.progress,.menu-btn,pre button,h2 .check{display:none}.layout{display:block}}
"""

JS = """
const page = document.body.dataset.page;
// Saved ticks live in the browser. If storage is blocked, keep them for this visit only.
const memory = {};
const store = {
  get: k => { try { return localStorage.getItem(k); } catch (e) { return memory[k]; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { memory[k] = v; } },
};
document.querySelectorAll('pre').forEach(pre => {
  const b = document.createElement('button'); b.textContent = 'Copy';
  b.onclick = () => { navigator.clipboard.writeText(pre.querySelector('code').innerText.trim());
    b.textContent = 'Copied'; setTimeout(() => b.textContent = 'Copy', 1400); };
  pre.appendChild(b);
});
const steps = [...document.querySelectorAll('h2[id^="step-"], h3[id^="step-"]')];
const bar = document.querySelector('.bar i'), label = document.querySelector('.progress span');
function refresh(){
  let n = 0;
  steps.forEach(h => { const on = store.get(page + ':' + h.id) === '1';
    h.classList.toggle('is-done', on); h.querySelector('input').checked = on; if (on) n++;
    const link = document.querySelector('.toc a[href="#' + h.id + '"]'); if (link) link.classList.toggle('done', on); });
  if (bar) { bar.style.width = (steps.length ? 100 * n / steps.length : 0) + '%';
    label.textContent = n + ' of ' + steps.length + ' steps done'; }
}
steps.forEach(h => {
  const l = document.createElement('label'); l.className = 'check';
  l.innerHTML = '<input type="checkbox"> Done';
  l.querySelector('input').onchange = e => { store.set(page + ':' + h.id, e.target.checked ? '1' : '0'); refresh(); };
  h.appendChild(l);
});
refresh();
const nav = document.querySelector('nav.side');
document.querySelector('.menu-btn').onclick = () => nav.classList.toggle('open');
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
"""


def slug(text):
    text = re.sub(r"<[^>]+>", "", text).lower()
    return re.sub(r"[^a-z0-9]+", "-", text).strip("-")


def render(md_text):
    # Drop the YAML block Hugging Face needs, but show it as code instead of a mess.
    front = ""
    m = re.match(r"^---\n(.*?)\n---\n", md_text, re.DOTALL)
    if m:
        front = m.group(1)
        md_text = md_text[m.end():]
    # Notes-to-self (<!-- -->) become a visible callout.
    notes = []
    def keep(m):
        notes.append(m.group(1).strip())
        return ""
    md_text = re.sub(r"<!--(.*?)-->", keep, md_text, flags=re.DOTALL)
    body = markdown.markdown(md_text, extensions=["tables", "fenced_code", "toc", "sane_lists"],
                             extension_configs={"toc": {"slugify": lambda v, s: slug(v)}})
    head = "".join(f'<div class="note"><b>Note</b>{html.escape(n)}</div>' for n in notes)
    if front:
        head += ('<div class="note"><b>Hugging Face settings block (top of the file)</b>'
                 f'<code>{html.escape(front)}</code></div>')
    return head, body


def sidebar(current, toc):
    links = "".join(f'<a href="{out}" class="{"on" if out == current else ""}">{title}</a>'
                    for _, out, title, _ in PAGES)
    toc_html = ""
    if toc:
        toc_html = "<h4>On this page</h4><div class='toc'>" + "".join(
            f'<a href="#{i}">{html.escape(t)}</a>' for i, t in toc) + "</div>"
    return (f'<nav class="side"><a href="index.html" style="padding:0;background:none">'
            f'<div class="brand">My Digital Twin</div></a><div class="sub">ATF AI School notes</div>'
            f'<h4>Pages</h4><a href="index.html" class="{"on" if current == "index.html" else ""}">Start here</a>'
            f'{links}{toc_html}</nav>')


def page(current, title, content, toc=(), has_steps=False):
    progress = ('<div class="progress"><span></span><div class="bar"><i></i></div></div>'
                if has_steps else "")
    return f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{html.escape(title)}</title><style>{CSS}</style></head>
<body data-page="{current}"><div class="layout">{sidebar(current, toc)}
<main>{progress}{content}</main></div>
<button class="menu-btn">Menu</button><script>{JS}</script></body></html>"""


def main():
    OUT.mkdir(exist_ok=True)
    for src, out, title, _ in PAGES:
        head, body = render((ROOT / src).read_text(encoding="utf-8"))
        if body.count("<h1") > 1:  # sections written as # headings: shrink them one level
            body = re.sub(r"<(/?)h([1-5])\b", lambda m: f"<{m.group(1)}h{int(m.group(2)) + 1}", body)
        toc =[(i, re.sub(r"<[^>]+>", "", t)) for i, t in re.findall(r'<h2 id="([^"]+)">(.*?)</h2>', body)]
        has_h1 = "<h1" in body
        top = "" if has_h1 else f"<h1>{html.escape(title)}</h1>"
        content = f'{top}<p class="src">Source file: <code>{src}</code></p>{head}{body}'
        if has_h1:  # put the source line just under the main heading
            content = re.sub(r"(</h1>)", r'\1<p class="src">Source file: <code>' + src + "</code></p>" + head, body, count=1)
        has_steps = any(i.startswith("step-") for i, _ in toc)
        (OUT / out).write_text(page(out, title, content, toc, has_steps), encoding="utf-8")
        print("wrote", OUT / out)

    cards = "".join(f'<a class="card" href="{out}"><b>{title}</b><span>{desc}</span></a>'
                    for _, out, title, desc in PAGES)
    index = (f"<h1>My Digital Twin</h1><p>Your notes from the ATF AI School digital twin course, "
             f"turned into a build guide and the files that make the twin yours.</p>"
             f"<p><b>Start with the guide.</b> Tick each step as you finish it; your progress is saved in this browser.</p>"
             f'<div class="cards">{cards}</div>')
    (OUT / "index.html").write_text(page("index.html", "My Digital Twin", index), encoding="utf-8")
    print("wrote", OUT / "index.html")


if __name__ == "__main__":
    main()
