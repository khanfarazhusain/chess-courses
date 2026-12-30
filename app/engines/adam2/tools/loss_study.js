// Why did Adam's course method lose? Reads a match_adam.js result (Adam = side A), and in every lost game finds with
// Stockfish the first move that threw it away. That position is then given to Adam again with its full time.
//   node app/engines/adam2/tools/loss_study.js <match.json> <out.json> [level]
const path = require('path'), fs = require('fs'), { spawn } = require('child_process');
global.window = global; require(path.join(__dirname, '../../../practice/chess.js'));
const Adam = require('../adam.js');
const [inFile, outFile, lvl = 5] = process.argv.slice(2);
const sf = spawn(process.execPath, [path.join(__dirname, '../../stockfish/stockfish-19-lite-single.js')], { stdio: ['pipe', 'pipe', 'ignore'] });
let rest = '', on = null;
sf.stdout.on('data', d => { const l = (rest + d).split(/\r?\n/); rest = l.pop(); l.forEach(x => on && on(x)); });
const ask = (cmds, stop) => new Promise(res => { const seen = []; on = l => { seen.push(l); if (stop(l)) { on = null; res(seen); } }; cmds.forEach(c => sf.stdin.write(c + '\n')); });
// value for the side to move, centipawns (mate = 10000)
async function judge(moves) {
  const out = await ask(['position startpos moves ' + moves.join(' '), 'go depth 14'], l => l.startsWith('bestmove'));
  let v = 0;
  for (const l of out) { const m = l.match(/ score (cp|mate) (-?\d+)/); if (m) v = m[1] === 'cp' ? +m[2] : (+m[2] > 0 ? 10000 : -10000); }
  return { v: Math.max(-1500, Math.min(1500, v)), best: out[out.length - 1].split(' ')[1] };
}
const play = (ch, u) => ch.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
(async () => {
  await ask(['uci'], l => l === 'uciok'); await ask(['isready'], l => l === 'readyok');
  const lost = JSON.parse(fs.readFileSync(inFile)).log.filter(g => g.s === 0), out = [];
  for (const g of lost) {
    const moves = g.moves.split(' '), ch = new Chess(), fens = [ch.fen()];
    let found = null;
    for (let i = 0; i < moves.length && !found; i++) {
      const mine = (ch.turn() === 'w') === g.aWhite;
      if (mine && i >= 8) {
        const before = await judge(moves.slice(0, i));
        if (before.v > -150 && before.best !== moves[i]) {
          const after = -(await judge(moves.slice(0, i + 1))).v;
          if (before.v - after >= 120 && after < -80) found = { i, fen: ch.fen(), before: before.v, after, best: before.best, played: moves[i] };
        }
      }
      play(ch, moves[i]); fens.push(ch.fen());
    }
    if (!found) { out.push({ g: g.g, cause: 'slow', plies: moves.length }); continue; }   // no single bad move
    const r = Adam.think(found.fen, { level: +lvl, method: 'course', all: true, moves: moves.slice(0, found.i), fens: fens.slice(0, found.i) });
    const again = -(await judge(moves.slice(0, found.i).concat(r.bestmove))).v;
    const c = r.candidates.find(q => (q.uci || q.move) === found.best);
    const cause = found.before - again < 80 ? 'time' : !c ? 'not listed' : c.out ? 'listed, thrown out' : 'listed, outranked';
    const b = new Chess(found.fen), m = play(b, found.best), quiet = !!m && !m.captured && !/[+#]/.test(m.san);
    out.push({ g: g.g, cause, ...found, again: r.bestmove, againValue: again, bestSan: m && m.san, bestQuiet: quiet, why: c && c.why, phase: r.phase && (r.phase.name || r.phase), second: r.secondLook });
    fs.writeFileSync(outFile, JSON.stringify(out));
  }
  fs.writeFileSync(outFile, JSON.stringify(out));
  console.log(out.length + ' lost games studied'); sf.kill(); process.exit(0);
})();
