"""Splits figma-data.json into use_figma call scripts under figma/calls/."""
import json, sys
from pathlib import Path
HERE = Path(__file__).parent
data = json.load(open(sys.argv[1]))
builder = (HERE / "builder.js").read_text()
NAMES = ["Cover", "Contents", "Welcome", "Module 01", "1A Core Pyramid", "1A Core Pyramid (cont.)", "1B Market Scan",
         "1C Position Finder", "1C Position Finder (cont.)", "1D Brand as a Person", "1D Brand as a Person (cont.)", "Module 02",
         "2A What We Stand For", "2B Content Roots", "2B Content Roots (cont.)", "2C Voice Sort", "2D Writing Rules",
         "2E Look & Feel", "Module 03", "3A People Map", "3A People Map (cont.)", "3B Audience Pulse", "3C Ideal Client",
         "3D Client Journey", "Module 04", "4A Transformation Story", "4A Transformation Story (cont.)", "4B Brand on a Page", "Module 05",
         "5A Touchpoints", "5A Signature Moment", "5B Channel Map", "5C Big Pot Many Plates", "5D Rollout Roadmap", "5E Measuring What Matters", "Back Cover"]
only = set(int(x) for x in sys.argv[2].split(",")) if len(sys.argv) > 2 else None
out = HERE / "calls"; out.mkdir(exist_ok=True)
for f in out.glob("*.js"): f.unlink()
batch, size, n = [], 0, 0
def flush():
    global batch, size, n
    if not batch: return
    n += 1
    body = json.dumps(batch, separators=(",", ":"), ensure_ascii=False)
    (out / f"call{n:02d}.js").write_text(f"const PAGES={body};\n{builder}")
    print(f"call{n:02d}.js pages={[b['name'] for b in batch]} chars={len(body) + len(builder) + 14}")
    batch, size = [], 0
for i, p in enumerate(data):
    num = i + 1
    if only and num not in only: continue
    page = {"name": f"{num:02d} {NAMES[i]}", "px": (i % 6) * 894, "py": 400 + (i // 6) * 1243, "root": p["root"]}
    s = len(json.dumps(page, separators=(",", ":"), ensure_ascii=False))
    if batch and size + s > 40000: flush()
    batch.append(page); size += s
flush()
