// Light/dark switch and site search. Search uses the Pagefind index the build already makes.
(() => {
  const root = document.documentElement, btn = document.querySelector('[data-theme-toggle]');
  const dark = () => root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  const label = () => { btn.textContent = dark() ? 'Light' : 'Dark'; };
  btn.addEventListener('click', () => {
    root.dataset.theme = dark() ? 'light' : 'dark';
    try { localStorage.setItem('ms-theme', root.dataset.theme); } catch {}
    label();
  });
  label();

  // Marks the page as moved, so the header that stays in view gets its line.
  const moved = () => root.classList.toggle('moved', scrollY > 8);
  addEventListener('scroll', moved, { passive: true }); moved();

  const box = document.getElementById('search'), q = document.getElementById('q'), out = document.getElementById('q-out'), note = document.getElementById('q-note');
  let engine, turn = 0;
  const find = window.msSearch || (async (text) => {
    engine ||= await import('/pagefind/pagefind.js');
    const r = await engine.search(text);
    return Promise.all(r.results.slice(0, 12).map(async (x) => { const d = await x.data(); return { url: d.url, title: d.meta.title, text: d.plain_excerpt || d.excerpt.replace(/<[^>]+>/g, '') }; }));
  });
  const open = () => { box.showModal(); q.focus(); };
  document.querySelector('[data-search]').addEventListener('click', open);
  box.addEventListener('click', (e) => { if (e.target === box || e.target.closest('#q-out a')) box.close(); });
  addEventListener('keydown', (e) => { if (e.key === '/' && !box.open && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); open(); } });
  q.addEventListener('input', async () => {
    const me = ++turn, text = q.value.trim();
    if (text.length < 2) { out.replaceChildren(); note.textContent = ''; return; }
    try {
      const hits = await find(text);
      if (me !== turn) return;
      note.textContent = hits.length ? `${hits.length} ${hits.length === 1 ? 'page' : 'pages'}` : 'No pages match. Try another word.';
      out.replaceChildren(...hits.map((h) => {
        const li = document.createElement('li'), d = document.createElement('div'), a = document.createElement('a'), p = document.createElement('p');
        a.href = h.url; a.textContent = h.title; p.textContent = h.text; d.append(a, p); li.append(d); return li;
      }));
    } catch { note.textContent = 'Search is not available right now.'; }
  });
})();
