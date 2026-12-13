/* Adam in the app's engine list (load after engines.js and more-engines.js).
 *
 *   Engines.bestMove('adam', fen, {level: 1-4, moves:[uci from the start], fens:[earlier fens]})
 *     -> {bestmove, san, phase:{name, why}, verdict, mode, reasons:[...], loop:[8 steps], rules:[...], candidates, ms}
 *   Engines.adam.review(moves, {color:'w'|'b', level})   -> {moments:[...], conclusion}   (after the game)
 *   Engines.adam.explain(fen, uci, opts)                   -> how Adam judges one move     (for the coach)
 *
 * Adam is built into the app: nothing to download, works offline, no neural network and no borrowed search engine.
 */
(function () {
  const E = window.Engines, { abs, W } = E.internals;
  function start() {
    const w = new Worker(abs('adam/adam-worker.js'));
    const s = { worker: w, n: 0, wait: {} };
    w.onmessage = e => { const d = e.data, p = s.wait[d.id]; if (!p) return; delete s.wait[d.id]; d.ok ? p.res(d.r) : p.rej(new Error(d.error)); };
    w.onerror = e => { Object.values(s.wait).forEach(p => p.rej(new Error(e.message || 'Adam stopped'))); s.wait = {}; E.stop('adam'); };
    s.call = msg => new Promise((res, rej) => { const id = ++s.n; s.wait[id] = { res, rej }; w.postMessage({ ...msg, id }); });
    return s;
  }
  const call = msg => (W.adam || (W.adam = start())).call(msg);
  E.register('adam', {
    label: 'Adam (rule-based coach)', builtin: true, files: [],
    note: 'Built into the app: no download. Plays by the rules of the course and explains every move.',
    move: (fen, o = {}) => call({ type: 'think', fen, opts: o }),
  });
  E.adam = {
    review: (moves, opts) => call({ type: 'review', moves, opts }),
    explain: (fen, uci, opts) => call({ type: 'explain', fen, uci, opts }),
  };
  E.sources.adam = 'https://github.com/khanfarazhusain/chess-courses/tree/main/app/engines/adam';
  E.licences.push(() => `<b>Adam</b>, this app's own rule-based engine and coach, built from the course's guide <i>How to really play a chess game</i>; part of this app (AGPL v3).`);
})();
