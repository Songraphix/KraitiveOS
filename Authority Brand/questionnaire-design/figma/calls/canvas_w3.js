const CANVASES=[{"code":"W3","name":"Content Questions Finder","sub":"What People Really Ask","pos":[0,4.375],"figmaPage":"03 Discover","doc":"Discovery Canvas","instruction":"Step 1: pick topics from your Content Roots. Step 2: search each one and write down real questions people ask. Step 3: choose the best and plan how to answer them.","items":[{"t":"box","at":[0,0,3,7.4],"label":"Step 1 · Your topics","prompt":"Pick 3 or 4 topics from your Content Roots.","rows":["Topic 1","Topic 2","Topic 3","Topic 4"]},{"t":"box","at":[0,7.6,3,4.4],"label":"Where to look","checks":["Google: People also ask","YouTube search and comments","AnswerThePublic","WhatsApp and community groups","Questions clients ask you","AI search tools"]},{"t":"table","at":[3,0,5.4,12],"label":"Step 2","cols":["Step 2 · Questions people ask","Found on"],"widths":[3,1],"rows":12},{"t":"table","at":[8.6,0,3.4,9],"label":"Step 3","cols":["Step 3 · Best questions","Root","Format"],"widths":[2.2,0.8,0.8],"rows":8},{"t":"box","at":[8.6,9.2,3.4,2.8],"label":"Already answered everywhere?","prompt":"Skip it, unless you have something new or local to add.","fill":"Navy"}]}];
// KraitiveSon canvas engine: builds A3 landscape canvases from grid specs on the "04 Canvases" page.
// Prepend `const CANVASES = [...]` (see canvases/*.json). Grid: 12 columns x 12 rows inside the content area.
const IMG = { logoCream: "ac8ab658ac84a9b8caaf3b8eb5828a12895b76ff" };
const FONTS = [["Familjen Grotesk", "Bold"], ["Geom", "Regular"], ["Geom", "Medium"], ["Geom", "SemiBold"], ["Geom", "Bold"], ["Caveat", "Regular"], ["Caveat", "Bold"]];
await Promise.all(FONTS.map(([family, style]) => figma.loadFontAsync({ family, style })));
const lib = figma.root.children.find(p => p.name === "KS Component Library"); await lib.loadAsync();
const K = n => lib.findOne(c => c.type === "COMPONENT" && c.name === n);
const LIB = { header: K("Page / Header"), footer: K("Page / Footer") };
const cols = await figma.variables.getLocalVariableCollectionsAsync();
const fcol = cols.find(c => c.name === "KraitiveSon Fonts"), ccol = cols.find(c => c.name === "KraitiveSon Colors");
const FV = Object.fromEntries((await figma.variables.getLocalVariablesAsync("STRING")).filter(v => v.variableCollectionId === fcol.id).map(v => [v.name, v]));
const CV = Object.fromEntries((await figma.variables.getLocalVariablesAsync("COLOR")).filter(v => v.variableCollectionId === ccol.id).map(v => [v.name, v]));
const HEX = { Ink: "10131C", Navy: "171C2A", Royal: "0F45DA", Blue: "0176FD", Orange: "ED6C25", Sky: "CDE4FF", Cream: "F6F2EA", Paper: "FFFFFF", Rule: "DCD6CA", Line: "ECE7DD", Muted: "5E6475", Soft: "FAF8F3", "Tip Fill": "FDF0E7" };
const DARK = ["Ink", "Navy", "Royal", "Blue", "Orange"];
const rgb = h => ({ r: parseInt(h.slice(0, 2), 16) / 255, g: parseInt(h.slice(2, 4), 16) / 255, b: parseInt(h.slice(4, 6), 16) / 255 });
const paint = (n, o = 1) => figma.variables.setBoundVariableForPaint({ type: "SOLID", color: rgb(HEX[n]), opacity: o }, "color", CV[n]);
function setProps(inst, obj) { const p = {}; for (const k of Object.keys(inst.componentProperties)) { const b = k.split("#")[0]; if (obj[b] !== undefined) p[k] = obj[b]; } inst.setProperties(p); }
function txt(p, s, role, size, color, x, y, o = {}) {
  const t = figma.createText();
  t.fontName = { family: role === "H" ? "Familjen Grotesk" : role === "A" ? "Caveat" : "Geom", style: role === "H" ? "Bold" : role === "A" ? (o.style || "Bold") : (o.style || "Regular") };
  t.characters = s; t.fontSize = size; t.fills = [paint(color, o.op || 1)];
  if (o.upper) t.textCase = "UPPER"; if (o.ls) t.letterSpacing = { unit: "PIXELS", value: o.ls }; if (o.lh) t.lineHeight = { unit: "PIXELS", value: o.lh }; if (o.align) t.textAlignHorizontal = o.align;
  if (s.length) { if (role === "H") { t.setRangeBoundVariable(0, s.length, "fontFamily", FV["Headline font"]); t.setRangeBoundVariable(0, s.length, "fontStyle", FV["Headline style"]); } else t.setRangeBoundVariable(0, s.length, "fontFamily", role === "A" ? FV["Accent font"] : FV["Body font"]); }
  t.name = s.replace(/\s+/g, " ").slice(0, 32) || "text"; p.appendChild(t); t.x = x; t.y = y;
  if (o.w) { t.resize(o.w, t.height); t.textAutoResize = "HEIGHT"; }
  return t;
}
function rect(p, name, x, y, w, h, fill, o = {}) {
  const r = figma.createFrame(); r.name = name; r.resize(Math.max(w, 1), Math.max(h, 1)); r.x = x; r.y = y; r.fills = fill ? [paint(fill, o.op || 1)] : []; r.cornerRadius = o.r ?? 12; r.clipsContent = false;
  if (o.stroke) { r.strokes = [paint(o.stroke, o.sop || 1)]; r.strokeWeight = o.sw || 1; if (o.dash) r.dashPattern = [5, 4]; }
  p.appendChild(r); return r;
}
const X0 = 56, Y0 = 162, CW = (1079 - 11 * 10) / 12, RH = (608 - 11 * 8) / 12;
const G = ([c, r, w, h]) => ({ x: X0 + c * (CW + 10), y: Y0 + r * (RH + 8), w: w * CW + (w - 1) * 10, h: h * RH + (h - 1) * 8 });

