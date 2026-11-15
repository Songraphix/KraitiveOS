// KraitiveSon canvases: builds A3 landscape strategy canvases (C1, C4, C5, C8, C20) on the "04 Canvases" page.
// Uses the KS Component Library header/footer and the KraitiveSon font and colour variables.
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
const rgb = h => ({ r: parseInt(h.slice(0, 2), 16) / 255, g: parseInt(h.slice(2, 4), 16) / 255, b: parseInt(h.slice(4, 6), 16) / 255 });
const paint = (n, o = 1) => figma.variables.setBoundVariableForPaint({ type: "SOLID", color: rgb(HEX[n]), opacity: o }, "color", CV[n]);
function setProps(inst, obj) { const p = {}; for (const k of Object.keys(inst.componentProperties)) { const b = k.split("#")[0]; if (obj[b] !== undefined) p[k] = obj[b]; } inst.setProperties(p); }
function txt(p, s, role, size, color, x, y, o = {}) {
  const t = figma.createText();
  t.fontName = { family: role === "H" ? "Familjen Grotesk" : role === "A" ? "Caveat" : "Geom", style: role === "H" ? "Bold" : role === "A" ? (o.style || "Bold") : (o.style || "Regular") };
  t.characters = s; t.fontSize = size; t.fills = [paint(color, o.op || 1)];
  if (o.upper) t.textCase = "UPPER"; if (o.ls) t.letterSpacing = { unit: "PIXELS", value: o.ls }; if (o.lh) t.lineHeight = { unit: "PIXELS", value: o.lh }; if (o.align) t.textAlignHorizontal = o.align;
  if (role === "H") { t.setRangeBoundVariable(0, s.length, "fontFamily", FV["Headline font"]); t.setRangeBoundVariable(0, s.length, "fontStyle", FV["Headline style"]); }
  else t.setRangeBoundVariable(0, s.length, "fontFamily", role === "A" ? FV["Accent font"] : FV["Body font"]);
  t.name = s.replace(/\s+/g, " ").slice(0, 32); p.appendChild(t); t.x = x; t.y = y;
  if (o.w) { t.resize(o.w, t.height); t.textAutoResize = "HEIGHT"; }
  return t;
}
function rect(p, name, x, y, w, h, fill, o = {}) {
  const r = figma.createFrame(); r.name = name; r.resize(w, h); r.x = x; r.y = y; r.fills = fill ? [paint(fill, o.op || 1)] : []; r.cornerRadius = o.r ?? 12; r.clipsContent = false;
  if (o.stroke) { r.strokes = [paint(o.stroke, o.sop || 1)]; r.strokeWeight = o.sw || 1; if (o.dash) r.dashPattern = [5, 4]; }
  p.appendChild(r); return r;
}
// a labelled writing area
function box(p, x, y, w, h, label, prompt, o = {}) {
  const b = rect(p, label, x, y, w, h, o.fill || "Soft", { stroke: o.stroke || "Line", r: o.r ?? 12 });
  const dark = o.fill === "Navy" || o.fill === "Blue" || o.fill === "Royal" || o.fill === "Ink";
  txt(b, label, "B", 9.5, o.lc || (dark ? "Sky" : "Blue"), 14, 12, { style: "SemiBold", upper: true, ls: 1.2 });
  if (prompt) txt(b, prompt, "B", 10, dark ? "Cream" : "Muted", 14, 28, { lh: 14, w: w - 28, op: dark ? 0.8 : 1 });
  return b;
}
function slots(p, x, y, cols, rows, w, h, gap, color) {
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) rect(p, "note", x + c * (w + gap), y + r * (h + gap), w, h, null, { stroke: color || "Rule", dash: true, r: 6 });
}
function canvas(code, name, title, sub, instruction, idx) {
  const c = figma.createFrame(); c.name = `${code} · ${name}`; c.resize(1191, 842); c.fills = [paint("Paper")]; c.clipsContent = true;
  c.x = 0; c.y = idx * 960;
  const hi = LIB.header.createInstance(); c.appendChild(hi); hi.resize(1079, 64); hi.x = 56; hi.y = 0; setProps(hi, { Document: "Strategy Canvas", Module: `${code} · ${name}` });
  const fi = LIB.footer.createInstance(); c.appendChild(fi); fi.resize(1079, 56); fi.x = 56; fi.y = 786; setProps(fi, { Page: code });
  txt(c, code, "H", 44, "Blue", 56, 88);
  const t = txt(c, title, "H", 26, "Navy", 150, 86);
  txt(c, sub, "A", 19, "Orange", 150, 118);
  txt(c, instruction, "B", 11, "Muted", 640, 94, { lh: 17, w: 495 });
  return c;
}
let page = figma.root.children.find(p => p.name === "04 Canvases");
if (!page) { page = figma.createPage(); page.name = "04 Canvases"; }
await figma.setCurrentPageAsync(page);
for (const n of [...page.children]) if (/^C\d+ ·/.test(n.name)) n.remove();
const made = [];
const TOP = 162, BOT = 770;

