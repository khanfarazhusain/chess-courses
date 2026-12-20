/* Adam 2.0 in the app's engine list (load after engines.js).
 *   Engines.bestMove('adam2', fen, {opening: lesson id or '', moves:[uci from the start]}) */
(function () {
  const E = window.Engines, { abs, W } = E.internals;
  function start() {
    const w = new Worker(abs('adam2/adam2-worker.js?v=5'));
    const s = { worker: w, n: 0, wait: {} };
    w.onmessage = e => { const d = e.data, p = s.wait[d.id]; if (!p) return; delete s.wait[d.id]; d.ok ? p.res(d.r) : p.rej(new Error(d.error)); };
    w.onerror = e => { Object.values(s.wait).forEach(p => p.rej(new Error(e.message || 'Adam 2.0 stopped'))); s.wait = {}; E.stop('adam2'); };
    s.call = msg => new Promise((res, rej) => { const id = ++s.n; s.wait[id] = { res, rej }; w.postMessage({ ...msg, id }); });
    return s;
  }
  E.register('adam2', {
    label: 'Adam 2.0 (course student)', builtin: true, files: [],
    note: 'Built into the app: no download. Follows the course takeaways and explains every move in detail.',
    move: (fen, o = {}) => (W.adam2 || (W.adam2 = start())).call({ fen, opts: o }),
  });
})();
