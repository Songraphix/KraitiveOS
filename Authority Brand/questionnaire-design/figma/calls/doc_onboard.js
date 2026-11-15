const DOCS=[{"code":"O1","title":"Welcome Pack","figmaPage":"02 Onboard","row":0,"pages":[{"name":"Cover","cover":true,"meta":"Welcome Pack","eyebrow":"Welcome to KraitiveSon","title":"Let's make your","accent":"brand clear.","sub":"[Client name], here is everything you need to know before we start.","fields":["Prepared for","Project","Start date"]},{"name":"Welcome","module":"Welcome","blocks":[{"t":"sec","code":"01","eyebrow":"Welcome","title":"You're in the right place.","sub":"Let's begin"},{"t":"text","text":"You know your subject. Now we make sure the right people know it too. Over the next few weeks we will get clear on what you stand for, who you serve and how to share what you know in a way people trust.","size":13,"color":"Navy","lh":21},{"t":"text","text":"This pack explains how the work runs, what I need from you and what you will have at the end. Keep it close. If anything is unclear, just ask."},{"t":"fields","cols":3,"items":[{"label":"Your project","ph":"[Offer name]"},{"label":"We start","ph":"[Start date]"},{"label":"We finish","ph":"[End date]"}]},{"t":"gap","h":20},{"t":"h","text":"Joseph Digba","size":18},{"t":"text","text":"Authority Brand Strategist, KraitiveSon","size":11},{"t":"lines","n":1}]},{"name":"How It Works","module":"How it works","blocks":[{"t":"sec","code":"02","eyebrow":"How it works","title":"Six steps from now to clear.","sub":"Here's the road ahead"},{"t":"table","cols":["Step","What happens","Your part"],"widths":[1,2.2,2],"rows":[["01 · Prepare","You complete the intake questionnaire","About 30 minutes, honest answers"],["02 · Discover","We meet for a 45-minute discovery session","Bring examples, be open"],["03 · Research","I study your audience, market and alternatives","Introduce me to 2 or 3 past clients if you can"],["04 · Build","I shape your strategy and share progress","Give feedback within the agreed time"],["05 · Present","I walk you through your strategy","Ask every question you have"],["06 · Next steps","You leave with a short action plan","Start with the first three actions"]]},{"t":"eyebrow","text":"Your dates"},{"t":"fields","cols":4,"items":[{"label":"Intake due","ph":"[date]"},{"label":"Discovery","ph":"[date]"},{"label":"Progress check","ph":"[date]"},{"label":"Presentation","ph":"[date]"}]}]},{"name":"Before We Start","module":"Before we start","blocks":[{"t":"sec","code":"03","eyebrow":"Before we start","title":"A few things to prepare.","sub":"Tick them off as you go"},{"t":"checks","gap":12,"items":[["Complete the intake questionnaire","About 30 minutes"],["Book your discovery session","Use the link in my email"],["Share links to your website and social profiles",""],["Gather 3 to 5 examples of your work or content",""],["List 2 or 3 people or brands you admire, and why",""],["Send any existing brand files","Logo, colours, past decks"]]},{"t":"gap","h":8},{"t":"eyebrow","text":"How we stay in touch"},{"t":"fields","cols":3,"items":[{"label":"Main channel","ph":"[WhatsApp / email]"},{"label":"Response time","ph":"[within 1 working day]"},{"label":"Feedback rounds","ph":"[number, as in the proposal]"}]},{"t":"tip","label":"One last thing","text":"Clarity comes from honest answers. Take your time with the questionnaire. Polish comes later."}]}]},{"code":"O2","title":"Lean Intake","figmaPage":"02 Onboard","row":1,"pages":[{"name":"Who You Are","module":"Parts 1 and 2","gap":10,"blocks":[{"t":"sec","code":"O2","eyebrow":"Lean Intake","title":"Twelve questions. Thirty minutes.","sub":"A clearer brand","intro":"Answer in your own words. Short and honest beats long and polished. If a question stumps you, write what you can and we'll work through it together."},{"t":"eyebrow","text":"Part 1 · What makes you special"},{"t":"q","n":"01","title":"Your mission","hint":"What change do you want to see in your field or community? Finish the sentence: “Things would be better if…”","lines":2},{"t":"q","n":"02","title":"What people get from you","hint":"When someone works with you, what result do they walk away with, and how do they feel?","lines":2},{"t":"eyebrow","text":"Part 2 · Who you serve"},{"t":"q","n":"03","title":"Who hires you","hint":"Who is the one person who decides to choose you and pays for the work?","lines":2},{"t":"q","n":"04","title":"Before they find you","hint":"What worries or frustrates that person most? What are they struggling to get done?","lines":2},{"t":"q","n":"05","title":"In their words","hint":"If they were complaining to a friend or typing into Google, what exact sentence would they use?","lines":2}]},{"name":"Where You Stand","module":"Parts 3 and 4","gap":10,"blocks":[{"t":"eyebrow","text":"Part 3 · Where you stand"},{"t":"q","n":"06","title":"The alternatives","hint":"Who else could they choose instead of you? Where do those options leave people disappointed?","lines":2},{"t":"q","n":"07","title":"Your sweet spot","hint":"What do you do better than anyone else that your clients really want?","lines":2},{"t":"q","n":"08","title":"What you push against","hint":"Which habit, cliché or common practice in your field do you refuse to follow?","lines":2},{"t":"eyebrow","text":"Part 4 · How you sound and what changes"},{"t":"q","n":"09","title":"Your brand as a person","hint":"If your brand were a person, who would it be like? A wise teacher, a bold rebel, a warm friend, a confident leader? Name a character type or a public figure.","lines":2},{"t":"q","n":"10","title":"Your words","hint":"Give 2 words or styles your brand loves to use, and 2 it would never use.","lines":2}]},{"name":"What Changes","module":"Part 4","gap":10,"blocks":[{"t":"q","n":"11","title":"Your signature moment","hint":"Which moment with a client could you make so good that they tell others about it?","lines":4},{"t":"q","n":"12","title":"Life after working with you","hint":"What has changed for a client once you're done? What can they do now that they couldn't before?","lines":4},{"t":"gap","h":10},{"t":"field","label":"Anything else I should know?","ph":" ","h":150},{"t":"tip","label":"When you're done","text":"Send your answers back before our discovery session. I'll read them closely and bring my first questions to the call."}]}]}];
// KraitiveSon doc engine: builds A4 template pages from the KS Component Library.
// Prepend `const DOCS = [...]` (see docs/*.json) before this file and run it with use_figma.
const IMG = { logo: "cf1865eb236495c91e45503680aca5256d1933d6", wordmarkCream: "0fe890941f368eeb4fdc7accfa4bb0462dbebb14", joseph: "dccf7de9ebb2939931d2ebf7c24772eab03b3dbf" };
const FONTS = [["Familjen Grotesk", "Bold"], ["Geom", "Regular"], ["Geom", "Medium"], ["Geom", "SemiBold"], ["Geom", "Bold"], ["Caveat", "Regular"], ["Caveat", "Bold"]];
await Promise.all(FONTS.map(([family, style]) => figma.loadFontAsync({ family, style })));

