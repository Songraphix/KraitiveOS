// Builds the "KS Component Library" Figma page: colour variables plus reusable template components.
// Text is bound to the "KraitiveSon Fonts" variables, fills to the "KraitiveSon Colors" variables.
const LOGO = "cf1865eb236495c91e45503680aca5256d1933d6";
const home = figma.currentPage;
let page = figma.root.children.find(p => p.name === "KS Component Library");
if (page) { for (const c of [...page.children]) c.remove(); } else { page = figma.createPage(); page.name = "KS Component Library"; }
await figma.setCurrentPageAsync(page);

const FONTS = [["Familjen Grotesk", "Bold"], ["Geom", "Regular"], ["Geom", "Medium"], ["Geom", "SemiBold"], ["Geom", "Bold"], ["Caveat", "Regular"], ["Caveat", "Bold"]];
await Promise.all(FONTS.map(([family, style]) => figma.loadFontAsync({ family, style })));

const cols = await figma.variables.getLocalVariableCollectionsAsync();
const strings = await figma.variables.getLocalVariablesAsync("STRING");
const fc = cols.find(c => c.name === "KraitiveSon Fonts");
const fv = n => strings.find(v => v.variableCollectionId === fc.id && v.name === n);
const FV = { hf: fv("Headline font"), hs: fv("Headline style"), bf: fv("Body font"), af: fv("Accent font") };

const PALETTE = { Ink: "10131C", Navy: "171C2A", Royal: "0F45DA", Blue: "0176FD", Orange: "ED6C25", Sky: "CDE4FF", Cream: "F6F2EA", Paper: "FFFFFF", Rule: "DCD6CA", Line: "ECE7DD", Muted: "5E6475", Soft: "FAF8F3", "Tip Fill": "FDF0E7" };
const rgb = h => ({ r: parseInt(h.slice(0, 2), 16) / 255, g: parseInt(h.slice(2, 4), 16) / 255, b: parseInt(h.slice(4, 6), 16) / 255 });
let cc = cols.find(c => c.name === "KraitiveSon Colors");
if (!cc) cc = figma.variables.createVariableCollection("KraitiveSon Colors");
const colorVars = (await figma.variables.getLocalVariablesAsync("COLOR")).filter(v => v.variableCollectionId === cc.id);
const C = {};
for (const [name, hex] of Object.entries(PALETTE)) {
  let v = colorVars.find(x => x.name === name);
  if (!v) v = figma.variables.createVariable(name, cc, "COLOR");
  v.setValueForMode(cc.modes[0].modeId, { ...rgb(hex), a: 1 });
  C[name] = v;
}
const paint = (name, opacity = 1) => figma.variables.setBoundVariableForPaint({ type: "SOLID", color: rgb(PALETTE[name]), opacity }, "color", C[name]);

// role: H headline, B body, A accent
function txt(chars, role, size, color, o = {}) {
  const t = figma.createText();
  const style = role === "H" ? "Bold" : role === "A" ? (o.style || "Bold") : (o.style || "Regular");
  const family = role === "H" ? "Familjen Grotesk" : role === "A" ? "Caveat" : "Geom";
  t.fontName = { family, style };
  t.characters = chars; t.fontSize = size; t.fills = [paint(color)];
  if (o.upper) t.textCase = "UPPER";
  if (o.ls) t.letterSpacing = { unit: "PIXELS", value: o.ls };
  if (o.lh) t.lineHeight = { unit: "PIXELS", value: o.lh };
  const n = chars.length;
  if (role === "H") { t.setRangeBoundVariable(0, n, "fontFamily", FV.hf); t.setRangeBoundVariable(0, n, "fontStyle", FV.hs); }
  else t.setRangeBoundVariable(0, n, "fontFamily", role === "A" ? FV.af : FV.bf);
  t.name = o.name || chars.slice(0, 30);
  return t;
}
function al(node, dir, gap = 0, pad = [0, 0, 0, 0]) {
  node.layoutMode = dir; node.itemSpacing = gap;
  [node.paddingTop, node.paddingRight, node.paddingBottom, node.paddingLeft] = pad;
  node.primaryAxisSizingMode = "AUTO"; node.counterAxisSizingMode = "AUTO"; node.fills = [];
  return node;
}
function comp(name, x, y) { const c = figma.createComponent(); c.name = name; c.x = x; c.y = y; page.appendChild(c); return c; }
function prop(c, label, t) { const k = c.addComponentProperty(label, "TEXT", t.characters); t.componentPropertyReferences = { characters: k }; }
function fillW(n) { n.layoutSizingHorizontal = "FILL"; }

