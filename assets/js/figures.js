// Moves the line drawings once, when they come into view. Each drawing is complete without this file:
// the motion only plays on top of it and is removed at the end. Marks: data-a="kind start seconds ...".
(() => {
  if (!Element.prototype.animate || !window.IntersectionObserver) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const soft = 'cubic-bezier(.3,.7,.2,1)', show = [{ opacity: 0 }, { opacity: 1 }];
  const build = (el) => {
    const [k, t, d, ...rest] = el.dataset.a.split(' '), at = { delay: t * 1000, duration: d * 1000, fill: 'both', easing: soft }, out = [];
    if (k === 'f') out.push(el.animate(show, at));
    if (k === 'm' || k === 'r') {
      const from = { transform: `translate(${rest[0]}px,${rest[1]}px)` }, to = { transform: 'translate(0,0)' };
      if (k === 'r') { from.opacity = 0; to.opacity = 1; }
      out.push(el.animate([from, to], at));
    }
    if (k === 'l') for (const x of el.children) {
      if (x.getTotalLength && /^(polyline|path)$/.test(x.tagName)) {
        const n = Math.ceil(x.getTotalLength()) + 1;
        out.push(x.animate([{ strokeDasharray: `${n} ${n}`, strokeDashoffset: n }, { strokeDasharray: `${n} ${n}`, strokeDashoffset: 0 }], { ...at, easing: 'ease-in-out' }));
      } else out.push(x.animate(show, { ...at, delay: (+t + d * 0.8) * 1000, duration: 150 }));
    }
    if (k === 'p') {
      const p = rest.map((s) => s.split(',').map(Number)), len = [0];
      for (let i = 1; i < p.length; i++) len.push(len[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
      out.push(el.animate(p.map(([x, y], i) => ({ opacity: 1, transform: `translate(${x}px,${y}px)`, offset: len[i] / len.at(-1) })), { ...at, fill: 'none', easing: 'ease-in-out' }));
    }
    return out;
  };
  const start = () => { for (const fig of document.querySelectorAll('.fig')) {
    const btn = fig.querySelector('.play');
    if (!btn) continue;
    // On a phone the two halves of a wide figure stack, so each half waits until it is in view.
    const parts = [...fig.querySelectorAll('svg')].map((svg) => ({ svg, marks: [...svg.querySelectorAll('[data-a]')], run: [], on: false }));
    const label = () => { btn.textContent = parts.some((p) => p.on) ? 'Stop' : 'Play again'; };
    const end = (p) => { const r = p.run; p.run = []; p.on = false; for (const a of r) a.cancel(); label(); };
    const load = (p) => { end(p); p.run = p.marks.flatMap(build); for (const a of p.run) a.pause(); };
    const play = (p) => {
      if (!p.run.length) load(p);
      const mine = p.run; p.on = true; label();
      for (const a of mine) a.play();
      Promise.all(mine.map((a) => a.finished)).then(() => { if (p.run === mine) end(p); }, () => {});
    };
    btn.addEventListener('click', () => { const stop = parts.some((p) => p.on); parts.forEach(end); if (!stop) parts.forEach(play); });
    btn.hidden = false;
    if (calm) { btn.textContent = 'Play'; continue; }
    try { parts.forEach(load); } catch { parts.forEach(end); continue; }
    for (const p of parts) {
      const eye = new IntersectionObserver(([e]) => { if (e.isIntersecting) { eye.disconnect(); if (!p.on && p.run.length) play(p); } }, { threshold: 0.4 });
      eye.observe(p.svg);
    }
    addEventListener('beforeprint', () => parts.forEach(end));
  } };
  start();
  window.msFigures = start;
})();