const lib = figma.root.children.find(p => p.name === "KS Component Library");
await lib.loadAsync();
const K = n => lib.findOne(c => (c.type === "COMPONENT" || c.type === "COMPONENT_SET") && c.name === n);
const LIB = { header: K("Page / Header"), footer: K("Page / Footer"), sec: K("Section / Header"), q: K("Question / Block"), tip: K("Tip / Strategist"), check: K("Checkbox"), line: K("Writing Line"), pill: K("Pill"), tag: K("Tag") };

const cols = await figma.variables.getLocalVariableCollectionsAsync();
const allStr = await figma.variables.getLocalVariablesAsync("STRING");
const allCol = await figma.variables.getLocalVariablesAsync("COLOR");
const fcol = cols.find(c => c.name === "KraitiveSon Fonts"), ccol = cols.find(c => c.name === "KraitiveSon Colors");
const FV = Object.fromEntries(allStr.filter(v => v.variableCollectionId === fcol.id).map(v => [v.name, v]));
const CV = Object.fromEntries(allCol.filter(v => v.variableCollectionId === ccol.id).map(v => [v.name, v]));
const HEX = { Ink: "10131C", Navy: "171C2A", Royal: "0F45DA", Blue: "0176FD", Orange: "ED6C25", Sky: "CDE4FF", Cream: "F6F2EA", Paper: "FFFFFF", Rule: "DCD6CA", Line: "ECE7DD", Muted: "5E6475", Soft: "FAF8F3", "Tip Fill": "FDF0E7" };
const rgb = h => ({ r: parseInt(h.slice(0, 2), 16) / 255, g: parseInt(h.slice(2, 4), 16) / 255, b: parseInt(h.slice(4, 6), 16) / 255 });
const paint = (n, o = 1) => figma.variables.setBoundVariableForPaint({ type: "SOLID", color: rgb(HEX[n]), opacity: o }, "color", CV[n]);