const W = 682;
// ---------- Writing Line
const line = comp("Writing Line", 0, 0);
line.resize(W, 26); line.fills = []; line.strokes = [paint("Rule")];
line.strokeTopWeight = 0; line.strokeLeftWeight = 0; line.strokeRightWeight = 0; line.strokeBottomWeight = 1;

// ---------- Page Header
const hdr = comp("Page / Header", 0, 80);
al(hdr, "HORIZONTAL", 10); hdr.counterAxisAlignItems = "CENTER";
hdr.primaryAxisSizingMode = "FIXED"; hdr.counterAxisSizingMode = "FIXED"; hdr.resize(W, 64);
hdr.strokes = [paint("Line")]; hdr.strokeTopWeight = 0; hdr.strokeLeftWeight = 0; hdr.strokeRightWeight = 0; hdr.strokeBottomWeight = 1;
const logo = figma.createRectangle(); logo.name = "logo"; logo.resize(20, 19); logo.fills = [{ type: "IMAGE", imageHash: LOGO, scaleMode: "FIT" }];
const docT = txt("Brand Strategy Questionnaire", "B", 9, "Navy", { style: "SemiBold", upper: true, ls: 1.08, name: "Document" });
const gap = figma.createFrame(); gap.name = "spacer"; gap.fills = []; gap.resize(10, 10);
const modT = txt("Module 01 · Brand Foundation", "B", 9, "Blue", { style: "Medium", upper: true, ls: 1.08, name: "Module" });
hdr.appendChild(logo); hdr.appendChild(docT); hdr.appendChild(gap); hdr.appendChild(modT); gap.layoutGrow = 1;
prop(hdr, "Document", docT); prop(hdr, "Module", modT);

// ---------- Page Footer
const ftr = comp("Page / Footer", 0, 180);
al(ftr, "HORIZONTAL", 12); ftr.counterAxisAlignItems = "CENTER";
ftr.primaryAxisSizingMode = "FIXED"; ftr.counterAxisSizingMode = "FIXED"; ftr.resize(W, 56);
ftr.strokes = [paint("Line")]; ftr.strokeTopWeight = 1; ftr.strokeLeftWeight = 0; ftr.strokeRightWeight = 0; ftr.strokeBottomWeight = 0;
const num = al(figma.createFrame(), "HORIZONTAL", 0, [5, 8, 5, 8]); num.name = "page number"; num.fills = [paint("Orange")]; num.cornerRadius = 4;
const numT = txt("05", "B", 9, "Paper", { style: "Bold", ls: 0.36, name: "Page" }); num.appendChild(numT);
const brandT = txt("KraitiveSon", "B", 11, "Navy", { style: "Bold", ls: 0.66 });
const gap2 = figma.createFrame(); gap2.name = "spacer"; gap2.fills = []; gap2.resize(10, 10);
const tagT = txt("Strategy. Design. Growth.", "B", 9, "Muted", { style: "Medium", upper: true, ls: 1.08 });
ftr.appendChild(num); ftr.appendChild(brandT); ftr.appendChild(gap2); ftr.appendChild(tagT); gap2.layoutGrow = 1;
prop(ftr, "Page", numT);

// ---------- Section Header
const sec = comp("Section / Header", 0, 280);
al(sec, "VERTICAL", 10); sec.resize(W, 10); sec.counterAxisSizingMode = "FIXED"; sec.primaryAxisSizingMode = "AUTO";
const row = al(figma.createFrame(), "HORIZONTAL", 18); row.name = "title row"; sec.appendChild(row); fillW(row);
const code = txt("1A", "H", 54, "Blue", { lh: 48.6, name: "Code" }); row.appendChild(code); code.textAutoResize = "WIDTH_AND_HEIGHT"; code.minWidth = 76;
const titles = al(figma.createFrame(), "VERTICAL", 4); titles.name = "titles"; row.appendChild(titles); titles.layoutGrow = 1;
const eb = txt("Module 01 · Section A", "B", 10, "Orange", { style: "SemiBold", upper: true, ls: 1.6, name: "Eyebrow" });
const title = txt("Section Title", "H", 27, "Navy", { lh: 29, name: "Title" });
const sub = txt("The subtitle", "A", 21, "Orange", { name: "Subtitle" });
titles.appendChild(eb); titles.appendChild(title); titles.appendChild(sub);
const intro = txt("One or two sentences that explain what this section is for and how to fill it in.", "B", 11.5, "Muted", { lh: 18.4, name: "Intro" });
const introWrap = al(figma.createFrame(), "HORIZONTAL", 0, [0, 0, 0, 94]); introWrap.name = "intro";
sec.appendChild(introWrap); fillW(introWrap); introWrap.appendChild(intro); fillW(intro); intro.textAutoResize = "HEIGHT";
prop(sec, "Code", code); prop(sec, "Eyebrow", eb); prop(sec, "Title", title); prop(sec, "Subtitle", sub); prop(sec, "Intro", intro);

