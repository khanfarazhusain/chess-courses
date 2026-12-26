/* Adam 2.0 in the app's engine list: a separate copy of Adam (engines/adam/), so its rules can change
 * without touching the original. Load after engines.js and more-engines.js.
 *   Engines.bestMove('adam2', fen, opts) | Engines.adam2.review(moves, opts) | Engines.adam2.explain(fen, uci, opts)
 */
(function () {
  const E = window.Engines, { abs, W } = E.internals;
  /* Separate workers ("lanes") so that one job does not wait behind another: the opponent's move (adam2),
   * the coach's suggestion (adam2coach), and checking moves already played (adam2check). Same engine in each. */
  function start(key) {
    const w = new Worker(abs(key.startsWith('adam3') ? 'adam3/adam-worker.js' : 'adam2/adam-worker.js'));
    const s = { worker: w, n: 0, wait: {} };
    w.onmessage = e => { const d = e.data, p = s.wait[d.id]; if (!p) return; delete s.wait[d.id]; d.ok ? p.res(d.r) : p.rej(new Error(d.error)); };
    w.onerror = e => { Object.values(s.wait).forEach(p => p.rej(new Error(e.message || 'Adam 2.0 stopped'))); s.wait = {}; E.stop(key); };
    s.call = msg => new Promise((res, rej) => { const id = ++s.n; s.wait[id] = { res, rej }; w.postMessage({ ...msg, id }); });
    return s;
  }
  const call = (msg, key = 'adam2') => (W[key] || (W[key] = start(key))).call(msg);
  E.register('adam2', {
    label: 'Adam 2.0 (rule-based coach)', builtin: true, files: [],
    note: 'Built into the app: no download. Plays by the rules of the course and explains every move.',
    move: (fen, o = {}) => { const { lane, ...opts } = o; return call({ type: 'think', fen, opts }, lane ? 'adam2' + lane : 'adam2'); },
  });
  E.sources.adam2 = 'https://github.com/khanfarazhusain/chess-courses/tree/main/app/engines/adam';
  E.licences.push(() => `<b>Adam 2.0</b>, this app's own rule-based engine and coach, built from this app's course lessons; part of this app (AGPL v3).`);
  /* How deep Adam 2.0 analyses (coach, game review, Puzzle Lab, Calculation Lab): 1-5, chosen by the user. */
  /* Adam 3.0: the same rules, but it calculates only the way the course teaches (engines/adam3/). A level adds one step
   * of the method; no clock. */
  E.register('adam3', {
    label: 'Adam 3.0 (course method only)', builtin: true, files: [],
    note: 'Built into the app. Calculates only by the course method, so you can repeat every step. Weaker than Adam 2.0.',
    move: (fen, o = {}) => { const { lane, ...opts } = o; return call({ type: 'think', fen, opts }, 'adam3' + (lane || '')); },
  });
  const LKEY3 = 'chesscourse.adam3.level';
  E.adam3 = {
    level: () => { let n = 5; try { n = +localStorage.getItem(LKEY3) || 5; } catch (e) { /* no storage */ } return Math.min(5, Math.max(1, n)); },
    setLevel: n => { try { localStorage.setItem(LKEY3, String(n)); } catch (e) { /* storage full */ } },
    review: (moves, opts) => call({ type: 'review', moves, opts }, 'adam3check'),
    explain: (fen, uci, opts) => call({ type: 'explain', fen, uci, opts }, 'adam3check'),
  };
  const LKEY = 'chesscourse.adam2.level';
  E.adam2 = {
    level: () => { let n = 5; try { n = +localStorage.getItem(LKEY) || 5; } catch (e) { /* no storage */ } return Math.min(5, Math.max(1, n)); },
    setLevel: n => { try { localStorage.setItem(LKEY, String(n)); } catch (e) { /* storage full */ } },
    value: (fen, ms) => call({ type: 'value', fen, ms }, 'adam2strip'),     // centipawns for the side to move (play/strip.js)
    review: (moves, opts) => call({ type: 'review', moves, opts }, 'adam2check'),
    explain: (fen, uci, opts) => call({ type: 'explain', fen, uci, opts }, 'adam2check'),
  };
})();