function box(cv, it) {
  const g = G(it.at), fill = it.fill || "Soft", dark = DARK.includes(fill);
  const b = rect(cv, it.label, g.x, g.y, g.w, g.h, fill, { stroke: dark ? null : "Line" });
  const lc = it.lc || (dark ? "Sky" : "Blue"), tc = dark ? "Cream" : "Muted", inner = g.w - 28, ix = 14 + (it.indent || 0), iw = inner - (it.indent || 0);
  let y = 12;
  if (it.num) { txt(b, it.num, "H", 18, dark ? "Paper" : "Blue", 14, y); y += 26; }
  const l = txt(b, it.label, "B", 9.5, lc, ix, y, { style: "SemiBold", upper: true, ls: 1.2, w: iw }); y += l.height + 4;
  if (it.prompt) { const p = txt(b, it.prompt, "B", 10, tc, ix, y, { lh: 14, w: iw, op: dark ? 0.85 : 1 }); y += p.height + 8; } else y += 4;
  if (it.ex) { const e = txt(b, it.ex, "A", 13, dark ? "Sky" : "Muted", ix, y, { style: "Regular", w: iw }); y += e.height + 6; }
  const bottom = g.h - 12, avail = bottom - y;
  const lineCol = dark ? "Cream" : "Rule";
  if (it.big) { txt(b, it.big, "B", 12.5, dark ? "Cream" : "Navy", 14, y + 4, { lh: 28, w: inner }); }
  if (it.notes) { const [nc, nr] = it.notes, gap = 8, w = (inner - (nc - 1) * gap) / nc, h = (avail - (nr - 1) * gap) / nr; for (let r = 0; r < nr; r++) for (let c = 0; c < nc; c++) rect(b, it.slot || "note", 14 + c * (w + gap), y + r * (h + gap), w, h, null, { stroke: dark ? "Cream" : (it.slotColor || "Rule"), sop: dark ? 0.5 : 1, dash: true, r: 6 }); }
  if (it.lines) { const step = Math.min(30, avail / it.lines); for (let k = 1; k <= it.lines; k++) rect(b, "line", 14, y + k * step - 2, inner, 1, lineCol, { r: 0, op: dark ? 0.35 : 1 }); }
  if (it.rows) { const step = avail / it.rows.length; it.rows.forEach((lab, k) => { const yy = y + k * step; txt(b, lab, "H", 11, dark ? "Paper" : "Navy", 14, yy + 2); rect(b, "line", 14, yy + step - 6, inner, 1, lineCol, { r: 0, op: dark ? 0.35 : 1 }); }); }
  if (it.chips) { let cx = 14, cy = y; for (const w of it.chips) { const t = txt(b, w, "B", 11.5, dark ? "Cream" : "Navy", 0, 0, { style: "Medium" }); const pw = t.width + 22; if (cx + pw > g.w - 14) { cx = 14; cy += 36; } const pill = rect(b, "chip", cx, cy, pw, 28, null, { stroke: dark ? "Cream" : "Rule", r: 14 }); pill.appendChild(t); t.x = 11; t.y = 6; cx += pw + 8; } }
  if (it.checks) { const step = Math.min(30, avail / it.checks.length); it.checks.forEach((c, k) => { const yy = y + k * step; rect(b, "box", 14, yy + 1, 13, 13, "Paper", { stroke: "Navy", sw: 1.5, r: 3 }); txt(b, c, "B", 10.5, dark ? "Cream" : "Navy", 34, yy, { style: "Medium", w: inner - 20 }); }); }
  if (it.cards) { const nc = it.cardCols || 3, nr = Math.ceil(it.cards.length / nc), gap = 8, w = (inner - (nc - 1) * gap) / nc, h = (avail - (nr - 1) * gap) / nr;
    it.cards.forEach(([n, d], k) => { const c = k % nc, r = Math.floor(k / nc); const cd = rect(b, n, 14 + c * (w + gap), y + r * (h + gap), w, h, "Paper", { stroke: "Line", r: 8 }); txt(cd, n, "H", 12, "Royal", 10, 8); txt(cd, d, "B", 9, "Muted", 10, 26, { lh: 12, w: w - 34 }); rect(cd, "box", w - 22, 9, 12, 12, "Paper", { stroke: "Navy", sw: 1.5, r: 3 }); }); }
  if (it.sketch) { const sh = avail * 0.62; rect(b, "sketch", 14, y, inner, sh, "Paper", { stroke: "Rule", dash: true, r: 8 }); for (let k = 1; k <= 2; k++) rect(b, "line", 14, y + sh + k * ((avail - sh) / 2) - 2, inner, 1, lineCol, { r: 0 }); }
  return b;
}
function table(cv, it) {
  const g = G(it.at); const t = rect(cv, it.label || "table", g.x, g.y, g.w, g.h, "Paper", { stroke: "Line", r: 10 }); t.clipsContent = true;
  const ws = it.widths || it.cols.map(() => 1), tot = ws.reduce((a, c) => a + c, 0), hh = 34, n = it.rows || (it.rowLabels || []).length, rh = (g.h - hh) / n;
  rect(t, "head", 0, 0, g.w, hh, "Navy", { r: 0 }); let x = 0; const divs = [];
  it.cols.forEach((c, k) => { const w = g.w * ws[k] / tot; txt(t, c, "B", 9.5, "Paper", x + 10, 10, { style: "SemiBold", w: w - 16 }); if (k) divs.push(x); x += w; });
  for (let r = 0; r < n; r++) { const y = hh + r * rh; if (r) rect(t, "row line", 0, y, g.w, 1, "Line", { r: 0 }); if (r % 2) rect(t, "band", 0, y + 1, g.w, rh - 1, "Soft", { r: 0 });
    const lab = (it.rowLabels || [])[r]; if (lab) txt(t, lab, "B", 10.5, "Navy", 10, y + 9, { style: "SemiBold", w: g.w * ws[0] / tot - 16 });
    if (it.cellText && it.cellText[r]) { let xx = g.w * ws[0] / tot; for (let k = 1; k < it.cols.length; k++) { const w = g.w * ws[k] / tot; txt(t, it.cellText[r], "B", 12, "Muted", xx + 10, y + rh / 2 - 8, { style: "SemiBold" }); xx += w; } } }
  for (const dx of divs) rect(t, "div", dx, hh, 1, g.h - hh, "Line", { r: 0 });
  return t;
}
function logo(cv, it) { const g = G(it.at), d = Math.min(g.w, g.h); const c = rect(cv, "Brand on a Page", g.x + (g.w - d) / 2, g.y + (g.h - d) / 2, d, d, "Orange", { r: d / 2, stroke: "Paper", sw: 6 });
  const im = figma.createRectangle(); im.name = "logo"; im.resize(d * 0.32, d * 0.3); im.fills = [{ type: "IMAGE", imageHash: IMG.logoCream, scaleMode: "FIT" }]; c.appendChild(im); im.x = d * 0.34; im.y = d * 0.2;
  txt(c, it.text || "BRAND ON A PAGE", "B", 9, "Paper", 0, d * 0.56, { style: "Bold", ls: 1, align: "CENTER", w: d }); return c; }

