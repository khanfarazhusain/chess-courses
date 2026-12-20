// Self-play checks of the endgame. usage: node test_endgame.js
global.self = global; global.window = global;
require('../../../practice/chess.js'); require('../book.js'); const Adam2 = require('../adam2.js');
let bad = 0;
const report = (name, ok, info) => { if (!ok) bad++; console.log(ok ? 'ok  ' : 'FAIL', name.padEnd(34), info); };
// the side with the material plays Adam 2.0 against an Adam 2.0 defender until mate, promotion or the limit
function run(name, fen, limit, done) {
  const g = new Chess(fen), fens = [], t0 = Date.now(); let n = 0, ok = false;
  while (n < limit) {
    const r = Adam2.think(g.fen(), { fens }); if (!r.bestmove) break;
    fens.push(g.fen()); const m = g.move(r.san); n++;
    if (done(g, m)) { ok = true; break; }
    if (g.game_over()) break;
  }
  report(name, ok, `${n} plies, ${Math.round((Date.now() - t0) / Math.max(n, 1))} ms/move, end ${g.fen()}`);
}
run('queen mate', '8/8/8/4k3/8/8/8/Q3K3 w - - 0 1', 60, g => g.in_checkmate());
run('rook mate', '8/8/8/4k3/8/8/8/R3K3 w - - 0 1', 90, g => g.in_checkmate());
run('escorts and queens the pawn', '8/8/6k1/8/8/8/P6K/8 w - - 0 1', 20, (g, m) => !!m.promotion);
run('king and pawn to queen', '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1', 30, (g, m) => !!m.promotion);
const r = Adam2.think('8/5pk1/8/8/8/8/1r3PK1/R7 w - - 0 40');
report('112 endgame points', r.phase.name === 'endgame' && r.points.length === 112, `${r.san}, ${r.points.filter(p => p.status === 'followed').length} followed, ${r.points.filter(p => p.status.startsWith('cannot')).length} cannot be checked`);
process.exit(bad ? 1 : 0);
