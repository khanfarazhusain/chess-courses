/* Learn like Adam: a course that teaches the player to find Adam 2.0's moves (route learn/adam).
   adam-gen.js turns Adam's own output for a position into questions; this file shows them and keeps the score.
   Data (tools/build_adam_course.js): learn/adam/course.json (lessons and their positions), rules.json (100 rules with board examples), games.json (model games).
   Bot game, model games and the player's own games ask Adam live (lanes 'coach' and 'check', the same workers the coach uses).
   Saved in the course progress as P.adam:
     lv: level, pace: questions per move, les: { lesson: [right at first try, questions, day] }, st: { step: [right, asked] } (older answers count less),
     miss: questions missed lately, day: { d, n, r } today's practice, game: the bot game, set: last bot settings, test: best score */
(() => {
  const START = 'learn/adam', G = window.AdamGen, FILES = 'abcdefgh', START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  const LEVELS = [['beginner', 'Beginner', 'Hints on. Calculate 1 move deep.'], ['middle', 'Middle', 'Hints only after a mistake. 2 moves deep.'], ['expert', 'Expert', 'No hints. 3 moves deep, in your head.']];
  const PACES = [['full', 'Full', 'Every step on every move'], ['smart', 'Smart', 'A few questions, more on a critical move'], ['quick', 'Quick', 'Only what matters most']];
  const COL = { check: '#d62828', capture: '#1a8f3c', threat: '#e07b00', safe: '#1565c0', mine: '#00838f', his: '#555' }, RING = { danger: '#d62828', target: '#1565c0', zone: '#8a3fc2' };
  const DB = {};                                              // loaded files
  let failed = false, loading = null, R = null, S = null, drag = null, serial = 0, sheet = null, busy = '', err = '', sure = '', form = null, V = null, fold = {};

  /* ---------- saved progress ---------- */
  const st = () => (P.adam = Object.assign({ lv: 'beginner', pace: 'smart', les: {}, st: {}, miss: [], day: null, game: null, set: null, test: 0 }, P.adam));
  const level = () => st().lv;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const here = () => tab === 'learn' && learnRoute[0] === 'adam';
  const redraw = () => { if (here()) view(learnRoute.slice(1)); };
  const load = f => (DB[f] ? Promise.resolve() : fetch(`learn/adam/${f}.json`).then(r => { if (!r.ok) throw new Error(f); return r.json(); }).then(j => { DB[f] = j; }));
  const page = (title, back, inner, cls = '') => `<div class="stack acr ${cls}"><div class="phead"><a class="btn back ghost" href="#${back}">‹ Back</a><h2>${esc(title)}</h2></div>${inner}</div>`;
  const bar = (a, b) => `<div class="tbar" role="progressbar" aria-valuenow="${a}" aria-valuemin="0" aria-valuemax="${b}"><i style="width:${b ? Math.round(100 * a / b) : 0}%"></i></div>`;
  const uciOf = m => m.from + m.to + (m.promotion || '');
  const play = (g, u) => g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' });
  const sideName = c => (c === 'w' ? 'White' : 'Black');
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

  function record(s, ok) {                                    // the first answer to a question counts
    const T = st(), x = T.st[s.step] = T.st[s.step] || [0, 0]; x[0] = +(x[0] * .97 + (ok ? 1 : 0)).toFixed(3); x[1] = +(x[1] * .97 + 1).toFixed(3);
    if (['tap', 'pick', 'find', 'calc'].includes(s.k)) {
      const key = s.fen + s.id; T.miss = T.miss.filter(m => m.fen + m.id !== key);
      if (!ok) { T.miss.unshift(Object.assign({}, s, { back: undefined })); T.miss = T.miss.slice(0, 40); }
    }
    save();
  }
  const weakest = () => Object.entries(st().st).filter(([, v]) => v[1] >= 2.5).map(([k, v]) => [k, v[0] / v[1]]).sort((a, b) => a[1] - b[1])[0] || null;

  /* ---------- Adam ---------- */
  const cache = new Map();
  async function adam(fen, moves = [], fens = [], startFen) {
    const key = fen + moves.length + level(); if (cache.has(key)) return cache.get(key);
    const base = startFen && startFen !== START_FEN ? { startFen } : {};
    const r = await Engines.bestMove('adam2', fen, Object.assign({ level: 3, method: 'course', trace: true, all: true, lane: 'coach', moves: moves.slice(), fens: fens.slice() }, base));
    const p = G.pack(fen, moves, r, fens[fens.length - 1]);
    p.found = ((r.routine && r.routine.steps) || []).map(s => [s.k, s.found]);
    for (const u of G.toExtend(p, level())) await longer(p, u);
    if (cache.size > 200) cache.delete(cache.keys().next().value);
    cache.set(key, p); return p;
  }
  async function longer(p, u) {
    const f = G.endOf(p, u); let pv = [];
    if (!new Chess(f).game_over()) try { const r = await Engines.bestMove('adam2', f, { level: 1, method: 'engine', all: true, lane: 'check' }); pv = (r.candidates.find(c => c.uci === r.bestmove) || {}).pv || [r.bestmove]; } catch (e) { pv = []; }
    G.extend(p, u, pv);
  }
  /* every legal move of a position with a quick count: used to judge a move Adam's list does not have, and to show why it is wrong */
  const quick = new Map();
  async function allMoves(fen) {
    if (quick.has(fen)) return quick.get(fen);
    const r = await Engines.bestMove('adam2', fen, { level: 2, method: 'engine', all: true, lane: 'check' }), o = { best: r.bestmove, m: {} };
    r.candidates.forEach(c => { if (c.calc != null) o.m[c.uci] = { c: c.calc, pv: c.pv || [c.uci], out: c.why }; });
    quick.set(fen, o); return o;
  }

  /* ---------- a run: positions, each with its questions ----------
     R = { route, title, back, items: [{ p, sc, head, info }], i, n, right, asked, kind, end } */
  function begin(o) { R = Object.assign({ i: 0, n: -1, right: 0, asked: 0, pts: 0, run: ++serial, end: false }, o); nextScene(); }
  const item = () => R && R.items[R.i];
  function nextScene() {
    const it = item(); if (!it) return finish();
    if (R.n + 1 < it.sc.length) { R.n++; openScene(it.sc[R.n]); return; }
    if (R.kind === 'game' || R.kind === 'guess' || R.kind === 'endless') return;
    R.i++; R.n = -1; nextScene();
  }
  function openScene(s) {
    S = { s, g: new Chess(s.fen), sel: null, bad: '', ok: [], no: [], found: [], msg: null, done: false, first: null, ph: 'line', ply: 1, his: [], ar: [], sq: [], last: '', n: ++serial, promo: null };
    S.me = s.side || S.g.turn();
    const p = item().p; if (s.last) S.last = s.last; else if (p && p.last && s.k !== 'calc') S.last = p.last[0] + p.last[1];
    if (s.k === 'calc') { const m = play(S.g, s.line[0][0]); S.last = m.from + m.to; if (s.blind) S.last = ''; S.slide = !s.blind; }
    if (s.open && s.ar) S.ar = s.ar;
    if (s.k === 'card') { S.done = true; S.ar = s.ar || []; S.sq = s.sq || []; }
  }
  const good = ok => { if (S.first === null && !R.watch) { S.first = ok; if (S.s.k !== 'play') { R.asked++; if (ok) R.right++; record(S.s, ok); } } };
  function done() { const s = S.s; S.done = true; S.sel = null; S.bad = ''; if (s.sq) S.sq = s.sq; if (s.ar) S.ar = s.ar; }
  function finish() {
    if (R.end) return; R.end = true; S = null;
    if (R.onEnd) R.onEnd();
    redraw();
  }

  /* ---------- answers ---------- */
  function tapSquare(q) {
    if (!S || S.done || busy || S.demo) return; const s = S.s;
    if (s.k === 'tap') {
      if (s.want.includes(q) || (s.also || []).includes(q)) {
        if (!S.ok.includes(q)) S.ok.push(q); S.bad = ''; S.msg = null;
        const hit = s.want.every(w => S.ok.includes(w)) || (s.also && S.ok.length >= s.want.length); if (hit) { good(true); done(); }
      } else { good(false); S.bad = q; S.msg = ['bad', 'Not this one.', nearText(s, q)]; }
      redraw(); return;
    }
    if (!canMove()) return;
    const g = S.g, p = g.get(q), own = p && p.color === g.turn();
    if (S.promo) { S.promo = null; redraw(); return; }
    if (S.sel && S.sel !== q && !own) { const f = S.sel; if (tryMove(f, q)) return; }
    S.sel = own && S.sel !== q ? q : null; S.bad = ''; redraw();
  }
  function nearText(s, q) {
    const g = S.g, x = g.get(q); if (!x) return level() === 'expert' ? 'That square is empty.' : `That square is empty. ${s.h || ''}`;
    if (s.guard && x.color === s.guard) {
      const a = AdamCore.fromChess(g), by = AdamCore.attackers(a, AdamCore.sqIdx(q), x.color).map(AdamCore.sqName);
      if (by.length) return `${cap(G.NAME[x.type])} ${q} is guarded by the ${G.NAME[g.get(by[0]).type]} on ${by[0]}.`;
      if (x.type === 'k') return 'The king does not count here.';
    }
    if (s.guard) return x.color === S.me ? 'That is my man. I look for his.' : 'That is his man. I look for mine.';
    return level() === 'expert' ? 'Look again.' : s.h || 'Look again.';
  }
  const cap = t => t[0].toUpperCase() + t.slice(1);
  const canMove = () => S && !S.done && !busy && !S.demo && (S.s.k === 'find' || S.s.k === 'play' || S.s.k === 'move' || (S.s.k === 'calc' && S.ph === 'line'));
  function tryMove(from, to, promotion) {
    const l = S.g.moves({ square: from, verbose: true }).filter(m => m.to === to); if (!l.length) return false;
    if (l[0].promotion && !promotion && S.s.k !== 'find') { S.promo = { from, to }; redraw(); return true; }
    const m = l.find(x => !x.promotion || x.promotion === (promotion || 'q')); S.sel = null; S.promo = null; S.bad = '';
    ({ find: foundMove, calc: calcMove, play: playMove, move: ruleMove })[S.s.k](m); return true;
  }
  function foundMove(m) {
    const s = S.s;
    if (s.m.includes(m.san)) {
      if (!S.found.includes(m.san)) { S.found.push(m.san); S.ar = S.ar.concat([[m.from, m.to, s.kind]]); }
      S.msg = null; if (S.found.length >= s.need) { good(true); done(); }
    } else {
      const k = /[+#]/.test(m.san) ? 'check' : m.captured ? 'capture' : 'quiet move';
      good(false); S.msg = ['bad', `${m.san} is a ${k}.`, s.kind === 'threat' ? (k === 'quiet move' ? 'It does not threaten anything he must answer.' : `Now I look for quiet moves that threaten something.`) : `Now I look for ${s.kind}s.`];
    }
    redraw();
  }
  function ruleMove(m) {                                      // a rule's board example: play the move the rule asks for
    const s = S.s, u = uciOf(m);
    if (s.acc.includes(u)) { good(true); S.g.move(m.san); S.last = m.from + m.to; S.slide = true; S.n = ++serial; S.msg = null; done(); S.sq = []; redraw(); return; }
    good(false); S.bad = m.to; S.tries = (S.tries || 0) + 1; S.msg = ['bad', `Not ${m.san}.`, S.tries > 1 || level() === 'beginner' ? s.h : 'Read the rule again.']; redraw();
  }

  /* calculation: his best answer, then mine, as deep as the level says; then what changed hands and one word */
  async function calcMove(m) {
    const s = S.s, u = uciOf(m), want = s.line[S.ply][0], his = S.ply % 2 === 1;
    if (u === want || (S.ply === 1 && s.acc.includes(u))) { calcStep(u, m, want); return; }
    const me = S; busy = 'Adam checks your move'; redraw();
    let A = null; try { A = await allMoves(S.g.fen()); } catch (e) { /* no engine: only Adam's line counts */ } busy = ''; if (S !== me) return;
    const mine = A && A.m[u], best = A && A.m[want];
    if (mine && best && mine.c >= best.c - 35 && !mine.out) { calcStep(u, m, want); return; }
    good(false); S.bad = m.to;
    const line = mine ? mine.pv.slice(1, 2) : [];
    await demo([u, ...line], g => {                          // show on the board why this answer is worse
      const last = g.history({ verbose: true }).pop();
      return [his ? `${m.san} is legal, but he has better.` : `${m.san} is legal, but I have better.`, line.length ? `Then ${his ? 'I play' : 'he plays'} ${last.san}${last.captured ? ` and ${his ? 'win' : 'wins'} a ${G.NAME[last.captured]}` : ''}. ${hintOf(s)}` : hintOf(s)];
    });
  }
  const hintOf = s => (level() === 'expert' ? 'Try again.' : S.ply === 1 ? s.h : 'Look for checks and captures first.');
  function calcStep(u, m, want) {
    const s = S.s; S.msg = u !== want ? ['good', `${m.san} is about as good.`, `Adam’s line goes on with ${s.line[S.ply][1]}.`] : null;
    const x = play(S.g, want); S.ply++; S.last = s.blind ? '' : x.from + x.to; S.slide = !s.blind; S.n = ++serial;
    if (S.ply >= s.ask) { for (; S.ply < s.line.length; S.ply++) play(S.g, s.line[S.ply][0]); S.ph = 'gain'; S.no = []; if (S.ply > s.ask) { const h = S.g.history({ verbose: true }).pop(); if (!s.blind) S.last = h.from + h.to; } }
    redraw();
  }
  /* play some moves on the board, explain, then put the pieces back */
  async function demo(moves, text) {
    const me = S, fen = S.g.fen(), keep = { last: S.last, ar: S.ar, sq: S.sq }; S.demo = new Chess(fen); S.sq = []; S.ar = []; S.sel = null; S.msg = null;
    for (const [i, u] of moves.entries()) {
      if (S !== me) return; const m = play(S.demo, u); if (!m) break;
      S.last = m.from + m.to; S.slide = true; S.n = ++serial; if (i === moves.length - 1 || i === 0) S.msg = ['bad', ...(i ? text(S.demo) : [`${m.san}?`, moves.length > 1 ? 'Watch the answer.' : ''])];
      redraw(); await wait(1150);
    }
    if (S !== me) return; S.msg = ['bad', ...text(S.demo)]; redraw(); await wait(900);
    if (S !== me) return; S.demoEnd = () => { Object.assign(S, keep, { demo: null, demoEnd: null, slide: false, n: ++serial }); }; redraw();
  }
  async function replay() {
    const me = S, s = S.s, fen = s.fen; S.demo = new Chess(fen); S.ar = []; S.sq = []; S.last = ''; S.slide = false; S.n = ++serial; redraw();
    for (const l of s.line) { await wait(850); if (S !== me || !S.demo) return; const m = play(S.demo, l[0]); S.last = m.from + m.to; S.slide = true; S.n = ++serial; redraw(); }
    await wait(1200); if (S !== me) return; S.demo = null; lineArrows(); S.n = ++serial; S.slide = false; redraw();
  }
  function lineArrows() { const s = S.s; S.g = new Chess(s.fen); S.last = ''; S.sq = []; S.ar = s.line.slice(0, 6).map((l, i) => [l[0].slice(0, 2), l[0].slice(2, 4), i % 2 ? 'his' : s.kind, i + 1]); }

  /* the move of the position: judged against Adam's own numbers, or quickly calculated when he did not look at it */
  async function playMove(m) {
    const p = item().p, u = uciOf(m), me = S; let j = G.judge(p, u), info = null;
    S.mine = u; S.mineSan = m.san;
    if (j.pts === null || j.pts === 0) {
      busy = 'Adam checks your move'; redraw(); try { info = await allMoves(p.f); } catch (e) { info = null; } busy = ''; if (S !== me) return;
      const a = info && info.m[u], b = info && info.m[p.b];
      if (j.pts === null) { const lost = a && b ? Math.max(b.c, 0 + b.c) - a.c : 60; j = { pts: !a ? 1 : a.out === 'mated' || a.out === 'unsafe' ? 0 : lost <= 35 ? 2 : lost <= 90 ? 1 : 0, lost, c: j.c }; }
    }
    S.j = j; S.first = j.pts >= 2; if (!R.watch) record({ step: 'Move', k: 'play' }, j.pts >= 2);
    const c = p.cands.find(x => x.u === u), pv = c && c.pv.length > 1 && !(info && info.m[u] && c.o === '') ? c.pv : info && info.m[u] ? info.m[u].pv : [u];
    if (j.pts === 0) {                                        // a wrong move: Adam plays the answer on the board
      const L = pv.slice(0, 4).map(x => x); const g0 = new Chess(p.f), lost = [];
      L.forEach((x, i) => { const y = play(g0, x); if (y && y.captured) lost.push([i % 2, y.captured]); });
      const net = lost.reduce((n, [w, t]) => n + (w ? -1 : 1) * G.PTS[t], 0);
      await demo(L, g => { const h = g.history(); return [`${m.san} is a mistake.`, h.length > 1 ? `${h[1]}! ${g.in_checkmate() ? 'It is mate.' : net < 0 ? `I am ${plural(-net, 'point')} behind after this.` : `After this Adam counts ${((c ? c.c : info && info.m[u] ? info.m[u].c : 0) / 100).toFixed(1)} for me.`}` : 'It gives him what he wants.']; });
      if (S !== me) return; S.demoEnd && S.demoEnd();
    }
    S.g = new Chess(p.f); S.done = true; S.msg = null; S.sq = []; const a = p.b;
    if (j.pts === 3) { const x = play(S.g, a); S.last = x.from + x.to; S.slide = true; S.ar = []; } else S.ar = [[a.slice(0, 2), a.slice(2, 4), 'mine']].concat(u !== a ? [[u.slice(0, 2), u.slice(2, 4), 'threat']] : []);
    S.n = ++serial; R.pts = (R.pts || 0) + j.pts; R.max = (R.max || 0) + 3; if (R.onPlay) R.onPlay(p, u, m.san, j);
    redraw();
  }
  function showAnswer() {                                     // "Show me": counts as a miss
    const s = S.s; good(false); S.msg = null;
    if (s.k === 'tap') S.ok = s.want.slice(); if (s.k === 'find') { S.found = s.m.slice(0, Math.max(s.need, 6)); }
    if (s.k === 'move') { const m = play(S.g, s.acc[0]); S.last = m.from + m.to; S.slide = true; S.n = ++serial; }
    if (s.k === 'play') { const p = item().p, m = play(new Chess(p.f), p.b); S.mine = p.b; S.mineSan = m.san; S.j = { pts: 0, shown: true }; S.first = false; record({ step: 'Move', k: 'play' }, false); play(S.g, p.b); S.last = m.from + m.to; S.slide = true; S.n = ++serial; S.done = true; R.max = (R.max || 0) + 3; if (R.onPlay) R.onPlay(p, p.b, m.san, S.j); redraw(); return; }
    done(); if (s.k === 'calc') { S.ph = 'end'; S.sq = []; replay(); return; } if (s.k === 'move') S.sq = []; redraw();
  }

  /* ---------- the board ---------- */
  const xy = (q, flip) => { const f = FILES.indexOf(q[0]), r = +q[1]; return flip ? [7.5 - f, r - .5] : [f + .5, 8.5 - r]; };
  function overlay(ar, sq, flip) {
    if (!ar.length && !sq.length) return '';
    const rings = sq.map(([q, k]) => { const [x, y] = xy(q, flip); return `<circle cx="${x}" cy="${y}" r=".44" fill="none" stroke="${RING[k] || k}" stroke-width=".09"/>`; }).join('');
    const arrows = ar.filter(a => a[0] && a[1]).map(([a, b, k, n]) => {
      const [x1, y1] = xy(a, flip), [x2, y2] = xy(b, flip), c = COL[k] || k, t = Math.atan2(y2 - y1, x2 - x1), h = d => `${x2 - .42 * Math.cos(t + d)},${y2 - .42 * Math.sin(t + d)}`, mx = x1 + (x2 - x1) * .42, my = y1 + (y2 - y1) * .42;
      return `<g opacity=".88"><line x1="${x1}" y1="${y1}" x2="${x2 - .25 * Math.cos(t)}" y2="${y2 - .25 * Math.sin(t)}" stroke="${c}" stroke-width=".13" stroke-linecap="round"/><polygon points="${x2},${y2} ${h(.5)} ${h(-.5)}" fill="${c}"/>${n ? `<circle cx="${mx}" cy="${my}" r=".2" fill="${c}" stroke="#fff" stroke-width=".04"/><text x="${mx}" y="${my + .09}" font-size=".26" font-weight="700" text-anchor="middle" fill="#fff">${n}</text>` : ''}</g>`; }).join('');
    return `<svg viewBox="0 0 8 8" aria-hidden="true">${rings}${arrows}</svg>`;
  }
  function boardHTML(c, flip, o = {}) {
    const tg = o.sel && !o.blind ? Board.legalTargets(c.fen(), o.sel) : [], chk = c.in_check() ? c.turn() : ''; let out = '';
    for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
      const file = FILES[flip ? 7 - f : f], rank = flip ? r + 1 : 8 - r, q = file + rank, p = c.get(q), cls = ['sq', (f + r) % 2 ? 'dk' : 'lt'];
      if (o.last && o.last.slice(0, 2) === q) cls.push('hfrom'); if (o.last && o.last.slice(2, 4) === q) cls.push('hto');
      if (o.sel === q) cls.push('sel'); if (o.bad === q) cls.push('bad'); if ((o.ok || []).includes(q)) cls.push('thint');
      if (p && p.type === 'k' && p.color === chk) cls.push('chk'); if (tg.includes(q)) cls.push(p ? 'tcap' : 'tdot');
      out += `<button class="${cls.join(' ')}" data-sq="${q}" aria-label="${q}${p ? ' ' + Board.pieceName(p.color, p.type) : ''}">${f === 0 ? `<em class="rk">${rank}</em>` : ''}${r === 7 ? `<em class="fl">${file}</em>` : ''}${p ? Board.piece(p.color, p.type) : ''}</button>`;
    }
    return `<div class="bwrap"><div class="board tap ${o.still ? '' : 'acboard'}" role="grid" aria-label="Chess board" ${o.slide && o.last ? `data-mv="${o.last}" data-pos="ac${o.n}"` : ''}>${out}</div>${overlay(o.ar || [], o.sq || [], flip)}${o.promo ? `<div class="ppromo" role="dialog" aria-label="Promote to">${['q', 'r', 'b', 'n'].map(x => `<button class="pc ${c.turn()} p-${x.toUpperCase()}" data-ac="promo" data-v="${x}" aria-label="${G.NAME[x]}"></button>`).join('')}</div>` : ''}</div>`;
  }
  const sceneBoard = () => { const s = S.s, blind = s.k === 'calc' && s.blind && !S.demo && !(S.done), c = S.demo || (blind ? new Chess(s.fen) : S.g); return boardHTML(c, S.me === 'b', { last: S.last, slide: S.slide, n: S.n, sel: S.sel, bad: S.bad, ok: S.ok, ar: S.ar, sq: S.sq, promo: S.promo, blind }); };

  /* ---------- the panel ---------- */
  const say = m => (m ? `<p class="tmsg ${m[0]}" role="status"><b>${esc(m[1])}</b> ${esc(m[2] || '')}</p>` : '');
  const men = (l, c) => (l.length ? l.map(t => Board.piece(c, t)).join('') : 'nothing');
  const options = (l, right, what) => `<div class="topts">${l.map((t, i) => `<button class="opt ${S.done && what === 'opt' && i === right ? 'right' : S.no.includes(i) ? 'wrong' : ''}" data-ac="${what}" data-v="${i}" ${S.done || S.no.includes(i) ? 'disabled' : ''}>${esc(t)}</button>`).join('')}</div>`;
  function ruleRows(rules) {
    return rules.length ? `<div class="acrules">${rules.map(([id, v, why]) => `<button data-ac="rule" data-v="${id}"><b>${esc(ruleName(id))}</b><small>${esc(cap(String(why)))}</small><em>${v == null ? '›' : (v > 0 ? '+' : '') + v}</em></button>`).join('')}</div>` : '';
  }
  const ruleName = id => { const r = DB.rules && DB.rules.r[id]; return r ? r.t : id; };
  function body() {
    const s = S.s, D = S.done, lv = level(); let h = '';
    if (s.k === 'card') return `${s.html}${s.rule ? `<button class="btn ghost" data-ac="rule" data-v="${s.rule}">Lesson and more boards</button>` : ''}`;
    if (s.k === 'pick') h += options(s.o, s.a, 'opt');
    if (s.k === 'tap' && !D && s.want.length > 1) h += `<p class="acnote">${lv === 'beginner' ? `Found ${S.ok.length} of ${s.want.length}.` : `Found ${S.ok.length}.`}</p>`;
    if (s.k === 'find') h += `<div class="acchips">${S.found.map(x => `<span>${esc(x)}</span>`).join('')}${!D ? (lv === 'beginner' ? '<i>?</i>'.repeat(Math.max(0, s.need - S.found.length)) : '<i>?</i>') : ''}</div>${D ? '' : `<p class="acnote">Tap the piece, then the square. The piece goes back: this is only a list.</p>${lv === 'beginner' ? '' : '<button class="btn ghost" data-ac="all">That is all of them</button>'}`}`;
    if (s.k === 'calc') h += calcBody(s);
    if (s.k === 'move' && !D) h += `<p class="acnote">${esc(s.how)}</p>`;
    if (s.k === 'play') h += D ? afterMove() : '<p class="acnote">No help now. Use what you found.</p>';
    if (lv === 'beginner' && !D && s.h && ['tap', 'pick'].includes(s.k) && !S.msg) h += `<details class="achint"><summary>Hint</summary>${esc(s.h)}</details>`;
    h += say(S.msg);
    if (D && s.w) h += `<p class="tmsg good"><b>Adam:</b> ${esc(s.w)}</p>`;
    if (D && s.answers && s.answers.length > 1) h += answersHTML(s.answers, s.id === 'his-best');
    if (D && s.table) h += `<table class="actab"><tr><th>My piece</th><th>Squares</th></tr>${s.table.map((r, i) => `<tr class="${i ? '' : 'me'}"><td>${esc(r[0])}</td><td>${r[1]}</td></tr>`).join('')}</table>`;
    if (D && s.rules) h += ruleRows(s.rules);
    return h;
  }
  /* his answers side by side: Adam counts each one and keeps the worst one for me */
  const answersHTML = (l, open) => `<details class="acmore" data-fold="ans" ${open || fold.ans ? 'open' : ''}><summary>How Adam compared his answers</summary><table class="actab"><tr><th>His answer</th><th>What it does</th><th>I am</th></tr>${l.map((r, i) => `<tr class="${i ? '' : 'me'}"><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])} ${esc(r[3])}</td></tr>`).join('')}</table><p class="acnote">The top one hurts me most, so Adam counts with it.</p></details>`;
  const fourHTML = s => { const [c, k, m, v] = s.ask4, row = (n, q, a) => `<li><b>${q}</b> ${level() === 'beginner' ? a : ''}</li>`;
    return `<details class="acmore" data-fold="four" ${level() === 'beginner' && fold.four !== false || fold.four ? 'open' : ''}><summary>How to find his best answer</summary><ol class="acfour">${row(1, 'Can he give check?', c ? `Yes, ${c}.` : 'No.')}${row(2, 'What can he take? First the piece I just moved.', k ? `${plural(k, 'capture')}${m ? `, ${m} of them take${m === 1 ? 's' : ''} that piece` : ', none on that piece'}.` : 'Nothing.')}${row(3, 'Must he save an attacked man, or can he threaten something?', v ? 'He has a man to save.' : 'Nothing of his hangs.')}${row(4, 'Compare: which answer is worst for me?', 'Count with that one.')}</ol></details>`; };
  function calcBody(s) {
    const n = S.ph === 'end' || S.done ? s.line.length : S.ply, chips = s.line.slice(0, n).map((l, i) => `<span class="${i % 2 ? 'his' : ''}">${i % 2 ? '' : `${i / 2 + 1}. `}${esc(l[1])}</span>`).join('') + (S.ph === 'line' && !S.done ? `<span class="${n % 2 ? 'his' : ''}">?</span>` : '');
    const PH = [['line', s.ask > 2 ? `The line, ${s.ask / 2} moves deep` : 'His best answer'], ['gain', 'What changed hands'], ['word', 'One word']], at = S.done ? 3 : PH.findIndex(x => x[0] === S.ph);
    let h = `<div class="acph">${PH.map((x, i) => `<span class="${at > i ? 'ok' : at === i ? 'on' : ''}">${x[1]}</span>`).join('')}</div><div class="acline">${chips}</div>`;
    if (!S.done && S.ph === 'line') h += `<p><b>${n % 2 ? 'Now play for him: his best answer.' : 'Now my best move.'}</b> ${s.blind ? 'The pieces stay where they are. See the moves in your head, then tap from and to.' : ''}${level() === 'beginner' && n === 1 ? ' ' + esc(s.h) : ''}</p>${n === 1 && s.ask4 && level() !== 'expert' ? fourHTML(s) : ''}`;
    if (!S.done && S.ph === 'gain') h += `<p>Compare the start and the end of the line.</p>${options(s.opts, -1, 'gain')}`;
    if (S.ph === 'word' || S.done) { const o = S.me === 'w' ? 'b' : 'w'; h += `<div class="acswap"><div>I take<span>${men(s.get, o)}</span></div><div>He takes<span>${men(s.give, S.me)}</span></div></div>`; }
    if (!S.done && S.ph === 'word') h += `<p>Judge my whole position after this line in one word.</p><div class="topts acw">${G.WORDS.map((w, i) => `<button class="opt ${S.no.includes(i) ? 'wrong' : ''}" data-ac="word" data-v="${i}" ${S.no.includes(i) ? 'disabled' : ''}>${w}</button>`).join('')}</div>`;
    if (S.done) h += `<p>My position is <b>${s.word}</b>.</p><div class="acrow"><span class="acstamp ${s.keep ? 'k' : ''}">${s.keep ? 'Keep it' : 'Reject'}</span><button class="btn ghost" data-ac="replay" ${S.demo ? 'disabled' : ''}>Play the line again</button></div>`;
    return h;
  }
  /* after the move: Adam's move, why, his rules and his numbers */
  function thoughts(p) {
    const a = p.cands.find(c => c.u === p.b), sum = a && a.sum[2] != null ? `<div class="acsum"><span>${a.c}<small>calculation</small></span>${a.sum[0] ? `<span>${a.sum[0] > 0 ? '+' : ''}${a.sum[0]}<small>rules</small></span>` : ''}${a.sum[1] ? `<span>${a.sum[1] > 0 ? '+' : ''}${a.sum[1]}<small>judgment</small></span>` : ''}</div>` : '';
    const look = p.look && p.look.moves.length > 1 ? (() => { const v = p.look.moves.slice(0, 4), lo = Math.min(...v.map(x => x[1])) - 15, hi = Math.max(...v.map(x => x[1])); return `<h4>Second look at the quiet moves</h4><div class="acbars">${v.map(([m, x]) => `<div><span>${esc(m)}</span><u><i style="width:${Math.round(100 * (x - lo) / (hi - lo || 1))}%"></i></u><span>${(x / 100).toFixed(2)}</span></div>`).join('')}</div>`; })() : '';
    const list = p.cands.filter(c => c.c != null).sort((x, y) => (y.u === p.b) - (x.u === p.b) || !!x.o - !!y.o || y.c - x.c).slice(0, 8);
    return `<p class="aclabel"><b>${esc(p.label)}.</b> ${esc(G.LABEL[p.label] || '')}</p>
      ${ruleRows(a ? a.r.filter(x => x[1] > 0) : []) || '<p class="acnote">No special rule speaks for it: the calculation decides.</p>'}
      <details class="acmore" data-fold="num" ${fold.num ? 'open' : ''}><summary>Adam’s numbers and the other moves</summary>${sum}${look}<table class="actab"><tr><th>Move</th><th>His best answer</th><th>Result</th></tr>${list.map(c => `<tr class="${c.u === p.b ? 'me' : ''}"><td>${esc(c.s)}</td><td>${esc(answerSan(p, c))}</td><td>${Math.abs(c.c) > 20000 ? (c.c > 0 ? 'mate' : 'gets mated') : G.wordOf(c.c)}${c.o ? ', rejected' : ''}</td></tr>`).join('')}</table>${p.why.length ? `<p class="acnote">Adam’s own note: ${esc(p.why[0].replace(/\s*\([UM]\d+[^)]*\)/g, ''))}</p>` : ''}</details>`;
  }
  const answerSan = (p, c) => { if (!c.pv[1]) return '–'; const g = new Chess(p.f); play(g, c.u); const m = play(g, c.pv[1]); return m ? m.san : '–'; };
  function afterMove() {
    const p = item().p, j = S.j, same = j.pts === 3 || (j.shown && true);
    const head = j.shown ? `Adam plays ${p.s}.` : j.pts === 3 ? `${p.s}: the same move as Adam.` : j.pts === 2 ? `${S.mineSan} is about as good. Adam plays ${p.s}.` : j.pts === 1 ? `${S.mineSan} is a little worse. Adam plays ${p.s}.` : `${S.mineSan} is a mistake. Adam plays ${p.s}.`;
    let h = `<p class="tmsg ${j.pts >= 2 ? 'good' : j.pts === 1 ? '' : 'bad'}"><b>${esc(head)}</b>${j.shown ? '' : ` ${plural(j.pts, 'point')} of 3.`}</p>`;
    if (R.next) h += `<p class="acnote">In the game ${esc(R.next)} was played.</p>`;
    h += thoughts(p); if (R.kind === 'game' && !same) h += `<div class="tnav"><button class="btn ghost" data-ac="keep">Keep ${esc(S.mineSan)}</button><button class="btn main" data-ac="take">Play ${esc(p.s)}</button></div>`;
    return h;
  }
  function drawRun() {
    if (busy && !S) { main.innerHTML = page(R.title, R.back, R.board ? `<div class="acgrid"><div class="acleft">${R.board()}</div><section class="card acpanel"><p class="acbusy">${esc(busy)}…</p>${R.foot ? R.foot() : ''}</section></div>` : `<p class="acbusy">${esc(busy)}…</p>`, 'acrun'); return; }
    if (R.end || !S) { main.innerHTML = page(R.title, R.back, R.endHTML ? R.endHTML() : endPage(), 'achome'); return; }
    const s = S.s, it = item(), names = it.p && s.step ? (it.p.ph === 'endgame' ? G.END : G.MID) : null, on = names ? names.indexOf(s.step) : -1;
    const steps = names ? [...new Set(it.sc.map(x => x.step))] : [];
    const rail = names && steps.length > 1 ? `<div class="acrail" aria-label="Steps">${names.map((n, k) => { const l = it.sc.filter(x => x.step === n), i = l.filter(x => it.sc.indexOf(x) < R.n || (x === s && S.done)).length; return `<span class="${k === on ? 'on' : ''} ${l.length ? '' : 'none'}" ${k === on ? 'aria-current="step"' : ''}>${n}<i style="width:${l.length ? 100 * i / l.length : 0}%"></i></span>`; }).join('')}</div>` : '';
    const total = R.items.reduce((n, x) => n + x.sc.length, 0), at = R.items.slice(0, R.i).reduce((n, x) => n + x.sc.length, 0) + R.n + 1;
    const choose = R.kind === 'game' && s.k === 'play' && S.done && S.j.pts !== 3 && !S.j.shown;
    const next = S.demoEnd ? '<button class="btn main" data-ac="try">Try again</button>' : S.done && !choose ? `<button class="btn main" data-ac="next" ${S.demo ? 'disabled' : ''}>${R.nextText ? R.nextText() : at === total ? 'Finish' : 'Next'}</button>` : !S.done ? `<button class="btn ghost" data-ac="show" ${busy || S.demo ? 'disabled' : ''}>Show me</button>` : '';
    main.innerHTML = page(R.title, R.back, `${rail}<div class="acgrid"><div class="acleft">${sceneBoard()}<p class="acturn"><span>I am ${sideName(S.me)}</span><span>${it.head ? esc(it.head) : ''}</span></p></div>
      <section class="card acpanel" aria-live="polite"><p class="actop"><span>${s.step ? `${s.step}: ${esc(G.ASKS[s.step] || '')}` : esc(s.top || '')}</span><span>${R.kind === 'game' || R.kind === 'guess' ? `${R.n + 1} / ${it.sc.length}` : `${at} / ${total}`}</span></p><h3>${esc(s.t)}</h3>${busy ? `<p class="acbusy">${esc(busy)}…</p>` : ''}${body()}<div class="tnav acnav">${next}</div>${R.foot ? R.foot() : ''}</section></div>`, 'acrun');
    if (S.done && !choose) { const b = main.querySelector('[data-ac=next]'); if (b && !matchMedia('(pointer:coarse)').matches) b.focus({ preventScroll: true }); }
  }
  const stepBars = src => { const l = Object.entries(src).filter(([, v]) => v[1] > 0); return l.length ? `<div class="acbars">${l.map(([k, v]) => `<div><span>${k}</span><u><i style="width:${Math.round(100 * v[0] / v[1])}%"></i></u><span>${Math.round(100 * v[0] / v[1])}%</span></div>`).join('')}</div>` : ''; };
  function endPage() {
    const w = weakest();
    return `<section class="card tend"><span class="tbig">${R.asked && R.right / R.asked >= .7 ? '✅' : '💪'}</span><h3>${esc(R.done || 'Lesson finished')}</h3><p>${R.asked ? `${R.right} of ${R.asked} right at the first try.` : ''}${R.max ? ` ${R.pts} of ${R.max} points for the moves.` : ''}</p>${R.note ? `<p>${esc(R.note)}</p>` : ''}
      ${w && w[1] < .9 ? `<p class="acnote">Your weakest step now is ${w[0]}. Today’s practice trains it.</p>` : ''}</section>
      ${R.after ? `<a class="btn main wide" href="#${R.after[0]}">${esc(R.after[1])}</a>` : ''}<button class="btn ghost wide" data-ac="again">Do it again</button><a class="btn ghost wide" href="#${R.back}">Back to the course</a>`;
  }

  /* ---------- lessons ---------- */
  const PARTS = [['brain', 'Adam’s brain', 'How Adam thinks on every move, and what wins when ideas disagree.'], ['steps', 'One step at a time', 'Each step alone, on many boards, until it is a habit.'], ['rules', 'Adam’s 100 rules', 'Every rule in plain words with real boards.'],
    ['clash', 'When rules disagree', 'Two good ideas, one move. Which one wins?'], ['calc', 'Calculate like Adam', 'One, two and three moves deep, then in your head.'], ['games', 'Whole games', 'Guess every move of a grandmaster game with Adam beside you.'], ['test', 'Final test', 'New positions, no help.']];
  const lessonsOf = part => (part === 'rules' ? DB.rules.lessons.map(l => ({ id: l.id, t: l.t, n: l.r.length + ' rules' })) : part === 'games' ? DB.games.map(g => ({ id: g.id, t: `${g.w} – ${g.b}`, n: `${g.y} · you are ${sideName(g.me)}` })) : DB.course.lessons.filter(l => l.part === part));
  const order = () => PARTS.flatMap(p => lessonsOf(p[0]).map(l => l.id));
  const packOf = i => { const p = DB.course.packs[i]; return p; };
  const withFen = (l, p) => l.map(s => Object.assign({}, s, { fen: p.f }));
  const card = (t, html, o = {}) => Object.assign({ k: 'card', t, html, fen: START_FEN, id: 'card' }, o);

  function lessonItems(id) {
    const lv = level(), rl = DB.rules.lessons.find(l => l.id === id);
    if (rl) return rl.r.flatMap(r => { const x = DB.rules.r[r], ex = x.ex; return [{ sc: [ruleCard(r)] }, ...spread(ex, lv === 'beginner' ? 2 : 3).map(e => ({ sc: [ruleScene(r, e)] }))]; });
    const L = DB.course.lessons.find(l => l.id === id); if (!L) return null;
    const intro = (L.intro || []).map(c => ({ sc: [card(c[0], c[1].map(x => `<p>${esc(x)}</p>`).join(''), { top: L.t, fen: c[2] || (L.items.length ? packOf(L.items[0]).f : START_FEN) })] }));
    const items = L.items.map(i => {
      const p = packOf(i); let sc;
      if (L.kind === 'clash') sc = [clashScene(p)].filter(Boolean);
      else if (L.kind === 'answer') { const gap = c => { const v = G.answers(p, c).counted.map(x => x.v); return v.length > 2 && Math.abs(v[0]) < 900 ? v[1] - v[0] : 0; }, list = G.pickCands(p, 6).filter(c => gap(c) >= 60 && G.answerScenes(p, c).length === 3).sort((a, b) => gap(b) - gap(a)); sc = list.length ? G.answerScenes(p, list[0]) : []; return { p: null, sc }; }
      else {
        const all = G.scenes(p, { level: L.blind ? 'expert' : lv, pace: L.pace || 'full', depth: L.depth });
        sc = L.step ? all.filter(s => s.s === L.step - 1 && (L.step < 6 || s.k === 'play' || s.k === 'calc')).sort((a, b) => b.v - a.v).slice(0, L.max || 2).sort((a, b) => a.s - b.s || (a.k === 'play') - (b.k === 'play')) : L.kind === 'calc' ? all.filter(s => s.k === 'calc' && s.ask >= L.depth * 2).slice(0, 2) : all;
        if (L.kind === 'calc') sc = sc.map(s => Object.assign(s, { blind: !!L.blind }));
      }
      return { p, sc: withFen(sc, p) };
    }).filter(x => x.sc.length);
    return intro.concat(items);
  }
  const spread = (l, n) => l.slice(0, n);
  function clashScene(p) {
    const a = p.cands.find(c => c.u === p.b), b = p.cands.filter(c => c.u !== p.b && c.sum[0] > 0 && c.c != null && c.r.some(x => x[1] > 0)).sort((x, y) => y.sum[0] - x.sum[0])[0]; if (!a || !b) return null;
    const rb = b.r.filter(x => x[1] > 0).sort((x, y) => y[1] - x[1])[0], ra = a.r.filter(x => x[1] > 0).sort((x, y) => y[1] - x[1])[0], opts = G.shuffle([a.s, b.s], p.f), gap = a.c - b.c;
    const why = b.o ? `${b.s} follows a rule (${rb[2]}), but the calculation says no: he answers ${answerSan(p, b)} and I am ${Math.abs(b.c) > 20000 ? 'mated' : G.wordOf(b.c)}. Calculation comes before every rule.`
      : gap >= 25 ? `Both are safe. ${b.s} has the bigger rule (${rb[2]}), but ${a.s} calculates ${(gap / 100).toFixed(1)} better, and that is more than the rule is worth.` : `Both calculate about the same, so the points of all rules decide.${ra ? ` ${a.s}: ${ra[2]}.` : ''}`;
    return { id: 'clash', k: 'pick', s: 5, step: p.ph === 'endgame' ? 'Move' : 'Move', t: `A rule likes ${b.s}: ${rb[2]}. Another idea is ${a.s}. Which one does Adam play?`, o: opts, a: opts.indexOf(a.s), w: why, ar: [[a.u.slice(0, 2), a.u.slice(2, 4), 'mine'], [b.u.slice(0, 2), b.u.slice(2, 4), 'threat']], open: 1, rules: a.r.concat(b.r).filter((x, i, l) => l.findIndex(y => y[0] === x[0]) === i) };
  }
  /* rules: ex = { f, k: 'good' | 'bad', u, s, a: [accepted moves], w: Adam's words, b, bs: the better move for a bad one, x: [wrong move], n: a note } */
  function ruleCard(r) { const x = DB.rules.r[r], e = x.ex[0]; return card(x.t, `<p>${esc(x.w)}</p><p><b>How to use it:</b> ${esc(x.h)}</p>`, { top: 'Adam’s rule', fen: e ? e.f : START_FEN, ar: e ? exArrows(e) : [], rule: r }); }
  const exArrows = e => (e.k === 'bad' ? [[e.u.slice(0, 2), e.u.slice(2, 4), 'check'], [e.b.slice(0, 2), e.b.slice(2, 4), 'mine']] : [[e.u.slice(0, 2), e.u.slice(2, 4), 'mine']]);
  function exText(e) { return e.n || (e.k === 'bad' ? `${e.s} breaks the rule${e.w ? `: ${e.w}` : ''}. ${e.bs} is better.` : `${e.s}${e.w ? `: ${e.w}` : ' follows the rule'}.`); }
  function ruleScene(r, e) {
    const x = DB.rules.r[r], base = { id: 'rule-' + r, step: '', top: x.t, fen: e.f, w: exText(e), rules: [[r, null, 'Meaning, lesson and more boards']] };
    if (e.k === 'bad' || e.x) { const good1 = e.k === 'bad' ? e.bs : e.s, bad1 = e.k === 'bad' ? e.s : e.x[1], o = G.shuffle([good1, bad1], e.f), a = e.k === 'bad' ? e.b : e.u, b = e.k === 'bad' ? e.u : e.x[0];
      return Object.assign(base, { k: 'pick', t: e.k === 'bad' ? 'One of these moves breaks the rule. Which move is right?' : 'Which move is right here?', o, a: o.indexOf(good1), ar: [[a.slice(0, 2), a.slice(2, 4), 'mine'], [b.slice(0, 2), b.slice(2, 4), 'threat']], open: 1 }); }
    return Object.assign(base, { k: 'move', t: 'Play the move this rule asks for.', how: x.h, acc: e.a && e.a.length ? e.a : [e.u], h: `Move the ${G.NAME[(new Chess(e.f).get(e.u.slice(0, 2)) || { type: 'p' }).type]}.` });
  }
  function lessonDone(id) {
    const T = st(), was = T.les[id], score = R.asked + (R.max ? 0 : 0); T.les[id] = [Math.max(R.right, was && was[1] === score ? was[0] : 0), score, dayNo()];
    if (id === 't1') T.test = Math.max(T.test || 0, pct()); save(); if (!was) Progress.addXP(10);
  }
  const pct = () => Math.round(100 * (R.right + (R.pts || 0)) / Math.max(1, R.asked + (R.max || 0)));
  function openLesson(id) {
    const g = DB.games.find(x => x.id === id); if (g) return openGuess(g);
    const items = lessonItems(id); if (!items) { location.hash = '#' + START; return; }
    const L = DB.rules.lessons.find(l => l.id === id) || DB.course.lessons.find(l => l.id === id), seq = order(), nx = seq[seq.indexOf(id) + 1];
    begin({ route: 'l/' + id, title: L.t, back: START, items, kind: 'lesson', id, after: nx ? [`${START}/l/${nx}`, 'Next lesson'] : null, onEnd: () => { if (id === 't1') { R.done = pct() >= 70 ? 'Test passed' : 'Not passed yet'; R.note = `${pct()}%. You need 70%.`; } lessonDone(id); } });
  }

  /* ---------- today's practice: 10 questions on the weakest step ---------- */
  function openDaily() {
    const T = st(), w = weakest(), step = w ? w[0] : 'Guard', lv = level(), day = dayNo(), old = T.miss.filter(s => s.step === step).slice(0, 5);
    const pool = DB.course.packs.flatMap((p, i) => G.scenes(p, { level: lv, pace: 'full' }).filter(s => s.step === step && s.k !== 'play' && s.v >= 1).map(s => Object.assign(s, { fen: p.f, pi: i })));
    const fresh = G.shuffle(pool, day + step + (T.day && T.day.d === day ? T.day.n : 0)).filter((s, i, l) => l.findIndex(x => x.pi === s.pi && x.id === s.id) === i && !old.some(o => o.fen === s.fen && o.id === s.id));
    const sc = old.concat(fresh).slice(0, 10), rest = 10 - sc.length;
    if (rest > 0) sc.push(...G.shuffle(DB.course.packs.flatMap(p => withFen(G.scenes(p, { level: lv }).filter(s => ['tap', 'find'].includes(s.k)), p)), String(day)).slice(0, rest));
    begin({ route: 'daily', title: `Today’s practice: ${step}`, back: START, kind: 'daily', items: sc.map(s => ({ p: null, sc: [s] })), done: 'Practice done for today',
      onEnd: () => { const t = T.day && T.day.d === day ? T.day : { d: day, n: 0, r: 0 }; T.day = { d: day, n: t.n + 1, r: R.right }; save(); if (t.n === 0) Progress.addXP(10); } });
  }

  /* ---------- a whole game with Adam beside the player, against any bot ---------- */
  const lim = (v, a, b) => Math.max(a, Math.min(b, Math.round(+v || a)));
  const range = (a, b, s) => { const l = []; for (let i = a; i <= b; i += s) l.push(i); return l; };
  /* the same engines and settings as the Play page */
  const BOTS = [
    { id: 'maia', ic: '🙂', name: 'Maia-3', tag: 'Plays like a human', unit: 'Rating', v: range(600, 2600, 100), d: 1100, o: (v, g) => ({ elo: v, oppElo: 1500, temperature: 1 }) },
    { id: 'stockfish', ic: '🐟', name: 'Stockfish 19', tag: 'The strongest engine', unit: 'Elo', v: range(1320, 3190, 110), d: 1430, o: v => ({ elo: v, movetime: 700 }) },
    { id: 'patricia', ic: '⚔️', name: 'Patricia 5.1', tag: 'Attacks a lot', unit: 'Elo', v: [500, 800, 1000, 1200, 1400, 1600, 1800, 2000, 2200, 2500, 2800, 3000], d: 1000, o: v => ({ elo: v, movetime: 800 }) },
    { id: 'adam2', ic: '🧑‍🏫', name: 'Adam 2.0', tag: 'Your teacher as opponent', unit: 'Level', v: [1, 2, 3, 4, 5], d: 1, o: (v, g) => ({ level: v, method: 'engine', moves: g.moves.slice(), fens: g.fens.slice(0, -1) }) },
    { id: 'lc0', ic: '🧠', name: 'Leela Chess Zero', tag: 'Neural engine, strong', unit: 'Nodes', v: [1, 10, 50, 150, 400], d: 1, o: v => ({ nodes: v }) },
    { id: 'dsc', ic: '🎓', name: 'DSC (ChessDS)', tag: 'Like strong masters', unit: 'Copies rating', v: range(2200, 2800, 100), d: 2200, o: (v, g) => ({ whiteElo: v, blackElo: v, timeControl: 'classical', history: g.fens.slice(0, -1), temperature: 1 }) },
    { id: 'ac91', ic: '✍️', name: 'chess-autocomplete 91M', tag: 'Like a human, reads the whole game', unit: 'Copies rating', v: range(1000, 2500, 100), d: 1200, o: (v, g) => ({ moves: g.moves.slice(), whiteElo: v, blackElo: v, timeControl: 'rapid', temperature: 1 }) },
    { id: 'ac350', ic: '✍️', name: 'chess-autocomplete 350M', tag: 'Bigger, for computers', unit: 'Copies rating', v: range(1000, 2500, 100), d: 1200, o: (v, g) => ({ moves: g.moves.slice(), whiteElo: v, blackElo: v, timeControl: 'rapid', temperature: 1 }) },
  ];
  const bot = id => BOTS.find(b => b.id === id) || BOTS[0];
  const position = (moves, start) => { const c = new Chess(start || START_FEN), fens = [c.fen()]; let last = null; moves.forEach(u => { last = play(c, u); fens.push(c.fen()); }); return { c, fens, last }; };
  const result = c => (c.in_checkmate() ? `${sideName(c.turn() === 'w' ? 'b' : 'w')} wins by checkmate` : c.in_stalemate() ? 'Draw by stalemate' : c.insufficient_material() ? 'Draw: not enough pieces' : c.in_threefold_repetition() ? 'Draw by repetition' : c.in_draw() ? 'Draw by the 50-move rule' : '');
  function drawSetup() {
    const T = st(), f = form = form || Object.assign({ eng: 'maia', v: 1100, color: 'w', pace: T.pace }, T.set), b = bot(f.eng); if (!b.v.includes(f.v)) f.v = b.d;
    main.innerHTML = page('Play a whole game with Adam', START, `<section class="card"><p>You play against a bot. On every move Adam takes you through his steps, then you play. After your move you see his move and why.</p></section>
      <h3 class="tgh">Opponent</h3><div class="acbots">${BOTS.map(x => `<button class="${x.id === f.eng ? 'on' : ''}" aria-pressed="${x.id === f.eng}" data-ac="bot" data-v="${x.id}"><span>${x.ic}</span><b>${esc(x.name)}</b><small>${esc(x.tag)}</small></button>`).join('')}</div>
      <section class="card acset"><label><span>${esc(b.unit)}</span><b>${f.v}</b><input type="range" min="0" max="${b.v.length - 1}" value="${b.v.indexOf(f.v)}" data-ac="strength" aria-label="${esc(b.unit)}"></label>
        <span class="acl">You play</span><div class="seg acseg">${[['w', '♔ White'], ['b', '♚ Black']].map(([c, t]) => `<button class="${f.color === c ? 'on' : ''}" data-ac="color" data-v="${c}">${t}</button>`).join('')}</div>
        <span class="acl">Questions on each move</span><div class="seg acseg3">${PACES.map(([k, t]) => `<button class="${f.pace === k ? 'on' : ''}" data-ac="pace" data-v="${k}">${t}</button>`).join('')}</div><p class="acnote">${PACES.find(x => x[0] === f.pace)[2]}.</p></section>
      <button class="btn main wide" data-ac="start">Start the game</button>`, 'achome');
    const r = main.querySelector('[data-ac=strength]'); r.addEventListener('input', () => { f.v = b.v[+r.value]; r.parentElement.querySelector('b').textContent = f.v; });
  }
  function startGame() { const f = form, T = st(); T.set = { eng: f.eng, v: f.v, color: f.color, pace: f.pace }; T.game = { eng: f.eng, v: f.v, color: f.color, pace: f.pace, t: Date.now(), moves: [], log: [], st: {}, over: '', seen: {} }; save(); form = null; R = null; S = null; redraw(); }
  function openGame() {
    const T = st(), g = T.game; if (!g) { R = null; drawSetup(); return; }
    if (!R || R.route !== 'game') {
      R = { route: 'game', kind: 'game', title: `You and Adam against ${bot(g.eng).name}`, back: START, items: [], i: 0, n: -1, right: 0, asked: 0, pts: 0, end: !!g.over, run: ++serial, endHTML: () => gameReport(g), nextText: () => (S.s.k === 'play' ? 'Next move' : 'Next'),
        board: () => { const x = position(g.moves); return boardHTML(x.c, g.color === 'b', { last: x.last ? x.last.from + x.last.to : '', slide: true, n: 'g' + g.moves.length, still: 1 }); },
        foot: () => `<p class="acmoves">${movesText(g.moves)}</p><div class="acfoot"><span>${plural(g.log.reduce((n, x) => n + x[1], 0), 'point')} · ${g.log.filter(x => x[1] === 3).length} of ${g.log.length} like Adam</span><button class="aclink" data-ac="resign">${sure === 'resign' ? 'Tap again to stop' : 'Stop the game'}</button></div>`,
        onPlay: (p, u, san, j) => { const b = p.cands.find(c => c.u === p.b); R.turn = [g.moves.length, j.shown ? 0 : j.pts, j.shown ? '' : san, p.s, p.label, Math.max(0, Math.round(j.lost || 0)), b ? b.c : 0]; if (j.pts === 3) R.choice = u; else if (j.shown) R.choice = p.b; } };
      S = null; turn();
    }
    drawRun();
  }
  const movesText = m => { const c = new Chess(); let s = ''; m.forEach((u, i) => { const x = play(c, u); if (i >= m.length - 10) s += (i % 2 ? '' : `${i / 2 + 1}. `) + x.san + ' '; }); return esc((m.length > 10 ? '… ' : '') + s.trim()); };
  async function turn() {                                     // whose move is it? the bot plays, or Adam prepares the questions
    const g = st().game, run = R; if (!g || busy) return; err = '';
    const { c, fens, last } = position(g.moves), over = result(c); S = null;
    if (over || g.over) { g.over = g.over || over; save(); keepGame(g); R.end = true; redraw(); return; }
    try {
      if (c.turn() !== g.color) {
        busy = `${bot(g.eng).name} thinks`; redraw();
        const b = bot(g.eng), o = b.o(g.v, { moves: g.moves, fens }); let r; const t0 = Date.now();
        try { r = await Engines.bestMove(b.id, c.fen(), o); } catch (e) { if (!e || e.code !== 'NEEDS_DOWNLOAD') throw e; busy = ''; if (!await EngineUI.askDownload(b.id)) throw new Error(`${b.name} is not on this device yet. Download it, or choose another bot.`); busy = `${b.name} thinks`; redraw(); r = await Engines.bestMove(b.id, c.fen(), o); }
        await wait(Math.max(0, 500 - (Date.now() - t0))); busy = ''; if (R !== run || st().game !== g) { if (R && R.route === 'game' && !S) turn(); return; }
        const legal = c.moves({ verbose: true }).map(uciOf), pick = [r.bestmove, ...((r.moves || []).map(m => m.uci || m.move || m))].map(u => legal.find(x => x === u) || legal.find(x => x === String(u) + 'q')).find(Boolean) || legal[0];
        g.moves.push(pick); save(); keepGame(g); turn(); return;
      }
      busy = 'Adam looks at the position'; redraw();
      const p = await adam(c.fen(), g.moves, fens.slice(0, -1)); busy = ''; if (R !== run || st().game !== g) { if (R && R.route === 'game' && !S) turn(); return; }
      const sc = withFen(G.scenes(p, { level: level(), pace: g.pace, seen: g.seen }), p); sc.forEach(s => { g.seen[s.id] = Math.min(9, (g.seen[s.id] || 0) + 1); }); for (const k in g.seen) if (k.startsWith('calc')) delete g.seen[k];
      R.items = [{ p, sc, head: `Move ${Math.floor(g.moves.length / 2) + 1}` }]; R.i = 0; R.n = -1; R.choice = null; R.turn = null; nextScene();
      if (last) { S.slide = true; S.last = last.from + last.to; S.n = 'g' + g.moves.length; }
    } catch (e) { busy = ''; err = (e && e.message) || String(e); }
    redraw();
  }
  function commit(u) {                                        // the move goes on the board of the game
    const g = st().game; if (R.turn) g.log.push(R.turn); g.moves.push(u); save(); keepGame(g); S = null; R.items = []; turn();
  }
  function gameReport(g) {
    const n = g.log.length, same = g.log.filter(x => x[1] === 3).length, near = g.log.filter(x => x[1] === 2).length, pts = g.log.reduce((s, x) => s + x[1], 0), worst = g.log.filter(x => x[1] < 2 && x[2]).sort((a, b) => b[5] - a[5])[0], w = Object.entries(g.st || {}).filter(x => x[1][1] > 1).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1])[0];
    return `<section class="card tend"><span class="tbig">${/draw/i.test(g.over) ? '🤝' : g.over.startsWith(sideName(g.color)) ? '🏆' : '🏁'}</span><h3>${esc(g.over)}</h3><p>${n ? `You found Adam’s move ${same} of ${n} times. ${near === 1 ? '1 more move was' : near + ' more moves were'} about equal. ${pts} of ${n * 3} points.` : 'No moves played.'}</p></section>
      ${worst ? `<section class="card"><b>The turning move</b><p>Move ${Math.floor(worst[0] / 2) + 1}: you played ${esc(worst[2])}, Adam wanted ${esc(worst[3])}.</p><button class="btn ghost" data-ac="turning" data-v="${worst[0]}">Look at this move again</button></section>` : ''}
      ${Object.keys(g.st || {}).length ? `<section class="card"><b>Right at the first try</b>${stepBars(g.st)}${w && w[1][0] < w[1][1] ? `<p class="acnote">You missed ${w[0]} most often. Today’s practice trains it.</p>` : ''}</section>` : ''}
      <button class="btn main wide" data-ac="newgame">New game</button><button class="btn ghost wide" data-ac="mygame">See Adam’s thoughts on every move</button><a class="btn ghost wide" href="#${START}">Back to the course</a>`;
  }

  /* the game goes to "Played games" too, so its positions come back in the practice */
  function keepGame(g) {
    if (!window.Games || !g.t) return; const o = g.over || '', b = `${bot(g.eng).name} (${g.v})`, me = 'You and Adam';
    try { Games.save({ id: 'ad' + g.t, t: g.t, src: 'engine', white: g.color === 'w' ? me : b, black: g.color === 'b' ? me : b, result: /^White wins/.test(o) ? '1-0' : /^Black wins/.test(o) ? '0-1' : /^Draw/.test(o) ? '1/2-1/2' : '*', why: o, me: g.color, moves: g.moves.slice() }); } catch (e) { /* a record must never stop the game */ }
  }

  /* ---------- practice without end: positions of every game Adam has played, new games join by themselves ---------- */
  const adamName = n => /\badam\b/i.test(String(n || ''));
  let ahead = null, lib = null;
  /* the recorded games with the sides that count: Adam's own side, and the player's side of a Lichess game */
  function adamGames() {
    const L = window.Games ? Games.list() : [];
    return L.map(g => ({ g, side: (adamName(g.white) || (g.src === 'lichess' && g.me === 'w') ? 'w' : '') + (adamName(g.black) || (g.src === 'lichess' && g.me === 'b') ? 'b' : '') })).filter(x => x.side && x.g.moves && x.g.moves.length > 8);
  }
  const plies = x => { const l = []; for (let i = 6; i < x.g.moves.length; i++) if (x.side.includes(i % 2 ? 'b' : 'w')) l.push(i); return l; };
  const practiceCount = () => adamGames().reduce((n, x) => n + plies(x).length, 0);
  const any = l => l[Math.floor(Math.random() * l.length)];
  async function libraryGame() {
    if (!lib || lib.used++ > 60) { const j = await fetch(`study/data/moves/${String(Math.floor(Math.random() * 31)).padStart(2, '0')}.json`).then(r => { if (!r.ok) throw new Error('games'); return r.json(); }); lib = { l: j, used: 0 }; }
    const x = any(lib.l), c = new Chess(), moves = []; for (const w of x[3].split(' ')) { const m = c.move(w); if (!m) break; moves.push(uciOf(m)); }
    return { g: { id: 'lib', white: 'Grandmaster', black: 'game', moves }, side: 'wb' };
  }
  async function findPosition(src) {                          // a position that was not asked lately, with enough to think about
    const T = st(), seen = T.prac.seen, L = src === 'adam' ? adamGames() : [];
    for (let t = 0; t < 60; t++) {
      const x = src === 'adam' ? any(L) : await libraryGame(), at = x && any(plies(x)); if (at == null) continue;
      const m = x.g.moves.slice(0, at), key = G.hash(m.join()).toString(36); if (seen.includes(key) && t < 40) continue;
      const { c, fens, last } = position(m); if (c.game_over() || c.moves().length < 5) continue;
      const p = await adam(c.fen(), m, fens.slice(0, -1)), nx = play(new Chess(c.fen()), x.g.moves[at]);
      return { p, key, last, next: nx && nx.san, head: `${src === 'adam' ? `${x.g.white} – ${x.g.black}` : 'Grandmaster game'}, move ${Math.floor(at / 2) + 1}` };
    }
    throw new Error('No position found. Try again.');
  }
  function openEndless() {
    const T = st(), n = practiceCount(); T.prac = T.prac || { n: 0, same: 0, pts: 0, seen: [] };
    const src = T.src === 'gm' || !n ? 'gm' : 'adam'; ahead = null;
    R = { route: 'practice', kind: 'endless', title: 'Practice without end', back: START, items: [], i: 0, n: -1, right: 0, asked: 0, pts: 0, end: false, run: ++serial, src, seen: {}, done: 'Good work', count: 0, same: 0,
      nextText: () => (R.n + 1 >= item().sc.length ? 'Next position' : 'Next'),
      foot: () => `<div class="seg acseg">${[['adam', 'Adam’s games'], ['gm', 'Grandmasters']].map(([k, t]) => `<button class="${src === k ? 'on' : ''}" aria-pressed="${src === k}" data-ac="source" data-v="${k}" ${k === 'adam' && !n ? 'disabled' : ''}>${t}</button>`).join('')}</div><p class="acnote">${n ? `${plural(n, 'position')} from ${plural(adamGames().length, 'recorded game')}. Every new game adds more.` : 'No game of Adam is recorded on this device yet. Play one, and its positions come here.'}</p><div class="acfoot"><span>${plural(T.prac.n, 'position')} done · ${T.prac.same} like Adam</span><button class="aclink" data-ac="enough">Stop here</button></div>`,
      onPlay: (p, u, san, j) => { const k = T.prac; k.n++; R.count++; if (j.pts === 3 && !j.shown) { k.same++; R.same++; } k.pts += j.shown ? 0 : j.pts; save(); },
      onEnd: () => { R.note = `${plural(R.count, 'position')} this time, ${R.same} like Adam.`; if (R.count >= 5) Progress.addXP(10); } };
    S = null; endlessTurn();
  }
  async function endlessTurn() {
    const run = R, T = st(); S = null; R.items = []; err = ''; busy = 'Adam looks for a position'; redraw();
    try {
      let x = null; if (ahead) { x = await ahead; ahead = null; } if (!x) x = await findPosition(run.src); if (R !== run || R.end) return;
      busy = ''; T.prac.seen = [x.key].concat(T.prac.seen).slice(0, 400); save(); R.next = x.next;
      const sc = withFen(G.scenes(x.p, { level: level(), pace: T.pace || 'smart', seen: R.seen }), x.p); sc.forEach(s => { R.seen[s.id] = (R.seen[s.id] || 0) + 1; });
      R.items = [{ p: x.p, sc, head: x.head }]; R.i = 0; R.n = -1; nextScene(); if (x.last) S.last = x.last.from + x.last.to;
      ahead = findPosition(run.src).catch(() => null);          // the next one is ready when the player is
    } catch (e) { if (R !== run) return; busy = ''; err = (e && e.message) || String(e); if (/games|fetch/i.test(err)) err = 'The grandmaster games need internet the first time. Try again.'; }
    redraw();
  }

  /* ---------- model games: guess every move ---------- */
  function openGuess(g) {
    R = { route: 'l/' + g.id, kind: 'guess', id: g.id, title: `${g.w} – ${g.b}`, back: START, items: [], i: 0, n: -1, right: 0, asked: 0, pts: 0, end: false, run: ++serial, ply: g.from, game: g, seen: {}, done: 'Game finished', nextText: () => (S.s.k === 'play' ? 'Next move' : 'Next'), onEnd: () => lessonDone(g.id),
      board: () => { const x = position(g.m.slice(0, R.ply)); return boardHTML(x.c, g.me === 'b', { last: x.last ? x.last.from + x.last.to : '', slide: true, n: g.id + R.ply, still: 1 }); }, foot: () => `<p class="acmoves">${movesText(g.m.slice(0, R.ply))}</p>` };
    S = null; guessTurn();
  }
  async function guessTurn() {
    const g = R.game, run = R; if (R.ply >= g.m.length) { finish(); return; }
    const { c, fens, last } = position(g.m.slice(0, R.ply)); S = null;
    if (c.turn() !== g.me) { redraw(); await wait(500); if (R !== run) return; R.ply++; guessTurn(); return; }
    busy = 'Adam looks at the position'; redraw();
    try {
      const p = await adam(c.fen(), g.m.slice(0, R.ply), fens.slice(0, -1)); busy = ''; if (R !== run) return;
      const nx = new Chess(c.fen()); R.next = play(nx, g.m[R.ply]).san;
      const sc = withFen(G.scenes(p, { level: level(), pace: 'smart', seen: R.seen }), p); sc.forEach(s => { R.seen[s.id] = (R.seen[s.id] || 0) + 1; });
      R.items = [{ p, sc, head: `Move ${Math.floor(R.ply / 2) + 1}` }]; R.i = 0; R.n = -1; nextScene(); if (last) S.last = last.from + last.to;
    } catch (e) { busy = ''; err = (e && e.message) || String(e); }
    redraw();
  }

  /* ---------- the player's own game: Adam's thoughts on every move ---------- */
  function readGame(text) {
    const t = text.trim(); if (!t) return null; const tag = n => (t.match(new RegExp('\\[' + n + ' "([^"]*)"\\]')) || [])[1], start = tag('FEN') || START_FEN;
    if (!new Chess().validate_fen(start).valid) return null;
    let body = t.replace(/^\s*\[[^\]]*\]\s*$/gm, ' ').replace(/\{[^}]*\}/g, ' ').replace(/;[^\n]*/g, ' '); for (let b = ''; b !== body;) { b = body; body = body.replace(/\([^()]*\)/g, ' '); }
    const c = new Chess(start), moves = [];
    for (const w of body.replace(/\d+\.(\.\.)?/g, ' ').split(/\s+/)) { if (!w || /^(1-0|0-1|1\/2-1\/2|\*|\$\d+|[!?]+)$/.test(w)) continue; const m = c.move(w.replace(/[!?]+$/, '').replace(/0/g, 'O').replace(/^([a-h][1-8])-?([a-h][1-8])$/, '$1$2'), { sloppy: true }) || c.move(w.replace(/[!?]+$/, ''), { sloppy: true }); if (!m) return moves.length ? { moves, start, white: tag('White'), black: tag('Black'), stop: w } : null; moves.push(uciOf(m)); }
    return moves.length ? { moves, start, white: tag('White'), black: tag('Black') } : null;
  }
  function openMine() {
    if (V) { drawMine(); return; }
    const L = window.Games ? Games.list().filter(g => g.moves && g.moves.length > 3).slice(0, 30) : [];
    main.innerHTML = page('Adam on your own game', START, `<section class="card"><p>Paste a game, or pick one you played in this app. On every move you see how Adam thinks.</p><textarea id="acpgn" rows="5" placeholder="Paste a PGN or moves: 1. e4 e5 2. Nf3 Nc6" aria-label="Your game"></textarea><p class="tmsg bad" id="acbad" hidden></p><button class="btn main wide" data-ac="read">Show Adam’s thoughts</button></section>
      ${L.length ? `<h3 class="tgh">Games played in this app</h3><div class="tsec">${L.map(g => `<button class="card trow" data-ac="pickgame" data-v="${esc(g.id)}"><span class="tn"><b>${esc(g.white || 'White')} – ${esc(g.black || 'Black')}</b><small>${esc(g.result || '')} · ${plural(Math.ceil(g.moves.length / 2), 'move')} · ${new Date(g.t).toLocaleDateString()}</small></span><span class="tst">›</span></button>`).join('')}</div>` : ''}`, 'achome');
  }
  function showGame(g, ply = 0) { V = { moves: g.moves, start: g.start || g.startFen || START_FEN, white: g.white || 'White', black: g.black || 'Black', me: g.me || '', stop: g.stop, ply, n: ++serial }; think(); }
  /* the thought shown is about the position before the move at V.ply was played */
  async function think() {
    const v = V, at = v.ply; err = ''; redraw(); if (at >= v.moves.length) return;
    const { c, fens } = position(v.moves.slice(0, at), v.start); v.p = v.p || {}; v.j = v.j || {}; if (v.p[at] || c.game_over()) return;
    clearTimeout(v.t); v.t = setTimeout(async () => {
      if (V !== v || v.ply !== at || v.busy) return; v.busy = true; redraw();
      try { const p = await adam(c.fen(), v.moves.slice(0, at), fens.slice(0, -1), v.start), u = v.moves[at]; let j = G.judge(p, u); if (j.pts === null) { const a = await allMoves(p.f), x = a.m[u], b = a.m[p.b], lost = x && b ? b.c - x.c : 60; j = { pts: !x ? 1 : x.out === 'mated' || x.out === 'unsafe' ? 0 : lost <= 35 ? 2 : lost <= 90 ? 1 : 0, lost, pv: x && x.pv }; } v.p[at] = p; v.j[at] = j; } catch (e) { err = (e && e.message) || String(e); }
      v.busy = false; if (V === v) { if (v.ply !== at) think(); else redraw(); }
    }, 250);
  }
  function drawMine() {
    const v = V, { c, last } = position(v.moves.slice(0, v.ply), v.start), end = v.ply >= v.moves.length, p = v.p && v.p[v.ply], j = v.j && v.j[v.ply], turnOf = c.turn(), flip = v.me === 'b';
    const san = []; { const x = new Chess(v.start); v.moves.forEach(u => san.push(play(x, u).san)); }
    const off = v.start.split(' ')[1] === 'b' ? 1 : 0, chips = san.map((s, i) => `${(i + off) % 2 === 0 || i === 0 ? `<i>${Math.floor((i + off) / 2) + 1}.</i>` : ''}<button class="${i === v.ply ? 'on' : ''} ${v.j && v.j[i] ? 'p' + v.j[i].pts : ''}" data-ac="goto" data-v="${i}">${esc(s)}</button>`).join('');
    let ar = []; if (p) ar = [[p.b.slice(0, 2), p.b.slice(2, 4), 'mine']].concat(v.moves[v.ply] !== p.b ? [[v.moves[v.ply].slice(0, 2), v.moves[v.ply].slice(2, 4), 'threat']] : []);
    const who = `${sideName(turnOf)} to move`, head = p ? (j.pts === 3 ? `${san[v.ply]}: the same move as Adam.` : j.pts === 2 ? `${san[v.ply]} is about as good as Adam’s ${p.s}.` : j.pts === 1 ? `${san[v.ply]} is a little worse than Adam’s ${p.s}.` : `${san[v.ply]} is a mistake. Adam plays ${p.s}.`) : '';
    main.innerHTML = page(`${v.white} – ${v.black}`, START + '/mine', `<div class="acgrid"><div class="acleft">${boardHTML(c, flip, { last: last ? last.from + last.to : '', slide: v.fwd, n: `v${v.n}-${v.ply}`, ar, still: 1 })}<div class="tnav"><button class="btn ghost" data-ac="prev" ${v.ply ? '' : 'disabled'}>‹ Back</button><button class="btn ghost" data-ac="flip">Turn board</button><button class="btn main" data-ac="fwd" ${end ? 'disabled' : ''}>Next ›</button></div></div>
      <section class="card acpanel" aria-live="polite">${v.stop ? `<p class="tmsg bad">I could read the game only up to “${esc(v.stop)}”.</p>` : ''}
      ${end ? `<h3>End of the game</h3><p>${esc(result(c) || 'No more moves.')}</p>` : p ? `<p class="actop"><span>${who}</span><span>Move ${Math.floor((v.ply + off) / 2) + 1}</span></p><h3>Adam plays ${esc(p.s)}</h3><p class="tmsg ${j.pts >= 2 ? 'good' : j.pts === 1 ? '' : 'bad'}"><b>${esc(head)}</b></p><div class="acsteps">${(p.found || []).map(([k, f]) => `<div><b>${k}</b><span>${esc(clean(f.slice(0, 2).join('. ')))}</span></div>`).join('')}</div>${thoughts(p)}<button class="btn ghost wide" data-ac="train">Train this move step by step</button>` : err ? `<p class="tmsg bad">${esc(err)}</p>` : `<p class="acbusy">Adam looks at the position…</p>`}
      <div class="tmoves acgm">${chips}</div></section></div>`, 'acrun');
    const on = main.querySelector('.acgm .on'); if (on) { const b = on.parentElement; b.scrollTop = on.offsetTop - b.offsetTop - 40; }
  }
  const clean = t => t.replace(/\s*\([^()]*U\d+[^()]*\)/g, '').replace(/\bnone\b: ?/g, '').replace(/(\d+) (\w+)\(s\)/g, (_, n, w) => `${n === '0' ? 'no' : n} ${w}${n === '1' ? '' : 's'}`).replace(/ \(a zero against zero target\)/g, '').replace(/about 1\.0 pawns/g, 'about 1 pawn').replace(/(\d)\.0 pawns/g, '$1 pawns').replace(/: none; /g, ': ').replace(/; stalemate checked|stalemate checked; /g, '').replace(/\broom: /g, 'phase: ').replace(/\bmine: none\b/gi, 'no loose man of mine').replace(/\. his: none\b/g, '. He has none').replace(/\. his: /g, '. His: ').split(/(?<=[^.\d]\.|[a-h][1-8]\.) (?=[a-z])/).map(x => (/^[a-h](x[a-h])?[1-8]/.test(x) ? x : cap(x))).join(' ');
  function trainMove() {
    const v = V, p = v.p[v.ply];
    begin({ route: 'one', title: `Move ${Math.floor(v.ply / 2) + 1}, step by step`, back: START + '/mine', kind: 'one', items: [{ p, sc: withFen(G.scenes(p, { level: level(), pace: 'full' }), p) }], done: 'Move finished' }); if (learnRoute[2] === 'one') redraw(); else go(`${START}/one`);
  }

  /* ---------- rules: the list, the page and the box that opens from anywhere ---------- */
  function drawRules() {
    main.innerHTML = page('Adam’s 100 rules', START, DB.rules.lessons.map(l => `<h3 class="tgh">${esc(l.t)}</h3><div class="tgrid">${l.r.map(r => `<a class="tcell" href="#${START}/rule/${r}"><b>${esc(DB.rules.r[r].t)}</b><small>${plural(DB.rules.r[r].ex.length, 'board')}</small></a>`).join('')}</div>`).join(''), 'achome');
  }
  function openRule(id) {
    const x = DB.rules.r[id]; if (!x) { location.hash = `#${START}/rules`; return; }
    begin({ route: 'rule/' + id, title: x.t, back: START + '/rules', kind: 'rule', items: [{ sc: [ruleCard(id)] }, ...x.ex.map(e => ({ sc: [ruleScene(id, e)] }))], done: 'Rule practised' });
  }
  function sheetHTML() {
    if (!sheet) return ''; const x = DB.rules.r[sheet.id], e = x.ex[sheet.n % Math.max(1, x.ex.length)];
    return `<div class="acshade" data-ac="close"></div><section class="acsheet" role="dialog" aria-modal="true" aria-label="${esc(x.t)}"><div class="acshh"><h3>${esc(x.t)}</h3><button class="aclink" data-ac="close" aria-label="Close">✕</button></div>
      <p>${esc(x.w)}</p><p><b>How to use it:</b> ${esc(x.h)}</p>${e ? `${boardHTML(new Chess(e.f), e.f.split(' ')[1] === 'b', { still: 1, ar: exArrows(e) })}<p class="acnote">${esc(exText(e))}</p>` : ''}
      <div class="tnav">${x.ex.length > 1 ? `<button class="btn ghost" data-ac="moreex">Board ${sheet.n % x.ex.length + 1} of ${x.ex.length} ›</button>` : ''}<a class="btn main" href="#${START}/rule/${sheet.id}">Practise this rule</a></div>
      ${x.l.length ? `<h4>Lesson</h4>${x.l.slice(0, 3).map(l => `<a class="aclesson" href="#learn/${l[0]}">${esc(l[1])} ›</a>`).join('')}` : ''}</section>`;
  }
  function drawSheet() { document.querySelectorAll('.acshade,.acsheet').forEach(x => x.remove()); if (sheet) { const d = document.createElement('div'); d.innerHTML = sheetHTML(); main.append(...d.children); const b = main.querySelector('.acsheet .aclink'); if (b) b.focus({ preventScroll: true }); } }

  /* ---------- the course page ---------- */
  function home() {
    const T = st(), seq = order(), nx = seq.find(id => !T.les[id]) || seq[0], all = PARTS.flatMap(p => lessonsOf(p[0])), L = all.find(l => l.id === nx), n = seq.filter(id => T.les[id]).length, today = T.day && T.day.d === dayNo(), w = weakest(), g = T.game;
    main.innerHTML = page('Learn like Adam', 'learn', `<section class="card achero"><h3>Find Adam’s move with your own eyes</h3><p>Six steps on every move: Guard, Strike, Read, Aim, Improve, Move.</p>${bar(n, seq.length)}<p class="acnote">${n} of ${seq.length} lessons done</p><a class="btn main wide" href="#${START}/l/${nx}">${n ? 'Next' : 'Start'}: ${esc(L.t)}</a></section>
      <section class="card"><b>My level</b><div class="seg acseg3">${LEVELS.map(([k, t]) => `<button class="${T.lv === k ? 'on' : ''}" aria-pressed="${T.lv === k}" data-ac="level" data-v="${k}">${t}</button>`).join('')}</div><p class="acnote">${LEVELS.find(x => x[0] === T.lv)[2]}</p></section>
      <div class="acways">
        <a class="card" href="#${START}/game"><span>♞</span><b>Whole game with Adam</b><small>${g && !g.over && g.moves.length ? `Continue against ${esc(bot(g.eng).name)}, move ${Math.floor(g.moves.length / 2) + 1}` : 'Against any bot, step by step'}</small></a>
        <a class="card" href="#${START}/daily"><span>🎯</span><b>Today’s practice</b><small>${today ? `Done: ${T.day.r} of 10. Again?` : w ? `10 questions on ${w[0]}` : '10 questions'}</small></a>
        <a class="card" href="#${START}/practice"><span>♾️</span><b>Practice without end</b><small>${(n => (n ? `${plural(n, 'position')} from Adam’s games` : 'New positions, one after another'))(practiceCount())}</small></a>
        <a class="card" href="#${START}/mine"><span>🔍</span><b>Adam on your game</b><small>His thoughts on every move</small></a>
        <a class="card" href="#${START}/rules"><span>📜</span><b>100 rules</b><small>${plural(Object.values(DB.rules.r).reduce((a, r) => a + r.ex.length, 0), 'board')}</small></a></div>
      ${Object.values(T.st).some(v => v[1] >= 1) ? `<section class="card"><b>My steps</b>${stepBars(T.st)}</section>` : ''}
      ${PARTS.map(([id, t, d], i) => { const l = lessonsOf(id), k = l.filter(x => T.les[x.id]).length, open = fold[id] !== undefined ? fold[id] : l.some(x => x.id === nx); return `<details class="card acpart" data-fold="${id}" ${open ? 'open' : ''}><summary><span><b>${i + 1}. ${t}</b><small>${d}</small></span><em>${k}/${l.length}</em></summary>${l.map(x => `<a class="acles" href="#${START}/l/${x.id}"><i>${T.les[x.id] ? '✓' : ''}</i><span>${esc(x.t)}${x.n ? `<small>${esc(x.n)}</small>` : ''}</span><em>${T.les[x.id] && T.les[x.id][1] ? `${T.les[x.id][0]}/${T.les[x.id][1]}` : '›'}</em></a>`).join('')}</details>`; }).join('')}`, 'achome');
  }

  /* ---------- pages ---------- */
  function view(r) {
    const [a, b] = r, h = r.join('/');
    if (failed) { failed = false; main.innerHTML = page('Learn like Adam', 'learn', emptyCard('📡', 'Course not loaded', 'Open it once with internet so it can be saved on this device.')); return; }
    if (!DB.course || !DB.rules || !DB.games) {
      main.innerHTML = page('Learn like Adam', 'learn', '<p class="muted center">Loading…</p>');
      if (!loading) loading = Promise.all(['course', 'rules', 'games'].map(load)).catch(() => { failed = true; }).then(() => { loading = null; redraw(); });
      return;
    }
    const focus = document.activeElement && document.activeElement.closest('.acboard') ? document.activeElement.dataset.sq : '';
    if (sheet && sheet.at !== h) sheet = null; if (a !== 'game') { sure = ''; }
    if (a !== 'mine' && a !== 'one') V = null; if (R && R.route !== h) { R = null; S = null; busy = ''; }
    if (!a) home(); else if (a === 'rules') drawRules(); else if (a === 'mine') openMine(); else if (a === 'game') openGame(); else if (a === 'practice' && !R) openEndless();
    else if (a === 'one' && !R) { location.hash = '#' + START; return; }
    else { if (!R) { if (a === 'l') openLesson(b); else if (a === 'rule') openRule(b); else if (a === 'daily') openDaily(); else { location.hash = '#' + START; return; } } if (R && !R.drawn) drawRun(); }
    if (err && R && !S && !R.end) main.querySelector('.acpanel, .acr').insertAdjacentHTML('beforeend', `<p class="tmsg bad">${esc(err)}</p><div class="tnav"><button class="btn main" data-ac="retry">Try again</button>${R.kind === 'game' ? '<button class="btn ghost" data-ac="newgame">Choose another bot</button>' : ''}</div>`);
    drawSheet();
    if (h !== view.at) { view.at = h; window.scrollTo(0, 0); }
    if (focus) { const q = main.querySelector(`.acboard [data-sq="${focus}"]`); if (q) q.focus({ preventScroll: true }); }
  }

  /* ---------- clicks and dragging ---------- */
  function act(a) {
    const v = a.dataset.v, w = a.dataset.ac, T = st(); if (w !== 'resign') sure = '';
    if (w === 'opt') { const s = S.s, i = +v; if (i === s.a) { good(true); S.msg = null; done(); } else { good(false); S.no.push(i); S.msg = ['bad', 'Not this one.', level() === 'beginner' ? s.h || 'Look at the board and try again.' : 'Look at the board and try again.']; if (s.id === 'clash' || s.o.length === 2) { S.msg = null; done(); } } }
    else if (w === 'gain') { const s = S.s; if (s.opts[+v] === s.gain) { S.ph = 'word'; S.no = []; S.msg = null; } else { good(false); S.no.push(+v); S.msg = ['bad', 'Count again.', 'Which men left the board in this line?']; } }
    else if (w === 'word') { const s = S.s, x = G.WORDS[+v]; if (s.words.includes(x)) { good(true); S.msg = null; S.no = []; S.ph = 'end'; done(); lineArrows(); } else { good(false); S.no.push(+v); S.msg = ['bad', 'Not that word.', level() === 'expert' ? 'Compare the pieces on both sides.' : G.WORDS.indexOf(s.word) > +v ? 'My position is worse than that.' : 'My position is better than that.']; } }
    else if (w === 'all') { const s = S.s; if (s.kind !== 'threat' && S.found.length < s.need) { good(false); S.msg = ['bad', 'There is more.', `I found ${S.found.length}. Look at every piece.`]; } else if (!S.found.length) { good(false); S.msg = ['bad', 'There is one.', 'Look at every piece.']; } else { good(true); done(); } }
    else if (w === 'next') { if (R.kind === 'game' && S.s.k === 'play') return commit(R.choice); if (R.kind === 'guess' && S.s.k === 'play') { R.ply++; return void guessTurn(); } if (R.kind === 'endless' && R.n + 1 >= item().sc.length) return void endlessTurn(); if (S.demoEnd) S.demoEnd(); nextScene(); }
    else if (w === 'keep') return commit(S.mine);
    else if (w === 'take') return commit(item().p.b);
    else if (w === 'try') { S.demoEnd(); S.bad = ''; }
    else if (w === 'show') { showAnswer(); return; }
    else if (w === 'replay') { replay(); return; }
    else if (w === 'promo') { const p = S.promo; S.promo = null; if (p) tryMove(p.from, p.to, v); return; }
    else if (w === 'rule') sheet = { id: v, n: 0, at: learnRoute.slice(1).join('/') };
    else if (w === 'moreex') sheet.n++;
    else if (w === 'close') sheet = null;
    else if (w === 'again') { const h = R.route; R = null; S = null; if (h === 'one') { trainMove(); return; } }
    else if (w === 'level') { T.lv = v; save(); }
    else if (w === 'bot') { form.eng = v; form.v = bot(v).d; }
    else if (w === 'color') form.color = v;
    else if (w === 'pace') { form.pace = v; T.pace = v; save(); }
    else if (w === 'strength') return;
    else if (w === 'start') { startGame(); return; }
    else if (w === 'newgame') { T.game = null; save(); R = null; S = null; err = ''; busy = ''; }
    else if (w === 'resign') { if (sure === 'resign') { sure = ''; T.game.over = 'Game stopped'; save(); S = null; R.end = true; } else sure = 'resign'; }
    else if (w === 'retry') { err = ''; if (R.kind === 'game') turn(); else if (R.kind === 'endless') endlessTurn(); else guessTurn(); return; }
    else if (w === 'source') { T.src = v; save(); R = null; S = null; err = ''; busy = ''; ahead = null; }
    else if (w === 'enough') { finish(); return; }
    else if (w === 'mygame' || w === 'turning') { const g = T.game; go(START + '/mine'); showGame({ moves: g.moves, white: g.color === 'w' ? 'You' : bot(g.eng).name, black: g.color === 'b' ? 'You' : bot(g.eng).name, me: g.color }, w === 'turning' ? +v : 0); return; }
    else if (w === 'read') { const g = readGame(document.getElementById('acpgn').value), b = document.getElementById('acbad'); if (g) showGame(g); else { b.hidden = false; b.textContent = 'I cannot read this game. Paste the moves like this: 1. e4 e5 2. Nf3 Nc6'; } return; }
    else if (w === 'pickgame') { const g = Games.list().find(x => String(x.id) === v); if (g) showGame(g); return; }
    else if (w === 'prev' || w === 'fwd' || w === 'goto') { const n = w === 'prev' ? V.ply - 1 : w === 'fwd' ? V.ply + 1 : +v; V.fwd = n === V.ply + 1; V.ply = Math.max(0, Math.min(V.moves.length, n)); think(); return; }
    else if (w === 'flip') { V.me = V.me === 'b' ? 'w' : 'b'; V.fwd = false; }
    else if (w === 'train') { trainMove(); return; }
    redraw();
  }
  function click(e) {
    const a = e.target.closest('[data-ac]'); if (a) { act(a); return true; }
    const q = e.target.closest('.acboard [data-sq]'); if (q) { if (!drag || !drag.used) tapSquare(q.dataset.sq); drag = null; return true; }
    if (V && e.target.closest('.phead .back, #shback')) { V = null; }
    return !!e.target.closest('.acr') && !e.target.closest('a');
  }
  document.addEventListener('toggle', e => { const d = e.target; if (d.dataset && d.dataset.fold && d.closest('.acr')) fold[d.dataset.fold] = d.open; }, true);
  const at = (x, y) => { const el = document.elementFromPoint(x, y), s = el && el.closest('.acboard [data-sq]'); return s ? s.dataset.sq : ''; };
  document.addEventListener('pointerdown', e => {
    drag = null; const s = e.target.closest('.acboard [data-sq]'); if (!s || e.button || !canMove() || S.promo || (S.s.k === 'calc' && S.s.blind)) return;
    const p = S.g.get(s.dataset.sq); if (p && p.color === S.g.turn()) drag = { q: s.dataset.sq, x: e.clientX, y: e.clientY, id: e.pointerId, p, ghost: null, used: false };
  });
  addEventListener('pointermove', e => {
    if (!drag || drag.used || e.pointerId !== drag.id) return;
    if (!drag.ghost) {
      if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 8) return;
      if (!canMove()) { drag = null; return; } S.sel = drag.q; S.bad = ''; redraw();
      const g = document.createElement('div'), size = main.querySelector('.acboard').getBoundingClientRect().width / 8 * 1.15;
      g.className = `pghost pc ${drag.p.color} p-${drag.p.type.toUpperCase()}`; g.style.width = g.style.height = size + 'px'; document.body.appendChild(g); drag.ghost = g; drag.size = size;
      const pc = main.querySelector(`.acboard [data-sq="${drag.q}"] .pc`); if (pc) pc.style.opacity = '.25';
    }
    e.preventDefault(); drag.ghost.style.transform = `translate(${e.clientX - drag.size / 2}px,${e.clientY - drag.size / 2}px)`;
  }, { passive: false });
  const drop = (e, cancel) => {
    if (!drag || e.pointerId !== drag.id || !drag.ghost) return;
    const d = drag; d.ghost.remove(); d.used = true; setTimeout(() => { if (drag === d) drag = null; }, 0); if (!canMove()) { redraw(); return; }
    const to = cancel ? '' : at(e.clientX, e.clientY); Board.skipAnim(true);
    if (!to || to === d.q || !tryMove(d.q, to)) { Board.skipAnim(false); S.sel = null; redraw(); }
  };
  addEventListener('pointerup', e => drop(e, false)); addEventListener('pointercancel', e => drop(e, true));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && sheet && here()) { sheet = null; redraw(); } });

  window.AdamCourse = {
    view, click,
    card: () => `<a class="card trow tcard" href="#${START}"><span class="tpc">🧑‍🏫</span><span class="tn"><b>Learn like Adam</b><small>${P.adam && P.adam.game && !P.adam.game.over && P.adam.game.moves.length ? '<em>Your game with Adam is waiting</em>' : 'Find Adam’s moves yourself, step by step'}</small></span><span class="tst">›</span></a>`,
    files: ['learn/adam/course.json', 'learn/adam/rules.json', 'learn/adam/games.json'],
    state: () => ({ R, S, V, DB, busy, err, sheet }),         // read by the tests
  };
})();
