"""Writes calls/canvas_<name>.js = CANVASES specs + canvasengine.js. Usage: run_canvas.py NAME CODE [CODE...]"""
import json, sys
from pathlib import Path
H = Path(__file__).parent
name, codes = sys.argv[1], sys.argv[2:]
specs = [json.load(open(H / "canvases" / f"{c}.json")) for c in codes]
js = "const CANVASES=" + json.dumps(specs, ensure_ascii=False, separators=(",", ":")) + ";\n" + (H / "canvasengine.js").read_text()
(H / "calls" / f"canvas_{name}.js").write_text(js); print(name, len(js))
