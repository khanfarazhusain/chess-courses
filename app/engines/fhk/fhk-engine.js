/* FHK in the app's engine list: FARAZ's own engine from the 64 Squares app (minds-eye-chess/engine; see VERSION.json).
 * It runs in its own Web Worker (me-worker.js), so the screen never waits for it. Load after engines.js.
 *   Engines.fhk.analyze(fen, {time, depth, fens}) -> {bestMove, eval, reasons:[...], score:{cp|mate}, evalText, depth, line, ms, ...}
 *   Engines.bestMove('fhk', fen, {level:1-5, fens, clock, moveOnly:true}) -> the app's usual answer
 * eval: centipawns for the side to move. */
(function () {
  const E = window.Engines, { abs, W } = E.internals;
  E.own = function (ID, { name, file, levels: LEVELS, start: extra = {}, coach: fast = null }) {
  function start(key) {
    const w = new Worker(abs(file)), s = { worker: w, n: 0, wait: {} };
    w.onmessage = e => { const d = e.data, p = s.wait[d.id]; if (!p) return; delete s.wait[d.id]; d.ok ? p.res(d.result) : p.rej(new Error(d.error)); };
    w.onerror = e => { e.preventDefault(); if (W[key] !== s) return; Object.values(s.wait).forEach(p => p.rej(new Error(e.message || name + ' stopped'))); s.wait = {}; E.stop(key); };
    s.call = msg => new Promise((res, rej) => { const id = ++s.n; s.wait[id] = { res, rej }; w.postMessage({ ...msg, id }); });
    return s;
  }
  // lanes: its own moves, the coach, and the check of moves already played do not wait for each other
  const call = (msg, key = ID) => (W[key] || (W[key] = start(key))).call(msg);
  // the opening chosen for it (play/opening-line.js): the move of that opening, or null when the position is not in it
  const lineOf = (fen, o) => (o.opening && window.OpeningLine ? OpeningLine.at(o.opening, fen) : null);
  const named = (r, line) => (r.reasons ? { ...r, reasons: [`Your chosen opening: ${line.name}.`, ...r.reasons] } : r);
  async function move(fen, o = {}) {
    const line = await lineOf(fen, o);
    if (line) { const q = new Chess(fen).move({ from: line.uci.slice(0, 2), to: line.uci.slice(2, 4), promotion: line.uci[4] }); if (o.moveOnly) return { bestmove: line.uci, san: q.san, book: true, ms: 0 }; return coach(fen, { ...o, uci: line.uci }); }
    const l = LEVELS[Math.min(5, Math.max(1, o.level || 4)) - 1], c = o.clock;
    const time = c ? Math.max(50, Math.min(l.time, c.me / 25 + (c.inc || 0) * 0.8)) : l.time;
    return call({ cmd: 'think', fen, fens: o.fens || [], depth: l.depth || 0, time, reasons: !o.moveOnly, ...extra });
  }
  // fast: an engine that coaches with fixed short times (look = the first look, below level 5; quick = for each side question)
  const limits = o => { if (fast) return { quick: fast.quick, time: Math.min(o.time || 1e9, (o.level || 5) < 5 ? fast.look : fast.time) }; const l = LEVELS[Math.min(5, Math.max(1, o.level || 4)) - 1]; return { depth: l.depth || 0, time: o.time || l.time }; };
  async function coach(fen, o = {}) {
    const found = await lineOf(fen, o), line = found && (!o.uci || o.uci === found.uci) ? found : null;
    const r = await call({ cmd: 'coach', fen, fens: o.fens || [], moves: o.moves || [], uci: o.uci || (line && line.uci) || null, line: !!line, ...limits(o) }, ID + 'coach' + (o.own || ''));
    return line ? named(r, line) : r;
  }
  /* Moves already played are checked by several workers at once, so a whole game does not take minutes. */
  const LANES = Math.max(1, Math.min(4, (navigator.hardwareConcurrency || 2) - 1));
  async function explain(fen, uci, o = {}) {
    const line = await lineOf(fen, o), t = await call({ cmd: 'explain', fen, uci, fens: o.fens || [], moves: o.moves || [], ...limits(o) }, ID + 'check' + (o.lane || ''));
    return line && line.uci === uci ? OpeningLine.kept(t, line) : t;
  }
  const drop = own => [ID + 'coach', ID + 'check'].forEach(k => { if (W[k + own] && Object.keys(W[k + own].wait).length) E.stop(k + own); });   // the page has moved on: stop its unfinished work
  const freeLanes = () => { for (let i = 1; i < LANES; i++) { const k = ID + 'check' + i; if (W[k] && !Object.keys(W[k].wait).length) E.stop(k); } };
  const STEP = { 1: 'Step 1: read his move first', 4: 'Step 4: list every check, capture and threat', 7: 'Step 7: check his checks, captures and threats before you let go', opening: 'Room one: the opening rules', middlegame: 'Room two: the middlegame rules', endgame: 'Room three: the endgame rules' };
  // a whole game, in the same form as Adam 2.0's review: the moments that cost something, and the one step to work on
  async function review(moves, o = {}) {
    const c = new Chess(o.startFen || undefined), fens = [c.fen()], jobs = [], moments = [];
    moves.forEach((u, i) => { if (c.turn() === (o.color || 'w')) jobs.push(i); c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); fens.push(c.fen()); });
    await Promise.all(Array.from({ length: LANES }, async (_, lane) => { while (jobs.length) { const i = jobs.shift(), t = await explain(fens[i], moves[i], { level: 5, moves: moves.slice(0, i), fens: fens.slice(0, i), lane }); if (t.ok && t.lost >= 80) moments.push({ ply: i, move: t.move.san, best: t.adam.san, step: t.step, note: t.note, lost: t.lost }); } }));
    freeLanes(); moments.sort((p, q) => p.ply - q.ply);
    const n = {}; moments.forEach(m => { n[m.step] = (n[m.step] || 0) + (m.lost >= 150 ? 3 : 1); });
    const top = Object.keys(n).sort((p, q) => n[q] - n[p])[0];
    return { moments, conclusion: top ? `${STEP[top]}. Work on this one step first.` : `${name} found no move that cost much.`, stepName: top ? STEP[top] : null };
  }
  E[ID] = {
    move: (fen, o = {}) => (o.lane === 'coach' ? coach(fen, o) : move(fen, o)),
    analyze: async (fen, o = {}) => { const r = await call({ cmd: 'think', fen, fens: o.fens || [], time: o.time || 1000, depth: o.depth || 0, reasons: true }); return { bestMove: r.bestmove, ...r }; },
    coach,                                                 // the move with everything a student can learn from it (fhk-coach.js)
    explain, review, freeLanes, drop, LANES,
    level: () => 5, setLevel: () => {},                    // as a coach it always uses its highest level
    value: async (fen, ms) => { const r = await call({ cmd: 'think', fen, time: ms }, ID + 'strip'); return r.score.mate != null ? Math.sign(r.score.mate) * (100000 - Math.abs(r.score.mate)) : r.score.cp; },   // play/strip.js
    core: () => call({ cmd: 'core' }),                     // FHK: 'wasm-net' = full strength, 'js' = the slower fallback
    newGame: () => call({ cmd: 'newgame' }),
  };
  return E[ID];
  };
  // the first two look a fixed number of moves ahead (weaker), the others think for a fixed time
  const fhk = E.own('fhk', { name: 'FHK', file: 'fhk/me-worker.js', levels: [{ depth: 2, time: 5000 }, { depth: 4, time: 5000 }, { time: 300 }, { time: 1000 }, { time: 3000 }] });
  E.register('fhk', {
    label: 'FHK (own engine)', builtin: true, files: [],
    note: 'Built into the app: no download. Strong engine with its own neural network, and it says why it played its move.', move: fhk.move,
  });
  E.sources.fhk = 'https://github.com/khanfarazhusain/minds-eye-chess/tree/main/engine';
  E.licences.push(() => `<b>FHK</b>, this app's owner's own engine and neural network (FHK-Net), from the 64 Squares app. Source: <a href="${E.sources.fhk}" target="_blank" rel="noopener">minds-eye-chess</a>.`);
})();
