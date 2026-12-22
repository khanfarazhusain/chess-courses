/* Adam 2.0 in the app's engine list: a separate copy of Adam (engines/adam/), so its rules can change
 * without touching the original. Load after engines.js and more-engines.js.
 *   Engines.bestMove('adam2', fen, opts) | Engines.adam2.review(moves, opts) | Engines.adam2.explain(fen, uci, opts)
 */
(function () {
  const E = window.Engines, { abs, W } = E.internals;
  function start() {
    const w = new Worker(abs('adam2/adam-worker.js'));
    const s = { worker: w, n: 0, wait: {} };
    w.onmessage = e => { const d = e.data, p = s.wait[d.id]; if (!p) return; delete s.wait[d.id]; d.ok ? p.res(d.r) : p.rej(new Error(d.error)); };
    w.onerror = e => { Object.values(s.wait).forEach(p => p.rej(new Error(e.message || 'Adam 2.0 stopped'))); s.wait = {}; E.stop('adam2'); };
    s.call = msg => new Promise((res, rej) => { const id = ++s.n; s.wait[id] = { res, rej }; w.postMessage({ ...msg, id }); });
    return s;
  }
  const call = msg => (W.adam2 || (W.adam2 = start())).call(msg);
  E.register('adam2', {
    label: 'Adam 2.0 (rule-based coach)', builtin: true, files: [],
    note: 'Built into the app: no download. Plays by the rules of the course and explains every move.',
    move: (fen, o = {}) => call({ type: 'think', fen, opts: o }),
  });
  E.sources.adam2 = 'https://github.com/khanfarazhusain/chess-courses/tree/main/app/engines/adam';
  E.licences.push(() => `<b>Adam 2.0</b>, this app's own rule-based engine and coach, built from this app's course lessons; part of this app (AGPL v3).`);
  E.adam2 = {
    review: (moves, opts) => call({ type: 'review', moves, opts }),
    explain: (fen, uci, opts) => call({ type: 'explain', fen, uci, opts }),
  };
})();
