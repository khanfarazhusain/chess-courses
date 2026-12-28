/* Learn like Adam: a course that teaches the player to find Adam 2.0's moves (route learn/adam).
   adam-gen.js turns Adam's own output for a position into questions; this file shows them and keeps the score.
   adam-basics.js: the small skills under the six steps; adam-more.js: Adam's tools (defence, tactics, attack, plan, endings ...), both practised without end.
   Data (tools/build_adam_course.js): learn/adam/course.json (lessons and their positions), rules.json (100 rules with board examples), games.json (model games), more.json (boards for the tools).
   Bot game, model games and the player's own games ask Adam live (lanes 'coach' and 'check', the same workers the coach uses).
   Saved in the course progress as P.adam:
     lv: level, pace: questions per move, les: { lesson: [right at first try, questions, day] }, st: { step: [right, asked] } (older answers count less),
     miss: questions missed lately, day: { d, n, r } today's practice, game: the bot game, set: last bot settings, test: best score,
     exam: { run: the open final exam, last: the last result, past: [[time, right, questions]] } */
(() => {
  const START = 'learn/adam', G = window.AdamGen, B = window.AdamBasics, X = window.AdamMore, FILES = 'abcdefgh', START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  const LEVELS = [['beginner', 'Beginner', 'Hints on. Calculate 1 move deep.'], ['middle', 'Middle', 'Hints only after a mistake. 2 moves deep.'], ['expert', 'Expert', 'No hints. 3 moves deep, in your head.']];
  const PACES = [['full', 'Full', 'Every step on every move'], ['smart', 'Smart', 'A few questions, more on a critical move'], ['quick', 'Quick', 'Only what matters most']];
  const COL = { check: '#d62828', capture: '#1a8f3c', threat: '#e07b00', safe: '#1565c0', mine: '#00838f', his: '#555' }, RING = { danger: '#d62828', target: '#1565c0', zone: '#8a3fc2' };
  const DB = {};                                              // loaded files
  let failed = false, loading = null, R = null, S = null, drag = null, serial = 0, sheet = null, busy = '', err = '', sure = '', form = null, V = null, W = null, fold = {}, hide = false;

  /* ---------- saved progress ---------- */
  const st = () => (P.adam = Object.assign({ lv: 'beginner', pace: 'smart', les: {}, st: {}, miss: [], day: null, game: null, set: null, test: 0 }, P.adam));
  const level = () => (R && R.exam ? 'expert' : st().lv);              // no hints in the final exam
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
    if (!s.step) return; const T = st(), x = T.st[s.step] = T.st[s.step] || [0, 0]; x[0] = +(x[0] * .97 + (ok ? 1 : 0)).toFixed(3); x[1] = +(x[1] * .97 + 1).toFixed(3);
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
    S = { s, g: new Chess(s.fen), sel: null, bad: '', ok: [], no: [], found: [], msg: null, done: false, first: null, ph: 'line', ply: 1, his: [], ar: [], sq: [], last: '', n: ++serial, promo: null, t0: Date.now() };
    if (s.only) S.sq = s.only;
    S.me = s.side || S.g.turn();
    const p = item().p; if (s.last) S.last = s.last; else if (p && p.last && s.k !== 'calc') S.last = p.last[0] + p.last[1];
    if (s.k === 'calc') { const m = play(S.g, s.line[0][0]); if (s.blind) { S.last = ''; S.ar = [mark(s, 0)]; } else { S.last = m.from + m.to; showMoves(s.fen, [0]); } }
    if (s.open && s.ar) S.ar = s.ar;
    if (s.k === 'card') { S.done = true; S.ar = s.ar || []; S.sq = s.sq || []; if (s.line) { const x = s.line; W = { own: S, ply: 0, fen: s.fen, me: S.me, frames: [calcFrame(Object.assign({}, x, { fen: s.fen }))], fi: 0, k: 0, run: 0 }; setTimeout(() => { if (W && W.own === S && !W.playing && !W.k) { frame(); paint(); } }, 60); } }
  }
  const good = ok => { if (S.first === null && !R.watch) { S.first = ok; if (S.s.k !== 'play') { R.asked++; if (ok) R.right++; record(S.s, ok); } if (R.onFirst) R.onFirst(ok, Date.now() - S.t0); if (R.exam && !ok) reveal(); } };
  function reveal() {                                         // the final exam: one try, then the answer
    const me = S; setTimeout(() => { if (S !== me) return; const why = S.msg ? S.msg[1] : 'Not known.'; if (!S.done) showAnswer(); S.msg = ['bad', why, 'This is the answer.']; redraw(); }, 0);
  }
  const mark = (s, i, fade) => [s.line[i][0].slice(0, 2), s.line[i][0].slice(2, 4), i % 2 ? 'his' : s.kind, i + 1, fade];
  function done() {                                           // after every answer the board shows what the explanation is about
    const s = S.s, p = item() && item().p; S.done = true; S.sel = null; S.bad = ''; if (s.sq) S.sq = s.sq; if (s.ar) S.ar = s.ar;
    if (p && s.fen === p.f && !(s.sq || []).length && !(s.ar || []).length && s.k === 'pick') { const q = G.stepQs(p).flatMap(x => x.qs).filter(x => x.ids.includes(s.id)); S.sq = q.flatMap(x => x.sq); S.ar = q.flatMap(x => x.ar); }
  }
  /* the questions of a step, each on its own line; a tap shows the answer on the board */
  const asked = (it, q, n) => it.sc.some((x, i) => (i < n || (i === n && S.done)) && q.ids.some(id => x.id === id || (id === 'calc' && x.k === 'calc')));
  function stepList(p, step, o = {}) {
    const all = G.stepQs(p), k = all.findIndex(x => x.step === step), x = all[k]; if (!x) return '';
    return `<ol class="acqs">${x.qs.map((q, i) => { const st = o.state ? o.state(q) : 'open'; return `<li class="${st}">${st === 'open' || st === 'ok' ? `<button data-ac="q" data-v="${k}-${i}"><b>${esc(q.q)}</b><span>${esc(q.a)}</span></button>` : `<b>${esc(q.q)}</b>`}</li>`; }).join('')}</ol>`;
  }
  function stepBox(it, s) {                                   // under a question: where am I in this step?
    const p = it.p, last = it.sc.map(x => x.step).lastIndexOf(s.step), over = R.n > last || (R.n === last && S.done), n = (G.stepQs(p).find(x => x.step === s.step) || { qs: [] }).qs.length; if (!n || s.k === 'play') return '';
    const state = q => (asked(it, q, R.n) ? 'ok' : q.ids.some(id => id === s.id || (id === 'calc' && s.k === 'calc')) ? 'now' : over ? 'open' : 'later');
    return `<details class="acmore" data-fold="qs" ${fold.qs === false ? '' : 'open'}><summary>${s.step}: ${plural(n, 'question')} in this step</summary>${stepList(p, s.step, { state })}${over ? '<p class="acnote">Tap a question to see its answer on the board.</p>' : ''}</details>`;
  }
  const allSteps = p => `<details class="acmore" data-fold="all" ${fold.all || (V && !S && fold.all !== false) ? 'open' : ''}><summary>All six steps, question by question</summary>${G.stepQs(p).map((x, i) => `<h4>${i + 1}. ${x.step}: ${esc(G.ASKS[x.step] || '')}</h4>${stepList(p, x.step)}`).join('')}</details>`;
  const questionFrames = p => G.stepQs(p).flatMap((x, k) => x.qs.map((q, i) => ({ g: x.step, id: `${k}-${i}`, t: q.q, pre: `${x.step}, question ${i + 1} of ${x.qs.length}`, items: [q.a], line: [], sq: q.sq, ar: q.ar })));
  /* text of a page: numbered points and rows of questions each get a line of their own */
  function rich(l) {
    let out = '', open = ''; const shut = () => { if (open) out += `</${open}>`; open = ''; }, li = (tag, t, v) => { if (open !== tag) { shut(); out += `<${tag} class="acul">`; open = tag; } out += `<li${v ? ` value="${v}"` : ''}>${esc(t)}</li>`; };
    for (const x of [].concat(l)) for (const part of String(x).split(/(?=\b\d\. )/)) {
      const m = part.match(/^(\d)\. ([\s\S]*)$/); if (m) { li('ol', m[2].trim(), m[1]); continue; }
      const sent = part.match(/[^.?!]+[.?!]+["”]?\s*/g) || [part]; if (sent.filter(z => /\?["”]?\s*$/.test(z)).length > 1) { sent.forEach(z => li('ul', z.trim())); continue; }
      shut(); out += `<p>${esc(part.trim())}</p>`;
    }
    shut(); return out;
  }
  function finish() {
    if (R.end) return; R.end = true; S = null;
    if (R.onEnd) R.onEnd();
    redraw();
  }

  /* ---------- answers ---------- */
  function tapSquare(q) {
    if (S && S.nap) { S.hurry = true; S.nap(); return; } if (!S || S.done || busy || S.demo) return; const s = S.s;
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
  const canMove = () => S && !S.done && !busy && !S.demo && (S.s.k === 'find' || S.s.k === 'play' || S.s.k === 'move' || S.s.k === 'out' || (S.s.k === 'calc' && S.ph === 'line'));
  function tryMove(from, to, promotion) {
    const l = S.g.moves({ square: from, verbose: true }).filter(m => m.to === to); if (!l.length) return false;
    if (l[0].promotion && !promotion && S.s.k !== 'find') { S.promo = { from, to }; redraw(); return true; }
    const m = l.find(x => !x.promotion || x.promotion === (promotion || 'q')); S.sel = null; S.promo = null; S.bad = '';
    ({ find: foundMove, calc: calcMove, play: playMove, move: ruleMove, out: outMove })[S.s.k](m); return true;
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
    const w = s.why && s.why[u]; if (Array.isArray(w) && !R.exam) { S.bad = m.to; S.msg = ['info', `${m.san}:`, w[0]]; redraw(); return; }      // a good move, but not the job of this question: no mistake
    if (w && !R.exam) { good(false); S.bad = m.to; S.msg = ['bad', `Not ${m.san}.`, `${[].concat(w)[0]}${level() === 'beginner' ? ` ${s.h}` : ''}`]; redraw(); return; }
    if ((s.quiet || s.refute) && !R.exam) return void quietWrong(m);
    good(false); S.bad = m.to; S.tries = (S.tries || 0) + 1; S.msg = ['bad', `Not ${m.san}.`, S.tries > 1 || level() === 'beginner' ? s.h : 'Read the rule again.']; redraw();
  }

  async function quietWrong(m) {
    const s = S.s, u = uciOf(m), me = S; good(false); S.bad = m.to; busy = 'Adam checks your move'; redraw();
    let a = null; try { if (s.refute) { const t = new Chess(S.g.fen()); play(t, u); if (!t.game_over()) a = { pv: [u, (await judge(t.fen()))[0]] }; } else a = (await allMoves(S.g.fen())).m[u]; } catch (e) { /* no engine: only the hint */ } busy = ''; if (S !== me) return;
    const kind = /[+#]/.test(m.san) ? 'It is a check, and here it does not win.' : m.captured ? 'It is a capture, and here it does not win.' : 'It is quiet, but it does not win.', pv = a && a.pv && a.pv[1];
    if (!pv) { S.msg = ['bad', `Not ${m.san}.`, `${s.refute ? '' : kind + ' '}${s.h}`]; redraw(); return; }
    await demo([u, pv], g => { const h = g.history(); return [`${h[1]}!`, `${s.quiet === 'force' || s.refute ? '' : kind + ' '}${level() === 'expert' ? 'Try again.' : s.h}`]; });
  }

  /* calculation: his best answer, then mine, as deep as the level says; then what changed hands and one word */
  async function calcMove(m) {
    const s = S.s, u = uciOf(m), want = s.line[S.ply][0], his = S.ply % 2 === 1;
    if (u === want || (S.ply === 1 && s.acc.includes(u))) { calcStep(u, m, want); return; }
    const me = S; busy = 'Adam checks your move'; redraw();
    let A = null; try { A = await allMoves(S.g.fen()); } catch (e) { /* no engine: only Adam's line counts */ } busy = ''; if (S !== me) return;
    const mine = A && A.m[u], best = A && A.m[want];
    if (mine && best && mine.c >= best.c - 35 && !mine.out) { calcStep(u, m, want); return; }
    good(false); S.bad = m.to; if (R.exam) { S.msg = ['bad', `Not ${m.san}.`]; return; }
    const line = mine ? mine.pv.slice(1, 2) : [];
    await demo([u, ...line], g => {                          // show on the board why this answer is worse
      const last = g.history({ verbose: true }).pop();
      return [his ? `${m.san} is legal, but he has better.` : `${m.san} is legal, but I have better.`, line.length ? `Then ${his ? 'I play' : 'he plays'} ${last.san}${last.captured ? ` and ${his ? 'win' : 'wins'} a ${G.NAME[last.captured]}` : ''}. ${hintOf(s)}` : hintOf(s)];
    });
  }
  const hintOf = s => (level() === 'expert' ? 'Try again.' : S.ply === 1 ? s.h : 'Look for checks and captures first.');
  function calcStep(u, m, want) {
    const s = S.s, from = S.ply; S.msg = u !== want ? ['good', `${m.san} is about as good.`, `Adam’s line goes on with ${s.line[S.ply][1]}.`] : null;
    const fen = S.g.fen(); let x = play(S.g, want); S.ply++; S.slide = !s.blind; S.n = ++serial; if (!s.blind) { S.last = x.from + x.to; S.ar = [mark(s, from, 'trail')]; }
    if (S.ply >= s.ask) {
      const rest = []; const mid = S.g.fen(); for (; S.ply < s.line.length; S.ply++) { rest.push(S.ply); x = play(S.g, s.line[S.ply][0]); } S.ph = 'gain'; S.no = [];
      if (rest.length && !s.blind) { S.demo = new Chess(mid); redraw(); const me = S; setTimeout(() => { if (S === me) { S.last = x.from + x.to; showMoves(mid, rest); } }, 500); return; }
    } else if (u !== want && !s.blind) { S.slide = false; showMoves(fen, [from]); return; }
    redraw();
  }
  /* play some moves on the board, explain, then put the pieces back */
  async function demo(moves, text) {
    const me = S, fen = S.g.fen(), keep = { last: S.last, ar: S.ar, sq: S.sq }; S.demo = new Chess(fen); S.sq = []; S.ar = []; S.sel = null; S.msg = null;
    for (const [i, u] of moves.entries()) {
      if (S !== me) return;
      if (i) { S.ar = [[u.slice(0, 2), u.slice(2, 4), S.demo.turn() === S.me ? 'mine' : 'his', i + 1]]; S.slide = false; redraw(); await wait(700); if (S !== me) return; glide(u, 600); await wait(620); if (S !== me) return; }
      const m = play(S.demo, u); if (!m) break;
      S.last = m.from + m.to; S.slide = !i; S.n = ++serial; if (i === moves.length - 1 || i === 0) S.msg = ['bad', ...(i ? text(S.demo) : [`${m.san}?`, moves.length > 1 ? 'Watch the answer.' : ''])];
      redraw(); await wait(1150);
    }
    if (S !== me) return; S.msg = ['bad', ...text(S.demo)]; redraw(); await wait(900);
    if (S !== me) return; S.demoEnd = () => { Object.assign(S, keep, { demo: null, demoEnd: null, slide: false, n: ++serial }); }; redraw();
  }

  /* ---------- the calculation, shown the way Puzzle Lab shows it ----------
     First the arrow with its number, then the piece moves, then the next move. W is the line on the board now:
     { own: the question (S) or the game (V) it belongs to, frames, fi, k: moves played, playing, end }.
     A frame: { t, items: a text for every move, after: shown at the end, line: [[uci, san]], kind, ar, sq, fen }. */
  const KEYS = { check: 'red: a check', capture: 'green: a capture', threat: 'orange: a threat', safe: 'blue: a safe quiet move', mine: 'teal: my move' };
  const onlyArrows = () => st().view === 'arrows', still = () => Board.get().anim === false || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const walking = own => W && own && W.own === own && (own !== V || W.ply === V.ply) ? W : null;
  function glide(u, ms) {                                     // the piece on the big board goes to its new square
    const bd = main.querySelector('.acleft .board'), sq = q => bd && bd.querySelector(`[data-sq="${q}"]`), a = u.slice(0, 2), b = u.slice(2, 4), king = sq(a) && sq(a).querySelector('.p-K'); if (still()) return;
    const run = (x, y) => { const f = sq(x), t = sq(y), pc = f && f.querySelector('.pc'); if (!pc || !t) return; pc.style.zIndex = 8; pc.animate([{ translate: '0 0' }, { translate: `${t.offsetLeft - f.offsetLeft}px ${t.offsetTop - f.offsetTop}px` }], { duration: ms, easing: 'ease-in-out', fill: 'forwards' }); };
    run(a, b); if (king && Math.abs(a.charCodeAt(0) - b.charCodeAt(0)) === 2) run((b[0] === 'g' ? 'h' : 'a') + a[1], (b[0] === 'g' ? 'f' : 'd') + a[1]);
  }
  const moveSound = (g, m) => m && Board.moveSound(m, g.in_check());
  /* inside a question: play these moves of the line; a tap on the board skips the waiting */
  async function showMoves(fen, l) {
    const me = S, s = S.s, nap = ms => new Promise(r => { if (me.hurry) return r(); me.nap = r; setTimeout(r, ms); }); S.demo = new Chess(fen); S.sq = []; S.hurry = false; S.slide = false; const last = S.last; S.last = '';
    for (const i of l) {
      S.ar = [mark(s, i)]; S.at = i; redraw(); await nap(900); if (S !== me) return;
      if (!S.hurry) glide(s.line[i][0], 800); await nap(840); if (S !== me) return;
      const m = play(S.demo, s.line[i][0]); S.last = m.from + m.to; S.ar = [mark(s, i, 'trail')]; moveSound(S.demo, m); redraw(); await nap(i === l[l.length - 1] ? 60 : 500); if (S !== me) return;
    }
    S.demo = null; S.nap = null; S.last = last; S.n = ++serial; redraw();
  }
  function openWalk(own, fen, me, frames, fi = 0) {
    W = { own, ply: V && own === V ? V.ply : 0, fen, me, frames, fi, k: 0, run: 0, playing: false, end: false }; frame(); redraw();
    const b = main.querySelector('.acleft'), top = b && b.getBoundingClientRect().top; if (b && (top < 0 || top > innerHeight / 3)) b.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }
  function frame() { const w = W, f = w.frames[w.fi]; w.k = 0; w.run++; w.playing = false; w.end = !f.line.length || onlyArrows(); if (!w.end) walkOn(); }
  const walkGame = (w, k) => { const f = w.frames[w.fi], g = new Chess(f.fen || w.fen); for (let i = 0; i < k; i++) play(g, f.line[i][0]); return g; };
  function walkBoard(w, still) {
    const f = w.frames[w.fi], n = f.line.length, k = w.end ? 0 : w.k, g = walkGame(w, k), first = (f.fen || w.fen).split(' ')[1] === w.me ? 0 : 1, prev = k ? f.line[k - 1][0].slice(0, 4) : '';
    const arrow = (i, fade) => [f.line[i][0].slice(0, 2), f.line[i][0].slice(2, 4), (i + first) % 2 ? 'his' : f.kind, i + 1, fade];
    return boardHTML(g, w.me === 'b', { last: prev, still, ar: !n ? f.ar || [] : w.end ? f.line.map((x, i) => arrow(i)) : k < n ? [arrow(k)] : [arrow(n - 1, 'trail')], sq: n ? [] : f.sq || [] });
  }
  function walkHTML(w) {
    const f = w.frames[w.fi], n = f.line.length, many = w.frames.length > 1, all = w.end || w.k >= n, on = w.end || !n ? -1 : Math.min(w.k, n - 1), b = (ac, t, off, cls = 'ghost', v = '') => `<button class="btn ${cls}" data-ac="${ac}" data-v="${v}" ${off ? 'disabled' : ''}>${t}</button>`;
    const key = n ? `${KEYS[f.kind] || KEYS.mine}. Grey: his answers. The numbers show the order.` : [...new Set((f.ar || []).map(a => KEYS[a[2]]).filter(Boolean))].join('. ');
    return `<div class="acwalk">${many ? `<div class="acwn">${b('wprev', '‹ Back', !w.fi)}${b('wnext', 'Next ›', w.fi >= w.frames.length - 1, 'main')}${b('wskip', 'Next group', !w.frames.slice(w.fi).some(x => x.g !== f.g))}</div>` : ''}<p class="acwt"><b>${esc(f.t)}</b>${many ? `<span>${w.fi + 1} / ${w.frames.length}</span>` : ''}</p>
      ${n ? `<div class="seg acseg">${[['anim', 'Animation'], ['arrows', 'Arrows only']].map(([k, t]) => `<button class="${(k === 'arrows') === onlyArrows() ? 'on' : ''}" data-ac="wview" data-v="${k}">${t}</button>`).join('')}</div>${onlyArrows() ? '' : `<div class="acwn">${b('wback', '‹ Move', w.end || !w.k)}${b('wplay', w.playing ? 'Pause' : w.end || w.k >= n ? 'Replay' : 'Play')}${b('wfwd', 'Move ›', w.end || w.k >= n)}</div>`}` : ''}
      ${f.pre ? `<p class="acnote">${esc(f.pre)}</p>` : ''}<ol class="acwl ${n ? '' : 'plain'}">${f.items.map((x, i) => `<li class="${i === on ? 'on' : ''}">${esc(x)}</li>`).join('')}</ol>${(f.after || []).map(x => `<p class="acwa ${all ? '' : 'hide'}">${esc(x)}</p>`).join('')}${f.stamp ? `<p class="${all ? '' : 'hide'}"><span class="acstamp ${f.stamp[0]}">${f.stamp[1]}</span> ${esc(f.stamp[2] || '')}</p>` : ''}
      ${key ? `<p class="acnote">${cap(key)}</p>` : ''}${w.close === false ? '' : '<button class="aclink" data-ac="wclose">Close the calculation</button>'}</div>`;
  }
  function paint() {                                          // only the board and the line change, the page stays where it is
    const w = W, bd = main.querySelector('.acleft .bwrap'), el = main.querySelector('.acwalk'); if (!here()) return; if (!w || !bd || !el) { redraw(); return; }
    bd.outerHTML = walkBoard(w, V && w.own === V); el.outerHTML = walkHTML(w);
  }
  async function walkOn() {
    const w = W, run = ++w.run, l = w.frames[w.fi].line, ok = () => W === w && w.run === run && here() && walking(S || V) === w; w.playing = true; w.end = false;
    while (w.k < l.length) {
      paint(); await wait(1300); if (!ok()) return;
      glide(l[w.k][0], 1100); await wait(1150); if (!ok()) return;
      w.k++; const g = walkGame(w, w.k - 1); moveSound(g, play(g, l[w.k - 1][0])); paint(); await wait(700); if (!ok()) return;
    }
    await wait(1500); if (!ok()) return; w.playing = false; w.end = true; paint();   // back to the real position, with every arrow
  }
  const jump = k => { W.run++; W.playing = false; W.end = false; W.k = Math.max(0, Math.min(W.frames[W.fi].line.length, k)); paint(); };
  function walkAct(ac, v) {
    const w = W; if (!w) return;
    if (ac === 'wprev' || ac === 'wnext') { w.fi = Math.max(0, Math.min(w.frames.length - 1, w.fi + (ac === 'wnext' ? 1 : -1))); frame(); paint(); }
    else if (ac === 'wskip') { const g = w.frames[w.fi].g, i = w.frames.findIndex((x, j) => j > w.fi && x.g !== g); if (i > 0) w.fi = i; frame(); paint(); }
    else if (ac === 'wview') { st().view = v; save(); frame(); paint(); }
    else if (ac === 'wplay') { if (w.playing) { w.run++; w.playing = false; paint(); } else { if (w.end || w.k >= w.frames[w.fi].line.length) w.k = 0; walkOn(); } }
    else if (ac === 'wback') jump(w.k - 1); else if (ac === 'wfwd') jump(w.k + 1);
    else if (ac === 'wclose') { W = null; redraw(); }
  }
  /* a line in words, the way I would say it */
  function tell(fen, line, me) {
    const g = new Chess(fen); return line.map(([u], i) => { const m = play(g, u), mine = m.color === me, takes = m.captured ? ` and ${mine ? 'take his' : 'takes my'} ${G.NAME[m.captured]}` : '', chk = g.in_checkmate() ? ', checkmate' : g.in_check() ? ', check' : '';
      return `${mine ? (i > 1 ? 'Then I play' : 'I play') : i === 1 ? 'His best answer is' : 'He plays'} ${m.san}${mine || !m.captured ? takes : `: he takes my ${G.NAME[m.captured]}`}${chk}.`; });
  }
  const calcFrame = s => ({ t: `The line of ${s.san}`, items: tell(s.fen, s.line, S.me), after: [`${s.gain}. My position is ${s.word}.`], line: s.line, kind: s.kind });
  const swapText = (fen, line) => { const g = new Chess(fen); let mate = false; const m = G.material(line.map(([u]) => { const x = play(g, u); if (g.in_checkmate()) mate = true; return [u, x.san, x.captured || '', x.promotion || '']; })); return mate ? 'It ends in checkmate.' : `${G.gainText(m.netGet, m.netGive)}.`; };
  /* everything Adam calculated on this move: checks, captures, threats, safe moves, one by one, then his choice */
  function calcFrames(p) {
    const LS = G.candList(p), whyOn = u => { const x = LS.all.find(y => y.u === u); return x ? x.why : ''; }, out = LS.group('out');
    const me = p.f.split(' ')[1], F = [], arr = (c, k, fade) => [c.u.slice(0, 2), c.u.slice(2, 4), k, 0, fade], list = p.cands.filter(c => c.c != null && G.isOn(c));
    const why = { mated: 'He can checkmate me.', unsafe: 'I give material away and get nothing for it.', gate: `It is clearly weaker than ${p.s}.` };
    F.push({ g: 'list', t: 'My list of moves', items: [`${LS.all.length} moves are legal. ${LS.on.length} go on my list.`, ...G.GROUPS.slice(0, 5).map(([k, n]) => `${n}: ${LS.group(k).map(x => x.s).join(', ') || 'none'}.`), out.length ? `Left out: ${out.length} quiet moves, for example ${out[0].s}: ${out[0].why}.` : 'Nothing is left out.'], line: [], ar: listArrows(LS.on) });
    [['check', 'Checks', 'can I give a check?'], ['capture', 'Captures', 'what can I take?'], ['threat', 'Threats', 'which quiet move makes a threat?'], ['safe', 'Safe quiet moves', 'which safe move improves my position?']].forEach(([k, name, ask], n) => {
      const l = list.filter(c => c.k === k).sort((x, y) => (y.u === p.b) - (x.u === p.b) || !!x.o - !!y.o || y.c - x.c), t = `${n + 1}. ${name}: ${ask}`;
      if (!l.length) { F.push({ g: k, t, items: ['Nothing here. I go to the next group.'], line: [], ar: [] }); return; }
      F.push({ g: k, t, items: [`I found ${l.length}: ${l.map(c => c.s).join(', ')}.`, 'Now I calculate them one by one.'], line: [], ar: l.map(c => arr(c, k)) });
      l.forEach((c, i) => { const line = G.lineOf(p, c, 3).all; F.push({ g: k, u: c.u, t: `${name} ${i + 1} of ${l.length}: ${c.s}`, pre: whyOn(c.u) && `On the list: ${whyOn(c.u)}.`, items: tell(p.f, line, me), line, kind: k, after: [swapText(p.f, line)],
        stamp: c.u === p.b ? ['k', 'Adam plays it', ''] : c.o ? ['', 'Reject', why[c.o] || `My position is only “${G.wordOf(c.c)}”, and there is better.`] : ['k', 'Keep it', `${cap(G.wordOf(c.c))}, but ${p.s} is stronger.`] }); });
      const no = l.filter(c => c.o), yes = l.filter(c => !c.o); F.push({ g: k, t: `${name}: the result`, items: [`Kept: ${yes.map(c => c.s).join(', ') || 'none'}.`, `Rejected: ${no.map(c => c.s).join(', ') || 'none'}.`, 'Full arrow: kept. Dashed arrow: rejected.'], line: [], ar: no.map(c => arr(c, k, 'off')).concat(yes.map(c => arr(c, k))) });
    });
    const a = p.cands.find(c => c.u === p.b), eq = list.filter(c => !c.o && a && c.u !== a.u && c.c >= a.c - 15).slice(0, 3);
    F.push({ g: 'end', t: `The choice: ${p.s}`, items: [a && a.c != null ? `After his best answer my position is ${G.wordOf(a.c)}.` : `${p.s} comes from the opening lines.`, eq.length ? `About equal: ${eq.map(c => c.s).join(', ')}. Here the rules decide.` : 'No other move calculates as well.', ...(a ? a.r.filter(x => x[1] > 0).slice(0, 2).map(x => `For ${p.s}: ${x[2]}.`) : [])], line: [], ar: eq.map(c => arr(c, 'safe')).concat([[p.b.slice(0, 2), p.b.slice(2, 4), 'mine']]) });
    return F;
  }
  /* one of his answers, from the table */
  function answerFrame(r, s) {
    const after = s.k !== 'calc', fen = s.fen, line = r === s.answers[0] && !after ? s.line : after ? [[r[4], r[0]]] : [s.line[0], [r[4], r[0]]];
    return { t: `If he answers ${r[0]}`, items: tell(fen, line, S.me).map((x, i) => (!after && i === 1 && r !== s.answers[0] ? x.replace('His best answer is', 'He answers') : x)), after: [`${r[0]}: ${r[1]}. ${r[2] ? `Then I am ${r[2].replace(/^I am /, '')}.` : ''}`], line, kind: s.kind && !after ? s.kind : 'mine' };
  }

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
    const s = S.s; if (s.k === 'out') return void outShow(); good(false); S.msg = null;
    if (s.k === 'tap') S.ok = s.want.slice(); if (s.k === 'find') { S.found = s.m.slice(0, Math.max(s.need, 6)); }
    if (s.k === 'say') { S.shown = true; redraw(); return; }
    if (s.k === 'move') { const m = play(S.g, s.acc[0]); S.last = m.from + m.to; S.slide = true; S.n = ++serial; }
    if (s.k === 'play') { const p = item().p, m = play(new Chess(p.f), p.b); S.mine = p.b; S.mineSan = m.san; S.j = { pts: 0, shown: true }; S.first = false; record({ step: 'Move', k: 'play' }, false); play(S.g, p.b); S.last = m.from + m.to; S.slide = true; S.n = ++serial; S.done = true; R.max = (R.max || 0) + 3; if (R.onPlay) R.onPlay(p, p.b, m.san, S.j); redraw(); return; }
    done(); if (s.k === 'calc') { S.ph = 'end'; S.sq = []; S.g = new Chess(s.fen); S.last = ''; S.ar = []; openWalk(S, s.fen, S.me, [calcFrame(s)]); return; } if (s.k === 'move') S.sq = []; redraw();
  }

  /* ---------- the board ---------- */
  const xy = (q, flip) => { const f = FILES.indexOf(q[0]), r = +q[1]; return flip ? [7.5 - f, r - .5] : [f + .5, 8.5 - r]; };
  function overlay(ar, sq, flip) {
    if (!ar.length && !sq.length) return '';
    const rings = sq.map(([q, k]) => { const [x, y] = xy(q, flip); return `<circle cx="${x}" cy="${y}" r=".44" fill="none" stroke="${RING[k] || k}" stroke-width=".09"/>`; }).join('');
    const used = [];
    const arrows = ar.filter(a => a[0] && a[1]).map(([a, b, k, n, fade]) => {
      const [x1, y1] = xy(a, flip), [x2, y2] = xy(b, flip), c = COL[k] || k, t = Math.atan2(y2 - y1, x2 - x1), h = d => `${x2 - .42 * Math.cos(t + d)},${y2 - .42 * Math.sin(t + d)}`, [mx, my] = [.42, .56, .28, .68, .14].map(z => [x1 + (x2 - x1) * z, y1 + (y2 - y1) * z]).find((p, i) => i === 4 || used.every(z => Math.hypot(z[0] - p[0], z[1] - p[1]) > .42)); if (n) used.push([mx, my]);
      return `<g opacity="${fade === 'trail' ? .42 : .88}"><line x1="${x1}" y1="${y1}" x2="${x2 - .25 * Math.cos(t)}" y2="${y2 - .25 * Math.sin(t)}" stroke="${c}" stroke-width=".13" stroke-linecap="round"${fade === 'off' ? ' stroke-dasharray=".22 .2"' : ''}/><polygon points="${x2},${y2} ${h(.5)} ${h(-.5)}" fill="${c}"/>${n ? `<circle cx="${mx}" cy="${my}" r=".2" fill="${c}" stroke="#fff" stroke-width=".04"/><text x="${mx}" y="${my + .09}" font-size=".26" font-weight="700" text-anchor="middle" fill="#fff">${n}</text>` : ''}</g>`; }).join('');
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
    return `<div class="bwrap"><div class="board tap ${o.still ? '' : 'acboard'}" role="grid" aria-label="Chess board" ${o.slide && o.last ? `data-mv="${o.last}" data-pos="ac${o.n}"` : ''}>${out}</div>${overlay(o.ar || [], o.sq || [], flip)}${o.promo ? `<div class="ppromo" role="dialog" aria-label="Promote to">${['q', 'r', 'b', 'n'].map(x => `<button class="pc ${c.turn()} p-${x.toUpperCase()}" data-ac="promo" data-v="${x}" aria-label="${G.NAME[x]}"></button>`).join('')}</div>` : ''}</div>${window.Calc ? `<div class="cmrow">${Calc.btn(c.fen(), flip)}</div>` : ''}`;
  }
  const sceneBoard = () => { if (walking(S)) return walkBoard(W); const s = S.s, blind = s.k === 'calc' && s.blind && !S.demo && !(S.done), c = S.demo || (blind ? new Chess(s.fen) : S.g); return boardHTML(c, S.me === 'b', { last: S.last, slide: S.slide, n: S.n, sel: S.sel, bad: S.bad, ok: S.ok, ar: S.ar, sq: S.sq, promo: S.promo, blind }); };

  /* ---------- the panel ---------- */
  const say = m => (m ? `<p class="tmsg ${m[0]}" role="status"><b>${esc(m[1])}</b> ${esc(m[2] || '')}</p>` : '');
  const men = (l, c) => (l.length ? l.map(t => Board.piece(c, t)).join('') : 'nothing');
  const options = (l, right, what) => `<div class="topts">${l.map((t, i) => `<button class="opt ${S.done && what === 'opt' && i === right ? 'right' : S.no.includes(i) ? 'wrong' : ''}" data-ac="${what}" data-v="${i}" ${S.done || S.no.includes(i) ? 'disabled' : ''}>${esc(t)}</button>`).join('')}</div>`;
  function ruleRows(rules) {
    return rules.length ? `<div class="acrules">${rules.map(([id, v, why]) => `<button data-ac="rule" data-v="${id}"><b>${esc(ruleName(id))}</b><small>${esc(cap(String(why)))}</small><em>${v == null ? '›' : (v > 0 ? '+' : '') + v}</em></button>`).join('')}</div>` : '';
  }
  const ruleName = id => { const r = DB.rules && DB.rules.r[id]; return r ? r.t : id; };
  function body() {
    const s = S.s, D = S.done, lv = level(); let h = s.limit ? clockHTML() : '';
    if (s.k === 'card') return `${s.html}${s.rule ? `<button class="btn ghost" data-ac="rule" data-v="${s.rule}">Lesson and more boards</button>` : ''}`;
    if (s.k === 'pick') h += options(s.o, s.a, 'opt');
    if (s.k === 'say') h += sayBody(s);
    if (s.k === 'tap' && !D && s.want.length > 1) h += `<p class="acnote">${lv === 'beginner' ? `Found ${S.ok.length} of ${s.want.length}.` : `Found ${S.ok.length}.`}</p>`;
    if (s.k === 'find') h += `<div class="acchips">${S.found.map(x => `<span>${esc(x)}</span>`).join('')}${!D ? (lv === 'beginner' ? '<i>?</i>'.repeat(Math.max(0, s.need - S.found.length)) : '<i>?</i>') : ''}</div>${D ? '' : `<p class="acnote">Tap the piece, then the square. The piece goes back: this is only a list.</p>${lv === 'beginner' ? '' : '<button class="btn ghost" data-ac="all">That is all of them</button>'}`}`;
    if (s.k === 'calc') { if (s.on && S.ph === 'line' && !S.done) h += `<p class="acnote">On my list because ${/^(it|his|he|next|the|Adam)/.test(s.on) ? '' : 'it is '}${esc(s.on.replace(/^the best/, 'it is the best'))}.</p>`; h += calcBody(s); }
    if (s.k === 'out') h += outBody();
    if (s.k === 'move' && !D) h += `<p class="acnote">${esc(s.how)}</p>`;
    if (s.k === 'play') h += D ? afterMove() : '<p class="acnote">No help now. Use what you found.</p>';
    if (lv === 'beginner' && !D && s.h && ['tap', 'pick'].includes(s.k) && !S.msg) h += `<details class="achint"><summary>Hint</summary>${esc(s.h)}</details>`;
    h += say(S.msg);
    if (D && s.w) h += `<p class="tmsg good"><b>Adam:</b> ${esc(s.w)}</p>`;
    if (D && s.answers && s.answers.length > 1) h += answersHTML(s.answers, s.id === 'his-best');
    if (D && s.table) h += `<table class="actab"><tr><th>My piece</th><th>Squares</th></tr>${s.table.map((r, i) => `<tr class="${i ? '' : 'me'}"><td>${esc(r[0])}</td><td>${r[1]}</td></tr>`).join('')}</table>`;
    if (D && s.walk && !walking(S)) h += '<button class="btn ghost wide" data-ac="qwalk">Show the line on the board</button>';
    if (D && s.rules) h += ruleRows(s.rules);
    if (D && /^find-|^safe-one/.test(s.id) && item().p && !(R.drill && !R.drill.deep)) h += `<details class="acmore" data-fold="list" ${fold.list ? 'open' : ''}><summary>How Adam makes his whole list</summary>${listHTML(item().p)}</details>`;
    return h;
  }
  /* his answers side by side: Adam counts each one and keeps the worst one for me */
  const answersHTML = (l, open) => `<details class="acmore" data-fold="ans" ${open || fold.ans ? 'open' : ''}><summary>How Adam compared his answers</summary><table class="actab"><tr><th>His answer</th><th>What it does</th><th>I am</th></tr>${l.map((r, i) => `<tr class="${i ? '' : 'me'}"><td><button class="acsee" data-ac="answer" data-v="${i}">${esc(r[0])}</button></td><td>${esc(r[1])}</td><td>${esc(r[2])} ${esc(r[3])}</td></tr>`).join('')}</table><p class="acnote">The top one hurts me most, so Adam counts with it. Tap an answer to see it on the board.</p></details>`;
  const fourHTML = s => { const [c, k, m, v] = s.ask4, row = (n, q, a) => `<li><b>${q}</b> ${level() === 'beginner' ? a : ''}</li>`;
    return `<details class="acmore" data-fold="four" ${level() === 'beginner' && fold.four !== false || fold.four ? 'open' : ''}><summary>How to find his best answer</summary><ol class="acfour">${row(1, 'Can he give check?', c ? `Yes, ${c}.` : 'No.')}${row(2, 'What can he take? First the piece I just moved.', k ? `${plural(k, 'capture')}${m ? `, ${m} of them take${m === 1 ? 's' : ''} that piece` : ', none on that piece'}.` : 'Nothing.')}${row(3, 'Must he save an attacked man, or can he threaten something?', v ? 'He has a man to save.' : 'Nothing of his hangs.')}${row(4, 'Compare: which answer is worst for me?', 'Count with that one.')}</ol></details>`; };
  function calcBody(s) {
    const n = S.ph === 'end' || S.done ? s.line.length : S.demo && S.at != null && !S.demoEnd && S.nap ? S.at + 1 : S.ply, chips = s.line.slice(0, n).map((l, i) => `<span class="${i % 2 ? 'his' : ''}">${i % 2 ? '' : `${i / 2 + 1}. `}${esc(l[1])}</span>`).join('') + (S.ph === 'line' && !S.done ? `<span class="${n % 2 ? 'his' : ''}">?</span>` : '');
    const PH = [['line', s.ask > 2 ? `The line, ${s.ask / 2} moves deep` : 'His best answer'], ['gain', 'What changed hands'], ['word', 'One word']], at = S.done ? 3 : PH.findIndex(x => x[0] === S.ph);
    let h = `<div class="acph">${PH.map((x, i) => `<span class="${at > i ? 'ok' : at === i ? 'on' : ''}">${x[1]}</span>`).join('')}</div>${walking(S) ? '' : `<div class="acline">${chips}</div>`}`;
    if (S.nap && S.demo) return h + `<p><b>${S.at ? 'The line goes on until it is quiet.' : `I play ${esc(s.line[0][1])}.`}</b> ${S.at ? 'Watch the last moves.' : 'Watch the board: his answer comes next.'}</p>`;
    if (!S.done && S.ph === 'line') h += `<p><b>${n % 2 ? 'Now play for him: his best answer.' : 'Now my best move.'}</b> ${s.blind ? 'The pieces stay where they are. See the moves in your head, then tap from and to.' : ''}${level() === 'beginner' && n === 1 ? ' ' + esc(s.h) : ''}</p>${n === 1 && s.ask4 && level() !== 'expert' ? fourHTML(s) : ''}`;
    if (!S.done && S.ph === 'gain') h += `<p>Compare the start and the end of the line.</p>${options(s.opts, -1, 'gain')}`;
    if (S.ph === 'word' || S.done) { const o = S.me === 'w' ? 'b' : 'w'; h += `<div class="acswap"><div>I take<span>${men(s.get, o)}</span></div><div>He takes<span>${men(s.give, S.me)}</span></div></div>`; }
    if (!S.done && S.ph === 'word') h += `<p>Judge my whole position after this line in one word.</p><div class="topts acw">${G.WORDS.map((w, i) => `<button class="opt ${S.no.includes(i) ? 'wrong' : ''}" data-ac="word" data-v="${i}" ${S.no.includes(i) ? 'disabled' : ''}>${w}</button>`).join('')}</div>`;
    if (S.done) h += `<p>My position is <b>${s.word}</b>.</p><div class="acrow"><span class="acstamp ${s.keep ? 'k' : ''}">${s.keep ? 'Keep it' : 'Reject'}</span>${walking(S) ? '' : '<button class="btn ghost" data-ac="replay">Show the line on the board</button>'}</div>`;
    return h;
  }
  /* after the move: Adam's move, why, his rules and his numbers */
  function thoughts(p) {
    const a = p.cands.find(c => c.u === p.b), sum = a && a.sum[2] != null ? `<div class="acsum"><span>${a.c}<small>calculation</small></span>${a.sum[0] ? `<span>${a.sum[0] > 0 ? '+' : ''}${a.sum[0]}<small>rules</small></span>` : ''}${a.sum[1] ? `<span>${a.sum[1] > 0 ? '+' : ''}${a.sum[1]}<small>judgment</small></span>` : ''}</div>` : '';
    const look = p.look && p.look.moves.length > 1 ? (() => { const v = p.look.moves.slice(0, 4), lo = Math.min(...v.map(x => x[1])) - 15, hi = Math.max(...v.map(x => x[1])); return `<h4>Second look at the quiet moves</h4><div class="acbars">${v.map(([m, x]) => `<div><span>${esc(m)}</span><u><i style="width:${Math.round(100 * (x - lo) / (hi - lo || 1))}%"></i></u><span>${(x / 100).toFixed(2)}</span></div>`).join('')}</div>`; })() : '';
    const list = p.cands.filter(c => c.c != null && G.isOn(c)).sort((x, y) => (y.u === p.b) - (x.u === p.b) || !!x.o - !!y.o || y.c - x.c).slice(0, 8);
    const q = play(new Chess(p.f), p.b), thr = a && a.k === 'threat', quiet = G.isQuiet(q) ? `<p class="acnote"><b>${esc(p.s)} is a quiet move.</b> No check, no capture. ${thr ? 'It makes a threat that he must answer.' : 'It improves my position.'}</p>` : '';
    return `<p class="aclabel"><b>${esc(p.label)}.</b> ${esc(G.LABEL[p.label] || '')}</p>${quiet}
      ${ruleRows(a ? a.r.filter(x => x[1] > 0) : []) || '<p class="acnote">No special rule speaks for it: the calculation decides.</p>'}
      ${walking(S || V) ? '' : '<button class="btn ghost wide" data-ac="walk">Show Adam’s calculation on the board</button>'}
      <details class="acmore" data-fold="num" ${fold.num ? 'open' : ''}><summary>Adam’s numbers and the other moves</summary>${sum}${look}<table class="actab"><tr><th>Move</th><th>His best answer</th><th>Result</th></tr>${list.map(c => `<tr class="${c.u === p.b ? 'me' : ''}"><td><button class="acsee" data-ac="walk" data-v="${c.u}">${esc(c.s)}</button></td><td>${esc(answerSan(p, c))}</td><td>${Math.abs(c.c) > 20000 ? (c.c > 0 ? 'mate' : 'gets mated') : G.wordOf(c.c)}${c.o ? ', rejected' : ''}</td></tr>`).join('')}</table>${p.why.length ? `<p class="acnote">Adam’s own note: ${esc(p.why[0].replace(/\s*\([UM]\d+[^)]*\)/g, ''))}</p>` : ''}</details>${listFold(p)}${allSteps(p)}`;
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
    const next = S.demoEnd ? '<button class="btn main" data-ac="try">Try again</button>' : S.done && !choose ? `<button class="btn main" data-ac="next" ${S.demo ? 'disabled' : ''}>${R.nextText ? R.nextText() : at === total ? 'Finish' : 'Next'}</button>` : !S.done ? `<button class="btn ghost" data-ac="show" ${busy || S.demo ? 'disabled' : ''}>${R.exam ? 'I do not know' : 'Show me'}</button>` : '';
    main.innerHTML = page(R.title, R.back, `${rail}<div class="acgrid"><div class="acleft">${sceneBoard()}<p class="acturn"><span>I am ${sideName(S.me)}</span><span>${it.head ? esc(it.head) : ''}</span></p></div>
      <section class="card acpanel" aria-live="polite"><p class="actop"><span>${R.exam ? esc(S.done ? it.where : R.kind === 'test' ? 'Small test' : 'Final exam') : s.step ? `${s.step}: ${esc(G.ASKS[s.step] || '')}` : esc(s.top || '')}</span><span>${R.kind === 'out' && s.k === 'out' ? `Move ${R.o.n + 1}` : R.kind === 'game' || R.kind === 'guess' ? `${R.n + 1} / ${it.sc.length}` : R.count != null && s.k !== 'card' && R.kind !== 'endless' ? `No. ${R.count + 1}` : `${at} / ${total}`}</span></p><h3>${esc(s.t)}</h3>${busy ? `<p class="acbusy">${esc(busy)}…</p>` : ''}${walking(S) ? walkHTML(W) : ''}${body()}${it.p && s.step && s.fen === it.p.f ? stepBox(it, s) : ''}<div class="tnav acnav">${next}</div>${R.foot ? R.foot() : ''}</section></div>`, 'acrun');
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
    ['cand', 'Which moves do I calculate?', 'How the list of candidate moves is made: what goes on it, what stays out, and why.'], ['clash', 'When rules disagree', 'Two good ideas, one move. Which one wins?'], ['calc', 'Calculate like Adam', 'One, two and three moves deep, then in your head.'], ['quiet', 'Quiet moves', 'No check, no capture, and still the best move. What they are and how to find them.'], ['games', 'Whole games', 'Guess every move of a grandmaster game with Adam beside you.'], ['test', 'Final test', 'New positions, no help.']];
  const lessonsOf = part => (part === 'rules' ? DB.rules.lessons.map(l => ({ id: l.id, t: l.t, n: l.r.length + ' rules' })) : part === 'games' ? DB.games.map(g => ({ id: g.id, t: `${g.w} – ${g.b}`, n: `${g.y} · you are ${sideName(g.me)}` })) : DB.course.lessons.filter(l => l.part === part));
  const order = () => PARTS.flatMap(p => lessonsOf(p[0]).map(l => l.id));
  const packOf = i => { const p = DB.course.packs[i]; return p; };
  const withFen = (l, p) => l.map(s => Object.assign({}, s, { fen: p.f }));
  const card = (t, html, o = {}) => Object.assign({ k: 'card', t, html, fen: START_FEN, id: 'card' }, o);

  const tipList = l => `<ul class="acul">${l.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  /* the shortcuts of a lesson: one page before its questions */
  const tipPage = (id, t, fen) => { const l = X.tips.LESSONS[id]; return l ? [{ sc: [card('Shortcuts for speed', tipList(l), { top: t, fen: fen || START_FEN })] }] : []; };
  function lessonItems(id) {
    const lv = level(), rl = DB.rules.lessons.find(l => l.id === id);
    if (rl) return tipPage(id, rl.t).concat(rl.r.flatMap(r => { const x = DB.rules.r[r], ex = x.ex; return [{ sc: [ruleCard(r)] }, ...spread(ex, lv === 'beginner' ? 2 : 3).map(e => ({ sc: [ruleScene(r, e)] }))]; }));
    const L = DB.course.lessons.find(l => l.id === id); if (!L) return null;
    const intro = (L.intro || []).map(c => ({ sc: [card(c[0], rich(c[1]), { top: L.t, fen: c[2] || (L.items.length ? packOf(L.items[0]).f : START_FEN) })] }));
    if (L.step || L.id === 'b1' || EXAMPLE[L.kind]) shown(L, intro);
    const tips = tipPage(id, L.t, L.items.length && L.kind !== 'quiet' ? packOf(L.items[0]).f : '');
    if (L.kind === 'quiet') return intro.map((x, i) => quietCard(L, x, i)).concat(tips, quietItems(L));
    intro.push(...tips);
    if (L.kind === 'list') return intro.concat(listItems(L));
    if (L.kind === 'centre') return intro.concat(centreItems(L));
    if (L.kind === 'look') return intro.concat(...L.items.map((i, n) => lookItems(packOf(i), n)));
    const items = L.items.map(i => {
      const p = packOf(i); let sc;
      if (L.kind === 'clash') sc = [clashScene(p)].filter(Boolean);
      else if (L.kind === 'answer') { const gap = c => { const v = G.answers(p, c).counted.map(x => x.v); return v.length > 2 && Math.abs(v[0]) < 900 ? v[1] - v[0] : 0; }, list = G.pickCands(p, 6).filter(c => gap(c) >= 60 && G.answerScenes(p, c).length === 3).sort((a, b) => gap(b) - gap(a)); sc = list.length ? G.answerScenes(p, list[0]) : []; return { p: null, sc }; }
      else {
        const all = G.scenes(p, { level: L.blind ? 'expert' : lv, pace: L.pace || 'full', depth: L.depth });
        if (L.kind === 'better') sc = all.filter(s => ['worst', 'rule', 'play'].includes(s.id)); else sc = L.step ? all.filter(s => s.s === L.step - 1 && (L.step < 6 || s.k === 'play' || s.k === 'calc')).sort((a, b) => b.v - a.v).slice(0, L.max || 2).sort((a, b) => a.s - b.s || (a.k === 'play') - (b.k === 'play')) : L.kind === 'calc' ? all.filter(s => s.k === 'calc' && s.ask >= L.depth * 2).slice(0, 2) : all;
        if (L.kind === 'calc') sc = sc.map(s => Object.assign(s, { blind: !!L.blind }));
      }
      return { p, sc: withFen(sc, p) };
    }).filter(x => x.sc.length);
    return intro.concat(items);
  }
  const spread = (l, n) => l.slice(0, n);
  /* every explanation is shown on a real board: a board that this lesson does not ask about */
  const EXAMPLE = {
    clash: p => { const s = clashScene(p); return s && { text: s.w, ar: s.ar, sq: s.sq }; },
    list: (p, L) => { const s = L.ask === 'show' || L.ask === 'whole' ? null : G.listScenes(p, L.ask)[0], C = G.candList(p); return s ? { text: s.w, ar: s.ar, sq: s.sq } : { text: `${C.all.length} legal moves, ${C.on.length} on the list: ${C.on.map(x => x.s).join(', ')}.`, ar: listArrows(C.on) }; },
    calc: (p, L) => { const s = G.scenes(p, { level: 'beginner', depth: L.depth }).find(x => x.k === 'calc' && x.ask >= L.depth * 2); return s && { text: `${s.san}, calculated ${plural(L.depth, 'move')} deep.`, line: s }; },
    answer: p => { const c = G.pickCands(p, 6).find(c => G.answerScenes(p, c).length === 3), s = c && G.answerScenes(p, c)[2]; return s && { text: `I played ${c.s}. ${s.w}`, fen: s.fen, last: s.last, ar: s.ar }; },
  };
  function shown(L, intro) {
    if (L.step || L.id === 'b1') {                            // the questions of the step, one by one
      const p = L.items.map(packOf).find(x => x.ph !== 'endgame') || packOf(L.items[0]), o = { fen: p.f, side: p.f.split(' ')[1] }, all = G.stepQs(p), want = L.step ? [all[L.step - 1]] : all;
      const show = want.flatMap(x => x.qs).filter(q => q.sq.length || q.ar.length);
      intro.forEach((x, i) => { const q = show[i % show.length], c = x.sc[0]; Object.assign(c, o); if (q) { c.sq = q.sq; c.ar = q.ar; c.html += `<p class="acon"><b>On the board:</b> ${esc(q.q)} ${esc(q.a)}</p>`; } });
      want.forEach((x, k) => { const n = L.step ? L.step - 1 : k; intro.push({ p, sc: [card(`${x.step}: ${plural(x.qs.length, 'question')}`, `<p class="acnote">${esc(G.ASKS[x.step] || '')} Tap a question to see its answer on the board.</p>${stepList(p, x.step)}`, Object.assign({ id: 'qs' + n, top: L.t }, o))] });
        if (L.step) x.qs.forEach((q, i) => intro.push({ sc: [card(q.q, `<p>${esc(q.a)}</p>`, Object.assign({ id: 'q' + i, top: `${x.step}, question ${i + 1} of ${x.qs.length}`, sq: q.sq, ar: q.ar }, o))] })); });
      return;
    }
    const own = L.items.map(packOf), f = EXAMPLE[L.kind], ex = []; for (const p of DB.course.packs) { if (ex.length >= intro.length) break; if (own.includes(p)) continue; const e = f(p, L); if (e && e.text) ex.push([p, e]); }
    intro.forEach((x, i) => { const [p, e] = ex[i] || []; if (!p) return; const c = x.sc[0]; Object.assign(c, { fen: e.fen || p.f, side: p.f.split(' ')[1], ar: e.ar || [], sq: e.sq || [], last: e.last || '', line: e.line }); c.html += `<p class="acon"><b>On the board:</b> ${esc(e.text)}</p>`; });
  }
  /* a look at the whole board: one card for each of the seven looks, or the questions and then all looks together */
  const lookHTML = l => `<div class="aclook">${l.map(x => `<div><b>${esc(x.t)}</b><p>${esc(x.here)}</p><p class="acso">So: ${esc(x.so)}</p></div>`).join('')}</div>`;
  function lookItems(p, n) {
    const l = G.reading(p), side = p.f.split(' ')[1], o = { top: 'Read: what kind of position is it?', fen: p.f, side };
    if (!n) return l.map((x, i) => ({ sc: [card(i < 7 ? `${i + 1}. ${x.t}` : x.t, `<p class="acnote">${esc(x.how)}</p><p>${esc(x.here)}</p><p class="acso">So: ${esc(x.so)}</p>`, Object.assign({ sq: x.sq }, o))] }));
    const sc = withFen(G.scenes(p, { level: level() }).filter(s => s.step === 'Read' || s.id === 'worst'), p);
    return [{ p, sc: sc.concat([card('The whole board, read by Adam', lookHTML(l), o)]) }];
  }
  /* the list of candidate moves: one board group by group, or the questions about it */
  const listArrows = l => l.map(x => [x.from, x.to, x.k === 'key' || x.k === 'out' ? 'safe' : x.k]);
  const listRow = (x, on) => `<li>${on ? `<button class="acsee" data-ac="walk" data-v="${x.u}">${esc(x.s)}</button>` : `<b>${esc(x.s)}</b>`}: ${esc(x.why)}</li>`;
  function listHTML(p, tap) {                                 // all groups of one board
    const L = G.candList(p); return `<p class="acnote">${plural(L.all.length, 'legal move')}. ${L.on.length} on the list.</p>${G.GROUPS.map(([k, n]) => { const l = L.group(k), few = l.slice(0, k === 'out' ? 4 : 12); return `<div class="aclist ${k}"><b>${n}: ${l.length || 'none'}</b>${l.length ? `<ul>${few.map(x => listRow(x, tap && x.c)).join('')}</ul>${l.length > few.length ? `<p class="acnote">And ${l.length - few.length} more.</p>` : ''}` : ''}</div>`; }).join('')}`;
  }
  const listFold = p => `<details class="acmore" data-fold="list" ${fold.list ? 'open' : ''}><summary>How Adam chose the moves to calculate</summary>${listHTML(p, true)}</details>`;
  function listCards(p) {
    const L = G.candList(p), o = { top: 'My list of moves', fen: p.f, side: p.f.split(' ')[1] };
    return [card(`${plural(L.all.length, 'legal move')}. Which ones do I calculate?`, `<p>I cannot calculate ${L.all.length} moves. So I ask six questions, always in the same order. Each move goes into the first group that fits.</p>`, o),
      ...G.GROUPS.map(([k, n, ask, rule], i) => { const l = L.group(k), few = l.slice(0, 5); return card(`${i + 1}. ${n}`, `<p><b>${esc(ask)}</b></p>${l.length ? `<ul class="acul">${few.map(x => listRow(x)).join('')}</ul>${l.length > 5 ? `<p class="acnote">And ${l.length - 5} more.</p>` : ''}` : '<p>None on this board. I go to the next question.</p>'}<p class="acso">${esc(rule)}</p>`, Object.assign({ ar: k === 'out' ? listArrows(few).map(a => [a[0], a[1], '#777', 0, 'off']) : listArrows(l), sq: few.length < 3 ? few.flatMap(x => x.sq) : [] }, o)); }),
      card(`My list: ${L.on.length} of ${L.all.length} moves`, `<p>${L.on.map(x => `<b>${esc(x.s)}</b>`).join(', ')}.</p><p>Now I calculate only these. For each one I look for his best answer. The bad ones go out, the best one stays.</p>`, Object.assign({ ar: listArrows(L.on) }, o)),
      card('The second look', `<p>The list was quick. So before I play, I look once more at every move, the quiet ones too. If one of them is clearly better, I play that one.</p><p>${p.look && p.look.changed ? `Here that happened: <b>${esc(p.s)}</b> came from the second look.` : `Here nothing better came up. I play <b>${esc(p.s)}</b>.`}</p>${p.look ? `<p class="acnote">Best in the second look: ${esc(p.look.moves.map(x => x[0]).join(', '))}.</p>` : ''}`, Object.assign({ ar: [[p.b.slice(0, 2), p.b.slice(2, 4), 'mine']] }, o))].map(c => ({ sc: [c] }));
  }
  function listItems(L) {
    return L.items.map(packOf).flatMap((p, i) => {
      if (L.ask === 'show') return i ? [{ p, sc: withFen(G.scenes(p, { level: level() }).filter(s => /^find-|^safe-one/.test(s.id)), p).concat([card('The whole list', listHTML(p), { top: 'My list of moves', fen: p.f, side: p.f.split(' ')[1], ar: listArrows(G.candList(p).on) })]) }] : listCards(p);
      if (L.ask === 'whole') return [{ p, sc: withFen(G.scenes(p, { level: level() }).filter(s => /^find-|^safe-one|^play/.test(s.id)), p) }];
      return [{ p: null, sc: G.listScenes(p, L.ask) }];
    }).filter(x => x.sc.length);
  }
  function centreItems(L) {
    const l = L.items.map(packOf), kinds = Object.keys(G.CENTRE).filter(k => l.some(p => p.centre === k)), marks = p => G.reading(p).find(x => x.id === 'centre');
    const cards = kinds.map(k => { const p = l.find(p => p.centre === k), C = G.CENTRE[k], r = marks(p); return { sc: [card(`${C[0]} centre`, `<p>${esc(C[1])}</p><p>${esc(r.here)}</p><p class="acso">What to do: ${esc(C[2])}</p>`, { top: 'The five kinds of centre', fen: p.f, side: p.f.split(' ')[1], sq: r.sq })] }; });
    const rest = G.shuffle(l.filter((p, i) => l.findIndex(q => q.centre === p.centre) !== i), 'centre');
    return cards.concat(rest.map(p => {
      const s = G.scenes(p, { level: level() }).find(s => s.id === 'centre'), C = G.CENTRE[p.centre], o = G.shuffle([C[2], ...G.shuffle(kinds.filter(k => k !== p.centre), p.f).slice(0, 2).map(k => G.CENTRE[k][2])], p.f + 'x');
      return { p, sc: withFen([s, { id: 'centre-plan', k: 'pick', s: s.s, step: 'Read', t: `The centre is ${C[0].toLowerCase()}. What do I do with that?`, o, a: o.indexOf(C[2]), w: C[2], h: C[1] }], p) };
    }));
  }
  /* quiet moves: a lesson has more boards than one visit shows, the next visit goes on with the next ones */
  function quietList(L) {
    const at = (st().turn || {})[L.id] || 0, idx = {}, out = [];
    for (let i = 0; out.length < L.want; i++) { const k = L.sets[i % L.sets.length], l = DB.quiet[k], n = Math.ceil(L.want / L.sets.length); idx[k] = idx[k] || 0; const off = L.ask === 'full' ? 9 : L.ask === 'name' ? 3 : L.ask === 'choose' ? 20 : 0; out.push([k, l[(off + at * n * L.sets.filter(x => x === k).length + idx[k]++) % l.length]]); }
    return L.ask === 'choose' ? G.shuffle(out, 'c' + at) : out;
  }
  function quietItems(L) {
    return quietList(L).map(([k, e], i) => ({ p: null, sc: L.ask === 'name' ? [(i < 5 && G.quietNames(k, e)) || G.quietDoes(k, e) || G.quietNames(k, e)].filter(Boolean) : L.ask === 'choose' ? G.forceScene(k === 'force' ? e : Object.assign({}, e, { k: '' })).concat(k === 'force' ? forced(e) : G.quietScenes(k, e, { plain: 1, short: 1 })) : G.quietScenes(k, e, { full: L.ask === 'full' }) })).filter(x => x.sc.length);
  }
  /* a quiet move on the board: what it threatens, then the whole line */
  function quietFrames(s) {
    const x = s.walk, F = [], me = S.me; if (x.thr) { const g = new Chess(s.fen); play(g, x.line[0][0]); F.push({ g: 1, t: `What ${x.line[0][1]} threatens`, fen: g.fen(), items: [`I played ${x.line[0][1]}. It is his turn.`, `If he does nothing, I play ${x.thr[1]}.`], line: [], ar: [[x.thr[0].slice(0, 2), x.thr[0].slice(2, 4), 'threat']] }); }
    F.push({ g: 2, t: x.t || 'The whole line', items: tell(s.fen, x.line, me), after: [x.after || swapText(s.fen, x.line)], line: x.line, kind: x.kind || 'safe' }); return F;
  }
  const forced = e => [{ id: 'q-win', k: 'move', s: 0, step: '', top: 'Quiet moves', fen: e.f, last: e.last.slice(0, 4), quiet: 'force', t: 'Play it.', how: 'This time force wins.', acc: [e.u], h: e.k === 'check' ? 'It is a check.' : 'It is a capture.', w: `${e.line.map(x => x[1]).join(' ')}. Force works here, so there is no need for a quiet move.`, walk: { line: e.line, kind: e.k }, ar: [[e.u.slice(0, 2), e.u.slice(2, 4), e.k]] }];
  function quietCard(L, x, i) {                               // every page of the introduction shows a real board with its quiet move
    const k = L.sets[i % L.sets.length], l = DB.quiet[k === 'force' ? 'mate' : k], e = l[l.length - 1 - i], c = x.sc[0]; Object.assign(c, { fen: e.f, side: e.f.split(' ')[1], ar: [[e.u.slice(0, 2), e.u.slice(2, 4), 'mine']] }); c.html += `<p class="acnote">On the board: ${esc(e.s)}, a quiet move. ${esc(G.QUIET[k === 'force' ? 'mate' : k][0])}.</p>`; return x;
  }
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
    if ((DB.course.lessons.find(l => l.id === id) || {}).kind === 'quiet') { T.turn = T.turn || {}; T.turn[id] = (T.turn[id] || 0) + 1; } if (id === 't1') T.test = Math.max(T.test || 0, pct()); save(); if (!was) Progress.addXP(10);
  }
  const lesOK = id => { const x = st().les[id]; return !!x && (x[1] < 5 || x[0] >= .7 * x[1]); };      // under 70% the lesson comes once more
  const pct = () => Math.round(100 * (R.right + (R.pts || 0)) / Math.max(1, R.asked + (R.max || 0)));
  function openLesson(id) {
    const g = DB.games.find(x => x.id === id); if (g) return openGuess(g);
    const items = lessonItems(id); if (!items) { location.hash = '#' + START; return; }
    const L = DB.rules.lessons.find(l => l.id === id) || DB.course.lessons.find(l => l.id === id), seq = order(), nx = seq[seq.indexOf(id) + 1];
    begin({ route: 'l/' + id, title: L.t, back: START, items, kind: 'lesson', id, after: nx ? [`${START}/l/${nx}`, 'Next lesson'] : null, onEnd: () => { if (id === 't1') { R.done = pct() >= 70 ? 'Test passed' : 'Not passed yet'; R.note = `${pct()}%. You need 70%.`; } lessonDone(id); if (!lesOK(id)) { R.after = null; if (id !== 't1') { R.done = 'Almost there'; R.note = `${pct()}% right. From 70% on the lesson is done.`; } } } });
  }

  /* ---------- today's practice: 10 questions on the weakest step ---------- */
  async function openDaily() {
    const T = st(), w = weakest(), step = w ? w[0] : 'Guard', lv = level(), day = dayNo(), old = T.miss.filter(s => s.step === step).slice(0, 5), back = dueSkills().slice(0, 6);
    R = { route: 'daily', kind: 'daily', title: 'Today’s practice', back: START, items: [], i: 0, n: -1, end: false, run: ++serial, turn: openDaily }; S = null; err = ''; const run = R, again = [];
    if (back.length) {
      busy = 'The practice is made'; redraw(); await Promise.all([load('more'), loadThemes(back.map(drillOf))]).catch(() => {}); if (R !== run) return; busy = '';
      for (const id of back) { let s = null; try { s = skillScene(drillOf(id)); } catch (e) { /* no board on this device */ } if (s) again.push({ p: null, sk: id, sc: [Object.assign(s, { top: `Look again: ${drillOf(id).t}` })] }); }
    }
    // one question from each position, position after position, only until there are enough: making them for the whole course took seconds
    const seed = day + step + (T.day && T.day.d === day ? T.day.n : 0), need = Math.max(0, 10 - again.length - old.length), turns = G.shuffle(DB.course.packs, seed);
    const from = (n, ask, not) => { const out = []; for (const p of turns) { if (out.length >= n) break; const l = ask(p).filter(s => !not(p, s)); if (l.length) out.push(Object.assign(G.shuffle(l, seed + p.f)[0], { fen: p.f })); } return out; };
    const fresh = from(need, p => G.scenes(p, { level: lv, pace: 'full' }).filter(s => s.step === step && s.k !== 'play' && s.v >= 1), (p, s) => old.some(o => o.fen === p.f && o.id === s.id));
    const sc = old.concat(fresh).slice(0, 10 - again.length), rest = 10 - again.length - sc.length;
    if (rest > 0) sc.push(...from(rest, p => withFen(G.scenes(p, { level: lv }).filter(s => ['tap', 'find'].includes(s.k)), p), (p, s) => sc.some(o => o.fen === p.f && o.id === s.id)));
    begin({ route: 'daily', title: again.length ? `Today’s practice: ${plural(again.length, 'skill')} again, then ${step}` : `Today’s practice: ${step}`, back: START, kind: 'daily', items: again.concat(sc.map(s => ({ p: null, sc: [s] }))), done: 'Practice done for today',
      onFirst: ok => { const id = item().sk; if (id) { reviewed(id, ok); if (!skill(id).ok) R.lost = (R.lost || []).concat(id); save(); } },
      onEnd: () => { const t = T.day && T.day.d === day ? T.day : { d: day, n: 0, r: 0 }, left = dueSkills().length; T.day = { d: day, n: t.n + 1, r: R.right }; save(); if (t.n === 0) Progress.addXP(10); if (R.lost) { R.after = [`${START}/b/${R.lost[0]}`, `Train again: ${drillOf(R.lost[0]).t}`]; R.note = `${plural(R.lost.length, 'skill')} to train again.`; } else if (left) R.note = `${plural(left, 'more skill')} to look at again today.`; } }); redraw();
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
    { id: 'adam4', ic: '🎓', name: 'Adam 4.0', tag: 'Course method only', unit: 'Level', v: [1, 2, 3, 4, 5], d: 1, o: (v, g) => ({ level: v, moves: g.moves.slice(), fens: g.fens.slice(0, -1) }) },
    { id: 'fhk', ic: '🚀', name: 'FHK', tag: 'Our own engine, strong', unit: 'Level', v: [1, 2, 3, 4, 5], d: 5, o: (v, g) => ({ level: v, fens: g.fens.slice(0, -1), moveOnly: true }) },
    { id: 'horizon', ic: '🌅', name: 'Horizon', tag: 'Our own engine, light', unit: 'Level', v: [1, 2, 3, 4, 5], d: 2, o: (v, g) => ({ level: v, fens: g.fens.slice(0, -1), moveOnly: true }) },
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
      board: () => { const x = position(g.m.slice(0, R.ply)); return boardHTML(x.c, g.me === 'b', { last: x.last ? x.last.from + x.last.to : '', slide: true, n: g.id + R.ply, still: 1 }); }, foot: () => `<details class="acmore" data-fold="how" ${fold.how ? 'open' : ''}><summary>Shortcuts for speed</summary>${tipList(X.tips.GAMES)}</details><p class="acmoves">${movesText(g.m.slice(0, R.ply))}</p>` };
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
    main.innerHTML = page(`${v.white} – ${v.black}`, START + '/mine', `<div class="acgrid"><div class="acleft">${walking(V) ? walkBoard(W, 1) : boardHTML(c, flip, { last: last ? last.from + last.to : '', slide: v.fwd, n: `v${v.n}-${v.ply}`, ar, still: 1 })}<div class="tnav"><button class="btn ghost" data-ac="prev" ${v.ply ? '' : 'disabled'}>‹ Back</button><button class="btn ghost" data-ac="flip">Turn board</button><button class="btn main" data-ac="fwd" ${end ? 'disabled' : ''}>Next ›</button></div></div>
      <section class="card acpanel" aria-live="polite">${v.stop ? `<p class="tmsg bad">I could read the game only up to “${esc(v.stop)}”.</p>` : ''}
      ${end ? `<h3>End of the game</h3><p>${esc(result(c) || 'No more moves.')}</p>` : p ? `<p class="actop"><span>${who}</span><span>Move ${Math.floor((v.ply + off) / 2) + 1}</span></p><h3>Adam plays ${esc(p.s)}</h3><p class="tmsg ${j.pts >= 2 ? 'good' : j.pts === 1 ? '' : 'bad'}"><b>${esc(head)}</b></p>${walking(V) ? walkHTML(W) : ''}${thoughts(p)}<button class="btn ghost wide" data-ac="train">Train this move step by step</button>` : err ? `<p class="tmsg bad">${esc(err)}</p>` : `<p class="acbusy">Adam looks at the position…</p>`}
      <div class="tmoves acgm">${chips}</div></section></div>`, 'acrun');
    const on = main.querySelector('.acgm .on'); if (on) { const b = on.parentElement; b.scrollTop = on.offsetTop - b.offsetTop - 40; }
  }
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
  /* ---------- the basics: a small skill, its shortcuts, and practice without end ---------- */
  const skill = id => { const T = st(); T.bas = T.bas || {}; return T.bas[id] || (T.bas[id] = { n: 0, r: 0, l: [] }); };
  const ready = id => !!(st().bas && st().bas[id] && st().bas[id].ok);
  const sec = ms => (ms / 1000).toFixed(1), median = l => { const a = l.slice().sort((x, y) => x - y); return a.length ? a[Math.floor(a.length / 2)] : 0; };
  const speedOf = id => median(((st().bas || {})[id] || { l: [] }).l.filter(x => x[0]).map(x => x[1]));
  const NEED = 18, OF = 20;                                     // ready: 18 of the last 20 right at the first try
  function skillState(d) { const k = (st().bas || {})[d.id], t = speedOf(d.id); return !k || !k.n ? 'New' : k.ok ? (k.due && k.due <= dayNo() ? 'Look again' : t && t <= d.goal * 1000 ? 'Ready and fast' : 'Ready') : `${k.l.filter(x => x[0]).length} of ${NEED}`; }
  /* a ready skill comes back after 1, 3, 7 and 21 days, like the rules: z.box 1-4, z.due the day. Right: one box up. Wrong: two down, and from the first boxes it has to be trained again */
  const AGAIN = [0, 1, 3, 7, 21], since = (z, id) => { if (z.ok && !z.due) { z.box = 1; z.due = dayNo() + 1 + [...id].reduce((a, c) => a + c.charCodeAt(0), 0) % 7; } return z; };
  const dueSkills = () => Object.entries(st().bas || {}).filter(([id, z]) => z.ok && drillOf(id) && since(z, id).due <= dayNo()).sort((a, b) => a[1].due - b[1].due).map(x => x[0]);
  function reviewed(id, ok) {                                    // the first answer on a skill on the day it comes back
    const z = skill(id); if (!z.ok || since(z, id).due > dayNo()) return; if (ok) z.box = Math.min(4, z.box + 1); else if (z.box < 3) { z.ok = 0; z.l = z.l.slice(-10); z.due = 0; return; } else z.box -= 2; z.due = dayNo() + AGAIN[z.box];
  }
  const nextSkill = (l = B.DRILLS.map(d => d.id)) => l.find(id => !ready(id));
  const drillOf = id => B.byId(id) || X.byId(id);
  const skillRows = l => l.map(d => `<a class="acles" href="#${START}/b/${d.id}"><i>${ready(d.id) ? '✓' : ''}</i><span>${esc(d.t)}${speedOf(d.id) ? `<small>${sec(speedOf(d.id))} s, goal ${d.goal} s</small>` : ''}</span><em>${skillState(d)}</em></a>`).join('');
  /* the plan for more speed: right first, then quick, then with a clock; the list shows the ready skills that are still too slow */
  function drawSpeed() {
    const all = B.DRILLS.concat(X.DRILLS), ok = all.filter(d => ready(d.id)), slow = ok.filter(d => speedOf(d.id) > d.goal * 1000).sort((a, b) => speedOf(b.id) / b.goal - speedOf(a.id) / a.goal), quick = ok.length - slow.length, nx = nextSkill() || nextSkill(X.DRILLS.map(d => d.id)), go = slow[0] ? slow[0].id : nx, d = go && drillOf(go), first = B.DRILLS.filter(q => ready(q.id)).length;
    const step = (i, t, text, n, h) => `<a class="acles" href="#${START}${h}"><i>${i}</i><span>${t}<small>${text}</small></span><em>${n}</em></a>`;
    main.innerHTML = page('Speed plan', START, `<section class="card achero"><h3>First right, then fast</h3><p>Speed comes from pictures that I know, not from hurry. Every practice has a goal in seconds.</p>${bar(quick, all.length)}<p class="acnote">${ok.length} of ${all.length} practices ready, ${quick} of them ready and fast.</p>${d ? `<a class="btn main wide" href="#${START}/b/${go}">${slow[0] ? 'Make it faster' : 'Next'}: ${esc(d.t)}</a>` : ''}</section>
      <section class="card acpart"><b>Four stages</b><div>${step(1, 'Right', `${NEED} of the last ${OF} answers right. The time does not matter yet.`, `${first}/${B.DRILLS.length}`, '/basics')}${step(2, 'Fast', 'The same practice again, until my normal time is under the goal.', `${quick}/${all.length}`, go ? '/b/' + go : '/basics')}${step(3, 'With a clock', 'Each question has a time limit.', '›', '/t/clock')}${step(4, 'In a game', 'All six steps in a whole game.', '›', '/game')}</div></section>
      <section class="card acpart"><b>My slowest practices</b><div>${slow.length ? skillRows(slow.slice(0, 6)) : `<p class="acnote">${ok.length ? 'Every ready practice is under its goal.' : 'Nothing here yet. Make the first practice ready, then its time shows up here.'}</p>`}</div></section>
      <section class="card"><b>My day: 20 minutes</b><ul class="acul">${X.tips.WEEK.map(([t, x]) => `<li><b>${esc(t)}:</b> ${esc(x)}</li>`).join('')}</ul></section>
      <section class="card"><b>Eight habits that save time</b><ol class="acul">${X.tips.HABITS.map(([t, x]) => `<li><b>${esc(t)}.</b> ${esc(x)}</li>`).join('')}</ol></section>`);
  }
  function drawBasics() {
    const n = B.DRILLS.filter(d => ready(d.id)).length, nx = nextSkill();
    main.innerHTML = page('Basics first', START, `<section class="card achero"><h3>One small skill at a time</h3><p>Behind every question of the six steps is a small skill. When the skill is easy, the lesson is easy.</p>${bar(n, B.DRILLS.length)}<p class="acnote">${n} of ${B.DRILLS.length} ready. A skill is ready when ${NEED} of your last ${OF} answers are right at the first try. The boards never end.</p>${nx ? `<a class="btn main wide" href="#${START}/b/${nx}">${n ? 'Next' : 'Start'}: ${esc(B.byId(nx).t)}</a>` : ''}<a class="btn ghost wide" href="#${START}/b/mix">Mix all skills</a></section>
      ${B.STEPS.map(([t, q], i) => { const l = B.DRILLS.filter(d => d.step === i); return `<section class="card acpart"><b>${i + 1}. ${t}: ${esc(q)}</b><div>${skillRows(l)}</div></section>`; }).join('')}<section class="card acpart"><b>All of them together</b><div>${testRow('basics')}</div></section>`, 'achome');
  }
  /* a lesson asks for its basics first */
  const lessonNeeds = id => { const r = DB.rules.lessons.find(l => l.id === id); return B.needs(id, r && r.phase); };
  const gate = id => { const T = st(); return !T.les[id] && !(T.skip && (T.skip[id] || T.skip.all)) && order().includes(id) && lessonNeeds(id).some(x => !ready(x)); };
  function drawGate(id) {
    const L = PARTS.flatMap(p => lessonsOf(p[0])).find(l => l.id === id), l = lessonNeeds(id), nx = nextSkill(l);
    main.innerHTML = page(L.t, START, `<section class="card achero"><h3>First these basics</h3><p>This lesson uses ${plural(l.length, 'small skill')}. Train them first, then the lesson is quick and easy.</p>${bar(l.filter(ready).length, l.length)}<a class="btn main wide" href="#${START}/b/${nx}">Train: ${esc(B.byId(nx).t)}</a></section><section class="card acpart"><b>Needed for this lesson</b><div>${skillRows(l.map(B.byId))}</div></section><button class="btn ghost wide" data-ac="anyway" data-v="${id}">Start the lesson anyway</button>`, 'achome');
  }
  const howHTML = d => `<p><b>How to look</b></p><ol class="acul">${d.how.map(x => `<li>${esc(x)}</li>`).join('')}</ol><p><b>Shortcuts</b></p><ul class="acul">${d.fast.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const packOrder = id => G.shuffle(DB.course.packs.map((p, i) => i), id + Math.random());
  function drillCards(d) {                                     // what it is, how to look, shortcuts: each page with a solved board
    const ex = []; if (d.src) for (let i = 0; i < 400 && ex.length < 3; i++) { const s = [].concat(X.own(d, source(d)) || [])[0]; if (s && !ex.some(e => e[1].key === s.key && s.key)) ex.push([null, s]); }
    if (!d.src || d.live) for (const i of packOrder(d.id)) { if (ex.length > 2) break; const p = DB.course.packs[i]; if (d.when && !d.when(new Chess(p.f))) continue; const s = [].concat(makeOf(d, p) || [])[0]; if (s) ex.push([p, s]); }
    return [['What it is', `<p>${esc(d.what)}</p>`], ['How to look', `<ol class="acul">${d.how.map(x => `<li>${esc(x)}</li>`).join('')}</ol>`], ['Shortcuts for speed', `<ul class="acul">${d.fast.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`]].map(([t, h], i) => {
      const [p, s] = ex[i % (ex.length || 1)] || []; if (!s) return { sc: [card(`${d.t}${/[?.!]$/.test(d.t) ? '' : ':'} ${/[?.!]$/.test(d.t) ? t : t.toLowerCase()}`, h, { top: topOf(d) })] };
      const line = s.k === 'calc' ? s : null, ans = s.k === 'pick' ? s.o[s.a] : s.k === 'tap' ? G.list(s.want) : s.k === 'find' ? G.list(s.m.slice(0, 6)) : s.k === 'move' ? play(new Chess(s.fen), s.acc[0]).san : '', extra = s.w && !s.w.startsWith(ans) ? ' ' + s.w : s.w ? ' ' + s.w.slice(ans.length).replace(/^[.: ]+/, '').replace(/^[a-z](?![1-8x])/, c => c.toUpperCase()) : '';
      return { p: p || null, sc: [card(t, `${h}<p class="acon"><b>On the board:</b> ${esc(s.t)}\n<b>${esc(ans)}</b>${ans && !/[.?!]$/.test(ans) ? '.' : ''}${esc(extra)}</p>`, { top: d.t, fen: s.fen, side: s.side, sq: s.sq || [], ar: s.ar || [], last: s.last || (p && p.last && s.fen === p.f ? p.last[0] + p.last[1] : ''), line })] };
    });
  }
  async function light(fen, moves, fens) {                     // the facts of a board without the long calculation
    const r = await Engines.bestMove('adam2', fen, { level: 1, method: 'course', trace: true, all: true, lane: 'coach', moves, fens }); return G.pack(fen, moves, r, fens[fens.length - 1]);
  }
  const liveSkill = run => { let d = run.pickSkill(); for (let i = 0; i < 60 && d.src && !d.live; i++) d = run.pickSkill(); return d; };      // a skill whose boards come from games
  async function drillBoard(run) {                             // one new question from a grandmaster game or from a game of Adam
    const mine = adamGames(), same = run.kinds.slice(-2);
    for (let t = 0; t < 400 && R === run; t++) {
      const d = liveSkill(run), x = mine.length && Math.random() < .3 ? any(mine) : await libraryGame(), l = plies(x).filter(i => !d.late || i > x.g.moves.length * .6), at = any(l); if (at == null) continue;
      const m = x.g.moves.slice(0, at), { c, fens } = position(m); if (c.game_over() || (d.when && !d.when(c))) continue;
      const p = await (d.deep ? adam : light)(c.fen(), m, fens.slice(0, -1)), s = makeOf(d, p); if (!s) continue;
      const k = kindOf(s); if (k && t < 14 && same.length > 1 && same.every(z => z === k)) continue;
      return { p, s, k, d, head: `${x.g.id === 'lib' ? 'Grandmaster game' : `${x.g.white} – ${x.g.black}`}, move ${Math.floor(at / 2) + 1}` };
    }
    return null;
  }
  function packBoard(run) {                                     // the boards of the course come at once, while the next ones are prepared
    const d = liveSkill(run), same = run.kinds.slice(-2); run.packs[d.id] = run.packs[d.id] || packOrder(d.id);
    for (let t = 0, l = run.packs[d.id]; l.length; t++) { const p = DB.course.packs[l.pop()]; if (d.when && !d.when(new Chess(p.f))) continue; const s = makeOf(d, p); if (!s) continue; const k = kindOf(s); if (k && t < 25 && same.length > 1 && same.every(z => z === k)) continue; return { p, s, k, d, head: 'Grandmaster game' }; }
    return null;
  }
  const makeOf = (d, p) => (d.topic ? X.make(d.id, p) : B.make(d.id, p)), kindOf = s => { const x = [].concat(s)[0]; return x.bk || (x.id && X.byId(x.id) ? '' : B.kind(x)); };
  /* where the boards of a tool come from: the puzzle pack of the Practice tab, and more.json */
  const LICH = {}, PACK = {}, SEEN = 400, stamp = k => G.hash(k).toString(36);
  /* the last 400 boards of a skill are not asked again: only a short mark of each one is saved */
  const seenOf = d => { const l = new Set(skill(d.id).seen || []); return { includes: k => l.has(stamp(k)) }; };
  const source = d => ({ lich: (d && PACK[d.id]) || LICH, more: DB.more, rules: DB.rules, seen: d ? seenOf(d) : [] });
  /* packs that belong to one skill (learn/adam/puz): 250 puzzles in a file, a new file after every 200 answers. more.packs = { skill: number of files } */
  const NOPACK = new Set();                                    // packs that did not come: the older puzzles are used, no second try on the same page
  const noPack = d => d.src === 'puz' && packsOf(d) > 0 && !PACK[d.id], packsOf = d => (DB.more && DB.more.packs && DB.more.packs[d.id]) || 0;
  async function loadPack(d) {
    const n = packsOf(d); if (!n) return; const at = Math.floor(skill(d.id).n / 200) % n; if (PACK[d.id] && PACK[d.id].at === at) return;
    const l = await fetch(`learn/adam/puz/${d.id}-${at}.json`).then(r => (r.ok ? r.json() : null)).catch(() => null); if (!l) { NOPACK.add(d.id); return; } NOPACK.delete(d.id); const o = {}; X.files(d).forEach(f => { o[f] = l; }); Object.defineProperty(o, 'at', { value: at }); PACK[d.id] = o;
  }
  const themesOf = l => [...new Set(l.flatMap(d => (d.src === 'puz' && !PACK[d.id] ? X.files(d) : [])))].filter(f => !LICH[f] && !f.startsWith('x-'));
  const loadThemes = async l => {                                // one missing file is no problem, no file at all is
    await load('more'); await Promise.all(l.filter(d => d.src === 'puz' && packsOf(d)).map(loadPack)); const want = themesOf(l), got = await Promise.all(want.map(f => fetch(`practice/lichess/${f}.json`).then(r => (r.ok ? r.json() : null)).catch(() => null))); if (want.length && !got.some(Boolean)) throw new Error('puzzles'); { const own = l.filter(d => noPack(d) && X.files(d).every(f => f.startsWith('x-'))); if (own.length && !l.some(d => PACK[d.id])) { own.forEach(d => NOPACK.delete(d.id)); throw new Error('puzzles'); } } want.forEach((f, i) => { LICH[f] = got[i] || []; });
  };
  function ownBoard(run, d, fresh) {                             // fresh: only a board that was not asked lately
    const same = run.kinds.slice(-2), src = source(d);
    for (let t = 0; t < (fresh ? 700 : 900); t++) {
      if (!fresh && t === 500) src.seen = []; const s = X.own(d, src); if (!s) continue; const k = kindOf(s); if (k && t < 60 && same.length > 1 && same.every(z => z === k)) continue;
      const key = [].concat(s)[0].key; if (key) { const z = skill(d.id); z.seen = [stamp(key)].concat(z.seen || []).slice(0, SEEN); } return { p: null, s, k, d, head: '' };
    }
    return null;
  }
  /* new boards while the player thinks (adam-live.js): positions of grandmaster games, every answer checked by Stockfish on this device */
  let spots = null; const shelf = new Map();
  async function gameFile(i) {
    if (!shelf.has(i)) { const j = await fetch(`study/data/moves/${String(i).padStart(2, '0')}.json`).then(r => { if (!r.ok) throw new Error('games'); return r.json(); }); if (shelf.size > 3) shelf.delete(shelf.keys().next().value); shelf.set(i, j); } return shelf.get(i);
  }
  const uciList = l => { const c = new Chess(), o = []; for (const w of l) { const m = c.move(w); if (!m) break; o.push(uciOf(m)); } return o; };
  const FEED = {
    ask: async (fen, depth) => { const r = await Engines.bestMove('stockfish', fen, { depth }), s = r.score || {}; if (!r.bestmove) throw new Error('no move'); return [r.bestmove, s.mate != null ? (s.mate > 0 ? 30000 - s.mate : -30000 - s.mate) : s.cp || 0, r.pv || []]; },
    game: async () => ({ moves: (await libraryGame()).g.moves }),
    spot: async key => {                                         // spots.json: (file * 1000 + game) * 200 + move
      if (!spots) spots = await fetch('learn/adam/spots.json').then(r => (r.ok ? r.json() : {})).catch(() => ({})); const l = spots[key]; if (!l || !l.length) return null;
      const pickAt = Array.from({ length: 12 }, () => any(l)), v = pickAt.find(q => shelf.has(Math.floor(q / 200000))) ?? pickAt[0], q = Math.floor(v / 200), x = (await gameFile(Math.floor(q / 1000)))[q % 1000]; return x ? { moves: uciList(x[3].split(' ').slice(0, v % 200)) } : null;
    } };
  const feedKeys = l => (window.AdamLive ? [...new Set(l.flatMap(AdamLive.keys))] : []);
  async function feed(run, keys) {
    if (run.feeding || !keys.length) return; run.feeding = true; run.made = run.made || 0;
    try {
      if (!await Engines.isCached('stockfish')) { if (sfAsked || R !== run) return; sfAsked = true; if (!await EngineUI.askDownload('stockfish')) { redraw(); return; } }
      let bad = 0; while (R === run && !run.end && bad < 5) {
        if (run.made - run.asked > 5 || document.hidden) { await wait(1500); continue; }
        try { if (await AdamLive.add(any(keys), DB.more, FEED)) { run.made++; if (run.wakeFeed) run.wakeFeed(); } bad = 0; } catch (e) { bad++; await wait(800); }
      }
    } catch (e) { /* the boards that are there stay */ } finally { run.feeding = false; if (run.wakeFeed) run.wakeFeed(); }
  }
  async function newBoard(run, d) {                               // all boards were asked lately: wait a moment for a new one
    let x = ownBoard(run, d, true); if (x || !run.feeding) return x; const end = Date.now() + 15000; S = null; busy = 'A new board is made for you'; redraw();
    while (!x && run.feeding && R === run && !run.end && Date.now() < end) { await Promise.race([new Promise(r => { run.wakeFeed = r; }), wait(end - Date.now())]); run.wakeFeed = null; x = ownBoard(run, d, true); } busy = ''; return x;
  }
  async function fill(run) {
    if (run.noLive || run.filling) return; run.filling = true;
    while (R === run && !run.end && run.queue.length < 4) { let x = null; try { x = await drillBoard(run); } catch (e) { run.off = true; } if (!x) break; run.queue.push(x); if (run.wake) run.wake(); }
    run.filling = false; if (run.wake) run.wake();
  }
  function openDrill(id, again) {
    const about = id.startsWith('mix-') && X.TOPICS.find(t => 'mix-' + t.id === id), mix = id === 'mix' || !!about, d = about ? { id, t: `${about.t}: mixed`, goal: 20, topic: about.id } : mix ? { id: 'mix', t: 'Mix all skills', goal: 12 } : drillOf(id), k = mix ? null : skill(id), pool = B.DRILLS.filter(x => ready(x.id)), many = about ? X.DRILLS.filter(x => x.topic === about.id) : pool.length > 2 ? pool : B.DRILLS.filter(x => !x.deep);
    const foot = () => { const now = R.drill || d, z = skill(now.id), l = z.l, ok = l.filter(x => x[0]).length, sp = speedOf(now.id);
      return `${now.how ? `<details class="acmore" data-fold="how" ${fold.how ? 'open' : ''}><summary>How to look, and shortcuts</summary>${howHTML(now)}</details>` : ''}<div class="acdots" aria-label="${ok} of the last ${l.length} right">${Array.from({ length: OF }, (_, i) => `<i class="${l[i] ? (l[i][0] ? 'y' : 'n') : ''}"></i>`).join('')}</div><p class="acnote">${mix ? `${esc(now.t)}. ` : ''}${z.ok ? 'Ready. Go on for speed.' : `${ok} right, you need ${NEED} of the last ${OF}.`} ${sp ? `Your time: ${sec(sp)} s. ` : ''}Goal: ${now.goal} s.</p><div class="acfoot"><button class="aclink" data-ac="auto" aria-pressed="${!!st().auto}">${st().auto ? 'Quick mode is on' : 'Quick mode: next board by itself'}</button>${R.keys && R.keys.length && sfAsked && !R.feeding ? '<button class="aclink" data-ac="feed">Make new boards without end (Stockfish, 2 MB)</button>' : ''}<button class="aclink" data-ac="enough">Stop here</button></div>`; };
    begin({ route: 'b/' + id, kind: 'drill', title: d.t, back: START + (d.topic ? '/t/' + d.topic : '/basics'), noLive: (mix ? many : [d]).every(x => x.src && !x.live), count: 0, kinds: [], packs: {}, queue: [], drill: mix ? null : d, items: mix || (k.s && !again) ? [{ sc: [card(d.t, mix ? `<p>Boards from all skills${about ? ' of this topic' : ''}, in any order. That is how a real game asks.</p>` : `<p>${esc(d.what)}</p>${howHTML(d)}`, { top: topOf(d) })] }] : drillCards(d),
      pickSkill: () => (mix ? any(many) : d), turn: drillTurn, foot, done: 'Good work', nextText: () => (S && S.s.k === 'card' && R.i + 1 >= R.items.length ? 'Start practice' : 'Next'),
      onFirst: (ok, ms) => { const z = skill(R.drill.id), was = z.ok; z.n++; reviewed(R.drill.id, ok); if (ok) z.r++; z.l = z.l.concat([[ok ? 1 : 0, Math.min(ms, 120000)]]).slice(-OF); if (!z.ok && z.l.filter(x => x[0]).length >= NEED) { z.ok = 1; z.box = 1; z.due = dayNo() + 1; } R.new = !was && z.ok; if (R.new) Progress.addXP(10); save();
        if (ok && st().auto) { const me = S; setTimeout(() => { if (S === me && S.done && !W) nextOf(); }, 1500); } },
      onEnd: () => { const nx = mix ? null : nextSkill(d.topic ? X.DRILLS.filter(x => x.topic === d.topic).map(x => x.id) : undefined); if (nx && nx !== id) R.after = [`${START}/b/${nx}`, `Next: ${drillOf(nx).t}`]; if (!mix) R.note = skill(id).ok ? 'This skill is ready.' : `Now ${skill(id).l.filter(x => x[0]).length} right. You need ${NEED} of the last ${OF}.`; } });
    if (k) { k.s = 1; save(); } fill(R); R.keys = feedKeys(mix ? many : [d]); feed(R, R.keys); if (again) redraw();
  }
  async function drillTurn() {
    const run = R; let x = null; const d = run.pickSkill();
    if (packsOf(d) && PACK[d.id] && PACK[d.id].at !== Math.floor(skill(d.id).n / 200) % packsOf(d)) await loadPack(d);
    if (d.src && (!d.live || Math.random() < .5)) x = d.live ? ownBoard(run, d, true) : await newBoard(run, d); if (R !== run || run.end) return;
    if (!x) x = run.queue.shift() || packBoard(run) || (d.src && ownBoard(run, d)) || null; fill(run); if (!x && run.noLive) { finish(); return; }
    if (!x) { S = null; busy = 'The next board is coming'; redraw(); await new Promise(r => { run.wake = r; }); run.wake = null; if (R !== run || run.end) return; busy = ''; x = run.queue.shift(); if (!x) { err = 'The grandmaster games need internet the first time. Try again.'; redraw(); return; } }
    err = ''; busy = ''; run.count = run.asked; if (/^b\/mix/.test(run.route)) run.drill = x.d; run.kinds.push(x.k); if (run.kinds.length > 9) run.kinds.shift();
    run.items = [{ p: x.p, sc: [].concat(x.s), head: x.head }]; run.i = 0; run.n = -1; nextScene(); if (!S.last && x.p && x.p.last && S.s.fen === x.p.f && S.s.k !== 'calc') S.last = x.p.last[0] + x.p.last[1]; redraw();
  }
  /* ---------- the final exam: every part of the course in one test ----------
     A question: { sec: its part ('Steps', 'Basics', 'Rules' or the id of a topic), id: the step, skill or rule, s: the scene }.
     The questions are made once and saved with the answers, so the exam can be left and continued. */
  const PASS = 80, exam = () => { const T = st(); return (T.exam = T.exam || { run: null, last: null, past: [] }); };
  const examTopics = () => X.TOPICS.filter(t => toolsOf(t.id).length), examSize = () => Math.max(60, 18 + examTopics().length), examPart = q => (X.TOPICS.find(t => t.id === q.sec) || { t: { Steps: 'The six steps', Basics: 'Basics', Rules: 'Adam’s 100 rules' }[q.sec] }).t;
  const examName = q => (q.sec === 'Rules' ? DB.rules.r[q.id].t : q.sec === 'Steps' ? q.id : drillOf(q.id).t), examWhere = q => `${examPart(q)}${/\?$/.test(examPart(q)) ? '' : ':'} ${examName(q)}`;
  function examPlan() {
    const mix = l => G.shuffle(l, String(Math.random())), two = l => { const a = mix(l)[0], b = mix(l.filter(d => d !== a && (d.group || '') !== (a.group || '')))[0] || mix(l.filter(d => d !== a))[0] || a; return [a, b]; };
    return mix([...G.MID.map(id => ({ sec: 'Steps', id })), ...mix(B.DRILLS).slice(0, 4).map(d => ({ sec: 'Basics', id: d.id })), ...mix(RULES()).slice(0, 8).map((id, i) => ({ sec: 'Rules', id, name: i < 3 })), ...mix(examTopics()).flatMap((t, i) => two(toolsOf(t.id)).slice(0, i < examSize() - 18 - examTopics().length ? 2 : 1).map(d => ({ sec: t.id, id: d.id })))]);
  }
  function examScene(q) {
    if (q.sec === 'Steps') { for (const i of packOrder(q.id)) { const p = DB.course.packs[i], s = any(G.scenes(p, { level: 'middle', pace: 'full' }).filter(s => s.step === q.id && ['tap', 'pick', 'find', 'calc'].includes(s.k) && s.v >= 1)); if (s) return withFen([s], p)[0]; } return null; }
    if (q.sec === 'Rules') { serial++; if (q.name) return memScene(q.id, Math.random() < .5 ? 0 : 1); const s = ruleScene(q.id, any(DB.rules.r[q.id].ex)); return Object.assign(s, { t: `${s.top}. ${s.t}` }); }
    const d = drillOf(q.id), s = skillScene(d); if (s && ['tactics', 'tactics2', 'rare'].includes(q.sec) && s.k === 'move') { s.t = 'Find the best move.'; s.w = `${d.t}. ${s.w}`; } return s;
  }
  function skillScene(d) {                                       // one board of a skill, or null
    const one = { kinds: [], packs: {}, pickSkill: () => d }, x = (d.src && ownBoard(one, d)) || (!d.src || d.live ? packBoard(one) : null); if (!x) return null;
    const s = Object.assign({}, [].concat(x.s)[0]); s.t = s.t.replace(/^Part 1\. /, ''); return s;
  }
  /* ---------- a small test at the end of the basics and of every part of the tools: 10 questions, one try each, 8 right to pass ---------- */
  const TEST = 10, NEED8 = 8, tests = () => { const T = st(); return (T.tests = T.tests || {}); }, testOK = id => (tests()[id] || 0) >= NEED8;
  const testOf = id => { const c = X.CHAPTERS.find(x => x.id === id), l = c ? X.DRILLS.filter(d => c.l.includes(d.topic)) : id === 'basics' ? B.DRILLS : []; return l.length ? { id, t: c ? c.t : 'Basics', l, back: c ? START : START + '/basics' } : null; };
  const testRow = id => `<a class="acles actest" href="#${START}/test/${id}"><i>${testOK(id) ? '✓' : '📝'}</i><span>Small test<small>${TEST} questions from this part, one try each</small></span><em>${id in tests() ? `${tests()[id]}/${TEST}` : '›'}</em></a>`;
  async function openTest(id) {
    const c = testOf(id), route = 'test/' + id; R = { route, kind: 'test', title: `Test: ${c.t}`, back: c.back, items: [], i: 0, n: -1, end: false, run: ++serial, turn: () => openTest(id) }; S = null; err = ''; busy = 'The test is made'; redraw();
    const run = R, seed = String(Math.random()), groups = {}; G.shuffle(c.l, seed).forEach(d => { const k = d.topic || 'step' + d.step; (groups[k] = groups[k] || []).push(d); });       // every topic gets a question before one gets two
    const G2 = G.shuffle(Object.values(groups), seed), plan = []; for (let i = 0; plan.length < c.l.length; i++) G2.forEach(l => l[i] && plan.push(l[i])); while (plan.length < TEST + 4) plan.push(...plan.slice(0, TEST));
    await Promise.all([load('more'), loadThemes(plan.slice(0, TEST + 4))]).catch(() => {}); if (R !== run) return; const q = [];
    for (const d of plan) { if (q.length === TEST) break; if (themesOf([d]).length) continue; await wait(0); if (R !== run) return; let s = null; try { s = examScene({ sec: d.topic || 'Basics', id: d.id }); } catch (e) { /* the next skill */ } if (s) q.push({ d, s }); }
    busy = ''; if (q.length < TEST) { err = 'The test needs internet the first time. Try again.'; redraw(); return; } const bad = [];
    begin({ route, kind: 'test', exam: true, title: `Test: ${c.t}`, back: c.back, items: q.map(x => ({ p: null, where: `${topOf(x.d)}: ${x.d.t}`, sc: [x.s] })), foot: () => `<p class="acnote">One try for each question. ${NEED8} of ${TEST} right is a pass.</p>`,
      onFirst: ok => { if (!ok) bad.push(q[R.i].d); }, onEnd: () => { const T = tests(), was = testOK(id); T[id] = Math.max(T[id] || 0, R.right); if (!was && testOK(id)) Progress.addXP(20); save(); },
      endHTML: () => { const ok = R.right >= NEED8, nx = nextStep(), l = bad.filter((d, i) => bad.indexOf(d) === i); return `<section class="card tend"><span class="tbig">${ok ? '✅' : '💪'}</span><h3>${ok ? 'Test passed' : 'Not passed yet'}</h3><p>${R.right} of ${TEST} right. You need ${NEED8}.</p></section>
        ${l.length ? `<section class="card acpart"><b>Train these ${ok ? 'too' : 'first'}</b><p class="acnote">You missed a question here.</p><div>${l.map(d => `<a class="acles" href="#${START}/b/${d.id}"><i></i><span>${esc(d.t)}<small>${esc(topOf(d))}</small></span><em>›</em></a>`).join('')}</div></section>` : ''}
        ${ok ? `<a class="btn main wide" href="#${START}${nx.h}">Next: ${esc(nx.t)}</a>` : `<button class="btn main wide" data-ac="retest">Try again with new boards</button>`}<a class="btn ghost wide" href="#${START}">Back to the course</a>`; } }); redraw();
  }
  async function buildExam() {                                 // [questions]; a skill without a board on this device gives its place to another one
    const run = R, plan = examPlan(), out = []; await Promise.all([load('more'), loadThemes(plan.map(q => drillOf(q.id)).filter(Boolean)).catch(() => {})]);
    for (const q of plan) {
      if (R !== run) return null; busy = `Question ${out.length + 1} of ${plan.length} is made`; redraw(); await wait(0);
      const spare = q.sec === 'Steps' || q.sec === 'Rules' ? [] : G.shuffle((q.sec === 'Basics' ? B.DRILLS : toolsOf(q.sec)).filter(d => d.id !== q.id && !themesOf([d]).length), q.id).map(d => d.id);
      for (const id of [q.id, ...spare]) { let s = null; try { s = examScene(Object.assign(q, { id })); } catch (e) { /* the next skill */ } if (s) { out.push({ sec: q.sec, id, s }); break; } }
    }
    return out;
  }
  async function openExam() {
    const E = exam(); R = { route: 'exam/go', kind: 'exam', title: 'Final exam', back: START + '/exam', items: [], i: 0, n: -1, end: false, run: ++serial, turn: openExam }; S = null; err = '';
    if (!E.run) {
      const run = R; busy = 'The exam is made'; redraw(); let q = null; try { q = await buildExam(); } catch (e) { q = []; } if (R !== run) return; busy = '';
      if (!q || q.length < 40) { err = 'The exam needs internet the first time. Try again.'; redraw(); return; } E.run = { q, r: [], ms: 0 }; save();
    }
    const run = E.run, foot = () => '<p class="acnote">One try for each question. Every answer is saved: you can stop and go on later.</p>';
    if (run.r.length >= run.q.length) { examOver(); go(START + '/exam'); return; }
    begin({ route: 'exam/go', kind: 'exam', exam: true, title: 'Final exam', back: START + '/exam', items: run.q.map(q => ({ p: null, where: examWhere(q), sc: [q.s] })), i: run.r.length, foot, onFirst: (ok, ms) => { run.r.push(ok ? 1 : 0); run.ms += Math.min(ms, 300000); save(); }, onEnd: examOver, endHTML: examHTML }); redraw();
  }
  function examOver() {
    const E = exam(), { q, r, ms } = E.run, sec = {}, right = r.filter(Boolean).length, clean = id => endState(id)[1], one = f => any(X.ENDS.filter(f)).id;
    q.forEach((x, i) => { const z = sec[x.sec] = sec[x.sec] || [0, 0]; z[0] += r[i]; z[1]++; });
    const first = !E.past.some(x => 100 * x[1] >= PASS * x[2]); E.last = { right, n: q.length, ms, sec, bad: q.filter((x, i) => !r[i]), play: [one(e => e.goal === 'win' && !e.open), one(e => e.goal !== 'win' && !e.open), one(e => e.open)].map(id => [id, clean(id)]) };
    E.past = [[Date.now(), right, q.length]].concat(E.past).slice(0, 10); E.run = null; save(); Progress.addXP(first && 100 * right >= PASS * q.length ? 50 : 10);
  }
  const examWeak = q => (q.sec === 'Rules' ? `rule/${q.id}` : q.sec === 'Steps' ? `l/${(DB.course.lessons.find(l => l.step === G.MID.indexOf(q.id) + 1) || { id: 'b1' }).id}` : `b/${q.id}`);
  function examHTML() {
    const E = exam(), L = E.last, p = Math.floor(100 * L.right / L.n), ok = p >= PASS, played = L.play.filter(([id, n]) => endState(id)[1] > n).length, part = Object.entries(L.sec).map(([sec, [a, b]]) => ({ sec, a, b, t: examPart({ sec }) })).sort((x, y) => x.a / x.b - y.a / y.b || y.b - x.b);
    const weak = L.bad.filter((q, i) => L.bad.findIndex(x => x.sec === q.sec && x.id === q.id) === i);
    return `<section class="card tend"><span class="tbig">${ok ? (played === L.play.length ? '🏆' : '✅') : '💪'}</span><h3>${ok ? (played === L.play.length ? 'You think like Adam' : 'Exam passed') : 'Not passed yet'}</h3><p>${L.right} of ${L.n} right: ${p}%. You need ${PASS}%.</p><p class="acnote">Your thinking time: ${plural(Math.max(1, Math.round(L.ms / 60000)), 'minute')}.${E.past.length > 1 ? ` Best of your last ${E.past.length} exams: ${Math.max(...E.past.map(x => Math.floor(100 * x[1] / x[2])))}%.` : ''}</p></section>
      <section class="card acpart"><b>Second part: play it out</b><p class="acnote">Against an engine, without help and without taking a move back. ${played} of ${L.play.length} done.</p><div>${L.play.map(([id, n]) => { const e = X.ENDS.find(x => x.id === id); return `<a class="acles" href="#${START}/end/${id}"><i>${endState(id)[1] > n ? '✓' : ''}</i><span>${esc(e.t)}<small>${e.open ? 'From the first move of a game' : e.goal === 'win' ? 'Win it' : 'Hold the draw'}</small></span><em>›</em></a>`; }).join('')}</div></section>
      ${weak.length ? `<section class="card acpart"><b>Train these first</b><p class="acnote">You missed a question here.</p><div>${weak.slice(0, 10).map(q => `<a class="acles" href="#${START}/${examWeak(q)}"><i></i><span>${esc(examName(q))}<small>${esc(examPart(q))}</small></span><em>›</em></a>`).join('')}</div>${weak.length > 10 ? `<p class="acnote">And ${weak.length - 10} more.</p>` : ''}<a class="btn ghost wide" href="#${START}/exam/miss">See my ${plural(L.bad.length, 'mistake')} again</a></section>` : ''}
      <section class="card acpart"><b>Every part</b><div class="acbars acexam">${part.map(x => `<div><span>${esc(x.t)}</span><u><i style="width:${100 * x.a / x.b}%"></i></u><span>${x.a} of ${x.b}</span></div>`).join('')}</div></section>
      <a class="btn main wide" href="#${START}/exam/go">${ok ? 'New exam, new boards' : 'Try again with new boards'}</a><a class="btn ghost wide" href="#${START}">Back to the course</a>`;
  }
  function drawExam() {
    const E = exam(), run = E.run, n = examSize();
    main.innerHTML = page('Final exam', START, `<section class="card achero"><h3>${run ? 'Your exam is open' : 'The whole course in one test'}</h3>${run ? `${bar(run.r.length, run.q.length)}<p class="acnote">${run.r.length} of ${run.q.length} answered.</p><a class="btn main wide" href="#${START}/exam/go">Go on</a>` : `<p>${n} questions from every part: the six steps, the basics, the 100 rules and all of Adam’s tools. In any order, like in a real game.</p><ul class="acul"><li>One try for each question, no hints.</li><li>After each answer you see the right one.</li><li>You can stop and go on later.</li><li>${PASS}% right is a pass.</li><li>Then three boards to play out against an engine.</li></ul>${E.last ? '' : `<a class="btn main wide" href="#${START}/exam/go">Start the exam</a>`}`}</section>${E.last && !run ? examHTML() : ''}`, 'achome');
  }
  function openMisses() {                                      // the missed questions once more, now with hints
    const L = exam().last; if (!L || !L.bad.length) { location.hash = `#${START}/exam`; return; }
    begin({ route: 'exam/miss', kind: 'lesson', title: 'My mistakes in the exam', back: START + '/exam', items: L.bad.map(q => ({ p: null, sc: [q.s] })), done: 'All mistakes seen' });
  }
  function examCard() {
    const E = exam(), best = Math.max(0, ...E.past.map(x => Math.floor(100 * x[1] / x[2])));
    return `<section class="card acpart"><b>Final exam</b><div><a class="acles" href="#${START}/exam"><i>${best >= PASS ? '✓' : '🎓'}</i><span>The whole course in one test<small>${E.run ? `${E.run.r.length} of ${E.run.q.length} answered` : 'Every step, rule and tool, no hints'}</small></span><em>${best ? best + '%' : '›'}</em></a></div></section>`;
  }

  const topOf = d => (d.topic ? X.TOPICS.find(t => t.id === d.topic).t : 'Basics');

  /* ---------- Adam's tools: a page for each topic, and its pages on the board ---------- */
  const TBASE = { finish: ['last', 'safe'], heavy: ['checks', 'kingwalk'], review: ['next', 'exchange', 'safe'], defend: ['attack', 'last', 'exchange'], tactics: ['hisloose', 'pin', 'checks'], attack: ['attackking', 'kingwalk', 'checks'], plan: ['worst', 'target', 'centre'], square: ['worst', 'safe'], structures: ['centre', 'weak'], sac: ['exchange', 'calc'], trade: ['exchange', 'count'], key: ['captures', 'checks'], checks: ['checks', 'kingwalk'], signs: ['last', 'checks', 'kingwalk'], lines: ['last', 'attack', 'pin'], tactics2: ['pin', 'exchange', 'checks'], opening: ['last', 'centre', 'safe'], pieces: ['count'], zug: ['kingwalk'], clock: ['hisloose', 'safe', 'attack'], won: ['count', 'last'], race: ['calc', 'attackking'], iqp: ['weak', 'exchange'], stop: ['last', 'attack'], minority: ['weak', 'count'], colours: ['worst'], rooks: ['worst', 'safe'], passed: ['count', 'safe'], two: ['weak', 'target'], pair: ['exchange'], space: ['centre', 'worst'], centre: ['kingwalk', 'attackking'], takeback: ['exchange', 'weak'], queen: ['safe', 'attack'], facing: ['attackking'], uneven: ['count', 'exchange'], step: ['weak', 'attack'], wake: ['count', 'worst'], worse: ['count', 'attack'], shield: ['attack', 'kingwalk'], save: ['checks'], give: ['exchange', 'worst'], press: ['worst', 'target'], single: ['kingwalk', 'count'], rare: ['checks', 'pin'], mates2: ['checks', 'kingwalk'], pins: ['pin', 'attack'], offer: ['last', 'exchange'], slip: ['count', 'last'], draw: ['count', 'kingwalk'], gift: ['attackking', 'kingwalk'], chase: ['kingwalk', 'checks'], hang: ['weak', 'centre'], book: ['centre', 'last'], shatter: ['attackking', 'kingwalk'], head: ['attack', 'last'], long: ['calc', 'answer'], judge: ['count', 'kings', 'weak'], endings: ['count', 'kingwalk'], read: ['squares'], combo: ['hisloose', 'checks'], kinds: ['count', 'kingwalk', 'passers'], table: ['safe', 'phase'], vision: ['squares'], verdict: ['kingwalk', 'count'], words: ['centre', 'passers'], touch: ['centre', 'exchange'], same: ['kings', 'attackking'] };
  const toolsOf = id => X.DRILLS.filter(d => d.topic === id), endsOf = id => X.ENDS.filter(e => e.topic === id), endState = id => (st().ends || {})[id] || [0, 0, 0];
  const topicDone = t => [toolsOf(t.id).filter(d => ready(d.id)).length + endsOf(t.id).filter(e => endState(e.id)[1] > 0).length, toolsOf(t.id).length + endsOf(t.id).length];
  const topicOK = t => { const [a, b] = topicDone(t); return b > 0 && a === b; }, topicRows = l => l.map(t => { const [a, b] = topicDone(t); return `<a class="acles" href="#${START}/t/${t.id}"><i>${topicOK(t) ? '✓' : t.icon}</i><span>${esc(t.t)}<small>${esc(t.q)}</small></span><em>${b ? `${a}/${b}` : '›'}</em></a>`; }).join('');
  const loadPage = (title, back) => { main.innerHTML = page(title, back, '<p class="muted center">Loading…</p>'); };
  /* the files a page needs; true when they are here, otherwise the page is drawn again when they are */
  function have(l, title, back) {
    const miss = themesOf(l); if (DB.more && !miss.length && !l.some(d => noPack(d) && !NOPACK.has(d.id))) return true; loadPage(title, back);
    if (!have.on) { have.on = true; Promise.all([load('more'), loadThemes(l)]).catch(() => { failed = true; }).then(() => { have.on = false; redraw(); }); } return false;
  }
  const endRows = l => l.map(e => { const [n, clean, best] = endState(e.id); return `<a class="acles" href="#${START}/end/${e.id}"><i>${clean ? '✓' : ''}</i><span>${esc(e.t)}<small>${e.open ? 'Against an engine, from many first moves' : e.goal === 'win' ? `Win it${e.n ? `, goal ${e.n} moves` : ''}` : 'Hold the draw'}${best && e.goal === 'win' ? `. Best: ${plural(best, 'move')}` : ''}</small></span><em>${clean ? 'Done' : n ? 'With help' : 'New'}</em></a>`; }).join('');
  function drawTopic(id) {
    const t = X.TOPICS.find(x => x.id === id); if (!t) { location.hash = '#' + START; return; } if (id === 'review') { drawReview(); return; }
    const l = toolsOf(id), E = endsOf(id), groups = [...new Set(l.map(d => d.group || ''))], need = (TBASE[id] || []).filter(x => !ready(x)), [n, all] = topicDone(t), nx = nextSkill(l.map(d => d.id)), i = X.TOPICS.indexOf(t), to = X.TOPICS[i + 1], first = t.first.map(k => X.TOPICS.find(x => x.id === k)).filter(x => !topicOK(x));
    main.innerHTML = page(t.t, START, `<section class="card achero"><p class="acnote">Tools, part ${X.CHAPTERS.indexOf(t.ch) + 1}: ${esc(t.ch.t)}</p><h3>${t.icon} ${esc(t.q)}</h3>${bar(n, all)}<p class="acnote">${n} of ${all} ready.</p><a class="btn main wide" href="#${START}/how/${id}">How Adam does it, on the board</a>${nx ? `<a class="btn ghost wide" href="#${START}/b/${nx}">Practice: ${esc(X.byId(nx).t)}</a>` : ''}${l.length > 2 ? `<a class="btn ghost wide" href="#${START}/b/mix-${id}">Mix this topic</a>` : ''}</section>
      ${need.length || first.length ? `<section class="card acpart"><b>Helps you first</b><div>${topicRows(first)}${skillRows(need.map(B.byId))}</div></section>` : ''}
      ${id === 'attack' ? `<section class="card"><b>Whole attacks, move by move</b><p>You lead a grandmaster’s attack from the first move to the end. Every move has a job.</p><a class="btn main wide" href="#${START}/attack/next">${Object.keys(st().atk || {}).length ? 'Next attack' : 'Start an attack'}</a><p class="acnote">${Object.keys(st().atk || {}).length} played.</p></section>` : ''}
      ${E.length ? `<section class="card acpart"><b>Play it to the end</b><p class="acnote">Against an engine. A move that throws the result away comes back, and you see why. The boards never end.</p><div>${endRows(E)}</div></section>` : ''}
      ${groups.map(g => { const k = l.filter(d => (d.group || '') === g); return k.length ? `<section class="card acpart"><b>${esc(g || 'Practice without end')}</b><div>${skillRows(k)}</div></section>` : ''; }).join('')}
      <section class="card">${t.say.map(([h, x]) => `<h4>${esc(h)}</h4>${rich(x)}`).join('')}</section>
      ${t.rules.length ? `<section class="card acpart"><b>Adam’s rules for this</b><div>${t.rules.map(k => `<a class="acles" href="#${START}/rule/${k}"><i>📜</i><span>${esc(DB.rules.r[k].t)}<small>${esc(DB.rules.r[k].w)}</small></span><em>›</em></a>`).join('')}</div></section>` : ''}
      ${to ? `<section class="card acpart"><b>After this</b><div>${topicRows([to])}</div></section>` : ''}`, 'achome');
  }
  function openHow(id) {                                         // the explanation of a topic: every page with a solved board
    const t = X.TOPICS.find(x => x.id === id), l = toolsOf(id).filter(d => !d.group).length ? toolsOf(id).filter(d => !d.group) : toolsOf(id), pages = [];
    const solved = d => { const c = drillCards(d)[0].sc[0]; return c; };
    t.say.forEach(([h, x], i) => { const c = l.length ? solved(l[i % l.length]) : null; pages.push(c ? Object.assign(c, { t: h, top: t.t, html: rich(x) + (c.html.match(/<p class="acon">[\s\S]*$/) || [''])[0] }) : card(h, rich(x), Object.assign({ top: t.t }, endBoard(id, i)))); });
    if (id === 'structures') Object.entries(X.STRUCT).forEach(([k, z]) => { const c = solved(X.byId('x-' + k)), f = DB.more.structures[k][0]; const pawns = (z.see.match(/\b[a-h][1-8]\b/g) || []).filter(q => { const p = new Chess(f).get(q); return p && p.type === 'p'; }).map(q => [q, 'target']); pages.push(Object.assign(c, { t: z.t, top: t.t, fen: f, side: 'w', last: '', ar: [], line: null, sq: pawns, html: `<p>${esc(z.see)}</p><p><b>White</b></p><p>${esc(z.W)}.</p><p><b>Black</b></p><p>${esc(z.B)}.</p>` })); });
    else l.forEach(d => pages.push(...drillCards(d).slice(0, 2).map((x, i) => Object.assign(x.sc[0], { t: i ? `${d.t}${/[?.!]$/.test(d.t) ? ' How' : ': how'} to look` : d.t, top: t.t }))));
    if (l.length) X.ENDS.filter(e => e.topic === id).forEach(e => pages.push(card(e.t, `${howList(e)}<p class="acso">${esc(e.tip)}</p>`, Object.assign({ top: t.t }, endBoard(id, 0, e)))));
    begin({ route: 'how/' + id, kind: 'how', title: t.t, back: `${START}/t/${id}`, items: pages.map(c => ({ p: null, sc: [c] })), done: 'Now practise it', after: [`${START}/t/${id}`, 'To the practice'] });
  }
  const howList = e => `<ol class="acul">${e.how.map(x => `<li>${esc(x)}</li>`).join('')}</ol>`;
  const endBoard = (id, i, e = endsOf(id)[i] || endsOf(id)[0]) => { if (!e) return {}; const f = DB.more.ends[e.board || e.id][0]; return { fen: f, side: f.split(' ')[1] }; };

  /* ---------- a whole attack, move by move ---------- */
  function openAttack(n) {
    const T = st(), l = DB.more.attacks, i = n === 'next' ? Math.max(0, l.findIndex((x, k) => !(T.atk || {})[k])) : +n || 0, A = l[i % l.length], sc = X.attack(A), me = sc[0].side;
    begin({ route: 'attack/' + n, kind: 'attack', title: `Attack ${i + 1} of ${l.length}`, back: START + '/t/attack', items: [{ p: null, sc: [card('Lead this attack', `<p>A grandmaster won this game with an attack. You play ${sideName(me)}, ${plural(sc.length, 'move')} long.</p><p class="acnote">Before each move ask: how many of my pieces look at his king, and what does this move have to do?</p>`, { top: 'Whole attack', fen: sc[0].fen, side: me })] }, ...sc.map(s => ({ p: null, sc: [s], head: A.m ? `Move ${A.m} of the game` : '' }))], done: 'Attack finished', after: [`${START}/attack/${(i + 1) % l.length}`, 'Next attack'],
      onEnd: () => { T.atk = T.atk || {}; const was = T.atk[i]; T.atk[i] = 1; save(); if (!was) Progress.addXP(10); } });
  }

  /* ---------- play a board to its end: Stockfish defends (or attacks), and a move that throws the result away comes back ----------
     R.o = { e: the ending, g: the game, n: my moves, back: moves taken back, help, v: how I stand (hundredths of a pawn), best: a good move now } */
  async function judge(fen, depth = 15) {                                     // [best move, value for the side to move]
    try { const r = await Engines.bestMove('stockfish', fen, { depth }), s = r.score || {}; if (r.bestmove) return [r.bestmove, s.mate != null ? (s.mate > 0 ? 30000 - s.mate : -30000 - s.mate) : s.cp || 0]; } catch (e) { /* not on this device: Adam plays */ }
    const r = await Engines.bestMove('adam2', fen, { level: 3, method: 'engine', all: true, lane: 'check' }), c = r.candidates.find(x => x.uci === r.bestmove); return [r.bestmove, c && c.calc != null ? c.calc : 0];
  }
  function openEnd(id) {
    const e = X.ENDS.find(x => x.id === id), first = !endState(id)[0]; let fen = X.endFen(e, DB.more); const T = st(), old = (T.endAt || {})[id]; if (fen === old) fen = X.endFen(e, DB.more); T.endAt = Object.assign({}, T.endAt, { [id]: fen });
    const me = fen.split(' ')[1], s = { id: 'out', k: 'out', step: '', top: e.t, t: e.open ? 'Play ten good moves.' : e.goal === 'win' ? (/won/.test(id) ? 'I am ahead. Bring it home.' : 'Win this ending.') : 'Hold this position.', fen, side: me };
    begin({ route: 'end/' + id, kind: 'out', title: e.t, back: `${START}/t/${e.topic}`, items: (first ? [{ p: null, sc: [card(e.t, `<p>${e.open ? 'I play the first moves of a game. After ten good ones the job is done.' : e.goal === 'win' ? 'I win this.' : 'I am weaker here, but it is a draw.'}${e.clock ? ` My clock shows ${e.clock} seconds for all my moves. It stops while he thinks.` : ''}</p>${howList(e)}<p class="acso">${esc(e.tip)}</p>`, { top: X.TOPICS.find(t => t.id === e.topic).t, fen, side: me })] }] : []).concat({ p: null, sc: [s] }),
      o: { e, me, n: 0, back: 0, help: 0, v: e.goal === 'win' ? 900 : 0, best: null, keys: {}, left: e.clock ? e.clock * 1000 : 0 }, endHTML: () => outEnd(), foot: () => (S && S.s.k === 'out' ? `<details class="acmore" data-fold="how" ${fold.how ? 'open' : ''}><summary>How to play it</summary>${howList(e)}<p class="acso">${esc(e.tip)}</p></details><div class="acfoot"><span>${plural(R.o.back, 'move')} taken back${R.o.help ? `, ${R.o.help} shown` : ''}</span><button class="aclink" data-ac="outnew">Another board</button></div>` : '') });
    const run = R; if (sfAsked) { outAhead(); return; } sfAsked = true;   // Stockfish is a small download: asked once, without it Adam himself defends
    R.o.best = new Promise(res => { Engines.isCached('stockfish').then(y => y || EngineUI.askDownload('stockfish')).catch(() => false).then(() => { if (R !== run) return res(null); outAhead(); run.o.best.then(res); }); });
  }
  let sfAsked = false;
  /* the clocks: a limit for one question (scene.limit), or one clock for all my moves of an ending (R.o.left) */
  const thinking = () => S && !S.done && !S.demo && !S.promo && !busy && !W && !sheet && !document.hidden;
  const clockLeft = () => (!S || !R ? null : S.s.limit ? (S.first !== null ? null : Math.max(0, S.s.limit * 1000 - (S.spent || 0))) : S.s.k === 'out' && R.o && R.o.e.clock ? Math.max(0, R.o.left) : null);
  const clockHTML = () => { const v = clockLeft(); if (v == null) return ''; const all = (S.s.limit || R.o.e.clock) * 1000; return `<div class="acclock${v < Math.min(5000, all * .3) ? ' low' : ''}" role="timer"><b>${v >= 60000 ? `${Math.floor(v / 60000)}:${String(Math.floor(v % 60000 / 1000)).padStart(2, '0')}` : sec(v)}</b><u><i style="width:${(100 * v / all).toFixed(1)}%"></i></u></div>`; };
  let tickAt = 0;
  setInterval(() => {
    const now = Date.now(), gone = Math.min(500, now - tickAt); tickAt = now; if (!R || !S || R.end || clockLeft() == null || !thinking() || learnRoute[0] !== 'adam') return;
    if (S.s.limit) S.spent = (S.spent || 0) + gone; else R.o.left -= gone; const v = clockLeft(), e = main.querySelector('.acclock');
    if (v > 0) { if (e) e.outerHTML = clockHTML(); return; }
    if (S.s.limit) { good(false); S.msg = ['bad', 'Time is over.', 'This one does not count. Find the answer now, without the clock.']; redraw(); }
    else { R.o.fail = 'My time is over.'; outDone('', S.g); }
  }, 100);
  function outAhead() { const o = R.o, fen = (o.g || new Chess(R.items[R.items.length - 1].sc[0].fen)).fen(); o.at = fen; o.best = judge(fen, /^k(bb|bn|r)k$/.test(o.e.board || o.e.id) ? 22 : 15).then(([u, v]) => { if (o.at === fen) o.v = v; return u; }).catch(() => null); }
  function outBody() {
    const o = R.o, l = S.g.history(), e = o.e, goal = e.open ? `Goal: ${e.n} moves, and he does not stand better.` : e.goal === 'win' ? (e.n ? `Goal: mate in ${e.n} moves or fewer.` : e.far || (e.board || e.id) === 'wonmid' ? 'Goal: win so much that he can resign.' : e.id === 'qvr' ? 'Goal: win the rook, or mate.' : e.id === 'qvp' ? 'Goal: win the pawn, or mate.' : 'Goal: a new queen that he cannot take, or mate.') : `Goal: a draw, or ${e.n || 15} good moves.`;
    return `${clockHTML()}<p class="acnote">${goal}</p>${l.length ? `<p class="acmoves">${esc(l.slice(-8).join(' '))}</p>` : ''}`;
  }
  const points = (g, c) => g.board().flat().reduce((n, p) => n + (p ? G.PTS[p.type] * (p.color === c ? 1 : -1) : 0), 0);
  function outWon(o, g, v) {                                      // is the job done? a reason, or ''
    const men = g.board().flat().filter(Boolean), him = o.me === 'w' ? 'b' : 'w', q = c => men.some(p => p.color === c && p.type === 'q');
    if (g.in_checkmate()) return g.turn() !== o.me ? 'Checkmate.' : 'mated'; if (o.e.open) return o.n >= o.e.n ? `Ten good moves. ${X.deep.report(g, o.me)}` : '';
    if (o.e.goal === 'hold') return g.in_stalemate() ? 'Stalemate: it is a draw.' : g.insufficient_material() ? 'He has nothing left to win with. Draw.' : g.in_threefold_repetition() || o.keys[g.fen().split(' ').slice(0, 4).join(' ')] > 2 ? 'The position came three times. Draw.' : o.n >= (o.e.n || 15) && v > -150 ? `${o.n} good moves. He cannot get in: a draw.` : '';
    if (o.e.far) return (points(g, o.me) >= 4 && v > 900) || (points(g, o.me) >= 1 && v > 2500) ? 'I am so far ahead that he can resign.' : '';
    if ((o.e.board || o.e.id) === 'wonmid') return v > 1500 || (points(g, o.me) >= 9 && v > 900) ? 'I am so far ahead that he can resign.' : '';
    if (o.e.id === 'qvr') return !men.some(p => p.type === 'r') && q(o.me) ? 'The rook is gone. The rest is king and queen against king.' : '';
    if (o.e.id === 'qvp') return !men.some(p => p.type === 'p') && q(o.me) && !q(him) ? 'The pawn is gone. The rest is king and queen against king.' : '';
    return !o.e.n && q(o.me) && !q(him) && v > 500 ? 'I have a new queen, and he cannot take her. The rest is easy.' : '';
  }
  async function outMove(m) {
    const o = R.o, run = R, me = S, u = uciOf(m), before = S.g.fen(), was = o.v, t = new Chess(before); play(t, u); o.g = S.g;
    if (t.in_checkmate()) { S.g.move(m.san); o.n++; S.last = m.from + m.to; S.slide = true; S.n = ++serial; outDone('Checkmate.', t); return; }
    const hold = o.e.goal === 'hold', dead = t.in_stalemate() || t.insufficient_material(); let reply = null, v = 0;
    S.demo = t; S.last = m.from + m.to; S.slide = true; S.n = ++serial; S.msg = null; S.bad = ''; S.ar = []; S.sq = []; busy = 'He thinks'; redraw();
    if (!dead) try { const [b, x] = await judge(t.fen()); reply = b; v = -x; } catch (e) { busy = ''; if (S === me) { S.demo = null; S.msg = ['bad', 'The engine did not answer.', 'Play the move again.']; redraw(); } return; }
    busy = ''; if (R !== run || S !== me) return; S.demo = null; const lim = o.e.open ? -60 : hold ? -150 : 150, bad = dead ? !hold : (v < lim && was - v > (o.e.open ? 50 : 100)) || v < (hold ? -400 : 50);
    if (bad) {
      o.back++; S.first = false; S.last = ''; const why = dead ? 'That is a draw. He has no legal move, or I have too little left.' : o.e.open ? 'After this he stands better.' : hold ? 'After this answer I am lost.' : v < -150 ? 'Now he is even better.' : 'Now it is only a draw.';
      if (!reply) { S.msg = ['bad', `Not ${m.san}.`, why]; redraw(); return; }
      await demo([u, reply], g => { const h = g.history(); return [`${h[1] || m.san}!`, `${g.in_checkmate() ? 'It is mate.' : why} I take the move back. ${o.e.tip}`]; }); return;
    }
    S.g.move(m.san); o.n++; const key = g => { const k = g.fen().split(' ').slice(0, 4).join(' '); o.keys[k] = (o.keys[k] || 0) + 1; }; key(S.g);
    let done1 = outWon(o, S.g, v); if (done1) { outDone(done1, S.g); return; }
    redraw(); await wait(350); if (R !== run || S !== me) return; const x = play(S.g, reply); key(S.g); S.last = x.from + x.to; S.slide = true; S.n = ++serial; moveSound(S.g, x);
    done1 = outWon(o, S.g, v); if (done1) { outDone(done1, S.g); return; }
    if (!hold && (S.g.insufficient_material() || o.n >= 60)) { o.fail = o.n >= 60 ? 'Sixty moves are played. That is too slow, so it is a draw.' : 'It is a draw: too little is left to win.'; outDone('', S.g); return; }
    const slip = o.e.open && X.deep.note(before, m, o.me); S.msg = ['', `He plays ${x.san}.`, S.g.in_check() ? 'I am in check.' : slip ? `About ${m.san}: ${slip.replace(/^./, c => c.toLowerCase())}. It works here, but a new piece is better.` : '']; outAhead(); redraw();
  }
  async function outShow() {                                      // "Show me": a good move, drawn as an arrow; I play it myself
    const o = R.o, me = S, n = o.n; busy = 'Looking for a good move'; redraw(); const u = await o.best; busy = ''; if (S !== me || o.n !== n) return; if (!u) { S.msg = ['bad', 'The engine did not answer.', '']; outAhead(); redraw(); return; }
    o.help++; S.first = false; S.ar = [[u.slice(0, 2), u.slice(2, 4), 'mine']]; const m = play(new Chess(S.g.fen()), u); S.msg = ['', `${m.san} is good here.`, 'Play it, and see what he answers.']; redraw();
  }
  function outDone(text, g) {
    const o = R.o, T = st(); o.text = text; o.last = g.fen(); if (text === 'mated') o.fail = 'He mated me.';
    if (!o.fail) { T.ends = T.ends || {}; const x = T.ends[o.e.id] || [0, 0, 0], clean = !o.help && !o.back; T.ends[o.e.id] = [x[0] + 1, x[1] + (clean ? 1 : 0), clean || !x[2] ? Math.min(x[2] || 999, o.n) : x[2]]; save(); if (x[0] < 3) Progress.addXP(5); }
    const me = S; redraw(); setTimeout(() => { if (S === me && R && R.o === o) finish(); }, 1100);
  }
  function outEnd() {
    const o = R.o, e = o.e, clean = !o.help && !o.back, l = endsOf(e.topic), nx = l[l.indexOf(e) + 1];
    return `<div class="acgrid"><div class="acleft">${boardHTML(new Chess(o.last || R.items[R.items.length - 1].sc[0].fen), o.me === 'b', { still: 1 })}</div><section class="card tend"><span class="tbig">${o.fail ? '🔁' : e.goal === 'win' ? '🏆' : '🛡️'}</span><h3>${esc(o.fail || o.text || 'Stopped')}</h3><p>${plural(o.n, 'move')}${e.n && e.goal === 'win' ? `, the goal is ${e.n}` : ''}. ${clean ? 'Without help.' : `${plural(o.back, 'move')} taken back, ${o.help} shown.`}</p>
      <button class="btn main wide" data-ac="outnew">Another board</button>${nx ? `<a class="btn ghost wide" href="#${START}/end/${nx.id}">Next: ${esc(nx.t)}</a>` : ''}<a class="btn ghost wide" href="#${START}/t/${e.topic}">Back to the topic</a></section></div>`;
  }

  /* ---------- after the game: which step was forgotten? ---------- */
  const STEPS7 = { 1: ['His move and his threats', 'Guard', ['defend', 'stop', 'shield', 'lines', 'pins']], 4: ['Checks, captures, threats', 'Strike', ['signs', 'head', 'tactics', 'tactics2', 'combo', 'long', 'pins', 'sac', 'shatter', 'offer']], 7: ['The last safety check', 'Move', ['defend', 'checks']], opening: ['Opening rules', 'Aim', ['opening', 'book', 'finish', 'takeback', 'centre']], middlegame: ['Middlegame rules', 'Improve', ['judge', 'plan', 'square', 'space', 'step', 'touch', 'rooks', 'structures', 'hang']], endgame: ['Endgame rules', 'Improve', ['wake', 'passed', 'endings', 'kinds', 'pieces', 'heavy', 'zug', 'won']] };
  let Q = null;                                                  // the game that is being looked at
  function drawReview() {
    const t = X.TOPICS.find(x => x.id === 'review'), L = window.Games ? Games.list().filter(g => g.moves && g.moves.length > 9).slice(0, 30) : [];
    if (Q) { drawReport(); return; }
    main.innerHTML = page(t.t, START, `<section class="card achero"><h3>${t.icon} ${esc(t.q)}</h3>${t.say.map(([h, x]) => `<h4>${esc(h)}</h4>${rich(x)}`).join('')}</section>
      <section class="card acpart"><b>Practice without end</b><p class="acnote">First learn to name a mistake. Then look at your own games below.</p><div>${skillRows(toolsOf('review'))}</div></section>
      <section class="card"><b>Paste a game</b><textarea id="acpgn" rows="4" placeholder="Paste a PGN or moves: 1. e4 e5 2. Nf3 Nc6" aria-label="Your game"></textarea><p class="tmsg bad" id="acbad" hidden></p><span class="acl">I played</span><div class="seg acseg">${['w', 'b'].map(c => `<button class="${(drawReview.c || 'w') === c ? 'on' : ''}" data-ac="qside" data-v="${c}">${sideName(c)}</button>`).join('')}</div><button class="btn main wide" data-ac="qread">Find the forgotten step</button></section>
      ${L.length ? `<h3 class="tgh">Games played in this app</h3><div class="tsec">${L.map(g => `<button class="card trow" data-ac="qpick" data-v="${esc(g.id)}"><span class="tn"><b>${esc(g.white || 'White')} – ${esc(g.black || 'Black')}</b><small>${esc(g.result || '')} · ${plural(Math.ceil(g.moves.length / 2), 'move')} · ${new Date(g.t).toLocaleDateString()}</small></span><span class="tst">›</span></button>`).join('')}</div>` : ''}`, 'achome');
  }
  async function startReport(g, me) {
    const q = Q = { g, me }; redraw(); try { q.r = await Engines[CoachPick.get()].review(g.moves.slice(), Object.assign({ color: me, level: 3 }, g.start && g.start !== START_FEN ? { startFen: g.start } : {})); } catch (e) { q.err = (e && e.message) || String(e); } if (Q === q) redraw();
  }
  if (window.CoachPick) CoachPick.onChange((v, el) => { if (Q && main && main.contains(el)) startReport(Q.g, Q.me); });
  function drawReport() {
    const { g, r, me } = Q, back = '<button class="btn ghost wide" data-ac="qclose">Another game</button>', head = `${esc(g.white || 'White')} – ${esc(g.black || 'Black')}`;
    if (!r) { main.innerHTML = page('After the game', START, Q.err ? `<p class="tmsg bad">${esc(Q.err)}</p>${back}` : `<section class="card"><b>${head}</b>${CoachPick.select()}<p class="acbusy">${CoachPick.name(CoachPick.get())} goes through every move of the game…</p></section>${back}`, 'achome'); return; }
    const c = {}; r.moments.forEach(m => { (c[m.step] = c[m.step] || []).push(m); }); const heavy = x => x.reduce((n, m) => n + (m.lost >= 150 ? 3 : 1), 0), l = Object.entries(c).sort((a, b) => heavy(b[1]) - heavy(a[1])), no = m => `${Math.floor(m.ply / 2) + 1}${m.ply % 2 ? '…' : '.'}`;
    main.innerHTML = page('After the game', START, `<section class="card achero"><h3>${l.length ? `Work on this: ${esc((STEPS7[l[0][0]] || [''])[0])}` : 'No big mistake found'}</h3><p>${head}. I played ${sideName(me)}.</p>${CoachPick.select()}<p>${l.length ? 'Change only this one step, and hold it for about three weeks.' : `No step was forgotten in a way that ${CoachPick.name(CoachPick.get())} can see.`}</p>${l.length ? `<div class="acbars">${l.map(([k, x]) => `<div><span>${esc((STEPS7[k] || [k, k])[1])}</span><u><i style="width:${Math.round(100 * x.length / Math.max(...l.map(y => y[1].length)))}%"></i></u><span>${x.length}</span></div>`).join('')}</div>` : ''}</section>
      ${l.map(([k, x]) => { const z = STEPS7[k] || [String(k), 'Move', ['plan']]; return `<section class="card acpart"><b>${esc(z[0])}</b><p class="acnote">Step ${z[1]}. Forgotten ${x.length === 1 ? 'once' : `${x.length} times`}.</p><div>${x.map(m => `<button class="acles" data-ac="qsee" data-v="${m.ply}"><i></i><span>${no(m)} ${esc(m.move)}<small>${esc(cap(String(m.note || '').replace(/ \([A-Z]\d+\)/g, '').replace(/^you missed/, 'I missed').replace(/^your move allows/, 'my move allows')))}.${m.best && m.best !== m.move ? ` Better: ${esc(m.best)}.` : ''}</small></span><em>Look ›</em></button>`).join('')}</div><p class="acnote">Train it:</p><div>${z[2].map(id => X.TOPICS.find(t => t.id === id)).map(t => `<a class="acles" href="#${START}/t/${t.id}"><i>${t.icon}</i><span>${esc(t.t)}</span><em>›</em></a>`).join('')}</div></section>`; }).join('')}${back}`, 'achome');
  }
  const part = (id, open, head, sub, count, rows) => `<details class="card acpart" data-fold="${id}" ${(fold[id] !== undefined ? fold[id] : open) ? 'open' : ''}><summary><span><b>${head}</b><small>${sub}</small></span><em>${count}</em></summary>${rows}</details>`;
  const nextTopic = () => X.TOPICS.find(t => topicDone(t)[1] && !topicOK(t));
  function toolCards() {                                         // the topics in the order in which they are learned, part by part
    const to = nextTopic();
    return X.CHAPTERS.map((c, i) => { const l = c.l.map(k => X.TOPICS.find(t => t.id === k)), z = l.filter(t => topicDone(t)[1]); return part('tools-' + c.id, to ? l.includes(to) : !i, `${i + 1}. ${esc(c.t)}`, esc(c.q), `${z.filter(topicOK).length}/${z.length}`, topicRows(l) + testRow(c.id)); }).join('');
  }
  /* the next step of the whole course: the small skills that the next lesson needs, the lesson, the other basics and their test, the tools part by part with a test after each part, the rules, the exam */
  function nextStep() {
    const seq = order(), les = seq.find(id => !lesOK(id)), need = les && !st().les[les] && nextSkill(lessonNeeds(les)), sk = need || (!les && nextSkill()), title = id => PARTS.flatMap(p => lessonsOf(p[0])).find(l => l.id === id).t;
    if (sk) return { i: 0, t: B.byId(sk).t, h: '/b/' + sk }; if (les) return { i: 1, t: title(les), h: '/l/' + les }; if (!testOK('basics')) return { i: 0, t: 'Test on the basics', h: '/test/basics' };
    for (const c of X.CHAPTERS) { const to = c.l.map(k => X.TOPICS.find(t => t.id === k)).find(t => topicDone(t)[1] && !topicOK(t)); if (to) return { i: 2, t: to.t, h: '/t/' + to.id }; if (!testOK(c.id)) return { i: 2, t: `Test on “${c.t}”`, h: '/test/' + c.id }; }
    if (memCount() < 100) return { i: 3, t: '100 rules by heart', h: '/mem' }; if (Math.max(0, ...exam().past.map(x => Math.floor(100 * x[1] / x[2]))) < PASS) return { i: 4, t: 'Final exam', h: '/exam' };
    return { i: 5, t: 'Today’s practice', h: '/daily' };
  }
  /* the whole course as one path: what is done, what comes next */
  function pathCard(lessons, seq, nx) {
    const T = st(), to = nextTopic(), all = X.TOPICS.filter(t => topicDone(t)[1]), E = exam(), best = Math.max(0, ...E.past.map(x => Math.floor(100 * x[1] / x[2]))), b = B.DRILLS.filter(d => ready(d.id)).length, L = lessons.find(l => l.id === nx);
    const P = [['Basics', 'See the board without thinking', b, B.DRILLS.length, '/basics', ''], ['Lessons', 'The six steps, on every move', seq.filter(lesOK).length, seq.length, '/l/' + nx, L ? L.t : ''], ['Tools', 'One tool for each kind of position', all.filter(topicOK).length, all.length, to ? '/t/' + to.id : '/t/' + X.TOPICS[0].id, to ? to.t : ''], ['100 rules by heart', 'A few minutes every day', memCount(), 100, '/mem', ''], ['Final exam', `${PASS}% to pass`, best, 100, '/exam', '']];
    const now = nextStep().i;
    return `<section class="card acpart acpath"><b>My way through the course</b><p class="acnote">From top to bottom. Everything is open, but in this order it is easiest. The big button above always shows the next step.</p><div>${P.map(([t, s, a, n, h, x], i) => `<a class="acles${i === now ? ' on' : ''}" href="#${START}${h}"><i>${a >= (i === 4 ? PASS : n) ? '✓' : i + 1}</i><span>${esc(t)}<small>${esc(i <= 2 && x && a < n ? `Next: ${x}` : s)}</small></span><em>${i === 4 ? (a ? a + '%' : '›') : `${a}/${n}`}</em></a>`).join('')}</div></section>`;
  }
  function nextOf() { const b = main.querySelector('[data-ac=next]'); if (b) act(b); else redraw(); }

  /* ---------- the 100 rules by heart ----------
     T.mem[id] = [box 0-5, day it comes back]. A right answer moves a rule one box up, a wrong one two down. From box 4 on it is known by heart. */
  const RULES = () => DB.rules.lessons.flatMap(l => l.r), ruleNo = id => RULES().indexOf(id) + 1, GAP = [0, 0, 1, 3, 7, 21];
  const mem = () => { const T = st(); return (T.mem = T.mem || {}); }, memCount = () => Object.values((st().mem) || {}).filter(x => x[0] >= 4).length;
  function speak(ids) {                                          // reads rules aloud, one after the other
    if (!window.speechSynthesis) return; if (speechSynthesis.speaking) { speechSynthesis.cancel(); return; }
    ids.forEach(id => { const r = DB.rules.r[id]; if (!r) return; const u = new SpeechSynthesisUtterance(`Rule ${ruleNo(id)}. ${r.t}. ${r.w} ${r.h}`); u.lang = 'en-US'; u.rate = .95; speechSynthesis.speak(u); });
  }
  const listen = ids => (window.speechSynthesis ? `<button class="btn ghost" data-ac="speak" data-v="${[].concat(ids).join(',')}">Listen</button>` : '');
  const ruleText = id => { const r = DB.rules.r[id]; return `<p>${esc(r.w)}</p><p class="acso">${esc(r.h)}</p>`; };
  function drawMem() {
    const m = mem(), day = dayNo(), all = RULES(), due = all.filter(id => m[id] && m[id][1] <= day && m[id][0] < 5).length, n = memCount();
    main.innerHTML = page('100 rules by heart', START, `<section class="card achero"><h3>Know every rule in your sleep</h3><p>Five new rules at a time. A rule comes back again and again: today, tomorrow, after 3 days, after 7 days. In the end you say it without help.</p>${bar(n, 100)}<p class="acnote">${n} of 100 by heart. ${plural(Object.keys(m).length, 'rule')} started${due ? `, ${due} waiting for today` : ''}.</p><a class="btn main wide" href="#${START}/by-heart/go">${Object.keys(m).length ? 'Go on' : 'Start with 5 rules'}</a><a class="btn ghost wide" href="#${START}/by-heart/quiz">Wake-up quiz: 10 rules, 5 seconds each</a></section>
      <section class="card"><div class="acrow"><b>Say them in order</b><button class="btn ghost" data-ac="hide" aria-pressed="${hide}">${hide ? 'Show the names' : 'Hide the names'}</button></div><p class="acnote">${hide ? 'Say the name aloud, then tap the line to check.' : 'Hide the names and say them one after the other.'}</p></section>
      ${DB.rules.lessons.map(l => `<details class="card acpart" data-fold="mem${l.id}" ${fold['mem' + l.id] || (fold['mem' + l.id] === undefined && l.id === 'r1') ? 'open' : ''}><summary><span><b>${ruleNo(l.r[0])} to ${ruleNo(l.r[l.r.length - 1])}. ${esc(l.t)}</b></span><em>${l.r.filter(id => m[id] && m[id][0] >= 4).length}/${l.r.length}</em></summary><ol class="acmem" start="${ruleNo(l.r[0])}">${l.r.map(id => `<li><button data-ac="${hide ? 'peek' : 'rule'}" data-v="${id}" class="${hide ? 'hid' : ''}"><span>${esc(DB.rules.r[id].t)}</span><em>${'●'.repeat(m[id] ? m[id][0] : 0)}${'○'.repeat(5 - (m[id] ? m[id][0] : 0))}</em></button></li>`).join('')}</ol>${listen(l.r)}</details>`).join('')}`, 'achome');
  }
  /* the question for a rule gets harder from box to box: name, use, missing word, then say it without help */
  function memScene(id, box) {
    const r = DB.rules.r[id], e = r.ex[0], no = ruleNo(id), les = DB.rules.lessons.find(l => l.r.includes(id)), near = G.shuffle(les.r.filter(x => x !== id), id + serial).slice(0, 2).concat(G.shuffle(RULES().filter(x => !les.r.includes(x)), id + serial)).slice(0, 3);
    const base = { id: 'mem-' + id, step: '', top: `Rule ${no}`, fen: e.f, rules: [[id, null, 'The rule with all its boards']], ar: exArrows(e), said: id }, pick = (t, right, wrong, w) => { const o = G.shuffle([right, ...wrong], id + serial); return Object.assign({ k: 'pick', t, o, a: o.indexOf(right), w }, base); }, full = `Rule ${no}: ${r.t}. ${r.w} ${r.h}`;
    if (box < 1) return pick(`${r.w} Which rule is this?`, r.t, near.map(x => DB.rules.r[x].t), full);
    if (box < 2) return pick(`Rule ${no}: ${r.t}. How do I use it?`, r.h, near.slice(0, 2).map(x => DB.rules.r[x].h), full);
    if (box < 3) {
      const words = t => t.split(/\s+/).map(x => x.replace(/[^\p{L}’'-]/gu, '')).filter(x => x.length > 3 && !/^(with|your|that|this|from|have|when|then|into|them|than|only|first)$/i.test(x)), w = words(r.t), hit = w[w.length - 1];
      if (hit) { const other = [...new Set(RULES().flatMap(x => (x === id ? [] : words(DB.rules.r[x].t).slice(-1))))].filter(x => x.toLowerCase() !== hit.toLowerCase() && !r.t.toLowerCase().includes(x.toLowerCase())); return pick(`Rule ${no}: ${r.t.replace(hit, '____')}. Which word is missing?`, hit.toLowerCase(), G.shuffle([...new Set(other.map(x => x.toLowerCase()))], id + serial).slice(0, 3), full); }
    }
    return Object.assign({ k: 'say', t: `Rule ${no}. Say it aloud.` }, base);
  }
  const sayBody = s => { const r = DB.rules.r[s.said]; return S.shown || S.done ? `<p><b>${esc(r.t)}</b></p>${ruleText(s.said)}${S.done ? '' : '<div class="tnav"><button class="btn ghost" data-ac="said" data-v="0">Not yet</button><button class="btn main" data-ac="said" data-v="1">I knew it</button></div>'}` : '<p class="acnote">Its name, what it means, and how to use it. Then press “Show me” and be honest.</p>'; };
  function openMem(quiz) {
    const T = st(), all = RULES(), day = dayNo(), m = mem(), run = { last: [], fresh: 0 };
    const set = (id, ok) => { const b = Math.max(0, Math.min(5, (m[id] ? m[id][0] : 0) + (ok ? 1 : -2))); m[id] = [b, day + (ok ? GAP[b] : 0)]; save(); };
    const choose = () => {                                      // what waits for today, then new rules, then the weakest again: it never ends
      const ok = all.filter(id => !run.last.includes(id)), due = ok.filter(id => m[id] && m[id][1] <= day).sort((x, y) => m[x][0] - m[y][0]), open = Object.keys(m).filter(id => m[id][0] < 2).length, fresh = all.find(id => !m[id]);
      if (due.length && (open >= 5 || !fresh || run.last.length % 2)) return due[0]; if (fresh && open < 5) return fresh; return due[0] || fresh || ok.filter(id => m[id]).sort((x, y) => m[x][0] - m[y][0])[0] || any(ok);
    };
    const quizIds = quiz ? G.shuffle(all.filter(id => m[id]).length >= 10 ? all.filter(id => m[id]) : all, 'q' + Date.now()).slice(0, 10) : [];
    const turn = () => {
      if (quiz && !quizIds.length) { finish(); return; } const id = quiz ? quizIds.shift() : choose(), isNew = !quiz && !m[id]; run.id = id; run.last = run.last.concat(id).slice(-4); serial++; R.count = R.asked;
      const r = DB.rules.r[id], e = r.ex[0], sc = [memScene(id, quiz ? 0 : isNew ? 0 : m[id][0])];
      if (isNew) sc.unshift(card(`Rule ${ruleNo(id)}: ${r.t}`, `${ruleText(id)}<p class="acon"><b>On the board:</b> ${esc(exText(e))}</p><p class="acnote">Read it aloud three times.</p>${listen(id)}`, { top: 'New rule', fen: e.f, ar: exArrows(e) }));
      R.items = [{ p: null, sc }]; R.i = 0; R.n = -1; nextScene(); redraw();
    };
    begin({ route: 'by-heart/' + (quiz ? 'quiz' : 'go'), kind: 'mem', title: quiz ? 'Wake-up quiz' : '100 rules by heart', back: START + '/mem', count: 0, items: [{ sc: [card(quiz ? 'Wake-up quiz' : '100 rules by heart', quiz ? '<p>Ten rules, no warning. An answer counts only when it is right and comes within 5 seconds after you have read the question.</p>' : '<p>1. Read the new rule aloud.</p><p>2. Answer when it comes back.</p><p>3. Later you say it without help.</p>', { top: '100 rules' })] }], turn,
      done: quiz ? 'Quiz finished' : 'Well done', nextText: () => (S && S.s.k === 'card' && !R.asked && !S.s.t.startsWith('Rule') ? 'Start' : 'Next'), quick: 0,
      onFirst: (ok, ms) => { const read = 1500 + S.s.t.length * 45, fast = ms <= read + 5000; if (quiz) { if (ok && fast) R.quick++; R.slow = ok && !fast; if (!ok && m[run.id]) set(run.id, false); } else set(run.id, ok); },
      foot: () => `${quiz ? `<p class="acnote">${S && S.done && R.slow ? 'Right, but too slow. ' : ''}In time: ${R.quick} of ${R.asked}.</p>` : `<p class="acnote">${memCount()} of 100 by heart. This rule: box ${m[run.id] ? m[run.id][0] : 0} of 5.</p>`}<div class="acfoot"><span></span><button class="aclink" data-ac="enough">Stop here</button></div>`,
      onEnd: () => { if (quiz) { T.quiz = Math.max(T.quiz || 0, R.quick); R.note = `${R.quick} of ${R.asked} in time. Best: ${T.quiz} of 10.`; save(); } else R.note = `${memCount()} of 100 by heart.`; if (R.asked >= 10) Progress.addXP(10); } });
  }

  function home() {
    const T = st(), seq = order(), nx = seq.find(id => !lesOK(id)) || seq[0], all = PARTS.flatMap(p => lessonsOf(p[0])), n = seq.filter(lesOK).length, today = T.day && T.day.d === dayNo(), w = weakest(), g = T.game, to = nextStep(), due = dueSkills().length;
    main.innerHTML = page('Learn like Adam', 'learn', `<section class="card achero"><h3>Find Adam’s move with your own eyes</h3><p>Six steps on every move: Guard, Strike, Read, Aim, Improve, Move.</p>${bar(n, seq.length)}<p class="acnote">${n} of ${seq.length} lessons done</p><a class="btn main wide" href="#${START}${to.h}">${n || Object.keys(T.bas || {}).length ? 'Next' : 'Start'}: ${esc(to.t)}</a></section>
      ${pathCard(all, seq, nx)}
      <section class="card"><b>My level</b><div class="seg acseg3">${LEVELS.map(([k, t]) => `<button class="${T.lv === k ? 'on' : ''}" aria-pressed="${T.lv === k}" data-ac="level" data-v="${k}">${t}</button>`).join('')}</div><p class="acnote">${LEVELS.find(x => x[0] === T.lv)[2]}</p></section>
      <div class="acways">
        <a class="card" href="#${START}/game"><span>♞</span><b>Whole game with Adam</b><small>${g && !g.over && g.moves.length ? `Continue against ${esc(bot(g.eng).name)}, move ${Math.floor(g.moves.length / 2) + 1}` : 'Against any bot, step by step'}</small></a>
        <a class="card" href="#${START}/daily"><span>🎯</span><b>Today’s practice</b><small>${due ? `${plural(due, 'skill')} to look at again` : today ? `Done: ${T.day.r} of 10. Again?` : w ? `10 questions on ${w[0]}` : '10 questions'}</small></a>
        <a class="card" href="#${START}/speed"><span>⚡</span><b>Speed plan</b><small>Get faster, step by step</small></a>
        <a class="card" href="#${START}/practice"><span>♾️</span><b>Practice without end</b><small>${(n => (n ? `${plural(n, 'position')} from Adam’s games` : 'New positions, one after another'))(practiceCount())}</small></a>
        <a class="card" href="#${START}/mine"><span>🔍</span><b>Adam on your game</b><small>His thoughts on every move</small></a>
        <a class="card" href="#${START}/rules"><span>📜</span><b>100 rules</b><small>${plural(Object.values(DB.rules.r).reduce((a, r) => a + r.ex.length, 0), 'board')}</small></a></div>
      <h3 class="achead">Lessons<small>How Adam thinks on every move</small></h3>
      ${PARTS.map(([id, t, d], i) => { const l = lessonsOf(id), k = l.filter(x => lesOK(x.id)).length; return part(id, l.some(x => x.id === nx), `${i + 1}. ${t}`, d, `${k}/${l.length}`, l.map(x => `<a class="acles" href="#${START}/l/${x.id}"><i>${lesOK(x.id) ? '✓' : T.les[x.id] ? '↻' : ''}</i><span>${esc(x.t)}${x.n ? `<small>${esc(x.n)}</small>` : ''}</span><em>${T.les[x.id] && T.les[x.id][1] ? `${T.les[x.id][0]}/${T.les[x.id][1]}` : '›'}</em></a>`).join('')); }).join('')}
      <h3 class="achead">Tools<small>What he does after he has seen something, with practice that never ends</small></h3>
      ${toolCards()}
      <h3 class="achead">The test<small>When you know the lessons and the tools</small></h3>
      ${examCard()}
      ${Object.values(T.st).some(v => v[1] >= 1) ? `<section class="card"><b>My steps</b>${stepBars(T.st)}</section>` : ''}`, 'achome');
  }

  /* ---------- pages ---------- */
  function view(r) {
    const [a, b] = r, h = r.join('/');
    if (failed) { failed = false; main.innerHTML = page('Learn like Adam', 'learn', emptyCard('📡', 'Course not loaded', 'Open it once with internet so it can be saved on this device.')); return; }
    if (!DB.course || !DB.rules || !DB.games || !DB.quiet) {
      main.innerHTML = page('Learn like Adam', 'learn', '<p class="muted center">Loading…</p>');
      if (!loading) loading = Promise.all(['course', 'rules', 'games', 'quiet'].map(load)).catch(() => { failed = true; }).then(() => { loading = null; redraw(); });
      return;
    }
    const focus = document.activeElement && document.activeElement.closest('.acboard') ? document.activeElement.dataset.sq : '';
    if (sheet && sheet.at !== h) sheet = null; if (a !== 'game') { sure = ''; }
    if (a !== 'mine' && a !== 'one') V = null; if (R && R.route !== h) { R = null; S = null; busy = ''; } if (a !== 't' && a !== 'mine' && a !== 'one') Q = null;
    const T = b && String(b).startsWith('mix-') ? String(b).slice(4) : b, tool = !R && a === 'b' ? X.DRILLS.filter(d => d.id === b || (T !== b && d.topic === T)) : a === 'how' && !R ? toolsOf(b).filter(d => !d.group) : null, back = START + (tool && tool[0] ? '/t/' + tool[0].topic : '');
    if (((tool && tool.length) || (['end', 'attack', 'how'].includes(a) && !R)) && !have(tool || [], 'Learn like Adam', back)) return;
    if (!a) home(); else if (a === 't') drawTopic(b); else if (a === 'rules') drawRules(); else if (a === 'mine') openMine(); else if (a === 'game') openGame(); else if (a === 'practice' && !R) openEndless(); else if (a === 'basics') drawBasics(); else if (a === 'speed') drawSpeed(); else if (a === 'mem') drawMem(); else if (a === 'exam' && b !== 'go' && b !== 'miss') drawExam();
    else if (a === 'l' && gate(b) && !R) drawGate(b);
    else if (a === 'one' && !R) { location.hash = '#' + START; return; }
    else { if (!R) { if (a === 'l') openLesson(b); else if (a === 'rule') openRule(b); else if (a === 'daily') { openDaily(); return; } else if (a === 'test' && testOf(b)) { openTest(b); return; } else if (a === 'b' && (b === 'mix' || drillOf(b) || X.TOPICS.some(t => 'mix-' + t.id === b))) openDrill(b); else if (a === 'how' && X.TOPICS.some(t => t.id === b)) openHow(b); else if (a === 'end' && X.ENDS.some(e => e.id === b)) openEnd(b); else if (a === 'attack') openAttack(b); else if (a === 'exam') { if (b === 'miss') openMisses(); else { openExam(); return; } } else if (a === 'by-heart') openMem(b === 'quiz'); else { location.hash = '#' + START; return; } } if (R && !R.drawn) drawRun(); }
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
    else if (w === 'word') { const s = S.s, x = G.WORDS[+v]; if (s.words.includes(x)) { good(true); S.msg = null; S.no = []; S.ph = 'end'; done(); S.g = new Chess(s.fen); S.last = ''; openWalk(S, s.fen, S.me, [calcFrame(s)]); return; } else { good(false); S.no.push(+v); S.msg = ['bad', 'Not that word.', level() === 'expert' ? 'Compare the pieces on both sides.' : G.WORDS.indexOf(s.word) > +v ? 'My position is worse than that.' : 'My position is better than that.']; } }
    else if (w === 'all') { const s = S.s; if (s.kind !== 'threat' && S.found.length < s.need) { good(false); S.msg = ['bad', 'There is more.', `I found ${S.found.length}. Look at every piece.`]; } else if (!S.found.length) { good(false); S.msg = ['bad', 'There is one.', 'Look at every piece.']; } else { good(true); done(); } }
    else if (w === 'retest') { openTest(R.route.slice(5)); return; }
    else if (w === 'next') { if (R.kind === 'game' && S.s.k === 'play') return commit(R.choice); if (R.kind === 'guess' && S.s.k === 'play') { R.ply++; return void guessTurn(); } if (R.kind === 'endless' && R.n + 1 >= item().sc.length) return void endlessTurn(); if (R.turn && R.n + 1 >= item().sc.length && R.i + 1 >= R.items.length) return void R.turn(); if (S.demoEnd) S.demoEnd(); nextScene(); }
    else if (w === 'keep') return commit(S.mine);
    else if (w === 'take') return commit(item().p.b);
    else if (w === 'try') { S.demoEnd(); S.bad = ''; }
    else if (w === 'show') { showAnswer(); return; }
    else if (w === 'replay') { openWalk(S, S.s.fen, S.me, [calcFrame(S.s)]); return; }
    else if (w === 'walk') { const p = S ? item().p : V.p[V.ply], F = calcFrames(p); openWalk(S || V, p.f, p.f.split(' ')[1], F, Math.max(0, F.findIndex(x => x.u === v))); return; }
    else if (w === 'q') { const p = S ? item().p : V.p[V.ply], F = questionFrames(p); openWalk(S || V, p.f, p.f.split(' ')[1], F, F.findIndex(x => x.id === v)); return; }
    else if (w === 'answer') { openWalk(S, S.s.fen, S.me, S.s.answers.map(r => answerFrame(r, S.s)), +v); return; }
    else if (w === 'qwalk') { openWalk(S, S.s.fen, S.me, quietFrames(S.s)); return; }
    else if (/^w(prev|next|skip|view|play|back|fwd|close)$/.test(w)) { walkAct(w, v); return; }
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
    else if (w === 'retry') { err = ''; if (R.kind === 'game') turn(); else if (R.kind === 'endless') endlessTurn(); else if (R.turn) R.turn(); else guessTurn(); return; }
    else if (w === 'anyway') { T.skip = T.skip || {}; T.skip[v] = 1; save(); }
    else if (w === 'auto') { T.auto = !T.auto; save(); }
    else if (w === 'relearn') { openDrill(v, true); return; }
    else if (w === 'hide') { hide = !hide; }
    else if (w === 'peek') { a.classList.add('seen'); return; }
    else if (w === 'speak') { speak(v.split(',')); return; }
    else if (w === 'said') { good(v === '1'); S.msg = null; done(); if (v === '1') { nextOf(); return; } }
    else if (w === 'source') { T.src = v; save(); R = null; S = null; err = ''; busy = ''; ahead = null; }
    else if (w === 'enough') { finish(); return; }
    else if (w === 'feed') { sfAsked = false; feed(R, R.keys); return; }
    else if (w === 'mygame' || w === 'turning') { const g = T.game; go(START + '/mine'); showGame({ moves: g.moves, white: g.color === 'w' ? 'You' : bot(g.eng).name, black: g.color === 'b' ? 'You' : bot(g.eng).name, me: g.color }, w === 'turning' ? +v : 0); return; }
    else if (w === 'read') { const g = readGame(document.getElementById('acpgn').value), b = document.getElementById('acbad'); if (g) showGame(g); else { b.hidden = false; b.textContent = 'I cannot read this game. Paste the moves like this: 1. e4 e5 2. Nf3 Nc6'; } return; }
    else if (w === 'pickgame') { const g = Games.list().find(x => String(x.id) === v); if (g) showGame(g); return; }
    else if (w === 'prev' || w === 'fwd' || w === 'goto') { const n = w === 'prev' ? V.ply - 1 : w === 'fwd' ? V.ply + 1 : +v; V.fwd = n === V.ply + 1; V.ply = Math.max(0, Math.min(V.moves.length, n)); think(); return; }
    else if (w === 'flip') { V.me = V.me === 'b' ? 'w' : 'b'; V.fwd = false; }
    else if (w === 'train') { trainMove(); return; }
    else if (w === 'outnew') { const b = learnRoute[2]; R = null; S = null; busy = ''; openEnd(b); }
    else if (w === 'qside') { const e = document.getElementById('acpgn'), t = e.value; drawReview.c = v; redraw(); document.getElementById('acpgn').value = t; return; }
    else if (w === 'qread') { const g = readGame(document.getElementById('acpgn').value), b = document.getElementById('acbad'); if (g && g.moves.length > 9) startReport(g, drawReview.c || 'w'); else { b.hidden = false; b.textContent = g ? 'This game is too short.' : 'I cannot read this game. Paste the moves like this: 1. e4 e5 2. Nf3 Nc6'; } return; }
    else if (w === 'qpick') { const g = Games.list().find(x => String(x.id) === v); if (g) startReport(Object.assign({ start: g.startFen }, g), g.me || (adamName(g.white) && !adamName(g.black) ? 'b' : 'w')); return; }
    else if (w === 'qclose') Q = null;
    else if (w === 'qsee') { const g = Q.g; go(START + '/mine'); showGame(Object.assign({}, g, { me: Q.me }), +v); return; }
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
    files: ['learn/adam/course.json', 'learn/adam/rules.json', 'learn/adam/games.json', 'learn/adam/quiet.json', 'learn/adam/more.json'],
    state: () => ({ R, S, V, DB, busy, err, sheet }),         // read by the tests
  };
})();