// ---------- Question Block
const qb = comp("Question / Block", 0, 440);
al(qb, "HORIZONTAL", 16, [14, 0, 16, 0]); qb.resize(W, 10); qb.primaryAxisSizingMode = "FIXED"; qb.counterAxisSizingMode = "AUTO";
qb.strokes = [paint("Line")]; qb.strokeTopWeight = 1; qb.strokeLeftWeight = 0; qb.strokeRightWeight = 0; qb.strokeBottomWeight = 0;
const circ = figma.createFrame(); circ.name = "number"; circ.resize(30, 30); circ.cornerRadius = 15; circ.fills = [];
circ.strokes = [paint("Orange")]; circ.strokeWeight = 1.5; circ.layoutMode = "HORIZONTAL"; circ.primaryAxisAlignItems = "CENTER"; circ.counterAxisAlignItems = "CENTER";
circ.primaryAxisSizingMode = "FIXED"; circ.counterAxisSizingMode = "FIXED";
const qn = txt("01", "H", 13, "Orange", { name: "Number" }); circ.appendChild(qn); qb.appendChild(circ);
const body = al(figma.createFrame(), "VERTICAL", 4); body.name = "body"; qb.appendChild(body); body.layoutGrow = 1;
const qt = txt("Question title", "H", 15, "Navy", { name: "Question" });
const qh = txt("A short hint that tells the client what a good answer looks like.", "B", 11, "Muted", { lh: 17, name: "Hint" });
body.appendChild(qt); body.appendChild(qh); fillW(qh); qh.textAutoResize = "HEIGHT";
const lines = al(figma.createFrame(), "VERTICAL", 0); lines.name = "lines"; body.appendChild(lines); fillW(lines);
for (let i = 0; i < 3; i++) { const l = line.createInstance(); lines.appendChild(l); fillW(l); }
prop(qb, "Number", qn); prop(qb, "Question", qt); prop(qb, "Hint", qh);

// ---------- Tip
const tip = comp("Tip / Strategist", 0, 620);
al(tip, "HORIZONTAL", 14, [16, 18, 16, 18]); tip.resize(W, 10); tip.primaryAxisSizingMode = "FIXED"; tip.counterAxisSizingMode = "AUTO";
tip.fills = [paint("Tip Fill")]; tip.topLeftRadius = 0; tip.bottomLeftRadius = 0; tip.topRightRadius = 10; tip.bottomRightRadius = 10;
tip.strokes = [paint("Orange")]; tip.strokeTopWeight = 0; tip.strokeRightWeight = 0; tip.strokeBottomWeight = 0; tip.strokeLeftWeight = 4;
const ic = figma.createFrame(); ic.name = "icon"; ic.resize(34, 34); ic.cornerRadius = 17; ic.fills = [paint("Orange")];
const bulb = figma.createNodeFromSvg('<svg width="20" height="20" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>');
ic.appendChild(bulb); bulb.x = 7; bulb.y = 7; tip.appendChild(ic);
const tb = al(figma.createFrame(), "VERTICAL", 6); tb.name = "body"; tip.appendChild(tb); tb.layoutGrow = 1;
const tt = txt("Strategist's Tip", "B", 10, "Orange", { style: "Bold", upper: true, ls: 1.4, name: "Label" });
const tx = txt("A short, practical tip in Joseph's voice.", "B", 11, "Navy", { lh: 17.6, name: "Tip" });
tb.appendChild(tt); tb.appendChild(tx); fillW(tx); tx.textAutoResize = "HEIGHT";
prop(tip, "Label", tt); prop(tip, "Tip", tx);

