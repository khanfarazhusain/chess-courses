/* Opening Trainer: learn one opening until every line of it is remembered (route learn/trainer).
   The lines come from learn/train/<ID>.json, built from the course by tools/build_trainer.py.
   Five steps, each one opens the next: 1 understand, 2 main line from memory, 3 every line, 4 traps and plans, 5 exam.
   After the exam every line comes back after 1, 3, 7 and 21 days; a forgotten line starts again from 1 day.
   Saved in the course progress as P.trainer['O13b'] (opening + side):
     s: steps passed, c: clean main-line runs, x: exam lines already right, off: lines switched off, won: day of the trophy,
     l: { line: [learned 0/1, revision level 0-4 or -1 before the exam, due day] }, mv: { 'line:ply': times forgotten }, u: last used */
(() => {
  const STEPS = [['📖', 'Understand', 'See the main line and why every move is played.'],
    ['🧠', 'Play from memory', 'Play your moves of the main line 3 times without a mistake.'],
    ['🌳', 'Learn every line', 'The app plays the other moves. A missed line comes back until you know it.'],
    ['🪤', 'Traps and plans', 'Avoid the traps, punish mistakes and know your plan.'],
    ['🎓', 'Exam', 'Every line, no hints.']];
  const GAP = [1, 3, 7, 21, 60], CLEAN = 3, FILES = 'abcdefgh', START = 'learn/trainer';
  const DATA = {};                                            // opening id -> its lines, once loaded
  let INDEX = null, failed = false, loading = null;
  let R = null;                                               // the run on the board now
  let drag = null, query = '', showOff = false, sure = '', serial = 0;

  /* ---------- data and saved progress ---------- */
  const get = f => fetch(`learn/train/${f}.json`).then(r => { if (!r.ok) throw new Error(f); return r.json(); });
  const loadIndex = () => (INDEX ? Promise.resolve() : get('index').then(j => { INDEX = j; }));
  const loadOpening = id => (DATA[id] ? Promise.resolve() : get(id).then(d => { d.lines.forEach(l => { l.mv = l.m.split(' '); }); DATA[id] = d; }));
  const info = id => INDEX && INDEX.find(x => x[0] === id);
  const all = () => (P.trainer = P.trainer || {});
  const fresh = () => ({ s: [0, 0, 0, 0, 0], c: 0, x: {}, off: [], l: {}, mv: {}, u: 0, won: '' });
  const saved = k => all()[k] || fresh();
  const state = k => (all()[k] = all()[k] || fresh());
  const store = k => { state(k).u = Date.now(); save(); };
  const split = k => [k.slice(0, -1), k.slice(-1)];
  const sideName = s => (s === 'w' ? 'White' : 'Black');
  const isMine = (ply, side) => (ply % 2 === 0) === (side === 'w');
  const linesOf = (id, side) => DATA[id].lines.filter(l => l[side]);
  const active = k => { const [id, side] = split(k), off = saved(k).off; return linesOf(id, side).filter(l => l.k === 'main' || !off.includes(l.id)); };
  const learned = (T, id) => !!(T.l[id] && T.l[id][0]);
  const level = (T, id) => (T.l[id] ? T.l[id][1] : -1);
  const setLine = (T, id, f) => { const v = T.l[id] || [0, -1, 0]; f(v); T.l[id] = v; };
  /* counts from the saved state alone, so a list needs no opening file */
  function count(k) {
    const [id, side] = split(k), T = saved(k), x = info(id), total = (x ? x[side === 'w' ? 3 : 4] : 0) - T.off.length;
    const on = Object.keys(T.l).filter(i => !T.off.includes(i));
    return { total, learned: Math.min(total, on.filter(i => T.l[i][0]).length), solid: Math.min(total, on.filter(i => T.l[i][1] >= 4).length) };
  }
  const dueOf = k => { const T = saved(k), t = dayNo(); return Object.keys(T.l).filter(i => !T.off.includes(i) && T.l[i][1] >= 0 && T.l[i][2] <= t); };
  const dueAll = () => Object.keys(all()).reduce((n, k) => n + dueOf(k).length, 0);
  const forgotten = k => { const T = saved(k); return Object.keys(T.mv).filter(m => T.mv[m] >= 2).sort((a, b) => T.mv[b] - T.mv[a]); };

  /* ---------- small helpers ---------- */
  const shared = (a, b) => { let n = 0; while (n < a.length && n < b.length && a[n] === b[n]) n++; return n; };
  const moveText = (mv, a, b) => { let s = ''; for (let i = a; i < b; i++) s += (i % 2 === 0 ? `${i / 2 + 1}.` : i === a ? `${(i + 1) / 2}...` : '') + mv[i] + ' '; return s.trim(); };
  const numbered = (mv, i) => moveText(mv, i, i + 1);
  const place = c => c.fen().split(' ').slice(0, 4).join(' ');
  const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const page = (title, back, inner, cls = '') => `<div class="stack trn ${cls}"><div class="phead"><a class="btn back ghost" href="#${back}">‹ Back</a><h2>${esc(title)}</h2></div>${inner}</div>`;
  const bar = (done, total) => `<div class="tbar" role="progressbar" aria-valuenow="${done}" aria-valuemin="0" aria-valuemax="${total}"><i style="width:${total ? Math.round(100 * done / total) : 0}%"></i></div>`;
  const redraw = () => { if (tab === 'learn' && learnRoute[0] === 'trainer') view(learnRoute.slice(1)); };

  /* ---------- the runs ----------
     item: { t: 'play' | 'plan', key, line, from, to, trap, guide }   play from ply `from` to ply `to` (not included);
     trap: at `to` the lesson move is a mistake, so ask for a good move there. guide: show the moves once before asking them. */
  const endOf = (l, side) => l[side][0];
  const trapOf = (l, side) => (l[side].length > 1 ? { bad: l[side][1], good: l[side][2] } : null);
  const playItem = (key, l, from, more) => { const side = split(key)[1]; return Object.assign({ t: 'play', key, line: l, from, to: endOf(l, side), trap: trapOf(l, side) }, more); };
  /* where a line leaves the ones already asked, two half-moves earlier */
  const startAfter = (l, asked, back) => Math.max(0, asked.reduce((n, o) => Math.max(n, shared(l.mv, o.mv)), 0) - back);
  const asksSomething = it => { for (let i = it.from; i < it.to; i++) if (isMine(i, split(it.key)[1])) return true; return !!it.trap; };

  function buildQueue(key, step) {
    const [, side] = split(key), T = saved(key), lines = active(key), main = lines.find(l => l.k === 'main'), q = [];
    if (step === 2) for (let i = T.c; i < CLEAN; i++) q.push(playItem(key, main, 0));
    if (step === 3) {
      const known = lines.filter(l => l === main || learned(T, l.id));
      for (const l of lines) {
        if (known.includes(l)) continue;
        const it = playItem(key, l, startAfter(l, known, 0), { guide: true, trap: null });
        known.push(l);
        q.push(it);                                           // a line with nothing new to play is ticked off when its turn comes
      }
    }
    if (step === 4) {
      const other = side === 'w' ? 'b' : 'w';
      for (const l of lines) if (trapOf(l, side)) q.push(playItem(key, l, Math.max(0, endOf(l, side) - 2), { tag: 'Avoid the trap' }));
      for (const l of lines) if (l[other] && l[other].length > 1 && l[other][0] < endOf(l, side)) q.push(playItem(key, l, Math.max(0, l[other][0] - 1), { tag: 'Punish the mistake', slip: l[other][0] }));
      const seen = new Set(), f = side + 'p';
      for (const l of lines) if (l.k !== 'reply' && l[f] && !seen.has(l[f])) { seen.add(l[f]); q.push({ t: 'plan', key, line: l }); }
      const plans = q.filter(x => x.t === 'plan');
      for (const x of plans.slice(6)) q.splice(q.indexOf(x), 1);
    }
    if (step === 5) {
      const asked = lines.filter(l => T.x[l.id]);
      for (const l of [main, ...mix(lines.filter(l => l !== main))]) if (!T.x[l.id]) { q.push(playItem(key, l, startAfter(l, asked, 2))); asked.push(l); }
    }
    return q;
  }
  function reviewQueue(keys) {
    const q = [];
    for (const k of keys) {
      const due = dueOf(k), asked = [];
      for (const l of active(k)) if (due.includes(l.id)) { q.push(playItem(k, l, startAfter(l, asked, 2))); asked.push(l); }
    }
    return q;
  }
  function weakQueue(key) {
    const q = [];
    for (const m of forgotten(key).slice(0, 12)) {
      const [id, ply] = m.split(':'), l = active(key).find(x => x.id === id); if (!l) continue;
      const trap = +ply === endOf(l, split(key)[1]);
      q.push(playItem(key, l, Math.max(0, +ply - 2), { to: trap ? +ply : +ply + 1, trap: trap ? trapOf(l, split(key)[1]) : null }));
    }
    return q;
  }

  function start(route, kind, step, queue, back, key) {
    R = { route, key, kind, step, queue, back, total: queue.length, done: 0, clean: 0, missed: 0, it: null, end: false, run: ++serial };
    nextItem();
  }
  function nextItem() {
    const it = R.it = R.queue.shift();
    if (!it) { finishRun(); return; }
    if (it.t === 'play' && !asksSomething(it)) { passItem(false); nextItem(); return; }
    R.phase = it.guide ? 'guide' : 'ask'; R.wrong = false; R.over = false; R.pick = null; R.opts = null;
    if (it.t === 'plan') { R.opts = planOptions(it); setBoard(it, it.line.mv.length); return; }
    setBoard(it, it.from); R.say = null; later();
  }
  function setBoard(it, ply) {
    const c = new Chess(); for (let i = 0; i < ply; i++) c.move(it.line.mv[i]);
    const h = c.history({ verbose: true }), m = h[h.length - 1];
    R.c = c; R.ply = ply; R.last = m ? m.from + m.to : ''; R.first = true; R.sel = R.promo = R.bad = null; R.fix = false; R.n = ++serial;
  }
  const sideOf = () => split(R.it.key)[1];
  const atTrap = () => R.it.t === 'play' && R.it.trap && R.ply === R.it.to;
  const myMove = () => !!R && !R.end && !R.over && R.it.t === 'play' && isMine(R.ply, sideOf()) && (R.ply < R.it.to || atTrap());
  const expected = () => { const m = new Chess(R.c.fen()).move(R.it.line.mv[R.ply]); return m; };
  const whyOf = ply => { const d = DATA[split(R.it.key)[0]]; return d.why[R.it.line.y[ply]]; };

  /* after a move: the app answers, or the line is over */
  function later() {
    const run = R, n = R.n;
    if (R.ply >= R.it.to && !R.it.trap) { lineOver(); return; }
    if (isMine(R.ply, sideOf())) return;
    setTimeout(() => {
      if (R !== run || R.n !== n || R.end || R.over || isMine(R.ply, sideOf())) return;
      const slip = R.it.slip === R.ply;
      doMove(R.it.line.mv[R.ply]);
      if (slip) R.say = { k: 'info', t: `${sideName(sideOf() === 'w' ? 'b' : 'w')} played ${numbered(R.it.line.mv, R.ply - 1)}. This is a mistake. Punish it.` };
      redraw(); later();
    }, R.first ? 700 : 480);
  }
  function doMove(san) {
    const m = R.c.move(san); R.last = m.from + m.to; R.first = false; R.ply++; R.sel = R.promo = R.bad = null; R.fix = false; R.n = ++serial; return m;
  }
  function lineOver() {
    if (R.phase === 'guide') { R.phase = 'ask'; setBoard(R.it, R.it.from); R.say = { k: 'info', t: 'Now play it again without help.' }; redraw(); later(); return; }
    R.over = true;
    if (R.wrong) { failItem(); return; }
    passItem(true);
  }
  function forgot(ply) {
    const T = state(R.it.key), m = `${R.it.line.id}:${ply}`; R.wrong = true; T.mv[m] = (T.mv[m] || 0) + 1; store(R.it.key);
  }
  function remembered(ply) {                                  // a forgotten move played right: one step back towards 0
    const T = state(R.it.key), m = `${R.it.line.id}:${ply}`; if (T.mv[m]) { if (--T.mv[m] <= 0) delete T.mv[m]; }
  }

  function tryMove(from, to, promotion) {
    const legal = R.c.moves({ square: from, verbose: true }).filter(m => m.to === to);
    if (!legal.length) return false;
    if (legal[0].promotion && !promotion) { R.promo = { from, to }; redraw(); return true; }
    const m = legal.find(x => !x.promotion || x.promotion === promotion), want = expected(), run = R;
    if (atTrap()) { trapAnswer(m); return true; }
    if (m.san === want.san) {
      const ply = R.ply, clean = !R.fix; doMove(m.san);
      if (clean && R.phase === 'ask') remembered(ply);
      R.say = { k: 'good', t: `${numbered(R.it.line.mv, ply)}: ${whyOf(ply)}` };
      if (R === run) { redraw(); later(); }
      return true;
    }
    R.sel = R.promo = null;
    const o = R.fix ? null : otherLine(m.san);
    if (o) { R.say = { k: 'info', t: `${m.san} is also a course move (${o.n}). Now play the move of this line: ${R.it.line.n}.` }; redraw(); return true; }
    if (R.phase === 'ask' && !R.fix) forgot(R.ply);
    R.fix = true; R.bad = to;
    R.say = { k: 'bad', t: `Not ${m.san}. The move here is ${numbered(R.it.line.mv, R.ply)}. ${whyOf(R.ply)} Play it now.` };
    redraw(); return true;
  }
  /* a move that another active line of this opening plays from the same position */
  function otherLine(san) {
    const at = place(R.c), side = sideOf();
    for (const l of active(R.it.key)) {
      if (l === R.it.line) continue;
      const c = new Chess();
      for (let i = 0; i < endOf(l, side); i++) { if (isMine(i, side) && l.mv[i] === san && place(c) === at) return l; c.move(l.mv[i]); }
    }
    return null;
  }
  function trapAnswer(m) {
    const { bad, good } = R.it.trap, mv = R.it.line.mv, ply = R.ply, right = good.includes(m.san);
    const rest = moveText(mv, ply, mv.length), trap = `The trap: ${rest}${/#$/.test(rest) ? ' (checkmate)' : ''}.`;
    if (right) { remembered(ply); R.c.move(m.san); R.last = m.from + m.to; R.first = false; R.n = ++serial; } else { forgot(ply); R.bad = m.to; }
    R.sel = R.promo = null; R.over = true;
    R.say = right ? { k: 'good', t: `${m.san} is safe. ${trap}` }
      : { k: 'bad', t: `${m.san === bad ? `${m.san} walks into the trap.` : `${m.san} is not the best here.`} Good: ${good.join(', ')}. ${trap}` };
    if (right && !R.wrong) passItem(true); else failItem(R.say);
  }

  /* plan questions: the wrong answers are plans of other openings that say something different */
  const words = s => new Set(String(s).toLowerCase().match(/[a-h][1-8]|[a-z]{4,}/g) || []);
  function planOptions(it) {
    const [id, side] = split(it.key), right = it.line[side + 'p'], own = words(right), i = side === 'w' ? 5 : 6;
    const far = mix(INDEX.filter(x => x[0] !== id && x[i] && x[i] !== right)).map(x => [x[i], [...words(x[i])].filter(w => own.has(w)).length]).sort((a, b) => a[1] - b[1]);
    const out = []; for (const [t] of far) if (!out.includes(t) && out.push(t) === 3) break;
    return mix([right, ...out]);
  }
  function planAnswer(t) {
    const right = R.it.line[sideOf() + 'p']; if (R.over) return;
    R.pick = t; R.over = true; R.say = null;
    if (t === right) passItem(true); else { R.wrong = true; failItem(); }
  }

  /* ---------- results ---------- */
  function passItem(clean) {
    const it = R.it, T = state(it.key), id = it.line.id; R.done++; if (clean) R.clean++;
    if (R.kind === 'step') {
      if (R.step === 2) T.c++;
      if (R.step === 3) setLine(T, id, v => { v[0] = 1; });
      if (R.step === 5) { T.x[id] = 1; setLine(T, id, v => { v[0] = 1; if (v[1] < 0) { v[1] = 0; v[2] = dayNo() + GAP[0]; } }); }
    } else if (R.kind === 'review' && !it.again) setLine(T, id, v => { v[1] = Math.min(4, Math.max(0, v[1]) + 1); v[2] = dayNo() + GAP[v[1]]; });
    trophy(it.key); store(it.key);
    if (R.kind === 'step' && R.step === 2) R.say = { k: 'good', t: `Clean run ${Math.min(CLEAN, T.c)} of ${CLEAN}.` };
    redraw();
  }
  function failItem(say) {
    const it = R.it, T = state(it.key); R.missed++;
    if (R.kind === 'review' && !it.again) setLine(T, it.line.id, v => { v[1] = 0; v[2] = dayNo() + GAP[0]; });
    store(it.key);
    const again = Object.assign({}, it, { guide: false, again: true });
    R.queue.splice(Math.min(2, R.queue.length), 0, again);     // the same line comes back soon
    if (!say) R.say = { k: 'bad', t: it.t === 'plan' ? 'Not this plan. The right one is marked.' : 'One mistake in this line. It will come back.' };
    redraw();
  }
  function trophy(key) {
    const T = state(key); if (T.won || !T.s[4]) return;
    if (active(key).every(l => level(T, l.id) >= 4)) { T.won = today(); if (window.toast) toast('🏆 Opening mastered'); }
  }
  function finishRun() {
    R.end = true;
    if (R.kind === 'step') {
      const T = state(R.key), first = !T.s[R.step - 1]; T.s[R.step - 1] = 1;
      if (R.step === 2) setLine(T, active(R.key)[0].id, v => { v[0] = 1; });
      if (R.step === 5) trophy(R.key);
      store(R.key);
      if (first) { Progress.addXP([5, 10, 25, 15, 40][R.step - 1]); return; }        // addXP draws the page again
    } else if (R.done) { Progress.addXP(5); return; }
    redraw();
  }

  /* ---------- the board ---------- */
  function squares(c, flip, o) {
    const tg = o.sel ? Board.legalTargets(c.fen(), o.sel) : [], chk = c.in_check() ? c.turn() : ''; let out = '';
    for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
      const file = FILES[flip ? 7 - f : f], rank = flip ? r + 1 : 8 - r, q = file + rank, p = c.get(q), cls = ['sq', (f + r) % 2 ? 'dk' : 'lt'];
      if (o.last && o.last.slice(0, 2) === q) cls.push('hfrom');
      if (o.last && o.last.slice(2, 4) === q) cls.push('hto');
      if (o.sel === q) cls.push('sel');
      if (o.bad === q) cls.push('bad');
      if (o.hint && (o.hint.from === q || o.hint.to === q)) cls.push('thint');
      if (p && p.type === 'k' && p.color === chk) cls.push('chk');
      if (tg.includes(q)) cls.push(p ? 'tcap' : 'tdot');
      out += `<button class="${cls.join(' ')}" data-sq="${q}" aria-label="${q}${p ? ' ' + Board.pieceName(p.color, p.type) : ''}">${f === 0 ? `<em class="rk">${rank}</em>` : ''}${r === 7 ? `<em class="fl">${file}</em>` : ''}${p ? Board.piece(p.color, p.type) : ''}</button>`;
    }
    return out;
  }
  const boardHTML = (c, side, o) => `<div class="bwrap"><div class="board tap ${o.cls || 'trboard'}" role="grid" aria-label="Chess board" ${o.slide && o.last ? `data-mv="${o.last}" data-pos="t${o.n}"` : ''}>${squares(c, side === 'b', o)}</div>${o.promo ? `<div class="ppromo" role="dialog" aria-label="Promote to">${['q', 'r', 'b', 'n'].map(x => `<button class="pc ${side} p-${x.toUpperCase()}" data-tr="promo" data-v="${x}" aria-label="${Board.pieceName(side, x)}"></button>`).join('')}</div>` : ''}</div>`;

  /* ---------- pages ---------- */
  function view(r) {
    const [id, side, step] = r;
    if (failed) { main.innerHTML = page('Opening Trainer', 'learn', emptyCard('📡', 'Trainer not loaded', 'Open it once with internet so it can be saved on this device.')); failed = false; return; }
    const need = !INDEX ? loadIndex : id === 'review' ? (() => { const ks = Object.keys(all()).filter(k => dueOf(k).length && !DATA[split(k)[0]]); return ks.length ? () => Promise.all(ks.map(k => loadOpening(split(k)[0]))) : null; })()
      : id && info(id) && !DATA[id] ? () => loadOpening(id) : null;
    if (need) {
      const h = r.join('/'); main.innerHTML = page('Opening Trainer', 'learn', '<p class="muted center">Loading…</p>');
      if (loading !== h) { loading = h; need().catch(() => { failed = true; }).then(() => { loading = null; redraw(); }); }
      return;
    }
    const focus = document.activeElement && document.activeElement.closest('.trboard') ? document.activeElement.dataset.sq : '';
    if (id !== 'review' && !info(id)) { R = null; hub(); return; }
    if (id === 'review') runPage('review', () => start('review', 'review', 0, reviewQueue(Object.keys(all()).filter(k => dueOf(k).length)), START));
    else {
      const k = id + (side === 'w' || side === 'b' ? side : info(id)[2]);
      if (step === 'weak') runPage(k + 'weak', () => start(k + 'weak', 'weak', 0, weakQueue(k), `${START}/${id}/${k.slice(-1)}`, k));
      else if (step === '1') understand(k);
      else if (/^[2-5]$/.test(step || '') && open(k, +step)) runPage(k + step, () => {
        let q = buildQueue(k, +step);
        if (!q.length && step === '2') q = [playItem(k, active(k)[0], 0)];                       // passed before: one more run
        if (!q.length && step === '3') { const seen = []; for (const l of active(k)) { q.push(playItem(k, l, startAfter(l, seen, 0), { trap: null })); seen.push(l); } }   // all known: every line again from memory
        if (!q.length && step === '5') { state(k).x = {}; q = buildQueue(k, 5); }                // the exam again from the start
        start(k + step, 'step', +step, q, `${START}/${id}/${k.slice(-1)}`, k);
      });
      else { R = null; opening(k); }
    }
    if (focus) { const b = main.querySelector(`.trboard [data-sq="${focus}"]`); if (b) b.focus({ preventScroll: true }); }
  }
  const open = (k, step) => step === 1 || !!saved(k).s[step - 2];

  function row(k) {
    const [id, side] = split(k), T = saved(k), n = count(k), due = dueOf(k).length;
    return `<a class="card trow" href="#${START}/${id}/${side}"><span class="tpc">${side === 'w' ? '♔' : '♚'}</span><span class="tn"><b>${esc(info(id)[1])}</b><small>${sideName(side)} · ${n.learned} / ${n.total} lines${due ? ` · <em>${due} due today</em>` : ''}</small>${bar(n.learned, n.total)}</span><span class="tst">${T.won ? '🏆' : `${T.s.filter(Boolean).length}/5`}</span></a>`;
  }
  function listHTML() {
    const q = query.trim().toLowerCase(), hit = INDEX.filter(x => !q || x[1].toLowerCase().includes(q) || x[0].toLowerCase() === q);
    const groups = [['O', 'Openings'], ['S', 'Systems'], ['G', 'Gambits']].map(([g, t]) => [t, hit.filter(x => x[0][0] === g)]).filter(x => x[1].length);
    return groups.map(([t, l]) => `<h3 class="tgh">${t}</h3><div class="tgrid">${l.map(x => `<a class="tcell" href="#${START}/${x[0]}/${x[2]}"><b>${esc(x[1])}</b><small>${sideName(x[2])} opening · ${x[x[2] === 'w' ? 3 : 4]} lines</small></a>`).join('')}</div>`).join('') || '<p class="muted center">No opening with this name.</p>';
  }
  function hub() {
    const mine = Object.keys(all()).filter(k => info(split(k)[0]) && (saved(k).s[0] || Object.keys(saved(k).l).length)).sort((a, b) => saved(b).u - saved(a).u), due = dueAll();
    main.innerHTML = page('Opening Trainer', 'learn', `<section class="card tintro"><b>Learn any opening perfectly</b><p>Pick an opening. Pass 5 steps, then keep it with short revisions after 1, 3, 7 and 21 days.</p></section>
      ${due ? `<a class="btn main wide" href="#${START}/review">🔁 Revise ${due} line${due === 1 ? '' : 's'} due today</a>` : ''}
      ${mine.length ? `<section class="tsec"><h3 class="tgh">My openings</h3>${mine.map(row).join('')}</section>` : ''}
      <section class="tsec"><input class="linput" id="trq" type="search" placeholder="Search ${INDEX.length} openings…" aria-label="Search openings" autocomplete="off" spellcheck="false" value="${esc(query)}"><div id="trlist">${listHTML()}</div></section>`, 'thub');
    document.getElementById('trq').addEventListener('input', e => { query = e.target.value; document.getElementById('trlist').innerHTML = listHTML(); });
  }

  function opening(k) {
    const [id, side] = split(k), T = saved(k), d = DATA[id], n = count(k), due = dueOf(k), weak = forgotten(k), lines = linesOf(id, side), next = T.s.findIndex(x => !x);
    const sub = i => (i === 1 && !T.s[1] && T.c ? `${T.c} of ${CLEAN} clean runs` : i === 2 && T.s[1] ? `${n.learned} / ${n.total} lines learned` : i === 4 && T.s[3] ? `${active(k).filter(l => T.x[l.id]).length} / ${n.total} lines right` : STEPS[i][2]);
    const steps = STEPS.map(([ic, name], i) => {
      const ok = open(k, i + 1), more = i === 2 && T.s[2] && n.learned < n.total, done = T.s[i] && !more;
      const inner = `<span class="tic">${done ? '✓' : ok ? ic : '🔒'}</span><span class="tn"><b>${i + 1}. ${name}</b><small>${esc(sub(i))}</small></span>${ok ? `<span class="tgo">${done ? 'Again' : 'Start'}</span>` : ''}`;
      return ok ? `<a class="tstep ${done ? 'done' : 'now'}" href="#${START}/${id}/${side}/${i + 1}">${inner}</a>` : `<div class="tstep off">${inner}</div>`;
    }).join('');
    const weakHTML = weak.length ? `<section class="card"><b>Moves you keep forgetting</b><ul class="tweak">${weak.slice(0, 5).map(m => { const [lid, ply] = m.split(':'), l = lines.find(x => x.id === lid); return l ? `<li><b>${esc(moveText(l.mv, Math.max(0, +ply - 1), +ply + 1))}</b> <small>${esc(l.n)} · ${T.mv[m]} times</small></li>` : ''; }).join('')}</ul><a class="btn ghost" href="#${START}/${id}/${side}/weak">Practise these moves</a></section>` : '';
    const mark = l => (T.off.includes(l.id) ? 'off' : level(T, l.id) >= 4 ? '🏆' : level(T, l.id) >= 0 ? `revise ${level(T, l.id) + 1}/4` : learned(T, l.id) ? 'learned' : 'new');
    const day = Object.keys(T.l).filter(i => !T.off.includes(i) && T.l[i][1] >= 0).reduce((m, i) => Math.min(m, T.l[i][2]), Infinity);
    main.innerHTML = page(d.t, START, `<section class="card thead"><div class="seg two">${['w', 'b'].map(s => `<a class="${s === side ? 'on' : ''}" ${s === side ? 'aria-current="true"' : ''} href="#${START}/${id}/${s}">${s === 'w' ? '♔ I play White' : '♚ I play Black'}</a>`).join('')}</div>
        <p class="tline"><b>${n.learned} / ${n.total} lines</b><span>${T.won ? `🏆 Mastered ${esc(T.won)}` : T.s[4] ? `${n.solid} / ${n.total} remembered after 21 days` : `Step ${next + 1} of 5`}</span></p>${bar(n.learned, n.total)}<p class="muted small">${esc(d.key)}</p></section>
      ${due.length ? `<a class="btn main wide" href="#${START}/review">🔁 Revise ${due.length} line${due.length === 1 ? '' : 's'} due today</a>` : T.s[4] && day < Infinity ? `<p class="muted small center">Next revision ${day - dayNo() <= 1 ? 'tomorrow' : `in ${day - dayNo()} days`}.</p>` : ''}
      <section class="tsteps">${steps}</section>
      ${T.s[4] ? `<button class="btn ghost wide" data-tr="adam" data-k="${k}">${sure === 'adam' ? 'Your unfinished game will be replaced. Tap again to start' : `♞ Play Adam 2.0 in this opening`}</button>` : ''}
      ${weakHTML}
      <details class="card tfold" ${showOff ? 'open' : ''}><summary>All ${lines.length} lines <small>${T.off.length ? `${T.off.length} switched off` : 'switch off the ones you do not need'}</small></summary>
        ${lines.map(l => `<label class="tl ${T.off.includes(l.id) ? 'off' : ''}"><input type="checkbox" data-tr="line" data-k="${k}" data-v="${l.id}" ${T.off.includes(l.id) ? '' : 'checked'} ${l.k === 'main' ? 'disabled' : ''}><span class="tn"><b>${esc(l.n)}</b><small>${esc(moveText(l.mv, 0, l.mv.length))}</small></span><em>${mark(l)}</em></label>`).join('')}
        <button class="btn ghost" data-tr="reset" data-k="${k}">${sure === 'reset' ? 'Tap again to erase this opening’s progress' : 'Start this opening again'}</button></details>`, 'topen');
    main.querySelector('.tfold').addEventListener('toggle', e => { showOff = e.target.open; });
  }

  /* step 1: walk through the main line */
  let walk = { key: '', n: 0, auto: 0 };
  function understand(k) {
    const [id, side] = split(k), d = DATA[id], l = d.lines[0], mv = l.mv; R = null;
    if (walk.key !== k) { clearTimeout(walk.auto); walk = { key: k, n: 0, auto: 0, id: ++serial }; }
    const c = new Chess(); let m = null; for (let i = 0; i < walk.n; i++) m = c.move(mv[i]);
    const end = walk.n === mv.length, chips = mv.map((s, i) => `${i % 2 === 0 ? `<i>${i / 2 + 1}.</i>` : ''}<button class="${i === walk.n - 1 ? 'on' : ''}" data-tr="to" data-v="${i + 1}">${esc(s)}</button>`).join('');
    main.innerHTML = page('1. Understand', `${START}/${id}/${side}`, `<p class="trtop"><span><b>${esc(d.t)}</b><small>Main line · ${sideName(side)}</small></span></p>${boardHTML(c, side, { last: m ? m.from + m.to : '', slide: walk.fwd, n: `${walk.id}-${walk.n}-${walk.fwd}` })}
      <section class="card tsay" aria-live="polite">${walk.n ? `<b>${esc(numbered(mv, walk.n - 1))}</b><p>${esc(d.why[l.y[walk.n - 1]])}</p>` : `<b>${esc(d.t)}</b><p>${esc(l.note)}</p>`}</section>
      <div class="tnav"><button class="btn ghost" data-tr="prev" ${walk.n ? '' : 'disabled'}>‹ Back</button><button class="btn ghost" data-tr="auto">${walk.auto ? '⏸ Pause' : '▶ Play'}</button><button class="btn main" data-tr="next" ${end ? 'disabled' : ''}>Next ›</button></div>
      <div class="tmoves">${chips}</div>
      ${end ? `<section class="card"><b>Your plan</b><p>${esc(l[side + 'p'])}</p><b>Their plan</b><p>${esc(l[(side === 'w' ? 'b' : 'w') + 'p'])}</p><b>Remember</b><p>${esc(d.key)}</p></section><button class="btn main wide" data-tr="understood" data-k="${k}">I understand. Play it from memory →</button>` : ''}`, 'trun');
  }
  function walkTo(n, auto) {
    const k = walk.key, l = DATA[split(k)[0]].lines[0]; clearTimeout(walk.auto);
    n = Math.max(0, Math.min(l.mv.length, n)); walk.fwd = n === walk.n + 1 ? ++serial : 0; walk.n = n;
    walk.auto = auto && n < l.mv.length ? setTimeout(() => { if (walk.key === k && learnRoute[3] === '1' && tab === 'learn') walkTo(walk.n + 1, true); else walk.auto = 0; }, 2600) : 0;
    redraw();
  }

  /* steps 2-5, revision and weak moves */
  function runPage(route, begin) {
    if (!R || R.route !== route) { sure = ''; begin(); }
    drawRun();
  }
  function drawRun() {
    const names = { review: 'Revision', weak: 'Moves you keep forgetting' }, title = R.kind === 'step' ? `${R.step}. ${STEPS[R.step - 1][1]}` : names[R.kind];
    if (R.end) { endPage(title); return; }
    const it = R.it, [id, side] = split(it.key), d = DATA[id], mine = myMove(), left = R.queue.length + (R.over ? 0 : 1);
    const hint = mine && !atTrap() && (R.phase === 'guide' || R.fix) ? expected() : null;
    const label = R.kind === 'step' && R.step === 5 ? 'Exam' : it.t === 'plan' ? 'Plan' : it.tag || (it.again ? 'Again' : R.phase === 'guide' ? 'New line' : 'From memory');
    let ask = '';
    if (it.t === 'plan') {
      const right = it.line[side + 'p'];
      ask = `<section class="card tsay"><b>What is ${sideName(side)}'s plan here?</b><div class="topts">${R.opts.map((t, i) => `<button class="opt ${R.over ? (t === right ? 'right' : t === R.pick ? 'wrong' : '') : ''}" data-tr="plan" data-v="${i}" ${R.over ? 'disabled' : ''}>${esc(t)}</button>`).join('')}</div></section>`;
    } else {
      const todo = R.over ? '' : atTrap() ? `Be careful: there is a trap. Find a good move for ${sideName(side)}.` : hint ? `Play ${numbered(it.line.mv, R.ply)}${R.phase === 'guide' && !R.fix ? `. ${whyOf(R.ply)}` : ''}` : mine ? `Your move (${sideName(side)})` : 'Watch the answer…';
      ask = `<section class="card tsay" aria-live="polite">${R.say ? `<p class="tmsg ${R.say.k}">${esc(R.say.t)}</p>` : ''}${todo ? `<b>${esc(todo)}</b>` : R.say ? '' : '<b>✓ Line right</b>'}</section>`;
    }
    const note = R.over && it.t === 'play' && it.line.note ? `<p class="tnote">${esc(it.line.note)}</p>` : '';
    main.innerHTML = page(title, R.back, `<p class="trtop"><span><b>${esc(it.t === 'plan' && it.line.k === 'main' ? d.t : it.line.n)}</b><small>${esc(d.t)} · ${sideName(side)}</small></span><em class="ttag">${esc(label)}</em></p>
      ${boardHTML(R.c, side, { last: R.last, slide: !R.first, n: R.n, sel: R.sel, bad: R.bad, hint, promo: R.promo })}
      ${bar(R.done, R.done + left)}<p class="muted small center">${R.done} right · ${left} left</p>
      ${ask}${note}
      ${R.over ? `<button class="btn main wide" data-tr="go">${R.queue.length ? 'Next →' : 'Finish'}</button>` : it.t === 'play' ? `<div class="tnav"><button class="btn ghost" data-tr="show" ${mine && !hint && !(R.kind === 'step' && R.step === 5) ? '' : 'disabled'}>💡 Show me</button><button class="btn ghost" data-tr="skip">Do this line later</button></div>` : ''}`, 'trun');
    if (R.over) { const b = main.querySelector('[data-tr=go]'); if (b && !matchMedia('(pointer:coarse)').matches) b.focus({ preventScroll: true }); }
  }
  function endPage(title) {
    const k = R.key, none = !R.done, T = k && saved(k), id = k && split(k)[0], side = k && split(k)[1];
    const text = none ? (R.kind === 'review' ? 'Nothing is due today.' : 'Nothing to do here now.') : R.kind === 'step' ? ['', 'You can play the main line from memory.', 'You know every line of this opening.', 'You know the traps and the plans.', `Exam passed. Revision starts tomorrow and comes back after 3, 7 and 21 days.`][R.step - 1] : R.kind === 'review' ? 'Revision done for now.' : 'Good. These moves are getting stronger.';
    main.innerHTML = page(title, R.back, `<section class="card tend"><span class="tbig">${none ? '👍' : T && T.won ? '🏆' : '✅'}</span><h3>${none ? 'All done' : 'Well done'}</h3><p>${esc(text)}</p>${none ? '' : `<p class="muted small">${R.clean} right · ${R.missed} mistake${R.missed === 1 ? '' : 's'} on the way</p>`}
      ${R.kind === 'step' && R.step < 5 ? `<a class="btn main wide" href="#${START}/${id}/${side}/${R.step + 1}">Next: ${STEPS[R.step][1]} →</a>` : ''}
      ${R.kind === 'step' && R.step === 5 ? `<button class="btn main wide" data-tr="adam" data-k="${k}">${sure === 'adam' ? 'Your unfinished game will be replaced. Tap again to start' : '♞ Play Adam 2.0 in this opening'}</button>` : ''}
      <a class="btn ghost wide" href="#${R.back}">${R.kind === 'review' ? 'Opening Trainer' : 'Back to the opening'}</a></section>`);
  }

  /* ---------- clicks and dragging ---------- */
  function act(a) {
    const v = a.dataset.v, k = a.dataset.k, what = a.dataset.tr;
    if (what !== 'adam' && what !== 'reset') sure = '';
    if (what === 'next') walkTo(walk.n + 1);
    else if (what === 'prev') walkTo(walk.n - 1);
    else if (what === 'to') walkTo(+v);
    else if (what === 'auto') { if (walk.auto) { clearTimeout(walk.auto); walk.auto = 0; redraw(); } else walkTo(walk.n >= DATA[split(walk.key)[0]].lines[0].mv.length ? 0 : walk.n + 1, true); }
    else if (what === 'understood') { const T = state(k), first = !T.s[0]; T.s[0] = 1; store(k); walk.key = ''; go(`${START}/${split(k)[0]}/${split(k)[1]}/2`); if (first) Progress.addXP(5); }
    else if (what === 'go') { nextItem(); if (R && !R.end) redraw(); }
    else if (what === 'show') { if (myMove() && !atTrap()) { if (R.phase === 'ask') forgot(R.ply); R.fix = true; R.say = { k: 'info', t: whyOf(R.ply) }; redraw(); } else if (atTrap()) trapAnswer({ san: '', to: '' }); }
    else if (what === 'skip') { R.n = ++serial; if (R.queue.length) { R.queue.push(R.it); nextItem(); redraw(); } else toast('This is the last line'); }
    else if (what === 'plan') planAnswer(R.opts[+v]);
    else if (what === 'promo') { const p = R.promo; R.promo = null; if (p) tryMove(p.from, p.to, v); }
    else if (what === 'line') { const T = state(k); T.off = a.checked ? T.off.filter(x => x !== v) : [...T.off, v]; trophy(k); store(k); redraw(); }
    else if (what === 'reset') { if (sure === 'reset') { delete all()[k]; save(); sure = ''; showOff = false; } else sure = 'reset'; redraw(); }
    else if (what === 'adam') {
      const G = Play.state().G, [id, side] = split(k);
      if (G && !G.result && G.moves.length && sure !== 'adam') { sure = 'adam'; redraw(); return; }
      sure = ''; go('play'); Play.startOpening(id, side);
    }
  }
  function tap(q) {
    if (!myMove()) return;
    const p = R.c.get(q), own = p && p.color === R.c.turn();
    if (R.promo) { R.promo = null; redraw(); return; }
    if (R.sel && R.sel !== q && !own && tryMove(R.sel, q)) return;
    R.sel = own && R.sel !== q ? q : null; R.bad = null; redraw();
  }
  function click(e) {
    const a = e.target.closest('[data-tr]'); if (a) { act(a); return true; }
    const q = e.target.closest('.trboard [data-sq]'); if (q && R) { if (!drag || !drag.used) tap(q.dataset.sq); drag = null; return true; }
    return !!e.target.closest('.trn');
  }
  const sqAt = (x, y) => { const el = document.elementFromPoint(x, y), s = el && el.closest('.trboard [data-sq]'); return s ? s.dataset.sq : ''; };
  document.addEventListener('pointerdown', e => {
    drag = null; const s = e.target.closest('.trboard [data-sq]'); if (!s || e.button || !myMove() || R.promo) return;
    const p = R.c.get(s.dataset.sq); if (p && p.color === R.c.turn()) drag = { q: s.dataset.sq, x: e.clientX, y: e.clientY, id: e.pointerId, p, ghost: null, used: false };
  });
  addEventListener('pointermove', e => {
    if (!drag || drag.used || e.pointerId !== drag.id) return;
    if (!drag.ghost) {
      if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 8) return;
      const from = main.querySelector(`.trboard [data-sq="${drag.q}"]`); if (!from) { drag = null; return; }
      R.sel = drag.q; R.bad = null; redraw();
      const g = document.createElement('div'), size = main.querySelector('.trboard').getBoundingClientRect().width / 8 * 1.15;
      g.className = `pghost pc ${drag.p.color} p-${drag.p.type.toUpperCase()}`; g.style.width = g.style.height = size + 'px'; document.body.appendChild(g);
      drag.ghost = g; drag.size = size;
      const pc = main.querySelector(`.trboard [data-sq="${drag.q}"] .pc`); if (pc) pc.style.opacity = '.25';
    }
    e.preventDefault(); drag.ghost.style.transform = `translate(${e.clientX - drag.size / 2}px,${e.clientY - drag.size / 2}px)`;
  }, { passive: false });
  const drop = (e, cancel) => {
    if (!drag || e.pointerId !== drag.id || !drag.ghost) return;
    const d = drag; d.ghost.remove(); d.used = true; setTimeout(() => { if (drag === d) drag = null; }, 0);
    if (!R || !myMove()) { redraw(); return; }
    const to = cancel ? '' : sqAt(e.clientX, e.clientY);
    Board.skipAnim(true);
    if (!to || to === d.q || !tryMove(d.q, to)) { Board.skipAnim(false); R.sel = null; redraw(); }
  };
  addEventListener('pointerup', e => drop(e, false));
  addEventListener('pointercancel', e => drop(e, true));

  /* ---------- for the other pages ---------- */
  const parentOf = U => String(U).replace(/V\d+$/, '');
  window.Trainer = {
    view, click, due: dueAll,
    boardHTML,                                                // also draws the Opening Repertoire board
    /* the button on an opening's lesson page */
    button: U => (/^[OSG]\d+(V\d+)?$/.test(U) ? `<a class="btn ghost" href="#${START}/${parentOf(U)}">🎯 Master this opening</a>` : ''),
    /* the card on the Learn page: always in the opening phase, elsewhere only when lines are due */
    card(inOpenings) {
      const due = dueAll(); if (!inOpenings && !due) return '';
      return `<a class="card trow tcard" href="#${due && !inOpenings ? START + '/review' : START}"><span class="tpc">🎯</span><span class="tn"><b>Opening Trainer</b><small>${due ? `<em>${due} line${due === 1 ? '' : 's'} due today</em>` : 'Learn any opening perfectly, step by step'}</small></span><span class="tst">›</span></a>`;
    },
    files: () => loadIndex().then(() => ['learn/train/index.json', ...INDEX.map(x => `learn/train/${x[0]}.json`)]),
    state: () => ({ R, INDEX, DATA }),                        // read by the tests
  };
})();
