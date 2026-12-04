#!/usr/bin/env python3
"""Print the Brand Foundation Workbook HTML to an A4 PDF with headless Chrome.

The HTML in series-1-brand-foundation/workbook/ is the source. Edit that,
then run this to refresh the PDF people receive.

Run from anywhere:  python3 tools/build_workbook_pdf.py
"""
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "series-1-brand-foundation" / "workbook" / "brand-foundation-workbook.html"
OUT = SRC.with_suffix(".pdf")
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"


def main():
    if not Path(CHROME).exists():
        sys.exit(f"Google Chrome not found at {CHROME}. Install it, or open the HTML and print to PDF by hand.")
    subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--no-pdf-header-footer",
                    "--virtual-time-budget=8000", f"--print-to-pdf={OUT}", SRC.as_uri()],
                   check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    pages = len(re.findall(rb"/Type\s*/Page[^s]", OUT.read_bytes()))
    print(f"Wrote {OUT} ({pages} pages)")


if __name__ == "__main__":
    main()