// ---------- Checkbox
const ck = comp("Checkbox", 760, 0);
al(ck, "HORIZONTAL", 8);
const bx = figma.createFrame(); bx.name = "box"; bx.resize(14, 14); bx.cornerRadius = 4; bx.fills = [paint("Paper")]; bx.strokes = [paint("Navy")]; bx.strokeWeight = 1.5;
ck.appendChild(bx);
const ckt = al(figma.createFrame(), "VERTICAL", 1); ckt.name = "text"; ck.appendChild(ckt);
const cl = txt("Option", "B", 11, "Navy", { style: "Medium", name: "Label" }); const cs = txt("Short description", "B", 10, "Muted", { name: "Detail" });
ckt.appendChild(cl); ckt.appendChild(cs);
prop(ck, "Label", cl); prop(ck, "Detail", cs);
ck.addComponentProperty("Show detail", "BOOLEAN", true); cs.componentPropertyReferences = { visible: Object.keys(ck.componentPropertyDefinitions).find(k => k.startsWith("Show detail")) };

// ---------- Pill and Tag variants
function variants(base, list, x, y, make) {
  const comps = list.map((v, i) => { const c = comp(`${base}=${v}`, x + i * 120, y); make(c, v); return c; });
  const set = figma.combineAsVariants(comps, page); set.name = base.split("=")[0].replace("Color", "").trim() || base; return set;
}
const pills = variants("Color", ["Blue", "Navy", "Orange"], 760, 80, (c, v) => {
  al(c, "HORIZONTAL", 0, [6, 14, 6, 14]); c.cornerRadius = 999; c.fills = [paint(v)];
  c.appendChild(txt("Label", "B", 11, "Paper", { style: "SemiBold", ls: 0.44, name: "Label" }));
});
pills.name = "Pill"; pills.x = 760; pills.y = 80;
const tags = variants("Color", ["Blue", "Orange"], 760, 160, (c, v) => {
  al(c, "HORIZONTAL", 0, [4, 8, 4, 8]); c.cornerRadius = 4;
  c.fills = [v === "Blue" ? paint("Sky") : { type: "SOLID", color: rgb("FBE2D3") }];
  c.appendChild(txt("Tag", "B", 9, v === "Blue" ? "Royal" : "Orange", { style: "SemiBold", upper: true, ls: 0.72, name: "Label" }));
});
tags.name = "Tag"; tags.x = 760; tags.y = 160;

// ---------- Page templates
function pageTemplate(name, w, h, x, y) {
  const p = comp(name, x, y); p.resize(w, h); p.fills = [paint("Paper")]; p.clipsContent = true;
  const hi = hdr.createInstance(); p.appendChild(hi); hi.resize(w - 112, 64); hi.x = 56; hi.y = 0;
  const fi = ftr.createInstance(); p.appendChild(fi); fi.resize(w - 112, 56); fi.x = 56; fi.y = h - 56;
  const area = figma.createFrame(); area.name = "content area"; area.fills = []; area.x = 56; area.y = 90; area.resize(w - 112, h - 90 - 56 - 10); p.appendChild(area);
  return p;
}
const a4 = pageTemplate("Page / A4 Portrait", 794, 1123, 1100, 0);
const a3 = pageTemplate("Canvas / A3 Landscape", 1191, 842, 2000, 0);

// ---------- labels
const lbl = figma.createText(); lbl.fontName = { family: "Geom", style: "Bold" }; lbl.characters = "KraitiveSon Component Library"; lbl.fontSize = 32; lbl.x = 0; lbl.y = -120; lbl.fills = [paint("Navy")];
const note = figma.createText(); note.fontName = { family: "Geom", style: "Regular" }; note.characters = "Fonts follow the KraitiveSon Fonts variables. Colours follow the KraitiveSon Colors variables. Change a component here and every template that uses it updates."; note.fontSize = 14; note.x = 0; note.y = -76; note.fills = [paint("Muted")];

const out = page.children.filter(n => n.type === "COMPONENT" || n.type === "COMPONENT_SET").map(n => ({ id: n.id, name: n.name }));
await figma.setCurrentPageAsync(home);
return { page: page.id, components: out, colors: Object.keys(C).length };
