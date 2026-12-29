/* Adam 5.0. The order of a move is the order a student is taught:
 *   1 The opening the player chose, then the course's book, each move checked for safety first.
 *   2 Calculate every move, every reply, until the position is quiet.
 *   3 Among moves that are as good as each other, take the one with a reason a student can see (the Burger
 *     method: it hits, forks, checks, takes, defends ...).
 *   Adam.think(fen, {moves, fens, level:1-5, opening}) -> {bestmove, san, reasons, source, depth, value, ms} */
(function (root) {
  'use strict';
  const isNode = typeof module !== 'undefined' && module.exports;
  if (isNode && !root.BurgerScan) require('../../burger/scan.js');
  const SEARCH = isNode ? require('./adam-search.js') : root.AdamSearch;
  const MOT = isNode ? require('../adam2/adam-motifs.js') : root.AdamMotifs;
  const MS = { 1: 150, 2: 400, 3: 1000, 4: 2000, 5: 4000 };
  const BOOK_SLACK = 45, SAME = 12;                    // centipawns: a book move may cost this much; "as good as each other"
  const scan = () => root.BurgerScan;
  const reasonsFor = (fen, uci) => { try { return scan().does(fen, uci).map(d => d.t); } catch (e) { return []; } };

  function think(fen, opts = {}) {
    const t0 = Date.now(), C = root.Chess, ch = new C(fen);
    if (!ch.moves().length) return { bestmove: null, san: null };
    const ms = Math.round((MS[opts.level] || MS[5]) * (+opts.scale || (isNode && +process.env.ADAM5_SCALE) || 1));
    const R = SEARCH.analyse(fen, { timeMs: ms, speed: 1, gate: BOOK_SLACK + 1, minDepth: 4, history: opts.fens || [] });
    const best = R.value, val = new Map(R.moves.map(m => [m.uci, m]));
    const safe = u => { const m = val.get(u); return !!m && m.exact && m.v >= best - BOOK_SLACK; };
    let pick = null, source = 'calculation';
    const rep = opts.opening ? MOT.repMove(opts.opening, fen) : null;
    if (rep && safe(rep.uci)) { pick = rep.uci; source = rep.name; }
    if (!pick) {
      const b = MOT.bookMoves(fen).filter(q => safe(q.uci)).sort((p, q) => q.n - p.n)[0];
      if (b) { pick = b.uci; source = 'course book'; }
    }
    if (!pick) {
      pick = R.best;
      if (Math.abs(best) < 90000) {                     // never trade a mate for a prettier move
        let most = reasonsFor(fen, pick).length;
        for (const m of R.moves) if (m.exact && m.v >= best - SAME) { const n = reasonsFor(fen, m.uci).length; if (n > most) { most = n; pick = m.uci; } }
      }
    }
    const san = ch.move({ from: pick.slice(0, 2), to: pick.slice(2, 4), promotion: pick[4] }).san;
    return { bestmove: pick, san, source, reasons: reasonsFor(fen, pick), depth: R.depth, value: (val.get(pick) || R).v ?? best, ms: Date.now() - t0 };
  }
  const Adam = { think, version: '5.0' };
  if (isNode) module.exports = Adam; else root.Adam5 = Adam;
})(typeof self !== 'undefined' ? self : typeof window !== 'undefined' ? window : global);