// ---------- C1 Brand Core Pyramid
{
  const c = canvas("C1", "Brand Core Pyramid", "Brand Core Pyramid", "The Foundation", "Start at the bottom. Write one clear answer per layer, and move up only when the layer below holds. Fill it from the intake, the questionnaire and the discovery session.", 0);
  const tiers = [["06", "Signature Idea", "The one thought you want in people's heads.", "Orange"], ["05", "Brand Promise", "What people can count on every time.", "Royal"], ["04", "Personality", "3 or 4 human words. Main archetype.", "Blue"], ["03", "Culture", "Where people can see your values in how you work.", "Blue"], ["02", "Beliefs & Values", "2 or 3 principles that guide every decision.", "Sky"], ["01", "Mission", "Why the brand exists. The change it wants to see.", "Navy"]];
  const cx = 56 + 330, h = 92, g = 8;
  tiers.forEach(([n, l, pr, col], i) => {
    const w = 300 + i * 70, x = cx - w / 2, y = TOP + i * (h + g);
    const dark = col !== "Sky";
    const b = rect(c, l, x, y, w, h, col, { r: 10 });
    txt(b, `${n}  ${l}`, "H", 14, dark ? "Paper" : "Royal", 16, 12);
    txt(b, pr, "B", 9.5, dark ? "Cream" : "Navy", 16, 32, { w: w - 32, op: 0.85 });
    for (let k = 0; k < 2; k++) rect(b, "line", 16, 56 + k * 16, w - 32, 1, dark ? "Cream" : "Royal", { op: 0.3, r: 0 });
  });
  const rx = 790, rw = 345;
  txt(c, "Mission builder", "H", 15, "Navy", rx, TOP);
  box(c, rx, TOP + 28, rw, 92, "From the brand's side", "“We want…”");
  box(c, rx, TOP + 128, rw, 92, "From the audience's side", "“This matters to me because…”");
  box(c, rx, TOP + 228, rw, 104, "One clear mission", "We want [change] because it helps [people] to [result].", { fill: "Navy" });
  txt(c, "Benefits", "H", 15, "Navy", rx, TOP + 350);
  box(c, rx, TOP + 378, (rw - 10) / 2, 230, "Top 3 results", "What people get, practically.");
  box(c, rx + (rw + 10) / 2, TOP + 378, (rw - 10) / 2, 230, "Top 3 feelings", "How people feel.", { lc: "Orange" });
  made.push(c);
}

