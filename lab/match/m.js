// Adam 3.0 (level 5) against Adam 2.0 (level 3, course). node m.js <appdir> <shard> <shards>
const fs = require('fs'), vm = require('vm'), path = require('path');
const [dir, shard, shards] = process.argv.slice(2);
global.window = global; require(path.join(dir, 'practice/chess.js'));
/* how Adam 3.0 picks: base = the deep look alone; r1 = the course's rules choose among the moves the deep look finds
 * equal; rules = no deep look, the course's calculation and rules only */
const PICK = 'const c = u !== id(pick) && cands.find(x => id(x) === u);';
const sum = x => '((' + x + '.ruleSum || 0) + (' + x + '.judgSum || 0))';
const VARIANTS = {
  base: [],
  hybrid: [],                                            // Adam 2.0 names the move, Adam 3.0 only vetoes a mistake
  r1: [[PICK, 'const eq = cands.filter(x => (SEARCH.tied || []).includes(id(x))).sort((p, q) => ' + sum('q') + ' - ' + sum('p') + '); const c = eq.length ? eq[0] !== pick && eq[0] : u !== id(pick) && cands.find(x => id(x) === u);']],
  /* r2: the rules name the move, the calculation only checks it: it stands unless it counts clearly worse (more than 0.6)
   * at the third step; then the rules' best among the moves that pass the check */
  r2: [['const id = c => c.m.from + c.m.to + (c.m.promotion || \'\'), u =', 'SEARCH.safe = null; const id = c => c.m.from + c.m.to + (c.m.promotion || \'\'), u ='],
    [PICK, 'const ok = SEARCH.safe || SEARCH.tied || []; const eq = cands.filter(x => ok.includes(id(x))).sort((p, q) => ' + sum('q') + ' - ' + sum('p') + '); const c = ok.includes(id(pick)) ? false : eq[0] || (u !== id(pick) && cands.find(x => id(x) === u));']],
  r3: [['const id = c => c.m.from + c.m.to + (c.m.promotion || \'\'), u =', 'SEARCH.safe = null; const id = c => c.m.from + c.m.to + (c.m.promotion || \'\'), u ='],
    [PICK, 'const ok = SEARCH.safe || SEARCH.tied || []; const pts = x => roomScore(Chess, fen, id(x), opts.moves || []); const eq = cands.filter(x => ok.includes(id(x))).sort((p, q) => pts(q) - pts(p)); const c = eq[0] ? eq[0] !== pick && eq[0] : u !== id(pick) && cands.find(x => id(x) === u);']],
  get r5() { return this.r3.map(([a, b]) => [a, b.replace("roomScore(Chess, fen, id(x), opts.moves || [])", "roomScore(Chess, fen, id(x), opts.moves || []) + roomTactics(Chess, fen, id(x))")]); },   // r3 and the tactics check
  rules: [['if (SEARCH.step >= 5 && !pick.mate &&', 'if (false &&']],
};
const V = process.env.V || 'base';
function load(eng) {
  const ctx = { console, atob, setTimeout, clearTimeout, performance }; ctx.self = ctx; let out; ctx.postMessage = m => out = m; vm.createContext(ctx);
  const at = f => path.join(dir, 'engines', eng, f), run = f => {
    let src = fs.readFileSync(eng === 'adam3' && f === 'adam-method-wasm.js' && process.env.WASM ? path.join(__dirname, '../new/var', process.env.WASM, f) : at(f), 'utf8');
    if ((V === 'r2' || V === 'r3' || V === 'r5' || V === 'hybrid') && f === 'adam-method.js') { const a = 'top = near.filter((q, i) => v3[i] === b3);'; if (!src.includes(a)) throw new Error('variant text not found'); src = src.replace(a, 'S.safe = near.filter((q, i) => v3[i] >= b3 - NEARER).map(q => q.uci); ' + a); }
    if (eng === 'adam3' && f.endsWith('adam2/adam.js')) for (const [a, b] of VARIANTS[V]) { if (!src.includes(a)) throw new Error('variant text not found'); src = src.replace(a, b); }
    vm.runInContext(src, ctx, { filename: at(f) });
  };
  ctx.importScripts = (...a) => a.forEach(run); run('adam-worker.js');
  vm.runInContext(fs.readFileSync(path.join(__dirname, 'rooms.js'), 'utf8'), ctx);
  return d => { if (ctx.AdamSearch) ctx.AdamSearch.tied = ctx.AdamSearch.safe = null; load.safe = () => ctx.AdamSearch && ctx.AdamSearch.safe; ctx.onmessage({ data: d }); if (!out.ok) throw new Error(out.error); return out.r.bestmove; };
}
const mv = (c, u) => c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
const open = fs.readFileSync(path.join(__dirname, 'openings.txt'), 'utf8').trim().split('\n');
const games = [...Array(open.length * 2).keys()].filter(g => !((g >> 1) % +(process.env.EVERY || 1)));
for (const [k, g] of games.entries()) {
  if (k % +shards !== +shard) continue;
  const E = { adam3: load('adam3'), adam2: load('adam2') }, white = g % 2 ? 'adam2' : 'adam3', black = g % 2 ? 'adam3' : 'adam2';
  const stats = { kept: 0, own: 0 }; const c = new Chess(), moves = [], fens = [], ms = { adam3: 0, adam2: 0 }, n = { adam3: 0, adam2: 0 };
  const push = x => { fens.push(c.fen()); if (!x(c)) throw new Error('illegal ' + g); const h = c.history({ verbose: true }).pop(); moves.push(h.from + h.to + (h.promotion || '')); };
  for (const san of open[g >> 1].split(' ')) push(c => c.move(san));
  while (!c.game_over() && moves.length < 300) {
    const who = c.turn() === 'w' ? white : black, t = Date.now();
    let u = E[who]({ id: 1, type: 'think', fen: c.fen(), opts: { level: who === 'adam3' ? 5 : 3, method: 'course', clock: null, varied: false, moves: moves.slice(), fens: fens.slice() } });
    if (V === 'hybrid' && who === 'adam3') {
      const safe = load.safe(), mine = E.adam2({ id: 1, type: 'think', fen: c.fen(), opts: { level: 3, method: 'course', clock: null, varied: false, moves: moves.slice(), fens: fens.slice() } });
      const ok = !safe || safe.includes(mine);             // no list: one move was clearly best (or mate)
      if (safe && ok) u = mine; else if (!safe && mine === u) u = mine;
      stats[ok && safe ? 'kept' : 'own']++;
    }
    ms[who] += Date.now() - t; n[who]++; push(c => mv(c, u));
    if (process.env.SHOW) console.log('MOVE ' + moves.length + ' ' + who + ' ' + c.history().pop() + ' ' + ((Date.now() - t) / 1000).toFixed(1) + 's');
  }
  const end = c.in_checkmate() ? 'mate' : c.in_stalemate() ? 'stalemate' : c.in_threefold_repetition() ? 'repetition' : c.insufficient_material() ? 'material' : c.in_draw() ? 'fifty' : 'length';
  const res = end !== 'mate' ? 'draw' : (c.turn() === 'w' ? black : white) === 'adam3' ? 'win' : 'loss';
  console.log('GAME ' + JSON.stringify({ stats, v: V, g, white, res, end, plies: moves.length, avg3: +(ms.adam3 / n.adam3 / 1000).toFixed(2), avg2: +(ms.adam2 / n.adam2 / 1000).toFixed(2), fen: c.fen(), moves: moves.join(' ') }));
}
