// Quick checks of Adam on known positions. usage: node app/engines/adam/tools/test_adam.js   (exits 1 on a failure)
global.window = global; require(require('path').join(__dirname, '../../../practice/chess.js'));
const Adam = require(require('path').join(__dirname, '../adam.js'));
const T = [
  ['mates in one (Scholar)', 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR w KQkq - 4 4', r => r.san === 'Qxf7#'],
  ['stops the Scholar mate', 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR b KQkq - 3 3', r => ['Nf6', 'Qf6', 'Qe7', 'd5'].includes(r.san)],
  ['back-rank mate', '6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1', r => r.san === 'Ra8#'],
  ['takes a free queen', 'rnb1kbnr/pppp1ppp/8/4p3/4P2q/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3', r => r.san === 'Nxh4'],
  ['opening: a central first move or a knight', 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', r => ['e4', 'd4', 'Nf3', 'Nc3', 'c4'].includes(r.san) && r.phase.name === 'opening'],
  ['endgame: 10-point rule phase', '8/5k2/8/8/8/8/3K4/R7 w - - 0 1', r => r.phase.name === 'endgame'],
  ['every loop step reported', 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', r => r.loop.map(s => s.step).join('') === '12345678'],
];
let bad = 0;
for (const [name, fen, ok] of T) { const r = Adam.think(fen, { level: 3 }); const pass = ok(r); if (!pass) bad++; console.log(pass ? 'ok  ' : 'FAIL', name.padEnd(40), r.san, r.ms + ' ms'); }
// the stalemate trap: Adam must not play a move that stalemates when winning
const s = new (global.Chess)('7k/8/6Q1/8/8/8/8/K7 w - - 0 1'); const r = Adam.think(s.fen()); s.move(r.san);
if (s.in_stalemate()) { bad++; console.log('FAIL stalemated a lone king'); } else console.log('ok   no stalemate with K+Q v K', r.san);
process.exit(bad ? 1 : 0);
