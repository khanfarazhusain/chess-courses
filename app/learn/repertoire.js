/* Opening Repertoire: the main line and the variations of each opening, and your answer to EVERY legal move of the other side on the way (route learn/repertoire).
   learn/repertoire/index.json: [[id, title, side, answers, [line id of each variation], first move]]. learn/repertoire/<ID>.json, made by tools/opening_replies from a Stockfish report:
     { id, t, side, plan, their, key, line: [san], ask: [the questions to go through], steps: [{ ply, ready, lead, top: [[move, %]], groups: [{ a, h, r, m: [[black, answer, why, also good, eval, plausible, line after the answer, why of each move in it,
       % of real games or null, opening it leads to or '', (variation that goes on from here)]] }] }], why: [sentences],
       vars: [[id, title, 'their' | 'mine' | 'deep', first own move of it, % of games with that move or null, answers]] }
   A variation is a file of the same form, <ID>-<line id>.json, without vars. It has only the steps that are new in it. 'their': the other side leaves the main line;
   'mine': you choose another move; 'deep': the main line goes on. Its plan, their and key are those of the variation.
   ply is the other side's half-move in the main line. Groups put the moves with the same answer together; the first group is the usual answer.
   learn/repertoire/coach/<ID>.json (made by tools/opening_replies/coach.py from hand-written pages; index.json lists them): the kind of position, both plans,
   pawn breaks, pieces, trades, slips, endgame, and a model game: { n: number in the library, t, intro, who: [white, black, year, result], m: moves,
     stops: [[half-move, question, explanation, [moves as good]]], last }, and v: what each text looks like on the board (tools/opening_replies/coach_board.py)
   Lesson: read each step and tap any move to see the answer. Drill: the app plays any move, common ones more often, you answer.
   Saved in the course progress as P.rep['O01'] = { r: { step: 1 when read }, m: { 'step:black move': times right (2 = known, 0 = missed) }, d: { same key: day of the next revision } }.
   A known answer comes back after 1, 3, 7, 21 and 60 days; each time it is right m goes up. P.repMine = { w, e, d }: the openings of "My repertoire", for White,
   against 1.e4 and against the other first moves. P.repSeen: time of the newest own game already compared with it (page mine/games). */
