/* Horizon behind the same door as FHK's core: FHKW.go(pos, {time, depth, moves, prev, onIter}) (engines/fhk/fhk-wasm.js).
 * Every move and every value comes from FARAZ's own search in horizon-engine.js, which is loaded first and not changed.
 * This file only adds what the coach needs around it: the line it expects (from its hash table), the value after every
 * depth, a search of chosen moves only, and that a position which was already on the board counts as a draw. */
var FHKW = (function () {
  const E = MEEngine, INF = 100000, MATED = 50000, isMate = s => Math.abs(s) > 40000;
  const nameOf = q => 'abcdefgh'[q & 7] + (8 - (q >> 3)), uciOf = m => nameOf(m & 63) + nameOf((m >> 6) & 63) + ['', '', 'n', 'b', 'r', 'q'][(m >> 12) & 15];
  const keyOf = p => Array.prototype.join.call(p.b, '') + '|' + p.side + '|' + p.castle;
  // FHK's board (120 squares, black = 8 + piece) -> Horizon's (64 squares, black = minus)
  function convert(p) {
    const board = new Int8Array(64);
    for (let i = 0; i < 64; i++) { const x = p.b[21 + (i & 7) + 10 * (i >> 3)]; board[i] = x & 8 ? -(x & 7) : x; }
    return { board, side: p.side ? -1 : 1, castle: p.castle, ep: p.ep ? (((p.ep / 10) | 0) - 2) * 8 + (p.ep % 10) - 1 : -1 };
  }
  function limit(ms) { startTime = performance.now(); timeLimit = ms; stopSearch = false; }
  // the best move of a position as the hash table remembers it: exact values only
  function known(h) {
    const [a, b] = computeHash(h.board, h.side, h.castle, h.ep), i = a & TT_MASK;
    return ttHashHi[i] === b && ttHashLo[i] === a && ttFlag[i] === TT_EXACT ? ttMove[i] : 0;
  }
  // the line behind a move. Where the table has forgotten a move, a short search finds it again
  function lineOf(pos, first, depth, fill) {
    const p = new E.Position(pos.fen()), pv = [first], seen = new Set([keyOf(p)]); if (!p.make(first)) return { pv, mate: false };
    for (;;) {
      const legal = p.legalMoves(), k = keyOf(p); if (!legal.length) return { pv, mate: p.inCheck() };
      if (seen.has(k) || pv.length >= depth + 4) break; seen.add(k);
      const h = convert(p), left = depth - pv.length; let m = known(h);
      if (!m && fill && left > 0) { limit(fill); alphaBeta(h.board, h.side, h.castle, h.ep, Math.min(left, 3), -INF, INF, pv.length); m = stopSearch ? 0 : known(h); }
      const u = m && uciOf(m), q = u && legal.find(x => p.uci(x) === u); if (!q) break;
      p.make(q); pv.push(q);
    }
    return { pv, mate: false };
  }
  const scoreOf = (s, l) => { if (!isMate(s)) return s; const n = l.mate ? l.pv.length : Math.max(l.pv.length, MATED - Math.abs(s)); return Math.sign(s) * (E.MATE - n); };

  function go(pos, o = {}) {
    const h = convert(pos), t0 = performance.now(), time = o.time || 1000, legal = new Map(pos.legalMoves().map(m => [pos.uci(m), m]));
    let list = generatePseudoMoves(h.board, h.side, h.castle, h.ep).filter(m => { const q = legal.get(uciOf(m)); return q && (!o.moves || !o.moves.length || o.moves.includes(q)); });
    if (!list.length) return null;
    const s = scoreMoves(h.board, list, known(h)), order = list.map((m, i) => i).sort((a, b) => s[b] - s[a]); list = order.map(i => list[i]);
    const been = new Set((o.prev || []).map(keyOf)), draw = new Set();
    if (been.size) for (const m of list) { const p = new E.Position(pos.fen()); if (p.make(legal.get(uciOf(m))) && been.has(keyOf(p))) draw.add(m); }
    nodes = 0; let best = list[0], score = 0, done = 0, line = null;
    for (let d = 1; d <= (o.depth || 60); d++) {
      limit(d === 1 ? 1e9 : time - (performance.now() - t0)); if (timeLimit <= 0) break;
      let alpha = -INF, top = 0;
      for (const m of list) {
        const u = makeMove(h.board, m, h.side, h.castle, h.ep);
        const v = draw.has(m) ? 0 : -alphaBeta(h.board, -h.side, u.newCastle, u.newEp, d - 1, -INF, -alpha, 1);
        unmakeMove(h.board, m, h.side, u);
        if (stopSearch) break;                                 // out of time: only moves that were finished count
        if (v > alpha) { alpha = v; top = m; }
      }
      if (!top) break;
      best = top; score = alpha; list = [top].concat(list.filter(m => m !== top));
      if (stopSearch) { line = null; break; }
      done = d; line = lineOf(pos, legal.get(uciOf(top)), d, 0);
      if (o.onIter) o.onIter({ move: line.pv[0], depth: d, score: scoreOf(score, line), nodes, pv: line.pv });
      if (isMate(score)) break;
      if (list.length === 1 && !o.moves && d >= 6) break;      // only one legal move
    }
    const n = nodes, l = lineOf(pos, legal.get(uciOf(best)), done, Math.max(15, Math.min(150, time / 10)));
    return { move: l.pv[0], score: scoreOf(score, l), depth: done, pv: l.pv, nodes: n };
  }
  const clear = () => [ttHashHi, ttHashLo, ttDepth, ttFlag, ttScore, ttMove].forEach(t => t.fill(0));
  return { go, clear, ok: () => true, convert, limit, uciOf };
})();