function txt(chars, role, size, color, o = {}) {
  const t = figma.createText();
  const family = role === "H" ? "Familjen Grotesk" : role === "A" ? "Caveat" : "Geom";
  const style = role === "H" ? "Bold" : role === "A" ? (o.style || "Bold") : (o.style || "Regular");
  t.fontName = { family, style }; t.characters = chars; t.fontSize = size; t.fills = [paint(color, o.op || 1)];
  if (o.upper) t.textCase = "UPPER";
  if (o.ls) t.letterSpacing = { unit: "PIXELS", value: o.ls };
  if (o.lh) t.lineHeight = { unit: "PIXELS", value: o.lh };
  if (o.align) t.textAlignHorizontal = o.align;
  const n = chars.length;
  if (n) {
    if (role === "H") { t.setRangeBoundVariable(0, n, "fontFamily", FV["Headline font"]); t.setRangeBoundVariable(0, n, "fontStyle", FV["Headline style"]); }
    else t.setRangeBoundVariable(0, n, "fontFamily", role === "A" ? FV["Accent font"] : FV["Body font"]);
  }
  t.name = o.name || chars.replace(/\s+/g, " ").slice(0, 32);
  if (o.w) { t.resize(o.w, t.height); t.textAutoResize = "HEIGHT"; }
  return t;
}
function al(n, dir, gap = 0, pad = [0, 0, 0, 0]) {
  n.layoutMode = dir; n.itemSpacing = gap; [n.paddingTop, n.paddingRight, n.paddingBottom, n.paddingLeft] = pad;
  n.primaryAxisSizingMode = "AUTO"; n.counterAxisSizingMode = "AUTO"; n.fills = []; return n;
}
function frame(name, dir, gap, pad) { const f = figma.createFrame(); f.name = name; f.clipsContent = false; return al(f, dir, gap, pad); }
function add(p, c, fill) { p.appendChild(c); if (fill) c.layoutSizingHorizontal = "FILL"; return c; }
function setProps(inst, obj) {
  const p = {}; for (const k of Object.keys(inst.componentProperties)) { const b = k.split("#")[0]; if (obj[b] !== undefined) p[k] = obj[b]; }
  inst.setProperties(p);
}
function strokeSides(n, color, t, r, b, l) { n.strokes = [paint(color)]; n.strokeTopWeight = t; n.strokeRightWeight = r; n.strokeBottomWeight = b; n.strokeLeftWeight = l; }
function lines(n) { const f = frame("lines", "VERTICAL", 0); for (let i = 0; i < n; i++) add(f, LIB.line.createInstance(), true); return f; }

