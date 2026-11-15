"""Writes calls/doc_<name>.js = DOCS specs + docengine.js, ready for use_figma. Usage: run_doc.py NAME CODE [CODE...]"""
import json, sys
from pathlib import Path
H = Path(__file__).parent
name, codes = sys.argv[1], sys.argv[2:]
specs = [json.load(open(H / "docs" / f"{c}.json")) for c in codes]
js = "const DOCS=" + json.dumps(specs, ensure_ascii=False, separators=(",", ":")) + ";\n" + (H / "docengine.js").read_text()
(H / "calls" / f"doc_{name}.js").write_text(js); print(name, len(js))