function canvas(s) {
  const c = figma.createFrame(); c.name = `${s.code} · ${s.name}`; c.resize(1191, 842); c.fills = [paint("Paper")]; c.clipsContent = true;
  c.x = s.pos[0] * 1311; c.y = s.pos[1] * 960;
  const hi = LIB.header.createInstance(); c.appendChild(hi); hi.resize(1079, 64); hi.x = 56; hi.y = 0; setProps(hi, { Document: s.doc || "Strategy Canvas", Module: `${s.code} · ${s.name}` });
  const fi = LIB.footer.createInstance(); c.appendChild(fi); fi.resize(1079, 56); fi.x = 56; fi.y = 786; setProps(fi, { Page: s.code });
  txt(c, s.code, "H", 44, "Blue", 56, 88); const tt = txt(c, s.title || s.name, "H", 26, "Navy", 56 + Math.max(94, s.code.length * 30), 86); txt(c, s.sub, "A", 19, "Orange", tt.x, 118);
  txt(c, s.instruction, "B", 11, "Muted", 640, 94, { lh: 17, w: 495 });
  for (const it of s.items) ({ box, table, logo })[it.t](c, it);
  return c;
}
let page = figma.root.children.find(p => p.name === (CANVASES[0].figmaPage || "04 Canvases"));
if (!page) { page = figma.createPage(); page.name = CANVASES[0].figmaPage || "04 Canvases"; }
await figma.setCurrentPageAsync(page);
const made = [];
for (const s of CANVASES) { for (const n of [...page.children]) if (n.name.startsWith(s.code + " ·")) n.remove(); const c = canvas(s); made.push({ id: c.id, name: c.name }); }
return made;
