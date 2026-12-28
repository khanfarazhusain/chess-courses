// Adam against Maia-3 or Stockfish, colours alternating, from 16 common openings.
//   node app/engines/adam/tools/match.js <opponent> <pairs> [level] [sfMovetimeMs]
//   opponent: maia:1500 (Maia-3 at that rating, needs `npm i onnxruntime-node` and MAIA_ONNX=path/to/maia3-23m.fp16.onnx)
//             sf:3 (Stockfish skill level) or elo:1500 (Stockfish UCI_Elo); Stockfish from $STOCKFISH or `stockfish` on PATH.
// METHOD=course plays the course method (default: the deep engine method).
// Prints wins, draws, losses, illegal moves, and how often Adam's move was followed by a loss of 3+ points of material
// that was still lost six plies later ("drops"), and how often that was the queen. OUT=file.json saves every game.
const path = require('path');
const ADAM = path.join(__dirname, '..');
global.window = global; require(path.join(ADAM, '../../practice/chess.js'));
const Adam = require(path.join(ADAM, 'adam.js'));
const { spawn } = require('child_process');
const oppSpec = process.argv[2], pairs = +process.argv[3] || 6, lvl = +process.argv[4] || 3, mt = +process.argv[5] || 100;
const OPEN = ['e2e4 e7e5','d2d4 d7d5','e2e4 c7c5','e2e4 e7e6','d2d4 g8f6 c2c4 e7e6','c2c4 e7e5','e2e4 c7c6','g1f3 d7d5','e2e4 e7e5 g1f3 b8c6','d2d4 g8f6 c2c4 g7g6','e2e4 d7d6','d2d4 d7d5 c2c4 c7c6','e2e4 e7e5 f1c4 g8f6','e2e4 g8f6','b1c3 d7d5','e2e4 e7e5 g1f3 g8f6'];
let maia = null;
async function maiaInit() {
  const ort = require('onnxruntime-node');
  const s = await ort.InferenceSession.create(process.env.MAIA_ONNX || 'maia3-23m.fp16.onnx', { graphOptimizationLevel: 'basic' });
  maia = { ort, s };
}
const sqI = n => (n.charCodeAt(1) - 49) * 8 + (n.charCodeAt(0) - 97), mir = n => n[0] + (9 - +n[1]);
function mIdx(u) { if (u.length > 4) { const ff = u.charCodeAt(0) - 97, tf = u.charCodeAt(2) - 97; return 4096 + (ff * 8 + tf) * 4 + 'qrbn'.indexOf(u[4]); } return sqI(u.slice(0, 2)) * 64 + sqI(u.slice(2, 4)); }
async function maiaMove(ch, elo) {
  const t = new Float32Array(768), black = ch.turn() === 'b', B = ch.board();
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) { const p = B[r][f]; if (!p) continue; let rank = 7 - r, w = p.color === 'w'; if (black) { rank = 7 - rank; w = !w; } t[(rank * 8 + f) * 12 + 'pnbrqk'.indexOf(p.type) + (w ? 0 : 6)] = 1; }
  const T = maia.ort.Tensor;
  const out = await maia.s.run({ tokens: new T('float32', t, [1, 64, 12]), elo_self: new T('float32', Float32Array.of(elo), [1]), elo_oppo: new T('float32', Float32Array.of(elo), [1]) });
  const L = out.logits_move.data; let best = null, bv = -1e9;
  for (const m of ch.moves({ verbose: true })) { const u = m.from + m.to + (m.promotion || ''); const own = black ? mir(m.from) + mir(m.to) + (m.promotion || '') : u; const v = L[mIdx(own)]; if (v > bv) { bv = v; best = u; } }
  return best;
}
function sf() {
  const p = spawn(process.env.STOCKFISH || 'stockfish'); let buf = ''; const waits = [];
  p.stdout.on('data', d => { buf += d; let i; while ((i = buf.indexOf('\n')) >= 0) { const l = buf.slice(0, i).trim(); buf = buf.slice(i + 1); waits.slice().forEach(w => w(l)); } });
  const send = c => p.stdin.write(c + '\n');
  const wait = t => new Promise(r => { const w = l => { if (t(l)) { waits.splice(waits.indexOf(w), 1); r(l); } }; waits.push(w); });
  return { send, wait, p };
}
(async () => {
  let S = null;
  if (oppSpec.startsWith('maia')) await maiaInit();
  else { S = sf(); S.send('uci'); await S.wait(l => l === 'uciok'); S.send('setoption name Threads value 1');
    if (oppSpec.startsWith('elo:')) { S.send('setoption name UCI_LimitStrength value true'); S.send('setoption name UCI_Elo value ' + oppSpec.slice(4)); }
    else S.send('setoption name Skill Level value ' + oppSpec.split(':')[1]); }
  let score = 0, illegal = 0, ms = 0, nm = 0, wins = 0, draws = 0, losses = 0, drops = 0, queenDrops = 0; const log = [];
  for (let g = 0; g < pairs * 2; g++) {
    const adamWhite = g % 2 === 0, ch = new Chess(), moves = [], fens = [ch.fen()];
    for (const u of OPEN[(g >> 1) % OPEN.length].split(' ')) { ch.move({ from: u.slice(0, 2), to: u.slice(2, 4) }); moves.push(u); fens.push(ch.fen()); }
    if (S) { S.send('ucinewgame'); S.send('isready'); await S.wait(l => l === 'readyok'); }
    while (!ch.game_over() && moves.length < 300) {
      let u;
      if ((ch.turn() === 'w') === adamWhite) { const r = Adam.think(ch.fen(), { moves, fens: fens.slice(0, -1), level: lvl, method: process.env.METHOD || 'engine' }); u = r.bestmove; ms += r.ms; nm++; }
      else if (maia) u = await maiaMove(ch, +oppSpec.split(':')[1] || 1500);
      else { S.send('position startpos moves ' + moves.join(' ')); S.send('go movetime ' + mt); u = (await S.wait(l => l.startsWith('bestmove'))).split(' ')[1]; }
      let m = null; try { m = ch.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); } catch (e) { m = null; }
      if (!m) { illegal++; console.error('ILLEGAL', u, ch.fen()); break; }
      moves.push(u); fens.push(ch.fen());
    }
    // material drops: Adam's move, then 3+ points less two plies later and still six plies later
    { const V = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 }, me = adamWhite ? 'w' : 'b', c2 = new Chess(), mats = [], qs = [];
      const count = () => { let n = 0, q = 0; for (const r of c2.board()) for (const p of r) if (p) { n += (p.color === me ? 1 : -1) * V[p.type]; if (p.color === me && p.type === 'q') q++; } mats.push(n); qs.push(q); };
      count(); for (const u of moves) { c2.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); count(); }
      for (let i = 8; i < moves.length; i++) { if ((i % 2 === 0) !== adamWhite) continue; const j2 = Math.min(i + 2, mats.length - 1), j6 = Math.min(i + 6, mats.length - 1);
        if (mats[i] - mats[j2] >= 3 && mats[i] - mats[j6] >= 3) { drops++; if (qs[i] > qs[j6] && mats[i] - mats[j6] >= 5) queenDrops++; } } }
    let s = 0.5; if (ch.in_checkmate()) s = ((ch.turn() === 'w') !== adamWhite) ? 1 : 0;
    score += s; if (s === 1) wins++; else if (s === 0) losses++; else draws++;
    log.push({ g: g + 1, adamWhite, s, plies: moves.length, moves: moves.join(' ') });
    console.error(`game ${g + 1}: Adam ${adamWhite ? 'W' : 'B'} ${s} (${moves.length} plies${ch.in_checkmate() ? ', mate' : ch.in_draw() ? ', draw' : ''})`);
  }
  const res = { opp: oppSpec, level: lvl, games: pairs * 2, wins, draws, losses, score, pct: Math.round(100 * score / (pairs * 2)), illegal, drops, queenDrops, adamMoves: nm, avgMs: Math.round(ms / nm) };
  console.log(JSON.stringify(res));
  if (process.env.OUT) require('fs').writeFileSync(process.env.OUT, JSON.stringify({ res, log }, null, 1));
  if (S) S.p.kill();
  process.exit(0);
})();
