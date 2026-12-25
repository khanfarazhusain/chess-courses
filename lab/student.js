/* Student Adam, version 0: only steps a person can do at the board, always in the same order.
 *   1 mate in one.  2 for every move: his best answer, then the captures; keep the moves that leave me the most material.
 *   3 among them, the first line of the checklist that applies; a tie goes to the more central square.
 *   node app/engines/adam2/tools/match_adam.js <dir with this as adam.js> app/engines/adam2 100 */
const path = require('path');
const S = require(path.join(__dirname, 'adam-search.js'));
const centre = s => 7 - Math.abs(2 * (s.charCodeAt(0) - 97) - 7) / 2 - Math.abs(2 * (+s[1] - 1) - 7) / 2;
function think(fen) {
  const g = new root.Chess(fen), me = g.turn(), moves = g.moves({ verbose: true });
  if (!moves.length) return { bestmove: null };
  const uci = m => m.from + m.to + (m.promotion || '');
  for (const m of moves) { g.move(m); const mate = g.in_checkmate(); g.undo(); if (mate) return { bestmove: uci(m) }; }
  const R = S.analyse(fen, { maxDepth: 2, minDepth: 2, timeMs: 5000, gate: 100000 });
  const by = new Map(R.moves.map(q => [q.uci, q]));
  const score = m => { const q = by.get(uci(m)); if (!q) return -1e9; return Math.abs(q.v) > 90000 ? q.v * 100 : q.leafMat - q.startMat; };
  const best = Math.max(...moves.map(score));
  const safe = moves.filter(m => score(m) >= best - 50);
  const pieces = g.board().flat().filter(p => p && p.type !== 'p' && p.type !== 'k').length, ending = pieces <= 6;
  const rank = m => (me === 'w' ? +m.to[1] : 9 - +m.to[1]), home = m => rank({ to: m.from }) === 1;
  const LIST = [
    m => m.captured,                                                      // take what is free or an even trade that is safe
    m => m.flags.includes('k') || m.flags.includes('q'),                   // castle
    m => !ending && m.piece === 'p' && 'de'.includes(m.from[0]) && (rank(m) === 4 || rank(m) === 3) && g.history().length < 8,
    m => !ending && (m.piece === 'n' || m.piece === 'b') && home(m) && centre(m.to) >= 3,
    m => ending && m.piece === 'p' && rank(m) >= 4,                        // push a pawn in the ending
    m => ending && m.piece === 'k' && centre(m.to) > centre(m.from),       // the king comes to the centre
    m => !ending && m.piece === 'r' && home(m) && !g.board().some(row => row[m.to.charCodeAt(0) - 97] && row[m.to.charCodeAt(0) - 97].type === 'p' && row[m.to.charCodeAt(0) - 97].color === me),
    m => m.piece !== 'k' && m.piece !== 'p' && centre(m.to) > centre(m.from),   // the worst placed piece comes nearer
    m => m.piece === 'p',
    () => true,
  ];
  for (const test of LIST) {
    const fit = safe.filter(test);
    if (fit.length) return { bestmove: uci(fit.sort((p, q) => centre(q.to) - centre(p.to) || (uci(p) < uci(q) ? -1 : 1))[0]) };
  }
}
const root = typeof global !== 'undefined' ? global : self;
module.exports = { think };
