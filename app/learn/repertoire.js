/* Opening Repertoire: one main line of each opening, and your answer to EVERY legal move of the other side on the way (route learn/repertoire).
   learn/repertoire/index.json: [[id, title, side, answers]]. learn/repertoire/<ID>.json, made by tools/opening_replies from a Stockfish report:
     { id, t, side, plan, their, key, line: [san], ask: [the questions to go through], steps: [{ ply, ready, lead, top: [[move, %]], groups: [{ a, h, r, m: [[black, answer, why, also good, eval, plausible, line after the answer, why of each move in it,
       % of real games or null, opening it leads to or '']] }] }], why: [sentences] }
   ply is the other side's half-move in the main line. Groups put the moves with the same answer together; the first group is the usual answer.
   Lesson: read each step and tap any move to see the answer. Drill: the app plays any move, common ones more often, you answer.
   Saved in the course progress as P.rep['O01'] = { r: { step: 1 when read }, m: { 'step:black move': times right in a row (2 = known, 0 = missed) } } */
(() => {
  const START = 'learn/repertoire', KNOWN = 2, ROUND = 10;
  const DATA = {};
  let LIST = null, query = '';
  let loading = '', failed = false, serial = 0;
  let L = null;                                               // lesson page: { id, k, pick, c, last }
  let D = null;                                               // drill: { route, id, queue, q, c, last, sel, bad, say, over, fix, right, missed }
  let drag = null;

  const loadList = () => fetch('learn/repertoire/index.json').then(r => { if (!r.ok) throw new Error('index'); return r.json(); }).then(j => { LIST = j; });
  const sideName = s => (s === 'w' ? 'White' : 'Black');
  const other = s => (s === 'w' ? 'Black' : 'White');
  const titleOf = id => { const x = LIST.find(y => y[0] === id); return x ? x[1] : ''; };
  const load = id => fetch(`learn/repertoire/${id}.json`).then(r => { if (!r.ok) throw new Error(id); return r.json(); }).then(d => { DATA[id] = d; });
  const saved = id => (P.rep && P.rep[id]) || { r: {}, m: {} };
  const state = id => { P.rep = P.rep || {}; return (P.rep[id] = P.rep[id] || { r: {}, m: {} }); };
  const movesOf = s => s.groups.flatMap(g => g.m.map(m => ({ g, b: m[0], a: m[1], why: m[2] || g.r, ok: m[3], ev: m[4], w: m[5], line: m[6] ? m[6].split(' ') : [], y: m[7] || [], pc: m[8], to: m[9] || '' })));
  const total = d => d.steps.reduce((n, s) => n + movesOf(s).length, 0);
  const known = (id, k) => Object.keys(saved(id).m).filter(x => saved(id).m[x] >= KNOWN && (k === undefined || x.startsWith(k + ':'))).length;
  const page = (title, back, inner, cls = '') => `<div class="stack trn rep ${cls}"><div class="phead"><a class="btn back ghost" href="#${back}">‹ Back</a><h2>${esc(title)}</h2></div>${inner}</div>`;
  const bar = (n, all) => `<div class="tbar" role="progressbar" aria-valuenow="${n}" aria-valuemin="0" aria-valuemax="${all}"><i style="width:${all ? Math.round(100 * n / all) : 0}%"></i></div>`;
  const redraw = () => { if (tab === 'learn' && learnRoute[0] === 'repertoire') view(learnRoute.slice(1)); };
  const chessAt = (d, ply) => { const c = new Chess(); let m = null; for (let i = 0; i < ply; i++) m = c.move(d.line[i]); return { c, last: m ? m.from + m.to : '' }; };
  const no = (ply, san) => `${Math.floor(ply / 2) + 1}${ply % 2 ? '...' : '.'}${san}`;
  const after = (d, s) => (s.ply ? `After ${no(s.ply - 1, d.line[s.ply - 1])}` : 'The first move');
  /* the size of your advantage in words */
  const words = ev => (ev == null ? '' : ev >= 300 ? 'You are winning.' : ev >= 150 ? 'You are much better.' : ev >= 70 ? 'You are better.' : ev >= 30 ? 'You are a little better.' : ev > -60 ? 'About equal.' : ev > -150 ? 'You are a little worse.' : 'You are worse. Be careful.');
  const board = (c, d, o) => Trainer.boardHTML(c, d.side, Object.assign({ cls: 'rpboard' }, o));

  /* how the game can go on after the answer: X is the lesson or the drill, X.at counts the moves shown after the answer */
  const OTHER = 'If something else comes, ask the questions again. Nothing special? Bring out a new piece, castle, keep your centre pawns.';
  function lineHTML(X, d, s, q) {
    const at = X.at || 0, ply = i => s.ply + 2 + i;
    if (!q.line.length) return '';
    return `<section class="card repg"><p class="rept"><b>How the game can go on</b></p>
      <div class="tmoves"><button class="${at ? '' : 'on'}" data-rp="go" data-v="0">${esc(no(s.ply + 1, q.a))}</button>${q.line.map((m, i) => `${ply(i) % 2 ? '' : `<i>${ply(i) / 2 + 1}.</i>`}<button class="${at === i + 1 ? 'on' : ''}" data-rp="go" data-v="${i + 1}">${esc(m)}</button>`).join('')}</div>
      ${at ? `<p class="repl" aria-live="polite"><b>${esc(no(ply(at - 1), q.line[at - 1]))}</b> ${esc(d.why[q.y[at - 1]])}</p>` : ''}
      <div class="tnav"><button class="btn ghost" data-rp="go" data-v="${at - 1}" ${at ? '' : 'disabled'}>‹ Back</button><button class="btn ghost" data-rp="go" data-v="${at + 1}" ${at < q.line.length ? '' : 'disabled'}>Next move ›</button></div>
      <p class="repr">${OTHER}</p></section>`;
  }
  function goLine(X, q, s, n) {
    const d = DATA[X.id], fwd = n === (X.at || 0) + 1, all = [...d.line.slice(0, s.ply), q.b, q.a, ...q.line.slice(0, n)];
    const c = new Chess(); let m = null; for (const x of all) m = c.move(x);
    Object.assign(X, { c, last: m.from + m.to, at: n, slide: fwd, n: ++serial }); redraw();
  }

  /* ---------- pages ---------- */
  function view(r) {
    const [id, what, k] = r;
    if (failed) { failed = false; main.innerHTML = page('Opening Repertoire', 'learn', emptyCard('📡', 'Not loaded', 'Open it once with internet so it can be saved on this device.')); return; }
    if (!LIST || (LIST.some(x => x[0] === id) && !DATA[id])) {
      main.innerHTML = page('Opening Repertoire', LIST ? START : 'learn', '<p class="muted center">Loading…</p>');
      const h = LIST ? id : 'index'; if (loading !== h) { loading = h; (LIST ? load(id) : loadList()).catch(() => { failed = true; }).then(() => { loading = ''; redraw(); }); }
      return;
    }
    if (!LIST.some(x => x[0] === id)) { hub(); return; }
    const step = /^\d+$/.test(k || '') && DATA[id].steps[+k] ? +k : -1;
    if (what === 'read' && step >= 0) lesson(id, step);
    else if (what === 'drill') drill(id, step);
    else { L = D = null; opening(id); }
  }
  function hub() {
    L = D = null; const mine = LIST.filter(x => P.rep && P.rep[x[0]] && (known(x[0]) || Object.keys(saved(x[0]).r).length));
    main.innerHTML = page('Opening Repertoire', 'learn', `<section class="card tintro"><b>An answer to every move</b><p>Learn one main line. Then, at every step, learn what to play against each move the other side can make.</p></section>
      ${mine.length ? `<section class="tsec"><h3 class="tgh">My openings</h3>${mine.map(([id, t, s, n]) => `<a class="card trow" href="#${START}/${id}"><span class="tpc">${s === 'w' ? '♔' : '♚'}</span><span class="tn"><b>${esc(t)}</b><small>${sideName(s)} · ${known(id)} / ${n} answers known</small>${bar(known(id), n)}</span><span class="tst">›</span></a>`).join('')}</section>` : ''}
      <section class="tsec"><input class="linput" id="rpq" type="search" placeholder="Search ${LIST.length} openings…" aria-label="Search openings" autocomplete="off" spellcheck="false" value="${esc(query)}"><div id="rplist">${listHTML()}</div></section>`, 'thub');
    document.getElementById('rpq').addEventListener('input', e => { query = e.target.value; document.getElementById('rplist').innerHTML = listHTML(); });
  }
  function listHTML() {
    const q = query.trim().toLowerCase(), hit = LIST.filter(x => !q || x[1].toLowerCase().includes(q) || x[0].toLowerCase() === q);
    return [['O', 'Openings'], ['S', 'Systems'], ['G', 'Gambits']].map(([g, t]) => [t, hit.filter(x => x[0][0] === g)]).filter(x => x[1].length)
      .map(([t, l]) => `<h3 class="tgh">${t}</h3><div class="tgrid">${l.map(x => `<a class="tcell" href="#${START}/${x[0]}"><b>${esc(x[1])}</b><small>You play ${sideName(x[2])} · ${x[3]} answers</small></a>`).join('')}</div>`).join('') || '<p class="center">No opening with this name.</p>';
  }
  const planHTML = d => `<section class="card repg"><p class="rept"><b>After the opening: your plan</b></p><p class="repl">${esc(d.plan)}</p><p class="rept"><b>Their plan</b></p><p class="repl">${esc(d.their)}</p><p class="rept"><b>Watch</b></p><p class="repl">${esc(d.key)}</p>
    <div class="tnav"><a class="btn ghost" href="#learn/${d.id}">Open the lesson</a><a class="btn ghost" href="#${'learn/trainer'}/${d.id}/${d.side}">All lines (Trainer)</a></div></section>`;
  function opening(id) {
    const d = DATA[id], all = total(d), n = known(id), T = saved(id);
    const next = d.steps.findIndex((s, i) => !T.r[i]);
    main.innerHTML = page(d.t, START, `<section class="card thead"><p class="tline"><b>${n} / ${all} answers known</b><span>You play ${sideName(d.side)}</span></p>${bar(n, all)}
        <p class="repr">Main line: ${d.line.map((s, i) => (i % 2 ? '' : `${i / 2 + 1}.`) + esc(s)).join(' ')}</p></section>
      <section class="card repask"><b>Ask these after every move of ${other(d.side)}</b><ol>${d.ask.map(([q, a]) => `<li><b>${esc(q)}</b> ${esc(a)}</li>`).join('')}</ol></section>
      <a class="btn main wide" href="#${START}/${id}/${next < 0 ? 'drill' : 'read/' + next}">${next < 0 ? '🎯 Drill all steps' : next ? 'Continue the lesson' : 'Start the lesson'}</a>
      ${next < 0 ? '' : `<a class="btn ghost wide" href="#${START}/${id}/drill">🎯 Drill all steps</a>`}
      <h3 class="tgh">The steps</h3>
      <section class="tsteps">${d.steps.map((s, i) => { const m = movesOf(s).length, kn = known(id, i);
      return `<div class="tstep ${kn === m ? 'done' : i === next ? 'now' : ''}"><span class="tic">${kn === m ? '✓' : i + 1}</span><a class="tn" href="#${START}/${id}/read/${i}"><b>${esc(after(d, s))}</b><small>${esc(s.lead)}</small><small>${kn} / ${m} answers known</small></a><a class="tgo" href="#${START}/${id}/drill/${i}">Drill</a></div>`; }).join('')}</section>${planHTML(d)}`, 'topen');
  }

  /* the lesson: the usual answer first, then the exceptions; tap a Black move to see it on the board */
  function lesson(id, k) {
    const d = DATA[id], s = d.steps[k]; D = null;
    if (!L || L.id !== id || L.k !== k) { L = { id, k, pick: null, n: ++serial }; Object.assign(L, chessAt(d, s.ply)); L.slide = true; }
    const p = L.pick;
    main.innerHTML = page(after(d, s), `${START}/${id}`, `${board(L.c, d, { last: L.last, slide: L.slide, n: 'r' + L.n })}
      <section class="card tsay" aria-live="polite">${p ? `<b>${esc(no(s.ply, p.b))} ${L.shown ? '→ ' + esc(no(s.ply + 1, p.a)) : ''}</b><p>${L.shown ? esc(p.why) : 'What would you play?'}</p>${L.shown ? `<p class="repr">${words(p.ev)}</p>${p.to ? `<p class="repl">This can become the <a href="#learn/${p.to}">${esc(titleOf(p.to))}</a>.</p>` : ''}` : ''}` : `<b>${esc(s.lead)}</b><p>${esc(s.ready)}</p>${s.top && s.top.length ? `<p class="repl"><b>Learn these first</b> (played most in real games): ${s.top.map(([m, n]) => `${esc(m)} ${Math.round(n)}%`).join(', ')}.</p>` : ''}<p class="repr">${other(d.side)} has ${movesOf(s).length} moves here. Tap one to see the answer on the board.</p>`}</section>
      ${p && L.shown ? lineHTML(L, d, s, p) : ''}
      ${s.groups.map((g, gi) => `<section class="card repg"><p class="rept"><b>${esc(g.h)}</b>${g.a ? `<em class="ttag">${esc(g.a)}</em>` : ''}</p><p class="repr">${esc(g.r)}</p><div class="repm">${g.m.map((m, mi) => `<button class="${p && p.b === m[0] ? 'on' : m[8] >= 5 ? 'often' : ''}" data-rp="show" data-v="${gi}:${mi}">${esc(m[0])}${g.a ? '' : ` <i>→ ${esc(m[1])}</i>`}</button>`).join('')}</div></section>`).join('')}
      <a class="btn main wide" data-rp="read" href="#${START}/${id}/drill/${k}">🎯 Drill this step</a>
      ${k + 1 < d.steps.length ? `<a class="btn ghost wide" data-rp="read" href="#${START}/${id}/read/${k + 1}">Next step: ${esc(no(s.ply, d.line[s.ply]))} ${esc(no(s.ply + 1, d.line[s.ply + 1]))} ›</a>` : planHTML(d)}`, 'trun');
  }
  function show(gi, mi) {
    const d = DATA[L.id], s = d.steps[L.k], g = s.groups[gi], b = g.m[mi][0];
    Object.assign(L, chessAt(d, s.ply)); L.pick = movesOf(s).find(x => x.b === b); L.shown = false; L.at = 0; L.slide = true; L.n = ++serial;
    const m = L.c.move(b), me = L, n = L.n; L.last = m.from + m.to; redraw();
    const bd = main.querySelector('.rpboard'); if (bd && bd.getBoundingClientRect().top < 60) bd.scrollIntoView({ block: 'start', behavior: 'smooth' });
    setTimeout(() => {
      if (L !== me || L.n !== n) return;
      const a = L.c.move(L.pick.a); L.last = a.from + a.to; L.shown = true; L.n = ++serial; redraw();
    }, 1100);
  }

  /* ---------- the drill ---------- */
  /* missed answers first, then new ones; moves a person is more likely to play come up more often */
  function choose(id, step) {
    const d = DATA[id], T = saved(id).m, pool = [];
    d.steps.forEach((s, i) => { if (step < 0 || step === i) movesOf(s).forEach(m => pool.push(Object.assign(m, { k: i, key: `${i}:${m.b}` }))); });
    const weight = m => m.w * (T[m.key] === 0 ? 8 : T[m.key] >= KNOWN ? .25 : T[m.key] ? 2 : 3);
    return pool.map(m => [Math.random() ** (1 / weight(m)), m]).sort((a, b) => b[0] - a[0]).slice(0, ROUND).map(x => x[1]);
  }
  function drill(id, step) {
    const route = `${id}:${step}`; L = null;
    if (!D || D.route !== route) { D = { route, id, step, queue: choose(id, step), right: 0, missed: 0, asked: 0 }; D.all = D.queue.length; nextQ(); }
    drawDrill();
  }
  function nextQ() {
    const q = D.q = D.queue.shift(); D.over = D.fix = false; D.at = 0; D.sel = D.bad = D.say = null; D.n = ++serial;
    if (!q) { if (D.right + D.missed) { D.end = true; } return; }
    const s = DATA[D.id].steps[q.k]; Object.assign(D, chessAt(DATA[D.id], s.ply)); D.ready = false; D.slide = false;
    const me = D, n = D.n;
    setTimeout(() => { if (D !== me || D.n !== n) return; const m = D.c.move(q.b); D.last = m.from + m.to; D.slide = true; D.ready = true; D.n = ++serial; redraw(); }, 800);
  }
  const canMove = () => !!D && !D.end && D.ready && !D.over;
  function answer(from, to) {
    const m = D.c.moves({ square: from, verbose: true }).find(x => x.to === to); if (!m) return false;
    const q = D.q, T = state(D.id), right = m.san === q.a, also = !right && q.ok.includes(m.san);
    D.sel = null;
    if (also && !D.fix) { D.say = { k: 'info', t: `${m.san} is good too. Now find the move of this repertoire.` }; redraw(); return true; }
    if (!right) {
      if (!D.fix) { D.missed++; T.m[q.key] = 0; save(); D.queue.splice(Math.min(3, D.queue.length), 0, q); }
      D.fix = true; D.bad = to; D.say = { k: 'bad', t: `Not ${m.san}. Play ${q.a}. ${q.why}` }; redraw(); return true;
    }
    D.c.move(m.san); D.last = m.from + m.to; D.over = true; D.bad = null; D.n = ++serial;
    if (!D.fix) { D.right++; T.m[q.key] = Math.min(KNOWN, (T.m[q.key] || 0) + 1); save(); }
    D.say = { k: 'good', t: `${q.a}: ${q.why}` };
    redraw(); return true;
  }
  function drawDrill() {
    const d = DATA[D.id], back = `${START}/${D.id}`;
    if (D.end) {
      main.innerHTML = page('Drill', back, `<section class="card tend"><span class="tbig">${D.missed ? '✅' : '🏆'}</span><h3>Round done</h3><p>${D.right} right at once · ${D.missed} missed</p><p class="repr">${known(D.id)} / ${total(d)} answers known. An answer is known after ${KNOWN} right in a row.</p>
        <button class="btn main wide" data-rp="again">Another ${ROUND}</button><a class="btn ghost wide" href="#${back}">Back to the opening</a></section>`, 'trun');
      return;
    }
    const q = D.q, s = d.steps[q.k], hint = D.fix && !D.over ? new Chess(D.c.fen()).move(q.a) : null, left = D.queue.length + (D.over ? 0 : 1);
    main.innerHTML = page('Drill', back, `<p class="trtop"><span><b>${s.ply ? esc(no(s.ply - 1, d.line[s.ply - 1])) : ''} ${D.ready ? esc(s.ply % 2 ? q.b : no(s.ply, q.b)) : '…'}</b><small>${esc(d.t)} · you play ${sideName(d.side)}</small></span><em class="ttag">Step ${q.k + 1}</em></p>
      ${board(D.c, d, { last: D.last, slide: D.slide, n: 'd' + D.n, sel: D.sel, bad: D.bad, hint })}
      ${bar(D.right, D.right + left)}<p class="muted small center">${D.right} right · ${left} left</p>
      <section class="card tsay" aria-live="polite">${D.say ? `<p class="tmsg ${D.say.k}">${esc(D.say.t)}</p>` : ''}${D.over ? `<p class="repr">${words(q.ev)}</p>` : `<b>${D.ready ? `${other(d.side)} played ${esc(q.b)}. Your move.` : `${other(d.side)} is moving…`}</b>`}</section>
      ${D.over ? '<button class="btn main wide" data-rp="next">Next question →</button>' + lineHTML(D, d, s, q) : `<div class="tnav"><button class="btn ghost" data-rp="tell" ${D.ready && !D.fix ? '' : 'disabled'}>💡 Show me</button></div>`}`, 'trun');
    if (D.over && !D.at && !matchMedia('(pointer:coarse)').matches) main.querySelector('[data-rp=next]').focus({ preventScroll: true });
  }

  /* ---------- clicks and dragging ---------- */
  function act(a) {
    const what = a.dataset.rp;
    if (what === 'show') show(...a.dataset.v.split(':').map(Number));
    else if (what === 'read') { state(L.id).r[L.k] = 1; save(); return false; }                 // the link itself moves on
    else if (what === 'go') { const X = L || D, q = L ? L.pick : D.q; goLine(X, q, DATA[X.id].steps[L ? L.k : q.k], +a.dataset.v); }
    else if (what === 'next') { nextQ(); if (D.end) Progress.addXP(5); else redraw(); }
    else if (what === 'again') { D = null; redraw(); }
    else if (what === 'tell' && canMove()) { const T = state(D.id); D.missed++; T.m[D.q.key] = 0; save(); D.queue.splice(Math.min(3, D.queue.length), 0, D.q); D.fix = true; D.say = { k: 'info', t: `Play ${D.q.a}. ${D.q.why}` }; redraw(); }
    return true;
  }
  function tap(q) {
    if (!canMove()) return;
    const p = D.c.get(q), own = p && p.color === DATA[D.id].side;
    if (D.sel && D.sel !== q && !own && answer(D.sel, q)) return;
    D.sel = own && D.sel !== q ? q : null; D.bad = null; redraw();
  }
  function click(e) {
    const a = e.target.closest('[data-rp]'); if (a) return act(a);
    const q = e.target.closest('.rpboard [data-sq]'); if (q) { if (!drag || !drag.used) tap(q.dataset.sq); drag = null; return true; }
    return !!e.target.closest('.rep');
  }
  document.addEventListener('pointerdown', e => {
    drag = null; const s = e.target.closest('.rpboard [data-sq]'); if (!s || e.button || !canMove()) return;
    const p = D.c.get(s.dataset.sq); if (p && p.color === DATA[D.id].side) drag = { q: s.dataset.sq, x: e.clientX, y: e.clientY, id: e.pointerId, p, ghost: null, used: false };
  });
  addEventListener('pointermove', e => {
    if (!drag || drag.used || e.pointerId !== drag.id) return;
    if (!drag.ghost) {
      if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 8 || !canMove()) return;
      D.sel = drag.q; D.bad = null; redraw();
      const g = document.createElement('div'); drag.size = main.querySelector('.rpboard').getBoundingClientRect().width / 8 * 1.15;
      g.className = `pghost pc ${drag.p.color} p-${drag.p.type.toUpperCase()}`; g.style.width = g.style.height = drag.size + 'px'; document.body.appendChild(g); drag.ghost = g;
      const pc = main.querySelector(`.rpboard [data-sq="${drag.q}"] .pc`); if (pc) pc.style.opacity = '.25';
    }
    e.preventDefault(); drag.ghost.style.transform = `translate(${e.clientX - drag.size / 2}px,${e.clientY - drag.size / 2}px)`;
  }, { passive: false });
  const drop = (e, cancel) => {
    if (!drag || e.pointerId !== drag.id || !drag.ghost) return;
    const g = drag; g.ghost.remove(); g.used = true; setTimeout(() => { if (drag === g) drag = null; }, 0);
    if (!canMove()) { redraw(); return; }
    const el = cancel ? null : document.elementFromPoint(e.clientX, e.clientY), s = el && el.closest('.rpboard [data-sq]'), to = s ? s.dataset.sq : '';
    Board.skipAnim(true);
    if (!to || to === g.q || !answer(g.q, to)) { Board.skipAnim(false); D.sel = null; redraw(); }
  };
  addEventListener('pointerup', e => drop(e, false));
  addEventListener('pointercancel', e => drop(e, true));

  window.Repertoire = {
    view, click,
    card: () => `<a class="card trow tcard" href="#${START}"><span class="tpc">📒</span><span class="tn"><b>Opening Repertoire</b><small>An answer to every move, in 87 openings</small></span><span class="tst">›</span></a>`,
    files: () => (LIST ? Promise.resolve() : loadList()).then(() => ['learn/repertoire/index.json', ...LIST.map(x => `learn/repertoire/${x[0]}.json`)]),
    state: () => ({ D, L, DATA }),                            // read by the tests
  };
})();