// ---------- C4 People Map
{
  const c = canvas("C4", "People Map", "People Map", "Who Matters", "Step 1: list as many people and groups as you can, one per note. Step 2: place each one on the Priority Grid. Focus the strategy on the Key Players.", 1);
  txt(c, "Step 1 · List them", "H", 15, "Navy", 56, TOP);
  const groups = [["Who hires you", "Clients, students, buyers, people who sign off", "Blue"], ["Who builds with you", "Collaborators, team, platforms, partners", "Navy"], ["Who vouches for you", "Past clients, peers, media, community voices", "Orange"]];
  groups.forEach(([g, d, col], i) => {
    const x = 56 + i * 172, w = 162;
    const b = rect(c, g, x, TOP + 28, w, 580, "Soft", { stroke: "Line" });
    rect(b, "bar", 0, 0, w, 6, col, { r: 0 });
    txt(b, g, "H", 13, "Navy", 12, 18, { w: w - 24 });
    txt(b, d, "B", 9.5, "Muted", 12, 54, { lh: 13, w: w - 24 });
    slots(b, 12, 96, 1, 8, w - 24, 52, 8, col);
  });
  const gx = 600, gy = TOP + 28, gw = 535, gh = 560;
  txt(c, "Step 2 · Priority Grid", "H", 15, "Navy", gx, TOP);
  const q = [["Keep Satisfied", "High influence · Low interest", "What do they need to stay supportive?", "Navy", 0, 0], ["Key Players", "High influence · High interest", "How will you involve them early and often?", "Blue", 1, 0], ["Keep Informed", "Low influence · Low interest", "What simple updates keep them aware of you?", "Cream", 0, 1], ["Keep Engaged", "Low influence · High interest", "How can you give their enthusiasm somewhere to go?", "Sky", 1, 1]];
  const qw = (gw - 30 - 8) / 2, qh = (gh - 30 - 8) / 2;
  q.forEach(([t, s, p, col, cx, cy]) => {
    const dark = col === "Navy" || col === "Blue";
    const b = rect(c, t, gx + 30 + cx * (qw + 8), gy + cy * (qh + 8), qw, qh, col, { r: 12 });
    txt(b, t, "H", 15, dark ? "Paper" : "Navy", 14, 12);
    txt(b, s, "B", 9, dark ? "Cream" : "Muted", 14, 34, { style: "Medium", upper: true, ls: 0.9, op: 0.8 });
    txt(b, p, "B", 10, dark ? "Cream" : "Navy", 14, 52, { w: qw - 28, op: 0.9 });
    slots(b, 14, 84, 3, 2, (qw - 28 - 16) / 3, 70, 8, dark ? "Cream" : "Rule");
  });
  txt(c, "INFLUENCE ↑", "B", 9, "Muted", gx, gy + gh / 2 + 30, { style: "SemiBold", ls: 1.4 }).rotation = 90;
  txt(c, "INTEREST →", "B", 9, "Muted", gx + 30 + gw / 2 - 40, gy + gh - 18, { style: "SemiBold", ls: 1.4 });
  made.push(c);
}

// ---------- C5 Ideal Client
{
  const c = canvas("C5", "Ideal Client", "Ideal Client", "One Real Person", "Build this from real conversations, not guesses. Use your client's and their audience's own words wherever you can.", 2);
  const lx = 56, lw = 300;
  const ph = rect(c, "photo", lx, TOP, lw, 170, "Sky", { r: 12 }); txt(ph, "Photo or sketch", "B", 10, "Royal", 14, 12, { style: "SemiBold", upper: true, ls: 1.2 });
  box(c, lx, TOP + 180, lw, 70, "Name and nickname", "e.g. “Ama, the busy consultant ready to be known”");
  box(c, lx, TOP + 260, lw, 90, "In their words", "One sentence that sums up what they need.", { fill: "Navy" });
  const demo = [["Age", 0, 0], ["Work", 1, 0], ["Family", 0, 1], ["Location", 1, 1]];
  demo.forEach(([d, i, j]) => box(c, lx + i * 155, TOP + 360 + j * 64, 145, 56, d, ""));
  box(c, lx, TOP + 490, lw, 118, "A normal day", "");
  const mx = 376, mw = 420;
  txt(c, "Inside their head", "H", 15, "Navy", mx, TOP);
  const head = [["They hear", "What do friends, colleagues and family tell them?"], ["They see", "What do they notice in their field, feed and community?"], ["They say", "What do they say out loud about this problem?"], ["They do", "Which habits and actions fill their week?"]];
  head.forEach(([h, p], k) => box(c, mx + (k % 2) * (mw / 2 + 5), TOP + 28 + Math.floor(k / 2) * 170, mw / 2 - 5, 160, h, p));
  txt(c, "They feel", "H", 15, "Navy", mx, TOP + 372);
  box(c, mx, TOP + 400, mw / 2 - 5, 208, "Worries", "Fears, doubts, frustrations.", { lc: "Orange" });
  box(c, mx + mw / 2 + 5, TOP + 400, mw / 2 - 5, 208, "Hopes", "Dreams, wins, what success looks like.");
  const rx = 816, rw = 319;
  txt(c, "What matters", "H", 15, "Navy", rx, TOP);
  box(c, rx, TOP + 28, rw, 140, "What they need", "Results and feelings they are looking for.");
  box(c, rx, TOP + 178, rw, 140, "What holds them back", "What makes them slow to trust someone like you?", { lc: "Orange" });
  box(c, rx, TOP + 328, rw, 120, "Where they spend time", "Channels, places, communities.");
  box(c, rx, TOP + 458, rw, 150, "How you help, in one sentence", "", { fill: "Blue" });
  made.push(c);
}

