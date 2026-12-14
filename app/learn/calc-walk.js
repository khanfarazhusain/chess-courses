'use strict';
/* Calculate it on the board (learn/calc-walk.js): every course example, calculated step by step the way the course
 * teaches it (the move loop and the calculation protocol of how-to-play/HOW_TO_PLAY_A_GAME.md):
 *   look (material, loose pieces, his king) → candidates (checks, captures, threats, each judged in one word)
 *   → the candidates the course tested and dropped → the line move by move, with all his answers before each of his
 *   moves and the course's answer to his other tries → stop at a quiet position and judge it in one word → the idea.
 * Each step is drawn on the app's board (2D/3D, the player's theme and pieces) with arrows and marked squares;
 * Back / Next (or the arrow keys, or a swipe) walk through the steps.
 *
 * The steps are built from the course text by app/tools/build_calc.py into course/calc/U###.json (loaded when needed).
 *   CalcWalk.has(id)       true when the example has a walkthrough (course/calc/index.json is loaded at start)
 *   CalcWalk.button(e)     the "Calculate it step by step" button for example e (empty when there is none)
 *   CalcWalk.open(id)      open the walkthrough of example id
 */
(function () {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\b(U\d{3})\b/g, '<span class="cwu">$1</span>');
  const GROUPS = { start: ['▶', 'Start'], look: ['👁', 'Look'], cands: ['🎯', 'Candidates'], reply: ['🛡', 'His answers'], calc: ['🧮', 'Calculate'], judge: ['⚖', 'Judge'], idea: ['💡', 'Idea'] };
  const KINDS = ['his', 'threat', 'check', 'capture', 'out', 'pick'];
  let IDX = null;                          // lesson -> list of example ids with a walkthrough
  const DATA = {};                         // lesson -> { id: walk }
  let W = null, id = '', step = 0, flip = false, title = '';

  fetch('course/calc/index.json').then(r => r.ok ? r.json() : null).then(j => { IDX = j; refreshButtons(); }).catch(() => {});
  const lessonOf = x => String(x).split('.')[0];
  const has = x => { const L = IDX && IDX[lessonOf(x)]; return Array.isArray(L) && L.includes(String(x).split('.')[1]); };
  function load(U) {
    if (DATA[U]) return Promise.resolve(DATA[U]);
    return fetch(`course/calc/${U}.json`).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(j => (DATA[U] = j));
  }
  /* buttons drawn before the index arrived are shown once it is here */
  function refreshButtons() { document.querySelectorAll('[data-cw]').forEach(b => { b.hidden = !has(b.dataset.cw); }); }
  function button(e, big) {
    if (!e || !e.id || !e.fen || e.bk === 'part' || e.bk === 'hand') return '';
    return `<button class="btn ${big ? 'main' : 'ghost'} wide cwbtn" data-cw="${esc(e.id)}" data-cwt="${esc(`${e.id.split('.')[0]} · Example ${e.n} · ${e.t}`)}" ${IDX && !has(e.id) ? 'hidden' : ''}>🧮 Calculate it step by step, the course way</button>`;
  }

  /* ---------- the board with arrows and marked squares ---------- */
  function boardHTML(st) {
    const files = 'abcdefgh', rows = st.fen.split(' ')[0].split('/');
    const grid = rows.map(r => { const o = []; for (const ch of r) { if (/\d/.test(ch)) for (let i = 0; i < +ch; i++) o.push(null); else o.push(ch); } return o; });
    const marks = {}; (st.sq || []).forEach(([q, k]) => { (marks[q] = marks[q] || []).push(k); });
    const mv = st.mv || '';
    let h = '';
    for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
      const R = flip ? 7 - r : r, F = flip ? 7 - f : f, sq = files[F] + (8 - R), p = grid[R][F];
      const cls = ['sq', (f + r) % 2 ? 'dk' : 'lt'];
      if (mv.slice(0, 2) === sq) cls.push('hfrom'); if (mv.slice(2, 4) === sq) cls.push('hto');
      (marks[sq] || []).forEach(k => cls.push('lm-' + k));
      const co = (f === 0 ? `<em class="rk">${8 - R}</em>` : '') + (r === 7 ? `<em class="fl">${files[F]}</em>` : '');
      h += `<div class="${cls.join(' ')}" data-sq="${sq}">${co}${p ? `<span class="pc ${p === p.toUpperCase() ? 'w' : 'b'} p-${p.toUpperCase()}"></span>` : ''}</div>`;
    }
    const xy = q => { const f = q.charCodeAt(0) - 97, rk = +q[1] - 1; return flip ? [7 - f + 0.5, rk + 0.5] : [f + 0.5, 7 - rk + 0.5]; };
    const arrows = (st.ar || []).map(([a, b, k, lab]) => {
      const [x1, y1] = xy(a), [x2, y2] = xy(b), dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len;
      const sx = x1 + ux * 0.25, sy = y1 + uy * 0.25, ex = x2 - ux * 0.32, ey = y2 - uy * 0.32, lx = x1 + dx * (len < 1.6 ? 0.62 : 0.5), ly = y1 + dy * (len < 1.6 ? 0.62 : 0.5);
      return `<g class="la a-${k}"><line x1="${sx.toFixed(2)}" y1="${sy.toFixed(2)}" x2="${ex.toFixed(2)}" y2="${ey.toFixed(2)}" marker-end="url(#cwh-${k})"/>${lab ? `<circle cx="${lx.toFixed(2)}" cy="${ly.toFixed(2)}" r=".22"/><text x="${lx.toFixed(2)}" y="${(ly + 0.09).toFixed(2)}">${esc(lab)}</text>` : ''}</g>`;
    }).join('');
    const defs = `<defs>${KINDS.map(k => `<marker id="cwh-${k}" class="a-${k}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="2.6" markerHeight="2.6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z"/></marker>`).join('')}</defs>`;
    const turn = st.fen.split(' ')[1] === 'b' ? 'Black' : 'White';
    const sw = window.Board ? Board.switchHTML() : '';
    return `<div class="bwrap"><div class="board lpboard cwboard" role="img" aria-label="Chess board"${mv ? ` data-mv="${mv.slice(0, 4)}" data-pos="cw${esc(st.fen)}"` : ''}>${h}<svg class="lparrows" viewBox="0 0 8 8" aria-hidden="true">${defs}${arrows}</svg></div>` +
      `<div class="bturn"><i class="${turn === 'White' ? 'tw' : 'tb'}"></i>${turn} to move${sw}</div></div>`;
  }

  /* ---------- the sheet ---------- */
  function legend(st) {
    const used = new Set((st.ar || []).map(a => a[2])), m = new Set((st.sq || []).map(a => a[1]));
    const L = [['pick', 'course move'], ['check', 'check'], ['capture', 'capture'], ['threat', 'threat'], ['his', 'his move'], ['out', 'other try']].filter(([k]) => used.has(k)).map(([k, t]) => `<span class="a-${k}">${t}</span>`);
    const S = [['target', 'his loose piece'], ['danger', 'our loose piece'], ['weak', 'his king'], ['zone', 'squares his king cannot use']].filter(([k]) => m.has(k)).map(([k, t]) => `<span class="cwm m-${k}">${t}</span>`);
    return L.length || S.length ? `<div class="lplg">${L.join('')}${S.join('')}</div>` : '';
  }
  function html() {
    const steps = W.steps, st = steps[step], g = GROUPS[st.g] || ['•', st.g];
    const groups = []; steps.forEach((s, i) => { if (!groups.length || groups[groups.length - 1][0] !== s.g) groups.push([s.g, i]); });
    const chips = groups.map(([k, i]) => `<button class="cwchip ${st.g === k ? 'on' : ''}" data-cwgo="${i}">${(GROUPS[k] || ['•'])[0]} ${(GROUPS[k] || ['', k])[1]}</button>`).join('');
    return `<div class="cwsheet" role="dialog" aria-modal="true" aria-label="Calculate it step by step">
      <div class="cwhead"><div><span class="eyebrow green">Calculate it the course way</span><b>${esc(title)}</b></div><button class="cwx" data-cwx aria-label="Close">✕</button></div>
      <div class="cwchips">${chips}</div>
      ${boardHTML(st)}
      ${legend(st)}
      <div class="cwstep"><span class="cwg">${g[0]} ${esc(g[1])} · step ${step + 1} of ${steps.length}</span><h3>${esc(st.h)}</h3>${(st.t || '').split('\n\n').map(p => `<p>${md(p).replace(/\n/g, '<br>')}</p>`).join('')}</div>
      <div class="cwnav"><button class="btn ghost" data-cwstep="-1" ${step ? '' : 'disabled'}>◀ Back</button><button class="btn main" data-cwstep="1">${step < steps.length - 1 ? 'Next ▶' : 'Done ✓'}</button></div>
      <div class="cwbar"><i style="width:${((step + 1) / steps.length * 100).toFixed(1)}%"></i></div>
    </div>`;
  }
  let ov = null;
  function draw() { if (ov) ov.innerHTML = html(); }
  function close() { if (ov) { ov.remove(); ov = null; document.body.classList.remove('cwopen'); } }
  function open(x, t) {
    const U = lessonOf(x);
    close();
    ov = document.createElement('div'); ov.className = 'cwov';
    ov.innerHTML = '<div class="cwsheet"><p class="muted">Loading the calculation…</p></div>';
    document.body.appendChild(ov); document.body.classList.add('cwopen');
    load(U).then(d => {
      if (!ov) return;
      W = d[x]; id = x; step = 0;
      if (!W) { ov.innerHTML = '<div class="cwsheet"><p class="muted">This example has no position to calculate on the board.</p><button class="btn ghost wide" data-cwx>Close</button></div>'; return; }
      flip = W.steps[0].fen.split(' ')[1] === 'b';
      title = t || x;
      draw();
    }).catch(() => { if (ov) ov.innerHTML = '<div class="cwsheet"><p class="muted">Could not load the calculation (no internet?).</p><button class="btn ghost wide" data-cwx>Close</button></div>'; });
  }
  function go(n) {
    if (!W) return;
    if (n >= W.steps.length) { close(); return; }
    step = Math.max(0, Math.min(W.steps.length - 1, n)); draw();
    const s = ov && ov.querySelector('.cwstep'); if (s) s.scrollTop = 0;
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-cw]');
    if (b) { e.preventDefault(); e.stopPropagation(); open(b.dataset.cw, b.dataset.cwt || b.closest('.readbox, details, .card')?.querySelector('.extitle, summary b')?.textContent || ''); return; }
    if (!ov || !ov.contains(e.target)) return;
    if (e.target === ov || e.target.closest('[data-cwx]')) { close(); return; }
    const s = e.target.closest('[data-cwstep]'); if (s) { go(step + +s.dataset.cwstep); return; }
    const c = e.target.closest('[data-cwgo]'); if (c) go(+c.dataset.cwgo);
  }, true);
  document.addEventListener('keydown', e => {
    if (!ov || !W) return;
    if (e.key === 'ArrowRight') { go(step + 1); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { go(step - 1); e.preventDefault(); }
    else if (e.key === 'Escape') close();
  });
  let tx = null;
  document.addEventListener('touchstart', e => { if (ov && e.target.closest('.cwboard')) tx = e.touches[0].clientX; }, { passive: true });
  document.addEventListener('touchend', e => {
    if (tx == null) return; const dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 50) go(step + (dx < 0 ? 1 : -1));
  }, { passive: true });

  window.CalcWalk = { has, hasLesson: U => !!(IDX && IDX[U]), button, open, close, files: () => IDX ? Object.keys(IDX).map(U => `course/calc/${U}.json`) : [] };
})();