// ---------- blocks
const B = {
  sec(b) { const i = LIB.sec.createInstance(); setProps(i, { Code: b.code, Eyebrow: b.eyebrow, Title: b.title, Subtitle: b.sub || "", Intro: b.intro || "" }); if (!b.sub) i.findOne(n => n.name === "Subtitle").visible = false; if (!b.intro) i.findOne(n => n.name === "intro").visible = false; return i; },
  q(b) {
    const i = LIB.q.createInstance(); setProps(i, { Number: b.n, Question: b.title, Hint: b.hint || "" });
    if (!b.hint) i.findOne(n => n.name === "Hint").visible = false;
    const ls = i.findOne(n => n.name === "lines").children; const want = b.lines ?? 3;
    ls.forEach((l, k) => { l.visible = k < want; });
    if (want <= 3) return i;
    const w = frame("question", "VERTICAL", 0); add(w, i, true); const extra = lines(want - 3); extra.paddingLeft = 46; add(w, extra, true); return w;
  },
  tip(b) { const i = LIB.tip.createInstance(); setProps(i, { Tip: b.text, Label: b.label || "Strategist's Tip" }); return i; },
  text(b) { return txt(b.text, b.role || "B", b.size || 11.5, b.color || "Muted", { lh: b.lh || (b.size || 11.5) * 1.6, w: 682, style: b.style }); },
  h(b) { return txt(b.text, "H", b.size || 20, b.color || "Navy", { w: 682 }); },
  eyebrow(b) { return txt(b.text, "B", 10, b.color || "Orange", { style: "SemiBold", upper: true, ls: 1.6 }); },
  gap(b) { const f = figma.createFrame(); f.name = "gap"; f.fills = []; f.resize(10, b.h || 12); return f; },
  lines(b) { return lines(b.n || 3); },
  field(b) {
    const f = frame(b.label, "VERTICAL", 6, [12, 14, 12, 14]); f.fills = [paint("Soft")]; f.cornerRadius = 10; strokeSides(f, "Line", 1, 1, 1, 1);
    add(f, txt(b.label, "B", 9.5, b.labelColor || "Blue", { style: "SemiBold", upper: true, ls: 1.2 }));
    const ph = txt(b.ph || " ", "B", 11, "Muted", { lh: 17, op: 0.85 }); add(f, ph, true); ph.textAutoResize = "HEIGHT";
    if (b.h) { f.resize(682, b.h); f.primaryAxisSizingMode = "FIXED"; }
    return f;
  },
  fields(b) {
    const row = frame("fields", "HORIZONTAL", b.gap || 12); const nCol = b.cols || b.items.length;
    const colW = (682 - (nCol - 1) * (b.gap || 12)) / nCol;
    for (const it of b.items) { const f = B.field({ ...it, h: it.h || b.h }); add(row, f); f.layoutSizingHorizontal = "FIXED"; f.resize(colW, f.height); if (b.h || it.h) { f.primaryAxisSizingMode = "FIXED"; f.resize(colW, it.h || b.h); } else f.primaryAxisSizingMode = "AUTO"; }
    if (b.items.length > nCol) { row.layoutWrap = "WRAP"; row.counterAxisSpacing = b.gap || 12; row.primaryAxisSizingMode = "FIXED"; row.resize(682, row.height); row.counterAxisSizingMode = "AUTO"; }
    return row;
  },
  checks(b) {
    const f = frame("checklist", b.dir || "VERTICAL", b.gap || 10);
    for (const c of b.items) { const i = LIB.check.createInstance(); const lab = Array.isArray(c) ? c[0] : c, det = Array.isArray(c) ? c[1] : ""; setProps(i, { Label: lab, Detail: det, "Show detail": !!det }); add(f, i); }
    if (b.dir === "HORIZONTAL") { f.layoutWrap = "WRAP"; f.counterAxisSpacing = 10; f.primaryAxisSizingMode = "FIXED"; f.resize(682, f.height); f.counterAxisSizingMode = "AUTO"; }
    return f;
  },
  table(b) {
    const t = frame("table", "VERTICAL", 0); t.cornerRadius = 10; t.clipsContent = true; strokeSides(t, "Line", 1, 1, 1, 1);
    const ws = b.widths || b.cols.map(() => 1), tot = ws.reduce((a, c) => a + c, 0);
    const row = (cells, head, h) => {
      const r = frame(head ? "head" : "row", "HORIZONTAL", 0); r.fills = head ? [paint("Navy")] : [];
      if (!head) strokeSides(r, "Line", 1, 0, 0, 0);
      cells.forEach((c, k) => {
        const cell = frame("cell", "VERTICAL", 3, [head ? 10 : 9, 10, head ? 10 : 9, 10]); add(r, cell);
        cell.layoutSizingHorizontal = "FIXED"; cell.resize(680 * ws[k] / tot, cell.height);
        if (k > 0 && !head) strokeSides(cell, "Line", 0, 0, 0, 1);
        if (h && !head) { cell.primaryAxisSizingMode = "FIXED"; cell.resize(680 * ws[k] / tot, h); } else cell.primaryAxisSizingMode = "AUTO";
        const parts = String(c).split("|");
        const a = txt(parts[0], "B", head ? 10 : 11, head ? "Paper" : (k === 0 ? "Navy" : "Muted"), { style: head || k === 0 ? "SemiBold" : "Regular", lh: head ? 13 : 16 });
        add(cell, a, true); a.textAutoResize = "HEIGHT";
        if (parts[1]) { const s = txt(parts[1], "B", 9, head ? "Cream" : "Muted", { lh: 12, op: head ? 0.75 : 1 }); add(cell, s, true); s.textAutoResize = "HEIGHT"; }
      });
      add(t, r, true); r.layoutSizingHorizontal = "FILL";
    };
    row(b.cols, true); for (const r of b.rows) row(r, false, b.rowH);
    return t;
  },
  cards(b) {
    const g = frame("cards", "HORIZONTAL", 10); const n = b.cols || b.items.length; const w = (682 - (n - 1) * 10) / n;
    for (const [k, it] of b.items.entries()) {
      const c = frame(it.title || "card", "VERTICAL", 6, [14, 14, 14, 14]); c.fills = [paint(b.fill || "Soft")]; c.cornerRadius = 12; strokeSides(c, "Line", 1, 1, 1, 1);
      add(g, c); c.layoutSizingHorizontal = "FIXED"; c.resize(w, c.height); c.primaryAxisSizingMode = "AUTO";
      if (it.n !== undefined || b.numbered) add(c, txt(it.n || String(k + 1).padStart(2, "0"), "H", 20, "Blue"));
      if (it.title) { const h = txt(it.title, "H", 13, "Navy"); add(c, h, true); h.textAutoResize = "HEIGHT"; }
      if (it.text) { const p = txt(it.text, "B", 10, "Muted", { lh: 15 }); add(c, p, true); p.textAutoResize = "HEIGHT"; }
      if (it.ex) { const e = txt(it.ex, "A", 13, "Muted", { style: "Regular" }); add(c, e, true); e.textAutoResize = "HEIGHT"; }
      if (it.lines) add(c, lines(it.lines), true);
      if (b.h) { c.primaryAxisSizingMode = "FIXED"; c.resize(w, b.h); }
    }
    if (b.items.length > n) { g.layoutWrap = "WRAP"; g.counterAxisSpacing = 10; g.primaryAxisSizingMode = "FIXED"; g.resize(682, g.height); g.counterAxisSizingMode = "AUTO"; }
    return g;
  },
  sign(b) {
    const r = frame("signatures", "HORIZONTAL", 40);
    for (const s of b.items) { const c = frame(s, "VERTICAL", 6); add(r, c); c.layoutGrow = 1; c.layoutSizingHorizontal = "FILL"; const l = LIB.line.createInstance(); add(c, l, true); l.resize(l.width, 36); add(c, txt(s, "B", 9.5, "Muted", { style: "SemiBold", upper: true, ls: 1.2 })); }
    return r;
  },
};