// ---------- C8 Position Finder
{
  const c = canvas("C8", "Position Finder", "Position Finder", "Your Sweet Spot", "Step 1: scan the alternatives. Step 2: fill the circles with practical (blue notes) and emotional (orange notes) benefits. Step 3: read the overlaps and write your position.", 3);
  txt(c, "Step 1 · Market Scan", "H", 15, "Navy", 56, TOP);
  const tw = 360, hdrs = ["Alternative", "What they do", "How they make people feel", "What they own"];
  const head = rect(c, "table head", 56, TOP + 28, tw, 34, "Navy", { r: 8 });
  hdrs.forEach((hd, k) => txt(head, hd, "B", 8.5, "Paper", 8 + k * 90, 6, { style: "SemiBold", w: 84, lh: 11 }));
  ["Direct 1", "Direct 2", "Direct 3", "Indirect 1", "Indirect 2"].forEach((r, k) => {
    const row = rect(c, r, 56, TOP + 68 + k * 108, tw, 100, "Soft", { stroke: "Line", r: 8 });
    txt(row, r, "B", 9, k < 3 ? "Royal" : "Orange", 8, 8, { style: "SemiBold", upper: true, ls: 0.8 });
    for (let j = 1; j < 4; j++) rect(row, "divider", j * 90, 0, 1, 100, "Line", { r: 0 });
  });
  txt(c, "Step 2 · Three circles", "H", 15, "Navy", 440, TOP);
  const svg = `<svg width="380" height="360" viewBox="0 0 380 360" xmlns="http://www.w3.org/2000/svg"><circle cx="130" cy="125" r="115" fill="#0176FD" fill-opacity=".14" stroke="#0176FD" stroke-width="2"/><circle cx="250" cy="125" r="115" fill="#0F45DA" fill-opacity=".08" stroke="#0F45DA" stroke-width="2"/><circle cx="190" cy="230" r="115" fill="#ED6C25" fill-opacity=".12" stroke="#ED6C25" stroke-width="2"/></svg>`;
  const v = figma.createNodeFromSvg(svg); v.name = "three circles"; c.appendChild(v); v.x = 440; v.y = TOP + 40;
  txt(c, "SWEET SPOT", "B", 9, "Royal", 440 + 190 - 34, TOP + 40 + 92, { style: "Bold", ls: 1 });
  txt(c, "CONTESTED", "B", 9, "Orange", 440 + 190 - 30, TOP + 40 + 160, { style: "Bold", ls: 1 });
  txt(c, "THEIR TURF", "B", 9, "Muted", 440 + 92, TOP + 40 + 205, { style: "Bold", ls: 1 });
  txt(c, "WASTED", "B", 9, "Muted", 440 + 248, TOP + 40 + 205, { style: "Bold", ls: 1 });
  txt(c, "What people want", "H", 12, "Blue", 440 + 20, TOP + 22);
  txt(c, "What you do best", "H", 12, "Royal", 440 + 262, TOP + 22);
  txt(c, "What others do best", "H", 12, "Orange", 440 + 130, TOP + 410);
  const lg = rect(c, "key", 440, TOP + 440, 380, 168, "Soft", { stroke: "Line" });
  txt(lg, "How to read it", "B", 9.5, "Blue", 14, 12, { style: "SemiBold", upper: true, ls: 1.2 });
  txt(lg, "Sweet Spot: people want it, you do it best, others don't offer it.\nContested: you and others both meet the need.\nTheir Turf: people want it and others already do it better.\nWasted: you and others compete on something people don't care about.", "B", 10, "Navy", 14, 32, { lh: 17, w: 352 });
  const rx = 840, rw = 295;
  txt(c, "Step 3 · Read the overlaps", "H", 15, "Navy", rx, TOP);
  box(c, rx, TOP + 28, rw, 110, "Your Sweet Spot", "Where your brand should live.", { fill: "Blue" });
  box(c, rx, TOP + 146, rw, 90, "Contested Ground", "How will you be the clear choice here?", { lc: "Orange" });
  box(c, rx, TOP + 244, rw, 70, "Their Turf", "What to leave alone.");
  box(c, rx, TOP + 322, rw, 110, "3 main conclusions", "1.\n2.\n3.");
  const ps = rect(c, "position sentence", rx, TOP + 440, rw, 168, "Navy", { r: 12 });
  txt(ps, "Your position", "B", 9.5, "Sky", 14, 12, { style: "SemiBold", upper: true, ls: 1.2 });
  txt(ps, "For ________ who ________, ________ is the ________ that ________. Unlike ________, we ________.", "B", 12, "Cream", 14, 34, { lh: 26, w: rw - 28 });
  made.push(c);
}