(() => {
  const START = 'learn/repertoire', KNOWN = 2, ROUND = 10, REST = [1, 3, 7, 21, 60];
  const DATA = {}, COACH = {};                                // COACH[id]: the coach page of an opening or a variation
  let LIST = null, PAGES = [], query = '';
  let loading = '', failed = false, serial = 0;
  let L = null;                                               // lesson page: { id, k, pick, c, last }
  let D = null;                                               // drill: { route, id, queue, q, c, last, sel, bad, say, over, fix, right, missed }
  let F = null;                                               // finder: { id, c, moves, last, sel, n }
  let M = null;                                               // model game: { id, ply, sel, bad, say, fix, done: {ply: 1}, n }
  const TAKES = {};                                           // learn/repertoire/take/<ID>.json (tools/opening_replies/take.py): what to play when the other side takes the piece you just moved
  let K = null;                                               // such a capture on the board: { key, i, n: moves shown }
  let C = null;                                               // coach page: { id, at, open }
  let drag = null;

  const loadList = () => fetch('learn/repertoire/index.json').then(r => { if (!r.ok) throw new Error('index'); return r.json(); }).then(j => { LIST = j; })
    .then(() => fetch('learn/repertoire/coach/index.json')).then(r => (r.ok ? r.json() : [])).then(j => { PAGES = j; }).then(() => Promise.all([Deep.loadIndex(), window.GameLab && GameLab.openings()]));
  const sideName = s => (s === 'w' ? 'White' : 'Black');
  const other = s => (s === 'w' ? 'Black' : 'White');
  const top = id => id.split('-')[0];                          // the opening a variation belongs to
  const entry = id => LIST.find(x => x[0] === top(id) && (x[0] === id || x[4].includes(id.slice(x[0].length + 1))));
  const titleOf = id => { const x = entry(id); return !x ? '' : x[0] === id ? x[1] : DATA[x[0]].vars.find(v => v[0] === id)[1]; };
  const MASTERS = {};                                         // learn/repertoire/masters/<ID>.json, made by tools/opening_replies/plans.py: what grandmasters do from the end of each line
  const load = id => Promise.all([fetch(`learn/repertoire/${id}.json`).then(r => { if (!r.ok) throw new Error(id); return r.json(); }),
    ...(id === top(id) ? ['masters', 'take'].map(f => fetch(`learn/repertoire/${f}/${id}.json`).then(r => (r.ok ? r.json() : {})).catch(() => ({}))) : [])]).then(([d, m, t]) => { DATA[id] = d; if (m) { MASTERS[id] = m; TAKES[id] = t; } });
  const loadCoach = id => fetch(`learn/repertoire/coach/${id}.json`).then(r => { if (!r.ok) throw new Error(id); return r.json(); }).then(d => { COACH[id] = d; });
  const saved = id => (P.rep && P.rep[id]) || { r: {}, m: {} };
  const state = id => { P.rep = P.rep || {}; return (P.rep[id] = P.rep[id] || { r: {}, m: {} }); };
  const movesOf = s => s.groups.flatMap(g => g.m.map(m => ({ g, b: m[0], a: m[1], why: m[2] || g.r, ok: m[3], ev: m[4], w: m[5], line: m[6] ? m[6].split(' ') : [], y: m[7] || [], pc: m[8], to: m[9] || '', on: m[10] || '' })));
  const total = d => d.steps.reduce((n, s) => n + movesOf(s).length, 0);
  const known = (id, k) => Object.keys(saved(id).m).filter(x => saved(id).m[x] >= KNOWN && (k === undefined || x.startsWith(k + ':'))).length;
  const page = (title, back, inner, cls = '') => `<div class="stack trn rep ${cls}"><div class="phead"><a class="btn back ghost" href="#${back}">‹ Back</a><h2>${esc(title)}</h2></div>${inner}</div>`;
  const bar = (n, all) => `<div class="tbar" role="progressbar" aria-valuenow="${n}" aria-valuemin="0" aria-valuemax="${all}"><i style="width:${all ? Math.round(100 * n / all) : 0}%"></i></div>`;
  const redraw = () => { if (tab === 'learn' && learnRoute[0] === 'repertoire') view(learnRoute.slice(1)); };
  const chessAt = (d, ply) => { const c = new Chess(); let m = null; for (let i = 0; i < ply; i++) m = c.move(d.line[i]); return { c, last: m ? m.from + m.to : '' }; };
  const no = (ply, san) => `${Math.floor(ply / 2) + 1}${ply % 2 ? '...' : '.'}${san}`;
  const after = (d, s) => (s.ply ? `After ${no(s.ply - 1, d.line[s.ply - 1])}` : 'The first move');
  /* the size of your advantage in words */
  const dayNo = () => { const t = new Date(); return Math.floor((t - t.getTimezoneOffset() * 6e4) / 864e5); };
  /* ---------- my repertoire: one opening as White, two as Black ---------- */
  const SLOTS = [['w', 'As White'], ['e', 'As Black against 1.e4'], ['d', 'As Black against 1.d4 and other moves']];
  const slotOf = x => (x[2] === 'w' ? 'w' : x[5] === 'e4' ? 'e' : 'd');
  const mine = () => SLOTS.map(([k]) => (P.repMine || {})[k]).filter(id => id && entry(id));
  const isDue = (id, key) => { const T = saved(id); return T.m[key] >= KNOWN && !!T.d && T.d[key] <= dayNo(); };
  const dueOf = id => Object.keys(saved(id).d || {}).filter(x => isDue(id, x)).length;
  const lines = id => (id === 'mine' ? mine().flatMap(mixed) : mixed(id));
  /* an answer was right or wrong: count it and set the day it comes back */
  function mark(q, right) {
    const T = state(q.id), v = T.m[q.key] || 0; T.d = T.d || {};
    if (!right) { T.m[q.key] = 0; delete T.d[q.key]; } else if (v < KNOWN || isDue(q.id, q.key) || !T.d[q.key]) { T.m[q.key] = v + 1; if (v + 1 >= KNOWN) T.d[q.key] = dayNo() + REST[Math.min(REST.length, v + 2 - KNOWN) - 1]; }
    save();
  }
  const words = ev => (ev == null ? '' : ev >= 300 ? 'You are winning.' : ev >= 150 ? 'You are much better.' : ev >= 70 ? 'You are better.' : ev >= 30 ? 'You are a little better.' : ev > -60 ? 'About equal.' : ev > -150 ? 'You are a little worse.' : 'You are worse. Be careful.');
  const board = (c, d, o) => Trainer.boardHTML(c, d.side, Object.assign({ cls: 'rpboard' }, o));

  /* the deep part is in repertoire-deep.js */
  const Deep = window.RepDeep({ START, page, board, no, other, words, sideName, state, saved, save: () => save(), takes: (id, c, ms) => takes(id, c, ms), redraw: () => redraw(), next: () => ++serial, data: id => DATA[id] });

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
    const d = DATA[q.id || X.id], fwd = n === (X.at || 0) + 1, all = [...d.line.slice(0, s.ply), q.b, q.a, ...q.line.slice(0, n)];
    const c = new Chess(); let m = null; for (const x of all) m = c.move(x);
    Object.assign(X, { c, last: m.from + m.to, at: n, slide: fwd, n: ++serial }); redraw();
  }

  /* ---------- pages ---------- */
  function view(r) {
    const [id, what, k] = r; if (!['deep', 'play', 'punish'].includes(what)) Deep.leave();
    if (failed) { failed = false; main.innerHTML = page('Opening Repertoire', 'learn', emptyCard('📡', 'Not loaded', 'Open it once with internet so it can be saved on this device.')); return; }
    if (id === 'mine') { myView(what, k); return; }
    const all = (what === 'drill' && k === 'all') || what === 'find', need = !LIST ? ['index'] : !id || !entry(id) ? [] : [...new Set([top(id), id])].filter(x => !DATA[x]);
    if (all && LIST && DATA[id] && DATA[id].vars) need.push(...mixed(id).filter(x => !DATA[x]));
    if (need.length) { fetchAll(need); return; }
    if (!id || !entry(id)) { hub(); return; }
    if ((what === 'coach' || what === 'game') && PAGES.includes(id)) {
      if (!COACH[id]) { fetchAll([id], loadCoach); return; }
      L = D = F = null; if (what === 'coach') coach(id); else game(id); return;
    }
    if (['deep', 'play', 'punish'].includes(what) && Deep.has(id)) {
      if (!Deep.TREE[id]) { fetchAll([id], Deep.load); return; }
      L = D = F = M = null; Deep.view(id, what); return;
    }
    const step = /^\d+$/.test(k || '') && DATA[id].steps[+k] ? +k : -1;
    if (what === 'read' && step >= 0) lesson(id, step);
    else if (what === 'find' && DATA[id].vars) finder(id);
    else if (what === 'drill') drill(id, all && DATA[id].vars ? 'all' : step);
    else { L = D = F = M = null; opening(id); }
  }
  function fetchAll(need, get = load) {
    main.innerHTML = page('Opening Repertoire', LIST ? START : 'learn', '<p class="muted center">Loading…</p>');
    const h = need.join(); if (loading !== h) { loading = h; (LIST ? Promise.all(need.map(get)) : loadList()).catch(() => { failed = true; }).then(() => { loading = ''; redraw(); }); }
  }
  /* the lines of one repertoire: the main line, and everything the other side can choose. Your own other choices are left out: one move for one position */
  const mixed = id => [id, ...DATA[id].vars.filter(v => v[2] !== 'mine').map(v => v[0])];
  const started = id => known(id) || Object.keys(saved(id).r).length;
  function myView(what, k) {
    const ids = LIST ? mine() : [], need = !LIST ? ['index'] : ids.filter(x => !DATA[x]);
    if (!need.length) need.push(...lines('mine').filter(x => !DATA[x]));
    if (need.length) { fetchAll(need); return; }
    if (what === 'drill' && ids.length) { drill('mine', k === 'games' ? 'games' : 'all'); return; }
    if (what === 'games' && ids.length) { gamesView(); return; }
    if (what === 'find' && ids.length) { finder('mine'); return; }
    L = D = F = M = null;
    const all = lines('mine'), n = all.reduce((t, x) => t + known(x), 0), sum = all.reduce((t, x) => t + total(DATA[x]), 0), due = all.reduce((t, x) => t + dueOf(x), 0);
    main.innerHTML = page('My repertoire', START, `<section class="card tintro"><b>Three openings are enough</b><p>Choose one for White and two for Black. Drill only these until they are easy. Answers you know come back after 1, 3, 7 and 21 days.</p></section>
      ${ids.length ? `<section class="card thead"><p class="tline"><b>${n} / ${sum} answers known</b><span>${due ? `${due} to revise today` : 'Nothing to revise today'}</span></p>${bar(n, sum)}</section>
        <a class="btn main wide" href="#${START}/mine/drill">🎯 Drill my repertoire</a><a class="btn ghost wide" href="#${START}/mine/find">🔎 Find my answer in a position</a>
        <a class="card trow" href="#${START}/mine/games"><span class="tpc">🧭</span><span class="tn"><b>Where I left my repertoire</b><small>Your own games: the first move that was not your line, and a drill of these</small></span><span class="tst">›</span></a>` : ''}
      ${SLOTS.map(([k, t]) => { const id = (P.repMine || {})[k], x = id && entry(id);
      return `<h3 class="tgh">${t}</h3>${x ? `<a class="card trow" href="#${START}/${id}"><span class="tn"><b>${esc(x[1])}</b><small>${mixed(id).reduce((a, v) => a + known(v), 0)} answers known</small></span><span class="tst">›</span></a>` : ''}
        <select class="linput" data-slot="${k}" aria-label="Opening ${t}"><option value="">${x ? 'Change it…' : 'Choose an opening…'}</option>${LIST.filter(y => slotOf(y) === k && y[0] !== id).map(y => `<option value="${y[0]}">${esc(y[1])}</option>`).join('')}</select>`; }).join('')}`, 'topen');
    main.querySelectorAll('[data-slot]').forEach(e => e.addEventListener('change', () => { if (e.value) { take(e.value); redraw(); } }));
  }
  function take(id) { const x = entry(id), k = slotOf(x); P.repMine = Object.assign({}, P.repMine); if (P.repMine[k] === id) delete P.repMine[k]; else P.repMine[k] = id; save(); }

  /* ---------- the finder: play any moves, in any order, and see the answer of the repertoire ---------- */
  const keyOf = c => c.fen().split(' ').slice(0, 3).join(' ');
  const INDEX = {}, isChoice = s => s.lead.startsWith('Your choice');
  /* positions of a line: your turn (the line's move), their turn (the step with an answer to every move), and the positions after their common moves */
  function indexOf(id) {
    if (INDEX[id]) return INDEX[id];
    const d = DATA[id], X = { you: {}, they: {}, often: {} }, c = new Chess();
    d.line.forEach((san, i) => {
      const k = keyOf(c), s = d.steps.findIndex(x => x.ply === i);
      if (c.turn() === d.side) X.you[k] = X.you[k] || { a: san, i }; else if (s >= 0) {
        X.they[k] = s;
        if (!isChoice(d.steps[s])) for (const m of movesOf(d.steps[s])) if (m.pc >= 1) { const a = new Chess(c.fen()); a.move(m.b); X.often[keyOf(a)] = { s, b: m.b }; }
      }
      c.move(san);
    });
    return (INDEX[id] = X);
  }
  function lookup(id, before, last, now) {
    const c = new Chess(now), all = lines(id).filter(x => DATA[x].side === c.turn()), k = keyOf(c);
    if (last) {
      const b = new Chess(before), kb = keyOf(b);
      for (const x of all) { const s = indexOf(x).they[kb]; if (s === undefined) continue; const q = movesOf(DATA[x].steps[s]).find(m => m.b === last); if (q) return { id: x, s, a: q.a, why: q.why, on: q.on, q }; }
    }
    for (const x of all) { const o = indexOf(x).often[k]; if (o) { const q = movesOf(DATA[x].steps[o.s]).find(m => m.b === o.b); return { id: x, s: o.s, a: q.a, why: q.why, swap: true, q }; } }
    for (const x of all) { const q = indexOf(x).you[k]; if (q) { const s = DATA[x].steps.findIndex(y => y.ply === q.i - 1), m = s >= 0 && movesOf(DATA[x].steps[s]).find(y => y.a === q.a && y.b === DATA[x].line[q.i - 1]); return { id: x, s, a: q.a, why: m ? m.why : '', swap: q.i > 1, q: m }; } }
    return null;
  }
  function finder(id) {
    L = D = M = null; if (!F || F.id !== id) F = { id, moves: [], n: ++serial };
    const c = new Chess(); let before = '', m = null; for (const x of F.moves) { before = c.fen(); m = c.move(x); } F.c = c;
    const sides = [...new Set(lines(id).map(x => DATA[x].side))], side = sides.length === 1 ? sides[0] : F.side || 'w', yours = sides.includes(c.turn()) && (sides.length === 1 || c.turn() === side);
    F.view = side; const hit = yours ? lookup(id, before, m && m.san, c.fen()) : null;
    let next = []; if (!yours) { const k = keyOf(c); for (const x of lines(id)) { if (DATA[x].side !== side) continue; const s = indexOf(x).they[k]; if (s !== undefined) { const st = DATA[x].steps[s]; next = (st.top && st.top.length ? st.top.map(y => y[0]) : movesOf(st).slice(0, 5).map(y => y.b)); break; } } }
    main.innerHTML = page('Find my answer', id === 'mine' ? `${START}/mine` : `${START}/${id}`, `${Trainer.boardHTML(c, side, { cls: 'rpboard', last: m ? m.from + m.to : '', slide: F.slide, n: 'f' + F.n, sel: F.sel })}
      ${sides.length > 1 ? `<div class="tnav">${[['w', 'I am White'], ['b', 'I am Black']].map(([v, t]) => `<button class="btn ${side === v ? 'main' : 'ghost'}" data-rp="fside" data-v="${v}">${t}</button>`).join('')}</div>` : ''}
      <section class="card tsay" aria-live="polite">${hit ? `<b>Play ${esc(hit.a)}</b>${hit.why ? `<p>${esc(hit.why)}</p>` : ''}<p class="repl">${hit.swap ? 'The moves came in another order, but the position is the same as in' : 'From'} <a href="#${START}/${hit.id}${hit.s >= 0 ? `/read/${hit.s}` : ''}">${esc(titleOf(hit.id))}</a>.</p><button class="btn main wide" data-rp="fplay" data-v="${esc(hit.a)}">Play it on the board</button>`
      : yours ? `<b>This position is not in your repertoire</b><ol>${DATA[lines(id)[0]].ask.map(([q, a]) => `<li><b>${esc(q)}</b> ${esc(a)}</li>`).join('')}</ol>` : `<b>${other(side)} to move</b><p>Play the move that was on your board, in any order.</p>${next.length ? `<div class="repm">${next.map(x => `<button data-rp="fplay" data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div>` : ''}`}</section>
      ${F.moves.length ? `<p class="repr">${F.moves.map((x, i) => (i % 2 ? '' : `${i / 2 + 1}.`) + esc(x)).join(' ')}</p>` : ''}
      <div class="tnav"><button class="btn ghost" data-rp="fback" ${F.moves.length ? '' : 'disabled'}>‹ Take back</button><button class="btn ghost" data-rp="fnew" ${F.moves.length ? '' : 'disabled'}>Start again</button></div>`, 'trun');
  }
  function put(san, slide = true) { F.moves.push(san); F.sel = null; F.slide = slide; F.n = ++serial; redraw(); }

  /* ---------- my own games: where did I leave the line? ---------- */
  /* one game: null (not my opening), or { at: half-move, ...lookup, played } for the first own move that is not the repertoire's, or { end: own moves that were in it } */
  function compare(g) {
    const c = new Chess(); let before = '', last = '', n = 0;
    for (let i = 0; i < Math.min(g.moves.length, 40); i++) {
      const now = c.fen(), hit = c.turn() === g.me ? lookup('mine', before, last, now) : null;
      if (c.turn() === g.me && !hit) return n > 1 ? { end: n } : null;
      const u = g.moves[i], m = c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); if (!m) return null;
      if (hit && m.san !== hit.a) return !n ? null : hit.q && hit.q.ok.includes(m.san) ? { end: n + 1 } : { at: i, hit, played: m.san, before: now };
      if (hit) n++;
      before = now; last = m.san;
    }
    return { end: n };
  }
  let left = null, note = '';                                 // what the page mine/games found: { h, all, ok, other, rows }
  function scan() {
    const all = window.Games ? Games.list().filter(g => g.me && g.moves && !g.startFen) : [], h = `${mine().join()}:${all.length}:${all.length ? all[0].id : ''}`; if (left && left.h === h) return left;
    const X = { h, all: all.length, ok: 0, other: 0, rows: [] }, R = {}, seen = P.repSeen || 0; let fresh = seen, hurt = false;
    for (const g of all) {
      const r = compare(g); fresh = Math.max(fresh, g.t);
      if (!r) X.other++; else if (r.end) X.ok++; else {
        const k = `${r.before.split(' ').slice(0, 3).join(' ')}|${r.played}`, row = R[k] || (R[k] = Object.assign({ n: 0, games: [] }, r)); row.n++; row.games.push(g);
        const q = r.hit.q; if (q && g.t > seen && saved(r.hit.id).m[`${r.hit.s}:${q.b}`] === undefined || q && seen && g.t > seen) { state(r.hit.id).m[`${r.hit.s}:${q.b}`] = 0; delete (state(r.hit.id).d || {})[`${r.hit.s}:${q.b}`]; hurt = true; }
      }
    }
    X.rows = Object.values(R).sort((a, b) => b.n - a.n || b.games[0].t - a.games[0].t);
    if (fresh !== seen || hurt) { P.repSeen = fresh; save(); }
    return (left = X);
  }
  const asked = () => [...new Map(scan().rows.filter(r => r.hit.q).map(r => [`${r.hit.id}|${r.hit.s}:${r.hit.q.b}`, Object.assign({}, r.hit.q, { id: r.hit.id, k: r.hit.s, key: `${r.hit.s}:${r.hit.q.b}` })])).values()];
  function gamesView() {
    L = D = F = M = null; const X = scan(); let name = ''; try { name = localStorage.getItem('lichess_name') || ''; } catch (e) { /* none */ }
    const score = g => (g.result === '1/2-1/2' ? 'draw' : (g.result === '1-0') === (g.me === 'w') ? 'won' : 'lost');
    main.innerHTML = page('Where I left my repertoire', `${START}/mine`, `<section class="card tintro"><b>${X.all ? `${X.all} games compared` : 'No games yet'}</b><p>${X.all ? `${X.ok} followed your repertoire to its end, ${X.rows.reduce((a, r) => a + r.n, 0)} left it too early, ${X.other} began with another opening.` : 'Play a game here, or get your games from Lichess.'}</p></section>
      <div class="prow"><input class="linput" id="rpname" aria-label="Lichess username" placeholder="Lichess username" value="${esc(name)}" autocomplete="off"><button class="btn ghost" data-rp="pull">Get my games</button></div>${note ? `<p class="repr" aria-live="polite">${esc(note)}</p>` : ''}
      ${asked().length ? `<a class="btn main wide" href="#${START}/mine/drill/games">🎯 Drill ${asked().length === 1 ? 'this position' : `these ${asked().length} positions`}</a>` : ''}
      ${X.rows.slice(0, 30).map(r => { const g = r.games[0]; const c = new Chess(), sans = g.moves.slice(0, r.at).map(u => c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }).san);
      return `<section class="card repg"><p class="rept"><b>You played ${esc(no(r.at, r.played))}</b><em class="ttag">${r.n === 1 ? 'once' : `${r.n} times`}</em></p><p class="repr">${sans.map((x, i) => (i % 2 ? '' : `${i / 2 + 1}.`) + esc(x)).join(' ')}</p>
        <p class="repl"><b>Your repertoire: ${esc(no(r.at, r.hit.a))}</b> ${esc(r.hit.why)}</p><p class="repr">${r.games.slice(0, 3).map(y => `<a href="#study/analyze/${esc(y.id)}">${esc(y.me === 'w' ? y.black : y.white)}, ${score(y)}</a>`).join(' · ')}</p>${r.hit.s >= 0 ? `<a class="btn ghost" href="#${START}/${r.hit.id}/read/${r.hit.s}">Open this step: ${esc(titleOf(r.hit.id))}</a>` : ''}</section>`; }).join('')}`, 'topen');
  }

  function hub() {
    L = D = F = M = null; const begun = LIST.filter(x => P.rep && [x[0], ...x[4].map(v => `${x[0]}-${v}`)].some(started));
    main.innerHTML = page('Opening Repertoire', 'learn', `<section class="card tintro"><b>An answer to every move</b><p>Learn the main line first. At every step, learn what to play against each move the other side can make. Then add the variations, the common ones first.</p></section>
      <a class="card trow" href="#${START}/mine"><span class="tpc">⭐</span><span class="tn"><b>My repertoire</b><small>${mine().length ? mine().map(x => esc(titleOf(x))).join(' · ') : 'Choose 1 opening for White and 2 for Black'}</small></span><span class="tst">›</span></a>
      ${begun.length ? `<section class="tsec"><h3 class="tgh">Started</h3>${begun.map(([id, t, s, n]) => `<a class="card trow" href="#${START}/${id}"><span class="tpc">${s === 'w' ? '♔' : '♚'}</span><span class="tn"><b>${esc(t)}</b><small>${sideName(s)} · ${known(id)} / ${n} answers known</small>${bar(known(id), n)}</span><span class="tst">›</span></a>`).join('')}</section>` : ''}
      <section class="tsec"><input class="linput" id="rpq" type="search" placeholder="Search ${LIST.length} openings…" aria-label="Search openings" autocomplete="off" spellcheck="false" value="${esc(query)}"><div id="rplist">${listHTML()}</div></section>`, 'thub');
    document.getElementById('rpq').addEventListener('input', e => { query = e.target.value; document.getElementById('rplist').innerHTML = listHTML(); });
  }
  function listHTML() {
    const q = query.trim().toLowerCase(), hit = LIST.filter(x => !q || x[1].toLowerCase().includes(q) || x[0].toLowerCase() === q);
    return [['O', 'Openings'], ['S', 'Systems'], ['G', 'Gambits']].map(([g, t]) => [t, hit.filter(x => x[0][0] === g)]).filter(x => x[1].length)
      .map(([t, l]) => `<h3 class="tgh">${t}</h3><div class="tgrid">${l.map(x => `<a class="tcell" href="#${START}/${x[0]}"><b>${esc(x[1])}</b><small>You play ${sideName(x[2])} · ${x[3]} answers${x[4].length ? ` · ${x[4].length} variations` : ''}</small></a>`).join('')}</div>`).join('') || '<p class="center">No opening with this name.</p>';
  }
  const planHTML = d => `<section class="card repg"><p class="rept"><b>After the opening: your plan</b></p><p class="repl">${esc(d.plan)}</p><p class="rept"><b>Their plan</b></p><p class="repl">${esc(d.their)}</p>${d.vars ? `<p class="rept"><b>Watch</b></p><p class="repl">${esc(d.key)}</p>` : ''}
    <div class="tnav"><a class="btn ghost" href="#learn/${top(d.id)}">Open the lesson</a><a class="btn ghost" href="#learn/trainer/${top(d.id)}/${d.side}">All lines (Trainer)</a></div></section>`;
  /* what grandmasters do from the last position of this line */
  function mastersHTML(id) {
    const d = DATA[id], m = (MASTERS[top(id)] || {})[id.slice(top(id).length + 1)]; if (!m) return '';
    const [n, ply, win, pc, pw, hpc, hpw, games] = m, piece = { N: 'knight', B: 'bishop', R: 'rook', Q: 'queen', K: 'king' };
    const pieces = l => l.map(([x, p]) => `${piece[x[0]]} to ${x.slice(-2)} (${p}%)`).join(', '), pawns = l => l.map(([x, p, at]) => `${x} (${p}%, about move ${at})`).join(', ');
    const at = ply === d.line.length ? 'this position' : `the position after ${no(ply - 1, d.line[ply - 1])}`, row = (t, x) => (x ? `<p class="repl"><b>${t}</b> ${x}.</p>` : '');
    return fold('gm', 'What grandmasters do here', `${n} games`, `<section class="repg"><p class="repr">${n} master games reached ${at}. ${sideName(d.side)} won ${win[0]}%, draw ${win[1]}%, lost ${win[2]}%. What they played in the next 12 moves:</p>
      ${row('Your pieces:', pieces(pc))}${row('Your pawns:', pawns(pw))}${row(`${other(d.side)}'s pieces:`, pieces(hpc))}${row(`${other(d.side)}'s pawns:`, pawns(hpw))}
      ${games.length ? `<p class="repl"><b>Games to play through:</b> ${games.map(([i, t, y]) => `<a href="#study/game/${i}">${esc(t)}, ${y}</a>`).join(' · ')}</p>` : ''}</section>`);
  }
  /* a part of a page that opens and closes; what was open stays open when the page is drawn again */
  const OPEN = new Set();
  const fold = (key, t, n, inner) => `<details class="card repf" data-key="${key}" ${OPEN.has(key) ? 'open' : ''}><summary><b>${t}</b>${n ? `<em class="ttag">${n}</em>` : ''}</summary>${inner}</details>`;
  main.addEventListener('toggle', e => { const k = e.target.dataset && e.target.dataset.key; if (k) OPEN[e.target.open ? 'add' : 'delete'](k); }, true);

  /* "What if he takes?": under your answer, each capture of the piece that just moved, with the reply; tap one to see it on the board. c: the position, ply: half-moves played */
  function takes(id, c, ply) {
    const T = TAKES[top(id)], key = c.fen().split(' ')[0], rows = T && T.at && T.at[key]; if (!rows) return;
    const d = DATA[top(id)]; if (K && !K.key) K.key = key; else if (K && K.key !== key) K = null;
    const say = main.querySelector('.tsay'); if (!say) return;
    const seq = r => [[r[0], null], [r[1], r[2]], ...r[4]];
    say.insertAdjacentHTML('afterend', `<section class="card repg reptk"><p class="rept"><b>What if ${other(d.side)} takes your piece?</b></p>${rows.map((r, i) => { const on = K && K.i === i, l = seq(r);
      return `<button class="repp ${on ? 'on' : ''}" data-rp="ktake" data-v="${i}" aria-expanded="${!!on}"><b>${esc(no(ply, r[0]))} → ${esc(no(ply + 1, r[1]))}</b><span>${esc(T.why[r[2]])} ${words(r[3])}${r[5] ? ' Only this move works.' : ''}</span></button>${!on ? '' : `<p class="repr">${l.map(([m], j) => `<span class="${j < K.n ? 'repnow' : ''}">${esc((ply + j) % 2 && j ? m : no(ply + j, m))}</span>`).join(' ')}</p>${K.n > 2 ? `<p class="repl"><b>${esc(no(ply + K.n - 1, l[K.n - 1][0]))}</b> ${esc(T.why[l[K.n - 1][1]])}</p>` : ''}<div class="tnav"><button class="btn ghost" data-rp="kstep" data-v="-1">‹ Back</button><button class="btn ghost" data-rp="kstep" data-v="1" ${K.n < l.length ? '' : 'disabled'}>Next move ›</button></div>`}`; }).join('')}</section>`);
    if (!K) return;
    const x = new Chess(c.fen()); let m = null; for (const [san] of seq(rows[K.i]).slice(0, K.n)) m = x.move(san);
    const old = main.querySelector('.rpboard').closest('.bwrap'), t = document.createElement('template'); t.innerHTML = board(x, d, { last: m.from + m.to, slide: K.slide, n: 'k' + K.m }); old.replaceWith(t.content.querySelector('.bwrap'));
    K.slide = false;
  }
  function takeStep(i, by) {
    if (by === 0 && K && K.i === i) K = null;                  // tapped again: back to your answer
    else if (by === 0) { const me = K = { i, n: 1, slide: true, m: ++serial }; setTimeout(() => { if (K === me && me.n === 1) { me.n = 2; me.slide = true; me.m = ++serial; redraw(); } }, 1000); }
    else { K.n += by; K.slide = by > 0; K.m = ++serial; if (!K.n) K = null; }
    redraw(); const b = main.querySelector('.rpboard'); if (b && b.getBoundingClientRect().top < 40) b.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }

  /* ---------- the coach's page: what the position is about ----------
     Every point is shown on the board with the arrows and squares of COACH[id].v (made by tools/opening_replies/coach_board.py). C: { id, at: point shown, open: section } */
  const KINDS = { me: 'your move', his: 'his move', bad: 'not this', look: 'looks at', sq: 'square in the text' };
  function points(d, c) {
    const v = c.v || {}, out = [{ sec: 0, h: 'The position', t: c.pos.t, x: c.pos.p, v: { s: c.pos.marks.map(q => [q, 'sq']) } }], secs = ['The position'];
    const add = (h, l, draw, pre) => { secs.push(h); l.forEach(([t, x], i) => out.push({ sec: secs.length - 1, h, t, x: [x], v: (v[draw] || [])[i], pre: pre ? pre(i) : '' })); };
    add('Your plan, in this order', c.you, 'you', i => `${i + 1}. `);
    add(`What ${other(d.side)} wants, and your answer`, c.them, 'them');
    secs.push('The pawn move that opens the game');
    c.breaks.forEach(([t, y, n], i) => { const o = { sec: secs.length - 1, h: secs[secs.length - 1], t }; out.push({ ...o, x: [y], v: (v.breaks || [])[i], pre: '✓ ' }); if (n) out.push({ ...o, x: [n], v: (v.not || [])[i], pre: '✗ ' }); });
    add('Where your pieces belong', c.pieces, 'pieces');
    add('Your problem piece', [c.bad], 'bad');
    add('Trades', c.trades.map(x => x.slice(1)), 'trades', i => (c.trades[i][0] === 'good' ? '✓ ' : '✗ '));
    add('Usual mistakes', c.slips, 'slips', () => '✗ ');
    add('The endgame', [['', c.end]], 'end');
    return { secs, out };
  }
  /* arrows over a board; arrows of the same kind get numbers when there are several, so that the order is clear */
  function arrows(list, flip) {
    const xy = q => { const f = q.charCodeAt(0) - 97, r = +q[1] - 1; return flip ? [7.5 - f, r + .5] : [f + .5, 7.5 - r]; }, moves = list.filter(a => a[2] !== 'look').length;
    let n = 0;
    return `<svg class="lparrows repar" viewBox="0 0 8 8" aria-hidden="true"><defs>${Object.keys(KINDS).map(k => `<marker id="rpa-${k}" class="ra-${k}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="2.6" markerHeight="2.6" orient="auto"><path d="M0 0L10 5L0 10z"/></marker>`).join('')}</defs>${numbersOnTop(list.map(([a, b, k]) => {
      const [x, y] = xy(a), [X, Y] = xy(b), l = Math.hypot(X - x, Y - y), u = (X - x) / l, w = (Y - y) / l, num = k !== 'look' && moves > 1 ? ++n : 0, m = l < 1.6 ? .5 : .45;
      return `<g class="la ra-${k}"><line x1="${x + u * .25}" y1="${y + w * .25}" x2="${X - u * .32}" y2="${Y - w * .32}" marker-end="url(#rpa-${k})"/>${num ? `<circle cx="${x + (X - x) * m}" cy="${y + (Y - y) * m}" r=".2"/><text x="${x + (X - x) * m}" y="${y + (Y - y) * m + .09}">${num}</text>` : ''}</g>`; }).join(''))}</svg>`;
  }
  function coach(id) {
    M = null; const d = DATA[id], c = COACH[id], { secs, out } = points(d, c); if (!C || C.id !== id) C = { id, at: 0, open: -1 };
    const p = out[C.at], v = p.v || {}, used = [...new Set([...(v.a || []).map(a => a[2]), ...(v.s || []).map(a => a[1])])].filter(k => C.at || k !== 'sq');
    const row = (o, i) => `<button class="repp ${i === C.at ? 'on' : ''}" data-rp="cpoint" data-v="${i}" ${i === C.at ? 'aria-current="true"' : ''}><b>${esc((o.pre || '') + (o.t || 'The endgame'))}</b><span>${esc(o.x.join(' '))}</span></button>`;
    main.innerHTML = page('Understand it', `${START}/${id}`, `${board(new Chess(v.f || c.pos.fen), d, { n: 'k' + id })}
      <section class="card tsay repsay" aria-live="polite"><p class="rept"><small>${esc(p.h)}</small><em class="ttag">${C.at + 1} / ${out.length}</em></p>${p.t ? `<b>${esc((p.pre || '') + p.t)}</b>` : ''}${p.x.map(t => `<p>${esc(t)}</p>`).join('')}
        ${used.length ? `<p class="repkey">${used.map(k => `<span class="ra-${k}"><i></i>${KINDS[k]}</span>`).join('')}</p>` : ''}${v.f ? '<p class="repr">Your earlier plan moves are already on the board.</p>' : ''}
        <div class="tnav"><button class="btn ghost" data-rp="cstep" data-v="-1" ${C.at ? '' : 'disabled'}>‹ Back</button><button class="btn ${C.at + 1 < out.length ? 'main' : 'ghost'}" data-rp="cstep" data-v="1" ${C.at + 1 < out.length ? '' : 'disabled'}>Next ›</button></div></section>
      <section class="repacc">${secs.map((h, k) => { const l = out.map((o, i) => [o, i]).filter(([o]) => o.sec === k), on = C.open === k;
      return `<div class="card repf ${on ? 'open' : ''}"><button class="rephead" data-rp="copen" data-v="${k}" aria-expanded="${on}"><b>${esc(h)}</b>${l.length > 1 ? `<em class="ttag">${l.length}</em>` : ''}</button>${on ? l.map(([o, i]) => row(o, i)).join('') : ''}</div>`; }).join('')}
      ${c.game ? `<section class="card repg"><p class="rept"><b>A model game: ${esc(c.game.t)}</b></p><p class="repr">${esc(c.game.who[0])} – ${esc(c.game.who[1])}, ${c.game.who[2] ? `${c.game.who[2]}, ` : ''}${c.game.who[3]}${c.game.src ? ` · ${esc(c.game.ev)} · <a href="${esc(c.game.src)}" target="_blank" rel="noopener">on Lichess</a>` : ''}</p><p class="repl">${esc(c.game.intro)}</p><a class="btn main wide" href="#${START}/${id}/game">Play it with ${c.game.stops.length} questions</a></section>` : ''}</section>`, 'trun');
    const b = main.querySelector('.rpboard'); (v.s || []).forEach(([q, k]) => { const e = b.querySelector(`[data-sq=${q}]`); if (e) e.classList.add('repk', 'rk-' + k); });
    if (v.a) b.insertAdjacentHTML('beforeend', arrows(v.a, d.side === 'b'));
  }
  /* show a point; the board comes back into view when it was scrolled away */
  function point(i) {
    C.at = Math.max(0, Math.min(points(DATA[C.id], COACH[C.id]).out.length - 1, i)); redraw();
    const b = main.querySelector('.rpboard'); if (b && b.getBoundingClientRect().top < 40) b.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }
  /* the model game: it runs to the next question, you find the move */
  function game(id) {
    const d = DATA[id], g = COACH[id].game, mv = g.m.split(' '); if (!M || M.id !== id) M = { id, ply: 0, max: 0, done: {}, right: 0, n: ++serial };
    const at = M.ply, c = new Chess(); let m = null; for (const x of mv.slice(0, at)) m = c.move(x); M.c = c;
    const stop = g.stops.find(x => x[0] === at), ask = stop && !M.done[at], told = g.stops.find(x => x[0] === at - 1 && M.done[x[0]]), next = g.stops.find(x => x[0] >= at && !M.done[x[0]]), end = at === mv.length;
    const hint = M.fix && ask ? new Chess(c.fen()).move(mv[at]) : null;
    main.innerHTML = page(g.t, `${START}/${id}/coach`, `<p class="trtop"><span><b>${esc(g.who[0])} – ${esc(g.who[1])}</b><small>${g.who[2] ? `${g.who[2]} · ` : ''}${g.who[3]} · you are ${sideName(d.side)}</small></span><em class="ttag">${Object.keys(M.done).length} / ${g.stops.length}</em></p>
      ${board(c, d, { last: m ? m.from + m.to : '', slide: M.slide, n: 'g' + M.n, sel: M.sel, bad: M.bad, hint })}
      <section class="card tsay" aria-live="polite">${M.say ? `<p class="tmsg ${M.say.k}">${esc(M.say.t)}</p>` : ''}${ask ? `<b>${esc(stop[1])}</b><p class="repr">Play your move on the board.</p>` : told ? `<b>${esc(no(at - 1, mv[at - 1]))}</b><p>${esc(told[2])}</p>` : at ? `<b>${esc(no(at - 1, mv[at - 1]))}</b>` : `<p>${esc(g.intro)}</p>`}${end ? `<p>${esc(g.last)}</p><p class="repr">${M.right} of ${g.stops.length} found at once.</p>` : ''}</section>
      ${ask ? `<div class="tnav"><button class="btn ghost" data-rp="gtell" ${M.fix ? 'disabled' : ''}>💡 Show me</button></div>` : end ? `<a class="btn main wide" href="#${START}/${id}">Back to the opening</a>` : `<button class="btn main wide" data-rp="gnext" data-v="${next ? next[0] : mv.length}">${next ? 'Go to the next question' : 'Play to the end'} →</button>`}
      <div class="tnav"><button class="btn ghost" data-rp="gstep" data-v="-1" ${at ? '' : 'disabled'}>‹ Back</button><button class="btn ghost" data-rp="gstep" data-v="1" ${ask || end ? 'disabled' : ''}>Next move ›</button></div>`, 'trun');
  }
  function gameTap(q) {
    const g = COACH[M.id].game, stop = g.stops.find(x => x[0] === M.ply); if (!stop || M.done[M.ply]) return;
    const p = M.c.get(q), san = g.m.split(' ')[M.ply], x = M.sel && M.c.moves({ square: M.sel, verbose: true }).find(y => y.to === q); M.bad = null; M.slide = false;
    if (!x) M.sel = p && p.color === DATA[M.id].side && M.sel !== q ? q : null;
    else if (x.san === san || (!M.fix && stop[3].includes(x.san))) {
      M.say = { k: 'good', t: x.san === san ? 'Yes.' : `${x.san} is just as good. The game went on with ${san}.` }; if (!M.fix) M.right++;
      M.done[M.ply] = 1; M.sel = null; M.fix = false; M.ply++; M.slide = true; M.n = ++serial; if (Object.keys(M.done).length === g.stops.length) { redraw(); Progress.addXP(10); return; }
    } else { M.sel = null; M.bad = q; M.fix = true; M.say = { k: 'bad', t: `Not ${x.san}. Play ${san}.` }; }
    redraw();
  }
  /* run on to half-move `to`, one move after the other */
  function run(to) { const me = M, n = M.n; if (M.ply >= to) return; M.ply++; M.say = null; M.slide = true; M.n = ++serial; redraw(); const k = M.n; setTimeout(() => { if (M === me && M.n === k) run(to); }, to - M.ply > 20 ? 300 : 650); }

  /* the variations of an opening, in three groups */
  function varsHTML(d) {
    const row = v => `<a class="card trow" href="#${START}/${v[0]}"><span class="tn"><b>${esc(v[1])}</b><small>${v[3] ? `${v[2] === 'mine' ? 'You play' : v[2] === 'their' ? `${other(d.side)} plays` : 'Goes on with'} ${esc(v[3])}${v[4] === null ? '' : ` · ${v[4] < 1 ? 'less than 1' : Math.round(v[4])}% of games`}` : ''}</small><small>${known(v[0])} / ${v[5]} answers known</small></span><span class="tst">›</span></a>`;
    return [['their', `If ${other(d.side)} plays something else`, 'These come whether you want them or not. Learn the common ones first.'], ['mine', 'Your other choices', 'You need only one move in each position. Learn these only if you like them more than the main line.'], ['deep', 'The main line goes on', '']]
      .map(([g, t, p]) => [d.vars.filter(v => v[2] === g), t, p]).filter(x => x[0].length)
      .map(([l, t, p]) => fold(`v:${d.id}:${l[0][2]}`, t, l.length, `${p ? `<p class="repr">${p}</p>` : ''}<section class="tsteps">${l.map(row).join('')}</section>`)).join('');
  }
  function opening(id) {
    const d = DATA[id], all = total(d), n = known(id), T = saved(id);
    const next = d.steps.findIndex((s, i) => !T.r[i]);
    main.innerHTML = page(d.t, d.vars ? START : `${START}/${top(id)}`, `<section class="card thead"><p class="tline"><b>${n} / ${all} answers known</b><span>You play ${sideName(d.side)}</span></p>${bar(n, all)}
        ${d.vars ? '' : `<p class="repl">${esc(d.key)}</p>`}<p class="repr">${d.vars ? 'Main line' : `${esc(titleOf(top(id)))}, variation`}: ${d.line.map((s, i) => (i % 2 ? '' : `${i / 2 + 1}.`) + esc(s)).join(' ')}</p></section>
      ${fold('ask', `Ask these after every move of ${other(d.side)}`, '', `<div class="repask"><ol>${d.ask.map(([q, a]) => `<li><b>${esc(q)}</b> ${esc(a)}</li>`).join('')}</ol></div>`)}
      <a class="btn main wide" href="#${START}/${id}/${next < 0 ? 'drill' : 'read/' + next}">${next < 0 ? '🎯 Drill all steps' : next ? 'Continue the lesson' : 'Start the lesson'}</a>
      ${next < 0 ? '' : `<a class="btn ghost wide" href="#${START}/${id}/drill">🎯 Drill all steps</a>`}
      ${d.vars && d.vars.length ? `<a class="btn ghost wide" href="#${START}/${id}/drill/all">🎲 Drill main line and variations together</a>` : ''}
      ${d.vars ? `<div class="tnav"><a class="btn ghost" href="#${START}/${id}/find">🔎 Find my answer</a><button class="btn ghost" data-rp="take" data-v="${id}">${mine().includes(id) ? '★ In my repertoire' : '☆ Add to my repertoire'}</button></div>` : ''}
      ${window.GameLab && GameLab.hasOpening(id) ? `<a class="card trow" href="#study/lab/${id === top(id) ? `open/${id}` : `o${id}`}"><span class="tpc">🧪</span><span class="tn"><b>Opening Lab</b><small>Every move explained: look, choose, calculate, compare, and what to do when he plays something else</small></span><span class="ttag">›</span></a>` : ''}
      ${[id, top(id)].filter(x => PAGES.includes(x)).slice(0, 1).map(x => `<a class="card trow" href="#${START}/${x}/coach"><span class="tpc">🧠</span><span class="tn"><b>Understand it</b><small>${x === id ? 'Plans, pawn breaks, where the pieces belong, usual mistakes, a model game' : 'This is the main line going on, so its plans, pawn breaks and model game are those of the opening'}</small></span><span class="tst">›</span></a>`).join('')}
      ${d.vars ? Deep.links(id) : ''}
      ${fold('steps', d.vars ? 'The steps of the main line' : 'The steps that are new here', d.steps.length, `<section class="tsteps">${d.steps.map((s, i) => { const m = movesOf(s).length, kn = known(id, i);
      return `<div class="tstep ${kn === m ? 'done' : i === next ? 'now' : ''}"><span class="tic">${kn === m ? '✓' : i + 1}</span><a class="tn" href="#${START}/${id}/read/${i}"><b>${esc(after(d, s))}</b><small>${esc(s.lead)}</small><small>${kn} / ${m} answers known</small></a><a class="tgo" href="#${START}/${id}/drill/${i}">Drill</a></div>`; }).join('')}</section>`)}${d.vars ? varsHTML(d) : ''}${fold('plan', 'After the opening: both plans', '', planHTML(d))}${mastersHTML(id)}`, 'topen');
  }

  /* the lesson: the usual answer first, then the exceptions; tap a Black move to see it on the board */
  function lesson(id, k) {
    const d = DATA[id], s = d.steps[k]; D = F = M = null;
    if (!L || L.id !== id || L.k !== k) { L = { id, k, pick: null, n: ++serial }; Object.assign(L, chessAt(d, s.ply)); L.slide = true; }
    const p = L.pick;
    main.innerHTML = page(after(d, s), `${START}/${id}`, `${board(L.c, d, { last: L.last, slide: L.slide, n: 'r' + L.n })}
      <section class="card tsay" aria-live="polite">${p ? `<b>${esc(no(s.ply, p.b))} ${L.shown ? '→ ' + esc(no(s.ply + 1, p.a)) : ''}</b><p>${L.shown ? esc(p.why) : 'What would you play?'}</p>${L.shown ? `<p class="repr">${words(p.ev)}</p>${p.on ? `<p class="repl">It goes on in the variation <a href="#${START}/${p.on}">${esc(titleOf(p.on))}</a>.</p>` : ''}${p.to ? `<p class="repl">This can become the <a href="#learn/${p.to}">${esc(titleOf(p.to))}</a>.</p>` : ''}` : ''}` : `<b>${esc(s.lead)}</b><p>${esc(s.ready)}</p>${s.top && s.top.length ? `<p class="repl"><b>Learn these first</b> (played most in real games): ${s.top.map(([m, n]) => `${esc(m)} ${Math.round(n)}%`).join(', ')}.</p>` : ''}<p class="repr">${movesOf(s).length > 1 ? `${other(d.side)} has ${movesOf(s).length} moves here. Tap one` : 'Tap the move'} to see the answer on the board.</p>`}</section>
      ${p && L.shown ? lineHTML(L, d, s, p) : ''}
      ${s.groups.map((g, gi) => `<section class="card repg"><p class="rept"><b>${esc(g.h)}</b>${g.a ? `<em class="ttag">${esc(g.a)}</em>` : ''}</p><p class="repr">${esc(g.r)}</p><div class="repm">${g.m.map((m, mi) => `<button class="${p && p.b === m[0] ? 'on' : m[8] >= 5 ? 'often' : ''}" data-rp="show" data-v="${gi}:${mi}">${esc(m[0])}${g.a ? '' : ` <i>→ ${esc(m[1])}</i>`}</button>`).join('')}</div></section>`).join('')}
      <a class="btn main wide" data-rp="read" href="#${START}/${id}/drill/${k}">🎯 Drill this step</a>
      ${k + 1 < d.steps.length ? `<a class="btn ghost wide" data-rp="read" href="#${START}/${id}/read/${k + 1}">Next step: ${esc(after(d, d.steps[k + 1]))} ›</a>` : planHTML(d)}`, 'trun');
    if (p && L.shown && !L.at) takes(id, L.c, s.ply + 2);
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
    const pool = [];
    const share = x => { const v = x.includes('-') && DATA[top(x)].vars.find(y => y[0] === x); return !v ? 1 : v[4] === null ? .5 : Math.min(1, Math.max(.1, v[4] / 30)); };
    (step === 'all' ? lines(id) : [id]).forEach(x => DATA[x].steps.forEach((s, i) => {
      const own = step === 'all' && isChoice(s);
      if (!own && (step === 'all' || step < 0 || step === i)) movesOf(s).forEach(m => pool.push(Object.assign(m, { id: x, k: i, key: `${i}:${m.b}` })));
    }));
    const weight = m => { const t = saved(m.id).m[m.key]; return m.w * (step === 'all' ? share(m.id) : 1) * (t === 0 ? 8 : t >= KNOWN ? (isDue(m.id, m.key) ? 9 : .1) : t ? 2 : 3); };
    return pool.map(m => [Math.random() ** (1 / weight(m)), m]).sort((a, b) => b[0] - a[0]).slice(0, ROUND).map(x => x[1]);
  }
  function drill(id, step) {
    const route = `${id}:${step}`; L = F = M = null;
    if (!D || D.route !== route) { D = { route, id, step, queue: step === 'games' ? asked() : choose(id, step), right: 0, missed: 0, asked: 0 }; D.all = D.queue.length; nextQ(); }
    drawDrill();
  }
  function nextQ() {
    const q = D.q = D.queue.shift(); D.over = D.fix = false; D.at = 0; D.sel = D.bad = D.say = null; D.n = ++serial;
    if (!q) { if (D.right + D.missed) { D.end = true; } return; }
    const s = DATA[q.id].steps[q.k]; Object.assign(D, chessAt(DATA[q.id], s.ply)); D.ready = false; D.slide = false;
    const me = D, n = D.n;
    setTimeout(() => { if (D !== me || D.n !== n) return; const m = D.c.move(q.b); D.last = m.from + m.to; D.slide = true; D.ready = true; D.n = ++serial; redraw(); }, 800);
  }
  const canMove = () => !!D && !D.end && D.ready && !D.over;
  function answer(from, to) {
    const m = D.c.moves({ square: from, verbose: true }).find(x => x.to === to); if (!m) return false;
    const q = D.q, right = m.san === q.a, also = !right && q.ok.includes(m.san);
    D.sel = null;
    if (also && !D.fix) { D.say = { k: 'info', t: `${m.san} is good too. Now find the move of this repertoire.` }; redraw(); return true; }
    if (!right) {
      if (!D.fix) { D.missed++; mark(q, false); D.queue.splice(Math.min(3, D.queue.length), 0, q); }
      D.fix = true; D.bad = to; D.say = { k: 'bad', t: `Not ${m.san}. Play ${q.a}. ${q.why}` }; redraw(); return true;
    }
    D.c.move(m.san); D.last = m.from + m.to; D.over = true; D.bad = null; D.n = ++serial;
    if (!D.fix) { D.right++; mark(q, true); }
    D.say = { k: 'good', t: `${q.a}: ${q.why}` };
    redraw(); return true;
  }
  function drawDrill() {
    const d = DATA[D.end ? (D.id === 'mine' ? mine()[0] : D.id) : D.q.id], back = `${START}/${D.id}`;
    if (D.end) {
      main.innerHTML = page('Drill', back, `<section class="card tend"><span class="tbig">${D.missed ? '✅' : '🏆'}</span><h3>Round done</h3><p>${D.right} right at once · ${D.missed} missed</p><p class="repr">${D.step === 'all' || D.step === 'games' ? '' : `${known(D.id)} / ${total(d)} answers known. `}An answer is known after ${KNOWN} right in a row, and comes back after 1, 3, 7 and 21 days.</p>
        <button class="btn main wide" data-rp="again">${D.step === 'games' ? 'Again' : `Another ${ROUND}`}</button><a class="btn ghost wide" href="#${back}">${D.id === 'mine' ? 'Back to my repertoire' : 'Back to the opening'}</a></section>`, 'trun');
      return;
    }
    const q = D.q, s = d.steps[q.k], hint = D.fix && !D.over ? new Chess(D.c.fen()).move(q.a) : null, left = D.queue.length + (D.over ? 0 : 1);
    main.innerHTML = page('Drill', back, `<p class="trtop"><span><b>${s.ply ? esc(no(s.ply - 1, d.line[s.ply - 1])) : ''} ${D.ready ? esc(s.ply % 2 ? q.b : no(s.ply, q.b)) : '…'}</b><small>${esc(d.t)} · you play ${sideName(d.side)}</small></span><em class="ttag">Step ${q.k + 1}</em></p>
      ${board(D.c, d, { last: D.last, slide: D.slide, n: 'd' + D.n, sel: D.sel, bad: D.bad, hint })}
      ${bar(D.right, D.right + left)}<p class="muted small center">${D.right} right · ${left} left</p>
      <section class="card tsay" aria-live="polite">${D.say ? `<p class="tmsg ${D.say.k}">${esc(D.say.t)}</p>` : ''}${D.over ? `<p class="repr">${words(q.ev)}</p>` : `<b>${D.ready ? `${other(d.side)} played ${esc(q.b)}. Your move.` : `${other(d.side)} is moving…`}</b>`}</section>
      ${D.over ? '<button class="btn main wide" data-rp="next">Next question →</button>' + lineHTML(D, d, s, q) : `<div class="tnav"><button class="btn ghost" data-rp="tell" ${D.ready && !D.fix ? '' : 'disabled'}>💡 Show me</button></div>`}`, 'trun');
    if (D.over && !D.at) takes(q.id, D.c, s.ply + 2);
    if (D.over && !D.at && !matchMedia('(pointer:coarse)').matches) main.querySelector('[data-rp=next]').focus({ preventScroll: true });
  }

  /* ---------- clicks and dragging ---------- */
  function act(a) {
    const what = a.dataset.rp; if (what[0] === 'x') { Deep.act(what, a.dataset.v); return true; }
    if (what === 'show') show(...a.dataset.v.split(':').map(Number));
    else if (what === 'read') { state(L.id).r[L.k] = 1; save(); return false; }                 // the link itself moves on
    else if (what === 'go') { const X = L || D, q = L ? L.pick : D.q; goLine(X, q, DATA[L ? L.id : q.id].steps[L ? L.k : q.k], +a.dataset.v); }
    else if (what === 'next') { nextQ(); if (D.end) Progress.addXP(5); else redraw(); }
    else if (what === 'again') { D = null; redraw(); }
    else if (what === 'take') { take(a.dataset.v); redraw(); }
    else if (what === 'pull') { note = 'Getting your games from Lichess…'; const v = document.getElementById('rpname').value.trim(); redraw(); Games.pull(v).then(t => { note = t; left = null; redraw(); }); }
    else if (what === 'fplay') put(a.dataset.v);
    else if (what === 'fback') { F.moves.pop(); F.sel = null; F.slide = false; F.n = ++serial; redraw(); }
    else if (what === 'fnew') { F.moves = []; F.sel = null; F.slide = false; F.n = ++serial; redraw(); }
    else if (what === 'ktake') takeStep(+a.dataset.v, 0);
    else if (what === 'kstep') takeStep(K.i, +a.dataset.v);
    else if (what === 'cpoint') point(+a.dataset.v);
    else if (what === 'cstep') point(C.at + +a.dataset.v);
    else if (what === 'copen') { C.open = C.open === +a.dataset.v ? -1 : +a.dataset.v; redraw(); }
    else if (what === 'gnext') run(+a.dataset.v);
    else if (what === 'gstep') { M.ply += +a.dataset.v; M.say = null; M.sel = null; M.fix = false; M.slide = +a.dataset.v > 0; M.n = ++serial; redraw(); }
    else if (what === 'gtell') { M.fix = true; M.say = { k: 'info', t: `Play ${COACH[M.id].game.m.split(' ')[M.ply]}.` }; redraw(); }
    else if (what === 'fside') { F.side = a.dataset.v; F.sel = null; F.n = ++serial; redraw(); }
    else if (what === 'tell' && canMove()) { D.missed++; mark(D.q, false); D.queue.splice(Math.min(3, D.queue.length), 0, D.q); D.fix = true; D.say = { k: 'info', t: `Play ${D.q.a}. ${D.q.why}` }; redraw(); }
    return true;
  }
  function tap(q) {
    if (Deep.on()) { Deep.tap(q); return; }
    if (M) { gameTap(q); return; }
    if (F) {
      const p = F.c.get(q), m = F.sel && F.c.moves({ square: F.sel, verbose: true }).find(x => x.to === q);
      if (m) put(m.san); else { F.sel = p && p.color === F.c.turn() && F.sel !== q ? q : null; F.slide = false; redraw(); }
      return;
    }
    if (!canMove()) return;
    const p = D.c.get(q), own = p && p.color === DATA[D.q.id].side;
    if (D.sel && D.sel !== q && !own && answer(D.sel, q)) return;
    D.sel = own && D.sel !== q ? q : null; D.bad = null; redraw();
  }
  function click(e) {
    const a = e.target.closest('[data-rp]'); if (a) return act(a);
    const q = e.target.closest('.rpboard [data-sq]'); if (q) { if (!drag || !drag.used) tap(q.dataset.sq); drag = null; return true; }
    return !!e.target.closest('.rep');
  }
  const free = () => (Deep.on() ? Deep.canMove() : canMove()), hold = q => { if (Deep.on()) Deep.pick(q); else { D.sel = q; D.bad = null; } };
  document.addEventListener('pointerdown', e => {
    drag = null; const s = e.target.closest('.rpboard [data-sq]'); if (!s || e.button || !free()) return;
    const p = (Deep.on() ? Deep.board() : D.c).get(s.dataset.sq); if (p && p.color === (Deep.on() ? Deep.side() : DATA[D.q.id].side)) drag = { q: s.dataset.sq, x: e.clientX, y: e.clientY, id: e.pointerId, p, ghost: null, used: false };
  });
  addEventListener('pointermove', e => {
    if (!drag || drag.used || e.pointerId !== drag.id) return;
    if (!drag.ghost) {
      if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 8 || !free()) return;
      hold(drag.q); redraw();
      const g = document.createElement('div'); drag.size = main.querySelector('.rpboard').getBoundingClientRect().width / 8 * 1.15;
      g.className = `pghost pc ${drag.p.color} p-${drag.p.type.toUpperCase()}`; g.style.width = g.style.height = drag.size + 'px'; document.body.appendChild(g); drag.ghost = g;
      const pc = main.querySelector(`.rpboard [data-sq="${drag.q}"] .pc`); if (pc) pc.style.opacity = '.25';
    }
    e.preventDefault(); drag.ghost.style.transform = `translate(${e.clientX - drag.size / 2}px,${e.clientY - drag.size / 2}px)`;
  }, { passive: false });
  const drop = (e, cancel) => {
    if (!drag || e.pointerId !== drag.id || !drag.ghost) return;
    const g = drag; g.ghost.remove(); g.used = true; setTimeout(() => { if (drag === g) drag = null; }, 0);
    if (!free()) { redraw(); return; }
    const el = cancel ? null : document.elementFromPoint(e.clientX, e.clientY), s = el && el.closest('.rpboard [data-sq]'), to = s ? s.dataset.sq : '';
    Board.skipAnim(true);
    if (!to || to === g.q || !(Deep.on() ? Deep.answer : answer)(g.q, to)) { Board.skipAnim(false); hold(null); redraw(); }
  };
  addEventListener('pointerup', e => drop(e, false));
  addEventListener('pointercancel', e => drop(e, true));

  window.Repertoire = {
    view, click,
    card: () => `<a class="card trow tcard" href="#${START}"><span class="tpc">📒</span><span class="tn"><b>Opening Repertoire</b><small>An answer to every move, in 89 openings with their variations</small></span><span class="tst">›</span></a>`,
    files: () => (LIST ? Promise.resolve() : loadList()).then(() => ['learn/repertoire/index.json', ...LIST.flatMap(x => [x[0], ...x[4].map(v => `${x[0]}-${v}`)]).map(x => `learn/repertoire/${x}.json`), ...LIST.map(x => `learn/repertoire/masters/${x[0]}.json`), 'learn/repertoire/coach/index.json', ...PAGES.map(x => `learn/repertoire/coach/${x}.json`), ...Deep.files()]),
    state: () => ({ D, L, F, M, W: Deep.state(), DATA, COACH, TREE: Deep.TREE }),                            // read by the tests
  };
})();
