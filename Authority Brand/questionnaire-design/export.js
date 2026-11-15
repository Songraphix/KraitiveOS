// Serializes each rendered page into a compact tree for rebuilding in Figma.
// Runs only with ?export, after fill.js has finished. Output: <script id="figma-data">.
window.__figmaExport = () => {
  const R = v => Math.round(v * 10) / 10;
  const px = v => parseFloat(v) || 0;
  const hex = c => {
    const m = c && c.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const [r, g, b, a = 1] = m[1].split(',').map(Number);
    if (+a === 0) return null;
    const h = [r, g, b].map(n => Math.round(n).toString(16).padStart(2, '0')).join('');
    return +a < 1 ? h + Math.round(a * 255).toString(16).padStart(2, '0') : h;
  };
  const fam = f => (f.includes('Coolvetica') ? 'C' : f.includes('Caveat') ? 'K' : 'S');
  const runStyle = cs => [fam(cs.fontFamily) + Math.round(px(cs.fontWeight) / 100), R(px(cs.fontSize)), hex(cs.color) || '000000',
    cs.letterSpacing === 'normal' ? 0 : R(px(cs.letterSpacing)), cs.textTransform === 'uppercase' ? 1 : 0];
  const lineHeight = cs => (cs.lineHeight === 'normal' ? 0 : R(px(cs.lineHeight)));

  const isVisual = (el, cs) => {
    if (el.tagName === 'IMG' || el.tagName === 'svg') return true;
    if (hex(cs.backgroundColor)) return true;
    if (cs.backgroundImage !== 'none') return true;
    if (cs.boxShadow !== 'none' && !el.classList.contains('page')) return true;
    return ['Top', 'Right', 'Bottom', 'Left'].some(s => px(cs['border' + s + 'Width']) > 0 && cs['border' + s + 'Style'] !== 'none');
  };
  const isInlineOnly = el => [...el.childNodes].every(n => {
    if (n.nodeType === 3) return true;
    if (n.nodeType !== 1) return true;
    if (n.tagName === 'BR') return true;
    const cs = getComputedStyle(n);
    return cs.display === 'inline' && !isVisual(n, cs) && isInlineOnly(n);
  });
  const hasText = el => /\S/.test(el.textContent);

  // Collect styled runs with CSS whitespace collapsing.
  const collectRuns = el => {
    const raw = [];
    const walk = node => {
      for (const n of node.childNodes) {
        if (n.nodeType === 3) raw.push([n.textContent, runStyle(getComputedStyle(n.parentElement))]);
        else if (n.nodeType === 1 && n.tagName === 'BR') raw.push(['\n', null]);
        else if (n.nodeType === 1) walk(n);
      }
    };
    walk(el);
    const runs = [];
    let lastSpace = true;
    for (const [txt, st] of raw) {
      let out = '';
      if (txt === '\n' && st === null) {
        if (runs.length && runs[runs.length - 1][0].endsWith(' ')) runs[runs.length - 1][0] = runs[runs.length - 1][0].slice(0, -1);
        if (runs.length) runs[runs.length - 1][0] += '\n';
        lastSpace = true;
        continue;
      }
      for (const ch of txt) {
        if (/\s/.test(ch)) { if (!lastSpace) { out += ' '; lastSpace = true; } }
        else { out += ch; lastSpace = false; }
      }
      if (!out) continue;
      const prev = runs[runs.length - 1];
      if (prev && JSON.stringify(prev[1]) === JSON.stringify(st)) prev[0] += out;
      else runs.push([out, st]);
    }
    while (runs.length && /\s$/.test(runs[runs.length - 1][0])) {
      runs[runs.length - 1][0] = runs[runs.length - 1][0].replace(/\s+$/, '');
      if (!runs[runs.length - 1][0]) runs.pop();
    }
    return runs.map(([t, s]) => [t, ...s]);
  };

  const lineRects = range => {
    const rs = [...range.getClientRects()].filter(r => r.width > 0.5 && r.height > 0.5);
    const tops = [];
    for (const r of rs) if (!tops.some(t => Math.abs(t - r.top) < 4)) tops.push(r.top);
    return { rs, lines: tops.length };
  };

  const rotationOf = (el, cs) => {
    let a = 0;
    const m = cs.transform.match(/matrix\(([^)]+)\)/);
    if (m) { const [ca, sb] = m[1].split(',').map(Number); a = Math.atan2(sb, ca) * 180 / Math.PI; }
    if (cs.writingMode.startsWith('vertical')) a += 90;
    a = ((a % 360) + 360) % 360;
    return a > 180 ? a - 360 : a; // CSS clockwise degrees
  };

  const textNode = (el, origin) => {
    const cs = getComputedStyle(el);
    const runs = collectRuns(el);
    if (!runs.length) return null;
    const lh = lineHeight(cs);
    const rot = rotationOf(el, cs);
    if (Math.abs(rot) > 45) {
      const b = el.getBoundingClientRect();
      return { t: 'x', rot: R(-rot), cx: R(b.left + b.width / 2 - origin.x), cy: R(b.top + b.height / 2 - origin.y), lh, runs, one: 1 };
    }
    const range = document.createRange();
    range.selectNodeContents(el);
    const { rs, lines } = lineRects(range);
    if (!rs.length) return null;
    const l = Math.min(...rs.map(r => r.left)), r = Math.max(...rs.map(r => r.right));
    const first = rs.reduce((a, b) => (b.top < a.top ? b : a));
    const y = lh ? first.top - (lh - first.height) / 2 : first.top;
    const al = { center: 'C', right: 'R', end: 'R' }[cs.textAlign] || 'L';
    if (lines <= 1 && !runs.some(x => x[0].includes('\n'))) {
      return { t: 'x', one: 1, l: R(l - origin.x), r: R(r - origin.x), y: R(y - origin.y), al, lh, runs };
    }
    const b = el.getBoundingClientRect();
    const cl = b.left + px(cs.paddingLeft) + px(cs.borderLeftWidth);
    const cw = b.width - px(cs.paddingLeft) - px(cs.paddingRight) - px(cs.borderLeftWidth) - px(cs.borderRightWidth);
    return { t: 'x', x: R(cl - origin.x), y: R(y - origin.y), w: R(cw + 1), al, lh, runs };
  };

  // Single-line fragments for loose text inside mixed containers.
  const fragments = (tn, origin, out) => {
    const cs = getComputedStyle(tn.parentElement);
    const st = runStyle(cs), lh = lineHeight(cs);
    const range = document.createRange();
    const lines = [];
    const text = tn.textContent;
    for (let i = 0; i < text.length; i++) {
      range.setStart(tn, i); range.setEnd(tn, i + 1);
      const rr = range.getClientRects()[0];
      if (!rr) continue;
      let line = lines.find(L => Math.abs(L.top - rr.top) < 4);
      if (!line) { line = { top: rr.top, h: rr.height, l: rr.left, r: rr.right, s: '' }; lines.push(line); }
      line.s += text[i]; line.l = Math.min(line.l, rr.left); line.r = Math.max(line.r, rr.right);
    }
    for (const L of lines) {
      const s = L.s.replace(/\s+/g, ' ').trim();
      if (!s) continue;
      const y = lh ? L.top - (lh - L.h) / 2 : L.top;
      out.push({ t: 'x', one: 1, l: R(L.l - origin.x), r: R(L.r - origin.x), y: R(y - origin.y), al: 'L', lh, runs: [[s, ...st]] });
    }
  };
  const inlineFragments = (el, origin, out) => {
    for (const n of el.childNodes) {
      if (n.nodeType === 3 && /\S/.test(n.textContent)) fragments(n, origin, out);
      else if (n.nodeType === 1) inlineFragments(n, origin, out);
    }
  };

  const radius = (cs, w, h) => ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft'].map(c => {
    const v = cs['border' + c + 'Radius'];
    const n = v.endsWith('%') ? (px(v) / 100) * Math.min(w, h) : px(v);
    return R(Math.min(n, Math.min(w, h) / 2));
  });

  const frameOf = (el, cs, b, origin) => {
    const f = { t: 'f', n: el.classList[0] || el.tagName.toLowerCase(), x: R(b.left - origin.x), y: R(b.top - origin.y), w: R(b.width), h: R(b.height), k: [] };
    const bg = hex(cs.backgroundColor);
    if (bg) f.bg = bg;
    if (cs.backgroundImage.startsWith('linear-gradient')) { const c = cs.backgroundImage.match(/rgba?\([^)]+\)/); if (c) f.bg = hex(c[0]); }
    const rad = radius(cs, b.width, b.height);
    if (rad.some(Boolean)) f.r = rad.every(v => v === rad[0]) ? rad[0] : rad;
    const sides = ['Top', 'Right', 'Bottom', 'Left'];
    const wts = sides.map(s => (cs['border' + s + 'Style'] !== 'none' ? R(px(cs['border' + s + 'Width'])) : 0));
    if (wts.some(Boolean)) {
      const si = wts.findIndex(Boolean);
      f.s = { c: hex(cs['border' + sides[si] + 'Color']) || '000000', w: wts.every(v => v === wts[0]) ? wts[0] : wts };
      if (cs['border' + sides[si] + 'Style'] === 'dashed') f.s.d = 1;
    }
    if (cs.boxShadow !== 'none' && !el.classList.contains('page')) {
      const m = cs.boxShadow.match(/(rgba?\([^)]+\))\s+(-?[\d.]+)px\s+(-?[\d.]+)px\s+([\d.]+)px(?:\s+(-?[\d.]+)px)?/);
      if (m) f.sh = [hex(m[1]) || '00000030', +m[2], +m[3], +m[4], +(m[5] || 0)];
    }
    if (+cs.opacity < 1) f.o = +cs.opacity;
    if (cs.overflow === 'hidden' || cs.overflowX === 'hidden') f.clip = 1;
    if (cs.clipPath.startsWith('polygon')) {
      const pts = cs.clipPath.slice(8, -1).split(',').map(p => p.trim().split(/\s+/).map((v, i) => R(v.endsWith('%') ? px(v) / 100 * (i ? b.height : b.width) : px(v))));
      f.k.push({ t: 'p', pts, c: f.bg });
      delete f.bg; delete f.r;
    }
    return f;
  };

  const walk = (el, origin, out) => {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return;
    const b = el.getBoundingClientRect();
    const z = cs.position !== 'static' && cs.zIndex !== 'auto' ? +cs.zIndex : 0;

    if (el.tagName === 'IMG') {
      out.push({ t: 'i', z, src: el.getAttribute('src').split('/').pop(), x: R(b.left - origin.x), y: R(b.top - origin.y), w: R(b.width), h: R(b.height), r: radius(cs, b.width, b.height), o: +cs.opacity < 1 ? +cs.opacity : undefined });
      return;
    }
    if (el.tagName === 'svg') {
      const clone = el.cloneNode(true);
      clone.setAttribute('width', R(b.width)); clone.setAttribute('height', R(b.height));
      clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
      clone.querySelectorAll('text').forEach(t => t.remove());
      const col = cs.color.match(/\d+/g).slice(0, 3).map(Number);
      const svg = clone.outerHTML.replace(/currentColor/g, 'rgb(' + col.join(',') + ')');
      out.push({ t: 'v', z, x: R(b.left - origin.x), y: R(b.top - origin.y), w: R(b.width), h: R(b.height), svg });
      for (const t of el.querySelectorAll('text')) {
        const tb = t.getBoundingClientRect(), ts = getComputedStyle(t);
        out.push({ t: 'x', one: 1, l: R(tb.left - origin.x), r: R(tb.right - origin.x), y: R(tb.top - origin.y), al: 'L', lh: 0,
          runs: [[t.textContent, fam(ts.fontFamily) + Math.round(px(ts.fontWeight) / 100), R(px(ts.fontSize)), hex(ts.fill) || '000000', R(px(ts.letterSpacing) || 0), 0]] });
      }
      return;
    }
    if (cs.backgroundImage.startsWith('radial-gradient')) {
      const c = cs.backgroundImage.match(/rgba?\([^)]+\)/);
      out.push({ t: 'g', z, x: R(b.left - origin.x), y: R(b.top - origin.y), w: R(b.width), h: R(b.height), c: hex(c[0]) });
      return;
    }

    let target = out, here = origin;
    if (isVisual(el, cs)) {
      const f = frameOf(el, cs, b, origin);
      f.z = z;
      out.push(f);
      target = f.k; here = { x: b.left, y: b.top };
    }
    if (hasText(el) && isInlineOnly(el)) {
      const tnode = textNode(el, here);
      if (tnode) target.push(tnode);
      return;
    }
    for (const n of el.childNodes) {
      if (n.nodeType === 3 && /\S/.test(n.textContent)) fragments(n, here, target);
      else if (n.nodeType === 1) {
        const ccs = getComputedStyle(n);
        if (ccs.display === 'inline' && !isVisual(n, ccs) && n.tagName !== 'BR') inlineFragments(n, here, target);
        else walk(n, here, target);
      }
    }
  };

  const sortZ = list => {
    list.forEach((n, i) => (n._i = i));
    list.sort((a, b) => (a.z || 0) - (b.z || 0) || a._i - b._i);
    list.forEach(n => { delete n._i; delete n.z; if (n.k) sortZ(n.k); });
  };

  const pages = [...document.querySelectorAll('.page')].map(pg => {
    const b = pg.getBoundingClientRect();
    const cs = getComputedStyle(pg);
    const root = { t: 'f', n: 'page', x: 0, y: 0, w: R(b.width), h: R(b.height), bg: hex(cs.backgroundColor), clip: 1, k: [] };
    for (const c of pg.children) walk(c, { x: b.left, y: b.top }, root.k);
    sortZ(root.k);
    return { id: pg.id, kind: pg.classList[1], root };
  });
  const s = document.createElement('script');
  s.type = 'application/json'; s.id = 'figma-data';
  s.textContent = JSON.stringify(pages);
  document.body.appendChild(s);
};
