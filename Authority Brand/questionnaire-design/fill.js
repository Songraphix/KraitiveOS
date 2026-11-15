// Grows answer space so every content page is filled to the bottom margin.
(async () => {
  await document.fonts.ready;
  await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; })));
  const slackOf = body => {
    const kids = [...body.children];
    if (!kids.length) return 0;
    const bottom = Math.max(...kids.map(k => k.getBoundingClientRect().bottom));
    return body.getBoundingClientRect().bottom - bottom - 8;
  };
  for (const body of document.querySelectorAll('.page.content .p-body')) {
    // 1. tables and fixed panels stretch to fill
    const stretch = body.querySelector('[data-stretch]');
    if (stretch) {
      const s = slackOf(body);
      if (s > 0) stretch.style.height = (stretch.getBoundingClientRect().height + s) + 'px';
      continue;
    }
    // 2. otherwise add ruled lines, one balanced pass at a time
    const groups = [...body.querySelectorAll('.lines:not(.fixed)')];
    if (!groups.length) continue;
    for (let pass = 0; pass < 20 && slackOf(body) >= 26; pass++) {
      const added = [];
      for (const g of groups) {
        const ln = document.createElement('div');
        ln.className = 'ln';
        g.appendChild(ln);
        added.push(ln);
      }
      while (slackOf(body) < 0 && added.length) added.pop().remove();
      if (added.length < groups.length) break;
    }
  }
  document.documentElement.classList.add('filled');
  if (location.search.includes('export') && window.__figmaExport) window.__figmaExport();
})();