// ---------- C20 Brand Route Map
{
  const c = canvas("C20", "Brand Route Map", "Brand Route Map", "The Whole Brand on One Page", "Pull the key answer from each canvas onto the road. If a stop needs more than two lines, the thinking isn't finished. Go back to the canvas it comes from.", 4);
  const road = `<svg width="1079" height="300" viewBox="0 0 1079 300" xmlns="http://www.w3.org/2000/svg"><path d="M10 230 C 160 230, 160 70, 320 70 S 480 230, 640 230 S 800 70, 960 70 L 1070 70" fill="none" stroke="#ECE7DD" stroke-width="34" stroke-linecap="round"/><path d="M10 230 C 160 230, 160 70, 320 70 S 480 230, 640 230 S 800 70, 960 70 L 1070 70" fill="none" stroke="#DCD6CA" stroke-width="2" stroke-dasharray="10 10"/></svg>`;
  const r = figma.createNodeFromSvg(road); r.name = "road"; c.appendChild(r); r.x = 56; r.y = TOP + 70;
  const stops = [["1", "What makes us special", "Mission, promise, signature idea", "From C1", 56, TOP], ["2", "Who we serve", "Key Players and the Ideal Client in one line", "From C4 and C5", 246, TOP + 250], ["3", "Where we win", "The Sweet Spot and position sentence", "From C8", 436, TOP], ["4", "What we say", "3 key messages, the voice in 3 words", "From the Voice Sort", 626, TOP + 250], ["5", "Where we show up", "Main channels and the Signature Moment", "From the Channel Map", 816, TOP]];
  stops.forEach(([n, t, p, src, x, y]) => {
    const b = rect(c, t, x, y, 178, 150, "Paper", { stroke: "Line", r: 14 });
    const dot = rect(b, "stop", 14, 14, 26, 26, "Blue", { r: 13 }); txt(dot, n, "H", 12, "Paper", 9, 5);
    txt(b, t, "H", 13, "Navy", 48, 18, { w: 120 });
    txt(b, p, "B", 9.5, "Muted", 14, 58, { lh: 13, w: 150 });
    txt(b, src, "A", 13, "Orange", 14, 120, { style: "Regular" });
  });
  const d = rect(c, "Destination", 1006, TOP + 110, 129, 170, "Navy", { r: 14 });
  txt(d, "Where we're going", "H", 13, "Paper", 12, 14, { w: 105 });
  txt(d, "The goal for the next 12 months", "B", 9.5, "Cream", 12, 52, { lh: 13, w: 105, op: 0.8 });
  const strip = rect(c, "rollout", 56, TOP + 440, 1079, 168, "Soft", { stroke: "Line", r: 14 });
  txt(strip, "Rollout Roadmap", "H", 14, "Navy", 16, 14);
  [["Launch", "Weeks 1–4"], ["Build", "Months 1–3"], ["Grow", "Months 3–6"], ["Lead", "Months 6+"]].forEach(([p, w], k) => {
    const b = rect(strip, p, 16 + k * 190, 44, 180, 108, "Paper", { stroke: "Line", r: 10 });
    txt(b, p, "H", 13, "Blue", 12, 10); txt(b, w, "B", 9, "Muted", 12, 30, { style: "Medium", upper: true, ls: 0.9 });
  });
  const fa = rect(strip, "First three actions", 786, 44, 277, 108, "Orange", { r: 10 });
  txt(fa, "First three actions", "H", 13, "Paper", 12, 10);
  txt(fa, "1.\n2.\n3.", "B", 11, "Paper", 12, 34, { lh: 22 });
  made.push(c);
}
return made.map(n => ({ id: n.id, name: n.name }));
