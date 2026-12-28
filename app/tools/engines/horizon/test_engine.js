/* Horizon in Node, through the app's own worker: node test_engine.js   (its file unchanged, legal moves, mates, repetition, the coach's answer) */
const fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto'), dir = path.join(__dirname, '../../../engines/horizon');
let answer = null, bad = 0; const run = f => vm.runInThisContext(fs.readFileSync(path.join(dir, f), 'utf8'), path.join(dir, f));
global.self = global; global.importScripts = (...l) => l.forEach(run); global.postMessage = d => { answer = d; };
global.XMLHttpRequest = class { open(m, f) { this.f = f; } send() { const b = fs.readFileSync(path.join(dir, this.f)); this.response = b.buffer.slice(b.byteOffset, b.byteOffset + b.length); this.status = 200; } };
run('horizon-worker.js'); const work = global.onmessage, call = m => { work({ data: m }); if (!answer.ok) throw new Error(answer.error); return answer.result; };
const ok = (name, good, more = '') => { if (!good) bad++; console.log(good ? 'ok  ' : 'BAD ', name, more); };
const v = JSON.parse(fs.readFileSync(path.join(dir, 'VERSION.json'), 'utf8')).files['horizon-engine.js'];
ok('engine file unchanged', crypto.createHash('sha256').update(fs.readFileSync(path.join(dir, 'horizon-engine.js'), 'utf8').replace(/\r\n/g, '\n')).digest('hex') === v.sha256);
for (const [fen, san, mate] of [['6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1', 'Rd8#', 1], ['r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4', 'Qxf7#', 1], ['8/8/8/8/8/2k5/8/K6q b - - 0 1', 'Kb3#', 1], ['kbK5/pp6/1P6/8/8/8/8/R7 w - - 0 1', 'Ra6', 2]]) {
  const r = call({ cmd: 'think', fen, time: 2000 }); ok(`mate in ${mate}: ${san}`, r.score.mate === mate && (mate > 1 ? r.san === san : /#/.test(r.san)), `${r.san} ${r.evalText}`);
}
const ep = call({ cmd: 'think', fen: 'rnbqkbnr/ppp1p1pp/8/3pPp2/8/8/PPPP1PPP/RNBQKBNR w KQkq f6 0 3', time: 100 }); ok('en passant position', !!ep.san);
{ // a won position must not be given away by repeating: the squares the king came from count as a draw
  global.window = global; require('../../../practice/chess.js'); const c = new Chess('7k/8/8/8/8/8/1Q6/K7 w - - 0 1'), fens = [];
  let n = 0; while (!c.game_over() && n++ < 80) { const r = call({ cmd: 'think', fen: c.fen(), fens: fens.slice(), time: 120 }); fens.push(c.fen()); const m = c.move({ from: r.bestmove.slice(0, 2), to: r.bestmove.slice(2, 4), promotion: r.bestmove[4] }); if (!m) { ok('legal move', false, r.bestmove); break; } }
  ok('queen and king: legal moves, no repetition', !c.in_threefold_repetition(), `${n} half-moves, ${c.in_checkmate() ? 'mate' : 'no mate'}`);
}
const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', b = call({ cmd: 'think', fen: START, time: 300, book: true }); ok('opening book', b.book && ['e2e4', 'd2d4'].includes(b.bestmove), b.san);
const F = 'r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w - - 0 7', k = call({ cmd: 'coach', fen: F, time: 1000 });
ok('coach explains', k.by === 'Horizon' && k.reasons.length > 1 && k.coach.plans.length && k.coach.deep.length > 2 && k.pv.length > 2 && k.reply, k.san + ': ' + k.reasons[0]);
const n = k.coach.count, sum = n.end.mat + n.end.sq; ok('the count at the end of the line is close to the value of the move', Math.abs(sum - k.eval) <= 60, `${sum} ${k.eval}`);
const t = call({ cmd: 'coach', fen: 'r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1', time: 1000 }).coach.count; ok('captures in its order, worst piece named', t.order[0].san === 'Bxa6' && n.worst && n.worst.piece === 'knight', JSON.stringify([t.order.map(q => q.san), n.worst]));
const x = call({ cmd: 'explain', fen: '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1', uci: 'd1a1', time: 500 }); ok('a missed mate is named', x.ok && x.lost > 5000 && x.adam.san === 'Rd8#', String(x.lost));
{ // fast, as in Lightning Chess: a book move at once, the coach in about 2 seconds (more is allowed here, for a slow test machine)
  let t0 = Date.now(); for (let i = 0; i < 20; i++) call({ cmd: 'think', fen: START, time: 300, book: true }); let ms = (Date.now() - t0) / 20; ok('a book move takes no time', ms < 25, ms + ' ms');
  const src = fs.readFileSync(path.join(dir, 'horizon.js'), 'utf8').match(/coach: \{ time: (\d+), look: \d+, quick: (\d+) \}/), o = { time: +src[1], quick: +src[2] }, T = [F, 'r2q1rk1/pp2bppp/2n1bn2/3p4/3N4/2N1B3/PPPQBPPP/R4RK1 w - - 0 11', '8/5pk1/3p2p1/2pP4/2P1P3/5KP1/8/8 w - - 0 40'].map(f => { call({ cmd: 'newgame' }); t0 = Date.now(); call({ cmd: 'coach', fen: f, ...o }); return Date.now() - t0; });
  ok('the coach answers fast', Math.max(...T) < 3500, T.join(', ') + ' ms');
}
ok('no text says FHK', !/FHK/.test(JSON.stringify([k, x]))); process.exit(bad ? 1 : 0);
