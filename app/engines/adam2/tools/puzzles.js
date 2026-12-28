// Scores Adam 2.0 (course mode) on the Puzzle Lab sets. Every solution move of the line must be found.
// node puzzles.js <set> <level> <shard> <shards> <out.json>     set = tune | hidden | quiet
const fs = require('fs'), path = require('path'), APP = path.join(__dirname, '../../..');
global.window = global; const lib = require(path.join(APP, 'practice/chess.js')); const Chess = global.Chess || lib.Chess || lib;
const Adam = require('../adam.js'), [set, level, shard, shards, out] = process.argv.slice(2);
const L = JSON.parse(fs.readFileSync(path.join(APP, `puzzle-lab/${set}.json`))).filter((p, i) => i % +shards === +shard), R = [];
for (const p of L) {
  const ch = new Chess(p.fen), fens = [], moves = [], got = []; let solved = true, at;
  for (let i = 0; i < p.moves.length; i++) {
    if (i % 2 === 1) {                                        // move 0 is the opponent's, it sets the puzzle
      const r = Adam.think(ch.fen(), { level: +level, method: 'course', moves: moves.slice(), fens: fens.slice(), startFen: p.fen });
      got.push({ u: r.bestmove, san: r.san });
      const t = new Chess(ch.fen()); t.move({ from: r.bestmove.slice(0, 2), to: r.bestmove.slice(2, 4), promotion: r.bestmove[4] });
      if (r.bestmove !== p.moves[i] && !(t.in_checkmate ? t.in_checkmate() : t.isCheckmate())) { solved = false; at = (i - 1) / 2; break; }   // any mate is right
      if (r.bestmove !== p.moves[i]) break;
    }
    fens.push(ch.fen()); const u = p.moves[i]; ch.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); moves.push(u);
  }
  R.push({ id: p.id, cfg: 'adam2:course', solved, got, ...(solved ? {} : { at }) });
}
fs.writeFileSync(out, JSON.stringify(R)); console.log(set, level, R.filter(x => x.solved).length + '/' + R.length);
