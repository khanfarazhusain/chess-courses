/* FHK in the app's engine list: FARAZ's own engine from the 64 Squares app (minds-eye-chess/engine; see VERSION.json).
 * It runs in its own Web Worker (me-worker.js), so the screen never waits for it. Load after engines.js.
 *   Engines.fhk.analyze(fen, {time, depth, fens}) -> {bestMove, eval, reasons:[...], score:{cp|mate}, evalText, depth, line, ms, ...}
 *   Engines.bestMove('fhk', fen, {level:1-5, fens, clock, moveOnly:true}) -> the app's usual answer
 * eval: centipawns for the side to move. */
(function () {
  const E = window.Engines, { abs, W } = E.internals;
  // the first two look a fixed number of moves ahead (weaker), the others think for a fixed time
  const LEVELS = [{ depth: 2, time: 5000 }, { depth: 4, time: 5000 }, { time: 300 }, { time: 1000 }, { time: 3000 }];
  function start(key) {
    const w = new Worker(abs('fhk/me-worker.js')), s = { worker: w, n: 0, wait: {} };
    w.onmessage = e => { const d = e.data, p = s.wait[d.id]; if (!p) return; delete s.wait[d.id]; d.ok ? p.res(d.result) : p.rej(new Error(d.error)); };
    w.onerror = e => { Object.values(s.wait).forEach(p => p.rej(new Error(e.message || 'FHK stopped'))); s.wait = {}; E.stop(key); };
    s.call = msg => new Promise((res, rej) => { const id = ++s.n; s.wait[id] = { res, rej }; w.postMessage({ ...msg, id }); });
    return s;
  }
  // lanes: its own moves, the coach, and the check of moves already played do not wait for each other
  const call = (msg, key = 'fhk') => (W[key] || (W[key] = start(key))).call(msg);
  function move(fen, o = {}) {
    const l = LEVELS[Math.min(5, Math.max(1, o.level || 4)) - 1], c = o.clock;
    const time = c ? Math.max(50, Math.min(l.time, c.me / 25 + (c.inc || 0) * 0.8)) : l.time;
    return call({ cmd: 'think', fen, fens: o.fens || [], depth: l.depth || 0, time, reasons: !o.moveOnly });
  }
  const limits = o => { const l = LEVELS[Math.min(5, Math.max(1, o.level || 4)) - 1]; return { depth: l.depth || 0, time: l.time }; };
  const coach = (fen, o = {}) => call({ cmd: 'coach', fen, fens: o.fens || [], moves: o.moves || [], ...limits(o) }, 'fhkcoach');
  const LKEY = 'chesscourse.fhk.level';
  E.register('fhk', {
    label: 'FHK (own engine)', builtin: true, files: [],
    note: 'Built into the app: no download. Strong engine with its own neural network, and it says why it played its move.',
    move: (fen, o = {}) => (o.lane === 'coach' ? coach(fen, o) : move(fen, o)),
  });
  E.fhk = {
    analyze: async (fen, o = {}) => { const r = await call({ cmd: 'think', fen, fens: o.fens || [], time: o.time || 1000, depth: o.depth || 0, reasons: true }); return { bestMove: r.bestmove, ...r }; },
    coach,                                                 // the move with everything a student can learn from it (fhk-coach.js)
    explain: (fen, uci, o = {}) => call({ cmd: 'explain', fen, uci, fens: o.fens || [], moves: o.moves || [], ...limits(o) }, 'fhkcheck'),
    level: () => { let n = 4; try { n = +localStorage.getItem(LKEY) || 4; } catch (e) { /* no storage */ } return Math.min(5, Math.max(1, n)); },
    setLevel: n => { try { localStorage.setItem(LKEY, String(n)); } catch (e) { /* storage full */ } },
    core: () => call({ cmd: 'core' }),                     // 'wasm-net' = full strength, 'js' = the slower fallback
    newGame: () => call({ cmd: 'newgame' }),
  };
  E.sources.fhk = 'https://github.com/khanfarazhusain/minds-eye-chess/tree/main/engine';
  E.licences.push(() => `<b>FHK</b>, this app's owner's own engine and neural network (FHK-Net), from the 64 Squares app. Source: <a href="${E.sources.fhk}" target="_blank" rel="noopener">minds-eye-chess</a>.`);
})();
