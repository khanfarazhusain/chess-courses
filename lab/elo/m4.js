// Adam 4.0 against Stockfish: node lab/elo/m4.js <v3|v4> <elo> <shard> <games>
const fs = require('fs'), vm = require('vm'), path = require('path');
const [v, elo, shard, games] = process.argv.slice(2);
const app = path.resolve('app'), dir = path.join(app, 'engines/adam4');
const OPP = require(path.join(app, 'engines/adam2/tools/opponents.js'));
const openings = require(path.join(app, 'engines/adam2/tools/match_openings.json'));
global.window = global; require(path.join(app, 'practice/chess.js'));
const ctx = { console, atob, setTimeout, clearTimeout, performance, location: { search: '' } }; ctx.self = ctx; let out; ctx.postMessage = m => out = m; vm.createContext(ctx);
const run = f => { const own = path.join(__dirname, v, f); vm.runInContext(fs.readFileSync(fs.existsSync(own) ? own : path.join(dir, f), 'utf8'), ctx, { filename: f }); };
ctx.importScripts = (...a) => a.forEach(run); run('adam-worker.js');
const mv = (c, u) => c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
(async () => {
  const sf = OPP.open('stockfish:' + elo); let w = 0, d = 0, l = 0, ms = 0, n = 0;
  for (let i = 0; i < +games; i++) {
    const g = +shard * +games + i, white = g % 2 === 0, c = new Chess(), moves = [], fens = [c.fen()];
    const push = u => { if (!mv(c, u)) throw new Error('illegal ' + u); moves.push(u); fens.push(c.fen()); };
    openings[(g >> 1) % openings.length].split(' ').forEach(push);
    while (!c.game_over() && moves.length < 300) {
      const opts = { level: 5, method: 'course', moveOnly: true, moves: moves.slice(), fens: fens.slice(0, -1) };
      if ((c.turn() === 'w') === white) { const t = Date.now(); ctx.onmessage({ data: { id: 1, type: 'think', fen: c.fen(), opts } }); if (!out.ok) throw new Error(out.error); ms += Date.now() - t; n++; push(out.r.bestmove); }
      else push(await sf({ fen: c.fen(), opts }));
    }
    const s = !c.in_checkmate() ? 0.5 : (c.turn() === 'w') !== white ? 1 : 0; s === 1 ? w++ : s === 0 ? l++ : d++;
    console.log('RESULT ' + v + ' ' + elo + ' ' + JSON.stringify({ games: i + 1, wins: w, draws: d, losses: l, ms: Math.round(ms / n), shard: +shard }));
  }
  process.exit(0);
})();
