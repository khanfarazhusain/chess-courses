/* Does Stockfish agree with the coach?  node verify.js <games.json,...> <positions> <seed> <out.json>
 * Positions come from the games of match_adam.js; in every second one the last move is replaced by a random one, so that
 * there are also mistakes to punish, as in a student's game. Stockfish 19 lite (the app's own) values every legal move.
 * A move is "good" when it is at most half a pawn worse than Stockfish's best move (values are cut at 10 pawns).
 *   ideas:  for every legal move that shows an idea and after which he can take nothing and has no mate in one: how often is it good? how often the best?
 *           (the ideas counted two moves deep, FHKIdeas.TWO, count for every move: the answer is already in them)
 *   line:   the tactics and sacrifices FHK names for its own move: how often was the move good?
 *   pairs:  the same for two ideas in one move
 *   coach:  FHK's own move, the threat it names, and its "prophylaxis" label, on every fourth position */
const fs = require('fs'), path = require('path'), { spawn } = require('child_process');
const [files, N, seed, out] = [process.argv[2].split(','), +process.argv[3], +process.argv[4], process.argv[5]], DEPTH = +process.env.DEPTH || 12;
const APP = path.join(__dirname, '../../..'), call = require('./node_worker.js')();
call({ cmd: 'coach', fen: '6k1/5ppp/8/8/8/2r5/5PPP/3R2K1 w - - 0 1', depth: 4, time: 50 });      // loads the coach's files
let s = seed * 7919 + 1; const rnd = n => { s = (s * 1103515245 + 12345) % 2147483648; return Math.floor(s / 2147483648 * n); };
const p = spawn(process.execPath, [path.join(APP, 'engines/stockfish/stockfish-19-lite-single.js')], { stdio: ['pipe', 'pipe', 'ignore'] });
let rest = '', lines = [], done = null;
p.stdout.on('data', d => { const l = (rest + d).split(/\r?\n/); rest = l.pop(); for (const x of l) { lines.push(x); if (done && (x.startsWith('bestmove') || x === 'readyok')) { const f = done; done = null; f(lines); lines = []; } } });
const ask = cmds => new Promise(r => { done = r; cmds.forEach(c => p.stdin.write(c + '\n')); });
const cut = v => Math.max(-1000, Math.min(1000, v));
async function values(fen, only) {                         // every legal move -> centipawns for the side to move
  const L = await ask([`position fen ${fen}`, `go depth ${DEPTH}${only ? ' searchmoves ' + only : ''}`]), v = {};
  for (const l of L) { const m = l.match(/ multipv (\d+) .*?score (cp|mate) (-?\d+) .* pv (\S+)/) ; if (m && !/bound/.test(l)) v[m[4]] = cut(m[2] === 'cp' ? +m[3] : +m[3] > 0 ? 10000 : -10000); }
  return v;
}
(async () => {
  await ask(['uci', 'setoption name MultiPV value 250', 'isready']);
  const games = files.flatMap(f => JSON.parse(fs.readFileSync(f)).log.map(g => g.moves.split(' '))), R = { positions: 0, all: { n: 0, good: 0, best: 0 }, ideas: {}, pairs: {}, coach: { n: 0, good: 0, best: 0, threat: { n: 0, ok: 0 }, noThreat: { n: 0, ok: 0 }, labels: {} } };
  const hit = (o, good, best) => { o.n++; o.good += good; o.best += best; };
  R.line = {}; const lines = (q, good, best) => { for (const n of new Set(q.coach ? q.coach.line.filter(t => !t.i).map(t => t.name.replace(/^sacrifice on .*/, 'sacrifice next to the king')) : [])) hit(R.line[n] = R.line[n] || { n: 0, good: 0, best: 0 }, good, best); };
  while (R.positions < N) {
    const g = games[rnd(games.length)], at = 4 + rnd(Math.max(1, g.length - 6)), c = new Chess(), fens = [c.fen()], moves = [];
    for (const u of g.slice(0, at)) { c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); moves.push(u); fens.push(c.fen()); }
    if (R.positions % 2) { c.undo(); fens.pop(); moves.pop(); const l = c.moves({ verbose: true }), m = c.move(l[rnd(l.length)]); moves.push(m.from + m.to + (m.promotion || '')); fens.push(c.fen()); }
    if (c.moves().length < 2) continue;
    const fen = c.fen(), v = await values(fen), top = Math.max(...Object.values(v)); fens.pop(); R.positions++;
    const me = c.turn(), a = AdamCore.fromChess(c), pc = new Chess(fens[fens.length - 1]), lu = moves[moves.length - 1], lm = pc.move({ from: lu.slice(0, 2), to: lu.slice(2, 4), promotion: lu[4] });
    const last = { f: AdamCore.sqIdx(lm.from), t: AdamCore.sqIdx(lm.to), captured: lm.captured }, adam = {};
    Adam.think(fen, { level: 1, method: 'engine', all: true, moves, fens }).candidates.forEach(q => { adam[q.uci] = q.rules.filter(r => r.v > 0).map(r => r.id); });
    const legal = c.moves({ verbose: true }), nets = FHKIdeas.nets(legal.map(q => { const z = FHKCoach.boardMove(q, me); return [AdamCore.make(a, z), z]; }), me);
    for (const [at, m] of legal.entries()) {
      const u = m.from + m.to + (m.promotion || ''); if (v[u] == null) continue;
      const mv = FHKCoach.boardMove(m, me), k = new Chess(fen); k.move(m);
      const r = FHKIdeas.ideas(a, AdamCore.make(a, mv), mv, me, { last, mate: k.in_checkmate(), nets: { v: nets.v[at], max: nets.max, second: nets.second } }), good = +(top - v[u] <= 50), best = +(top === v[u]);
      hit(R.all, good, best);
      { const ids = r.safe || k.in_checkmate() ? [...new Set(r.list.map(i => i.id).concat(adam[u] || []))].sort() : r.list.map(i => i.id).filter(i => FHKIdeas.TWO.includes(i));
        ids.forEach((id, i) => { hit(R.ideas[id] = R.ideas[id] || { n: 0, good: 0, best: 0 }, good, best); ids.slice(i + 1).forEach(q => { const z = id + ' + ' + q; hit(R.pairs[z] = R.pairs[z] || { n: 0, good: 0, best: 0 }, good, best); }); });
      }
    }
    if (!(R.positions % 4 < 2 && R.positions % 8 < 4)) {
      const q = call({ cmd: 'coach', fen, fens, moves, time: 500 }), w = v[q.bestmove]; if (w != null) lines(q, +(top - w <= 50), +(w === top));
    } else {
      const q = call({ cmd: 'coach', fen, fens, moves, time: 1000 }), K = R.coach, w = v[q.bestmove]; if (w == null) continue;
      const good = +(top - w <= 50); hit(K, good, +(w === top)); lines(q, good, +(w === top));
      const t = q.coach.threat;
      if (t && !t.check && Math.abs(top) < 900) {
        const f = fen.split(' '); f[1] = me === 'w' ? 'b' : 'w'; f[3] = '-'; const z = await values(f.join(' ')), size = Math.max(...Object.values(z)) + top;
        const o = t.real ? K.threat : K.noThreat; o.n++; o.ok += +(t.real ? size >= 100 : size < 160);
        if (q.coach.quiet) { const lab = K.labels[q.coach.quiet.label] = K.labels[q.coach.quiet.label] || { n: 0, good: 0, best: 0, ok: 0 }; hit(lab, good, +(w === top));
          if (q.coach.quiet.label === 'prophylaxis') { const e = new Chess(fen); e.move({ from: q.bestmove.slice(0, 2), to: q.bestmove.slice(2, 4), promotion: q.bestmove[4] }); const y = (await values(e.fen()))[t.uci]; lab.ok += +(y == null || (z[t.uci] || 0) - y >= 70); } }
      }
    }
    if (R.positions % 20 === 0) fs.writeFileSync(out, JSON.stringify(R));
  }
  fs.writeFileSync(out, JSON.stringify(R)); p.kill(); process.exit(0);
})();