// ---------- pages
function contentPage(pg, doc, num) {
  const p = figma.createFrame(); p.name = pg.name; p.resize(794, 1123); p.fills = [paint("Paper")]; p.clipsContent = true;
  const hi = LIB.header.createInstance(); p.appendChild(hi); hi.x = 56; hi.y = 0; setProps(hi, { Document: doc.title, Module: pg.module || doc.module || "" });
  const fi = LIB.footer.createInstance(); p.appendChild(fi); fi.x = 56; fi.y = 1067; setProps(fi, { Page: String(num).padStart(2, "0") });
  const body = frame("content", "VERTICAL", pg.gap ?? 14); p.appendChild(body); body.x = 56; body.y = 90; body.resize(682, 10); body.counterAxisSizingMode = "FIXED"; body.primaryAxisSizingMode = "AUTO";
  for (const b of pg.blocks) { const node = B[b.t](b); add(body, node, !["eyebrow", "gap"].includes(b.t) && node.type !== "INSTANCE" ? true : false); if (node.type === "INSTANCE") node.layoutSizingHorizontal = "FILL"; }
  return p;
}
function coverPage(pg, doc) {
  const p = figma.createFrame(); p.name = pg.name; p.resize(794, 1123); p.fills = [paint("Ink")]; p.clipsContent = true;
  const glow = (x, y, w, h, c, o) => { const e = figma.createEllipse(); e.name = "glow"; e.resize(w, h); e.x = x; e.y = y; e.fills = [paint(c, o)]; e.effects = [{ type: "LAYER_BLUR", radius: Math.min(w, h) * 0.35, visible: true }]; p.appendChild(e); };
  glow(-120, 560, 560, 420, "Orange", 0.55); glow(380, 330, 520, 380, "Blue", 0.6); glow(240, 880, 320, 240, "Royal", 0.5);
  const wm = figma.createRectangle(); wm.name = "wordmark"; wm.resize(170, 26); wm.x = 64; wm.y = 56; wm.fills = [{ type: "IMAGE", imageHash: IMG.wordmarkCream, scaleMode: "FIT" }]; p.appendChild(wm);
  const meta = txt(pg.meta || doc.title, "B", 10, "Cream", { style: "Medium", upper: true, ls: 1.4, op: 0.7, align: "RIGHT" }); p.appendChild(meta); meta.x = 730 - meta.width; meta.y = 60;
  const pill = frame("pill", "HORIZONTAL", 0, [6, 14, 6, 14]); pill.cornerRadius = 999; strokeSides(pill, "Cream", 1, 1, 1, 1); pill.strokes = [paint("Cream", 0.4)];
  pill.appendChild(txt(pg.eyebrow, "B", 10, "Cream", { style: "Medium", upper: true, ls: 1.4 })); p.appendChild(pill); pill.x = 64; pill.y = 210;
  const t = txt(pg.title, "H", pg.titleSize || 80, "Cream", { lh: (pg.titleSize || 80) * 0.95, w: 640 }); p.appendChild(t); t.x = 64; t.y = 252;
  if (pg.accent) { const a = txt(pg.accent, "H", pg.titleSize || 80, "Orange", { lh: (pg.titleSize || 80) * 0.95, w: 640 }); p.appendChild(a); a.x = 64; a.y = t.y + t.height; }
  const last = p.children[p.children.length - 1];
  const sub = txt(pg.sub, "B", 16, "Cream", { lh: 24, op: 0.8, w: 380 }); p.appendChild(sub); sub.x = 64; sub.y = last.y + last.height + 28;
  const fx = [64, 326, 588], fw = [238, 238, 142];
  (pg.fields || []).forEach((f, k) => { const l = txt(f, "B", 9, "Cream", { style: "Medium", upper: true, ls: 1.3, op: 0.8 }); p.appendChild(l); l.x = fx[k]; l.y = 961; const ln = figma.createRectangle(); ln.name = "line"; ln.resize(fw[k], 1); ln.x = fx[k]; ln.y = 1003; ln.fills = [paint("Cream", 0.5)]; p.appendChild(ln); });
  const tag = txt("Strategy. Design. Growth.", "H", 13, "Cream"); p.appendChild(tag); tag.x = 64; tag.y = 1054;
  const lg = figma.createRectangle(); lg.name = "logo"; lg.resize(34, 32); lg.x = 696; lg.y = 1045; lg.fills = [{ type: "IMAGE", imageHash: IMG.logo, scaleMode: "FIT" }]; p.appendChild(lg);
  return p;
}

const made = [];
for (const DOC of DOCS) {
  let target = figma.root.children.find(p => p.name === DOC.figmaPage);
  if (!target) { target = figma.createPage(); target.name = DOC.figmaPage; }
  await figma.setCurrentPageAsync(target);
  for (const n of [...target.children]) if (n.name.startsWith(DOC.code + " ·")) n.remove();
  DOC.pages.forEach((pg, k) => {
    const p = pg.cover ? coverPage(pg, DOC) : contentPage(pg, DOC, k + 1);
    p.name = `${DOC.code} · ${String(k + 1).padStart(2, "0")} ${pg.name}`;
    p.x = k * 894; p.y = DOC.row * 1400;
    const over = !pg.cover && p.findOne(n => n.name === "content");
    made.push({ id: p.id, name: p.name, overflow: over ? Math.round(over.y + over.height - 1057) : 0 });
  });
}
return made;
