"""Pulls the exported page data out of a Chrome --dump-dom file."""
import json, re, sys
d = open(sys.argv[1]).read()
m = re.findall(r'<script type="application/json" id="figma-data">(.*?)</script>', d, re.S)
json.dump(json.loads(m[-1]), open(sys.argv[2], "w"))
