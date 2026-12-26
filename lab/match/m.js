// Adam 3.0 (level 5) against Adam 2.0 (level 3, course). node m.js <appdir> <shard> <shards>
const fs = require('fs'), vm = require('vm'), path = require('path');
const [dir, shard, shards] = process.argv.slice(2);
global.window = global; require(path.join(dir, 'practice/chess.js'));
function load(eng) {
  const ctx = { console, atob, setTimeout, clearTimeout, performance }; ctx.self = ctx; let out; ctx.postMessage = m => out = m; vm.createContext(ctx);
  const at = f => path.join(dir, 'engines', eng, f), run = f => vm.runInContext(fs.readFileSync(at(f), 'utf8'), ctx, { filename: at(f) });
  ctx.importScripts = (...a) => a.forEach(run); run('adam-worker.js');
  return d => { if (ctx.AdamSearch) ctx.AdamSearch.tied = null; ctx.onmessage({ data: d }); if (!out.ok) throw new Error(out.error); return out.r.bestmove; };
}
const mv = (c, u) => c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
const open = fs.readFileSync(path.join(__dirname, 'openings.txt'), 'utf8').trim().split('\n');
for (let g = 0; g < open.length * 2; g++) {
  if (g % +shards !== +shard) continue;
  const E = { adam3: load('adam3'), adam2: load('adam2') }, white = g % 2 ? 'adam2' : 'adam3', black = g % 2 ? 'adam3' : 'adam2';
  const c = new Chess(), moves = [], fens = [], ms = { adam3: 0, adam2: 0 }, n = { adam3: 0, adam2: 0 };
  const push = x => { fens.push(c.fen()); if (!x(c)) throw new Error('illegal ' + g); const h = c.history({ verbose: true }).pop(); moves.push(h.from + h.to + (h.promotion || '')); };
  for (const san of open[g >> 1].split(' ')) push(c => c.move(san));
  while (!c.game_over() && moves.length < 300) {
    const who = c.turn() === 'w' ? white : black, t = Date.now();
    const u = E[who]({ id: 1, type: 'think', fen: c.fen(), opts: { level: who === 'adam3' ? 5 : 3, method: 'course', clock: null, varied: false, moves: moves.slice(), fens: fens.slice() } });
    ms[who] += Date.now() - t; n[who]++; push(c => mv(c, u));
  }
  const end = c.in_checkmate() ? 'mate' : c.in_stalemate() ? 'stalemate' : c.in_threefold_repetition() ? 'repetition' : c.insufficient_material() ? 'material' : c.in_draw() ? 'fifty' : 'length';
  const res = end !== 'mate' ? 'draw' : (c.turn() === 'w' ? black : white) === 'adam3' ? 'win' : 'loss';
  console.log('GAME ' + JSON.stringify({ g, white, res, end, plies: moves.length, avg3: +(ms.adam3 / n.adam3 / 1000).toFixed(2), avg2: +(ms.adam2 / n.adam2 / 1000).toFixed(2), fen: c.fen(), moves: moves.join(' ') }));
}
