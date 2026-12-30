// How often is the opponent's move one of the moves a helper would have prepared? Reads a match_adam.js result
// (side B = the opponent) and, before each of B's moves, asks Adam's search for his best replies.
//   node app/engines/adam2/tools/predict_study.js <match.json> <out.json>
const path = require('path'), fs = require('fs');
global.window = global; require(path.join(__dirname, '../../../practice/chess.js'));
const S = require('../adam-search.js'), [inFile, outFile] = process.argv.slice(2);
const res = { n: 0, short: [0, 0, 0], long: [0, 0, 0] };            // hits as his 1st, 2nd, 3rd guess
for (const g of JSON.parse(fs.readFileSync(inFile)).log) {
  const moves = g.moves.split(' '), ch = new Chess(), fens = [ch.fen()];
  for (let i = 0; i < moves.length; i++) {
    const his = (ch.turn() === 'w') !== g.aWhite;
    if (his && i >= 10 && ch.moves().length > 1) {
      res.n++;
      for (const [k, ms] of [['short', 2000], ['long', 8000]]) {       // 0.5 s and 2 s of the WebAssembly search
        const r = S.analyse(ch.fen(), { timeMs: ms, minDepth: 4, gate: 150, history: fens.slice(0, -1) });
        const at = r.moves.slice(0, 3).findIndex(m => m.uci === moves[i]);
        if (at >= 0) res[k][at]++;
      }
    }
    ch.move({ from: moves[i].slice(0, 2), to: moves[i].slice(2, 4), promotion: moves[i][4] }); fens.push(ch.fen());
  }
  fs.writeFileSync(outFile, JSON.stringify(res));
}
console.log(JSON.stringify(res));
