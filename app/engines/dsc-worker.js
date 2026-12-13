/* ChessDS DSC worker: runs DSC-23M-FEN (human-like move prediction for strong players) with ONNX Runtime Web (WASM).
 * Messages in:  {id, type:'init', modelUrl, sha256, cacheName}
 *               {id, type:'move', fen, whiteElo, blackElo, timeControl, history, temperature, topP, multiPv}
 * Messages out: {id, ok:true, ...result} or {id, ok:false, error}
 *
 * Written for this app from the description in the DSC source (github.com/ChessDS/chessds-dsc,
 * chessds_dsc/encoding.py and predictor.py, v0.1.0). Everything is seen from the side to move ("mover"):
 * a square's index is a1=0..h8=63, flipped vertically (sq ^ 56) when Black is to move. Each square is one token
 * of 104 numbers:
 *   0..95    8 boards x 12 pieces (own P N B R Q K, then the opponent's). The FEN model has no history, so the
 *            current board fills all 8 slots, exactly like the reference code does without history.
 *   96..99   castling rights: own king side, own queen side, opponent king side, opponent queen side
 *   100      1 on the en-passant square, only when an en-passant capture is legal
 *   101,102  this position was seen before at least once / at least twice
 *   103      halfmove clock, at most 100 (the network scales it by 1/100 itself; our ONNX file keeps that step)
 * Move index: (from*64 + to)*4 + promo in mover orientation, promo 0 = none or queen, 1 rook, 2 bishop, 3 knight.
 */
self.window = self;                      // practice/chess.js attaches itself to window
importScripts('../practice/chess.js', 'ort/ort.wasm.min.js');

const PIECES = 'pnbrqk';
const PROMO = { q: 0, r: 1, b: 2, n: 3 };
const TC = { bullet: 1, blitz: 2, rapid: 3, classical: 4 };   // the codes DSC was trained with
const RSYS_FIDE = 1, VENUE_OTB = 1;
let session = null;

const sq = name => (name.charCodeAt(1) - 49) * 8 + (name.charCodeAt(0) - 97);   // a1=0 .. h8=63

// The part of a FEN that decides whether two positions are "the same" for repetition: pieces, side to move,
// castling rights, and the en-passant square only when a capture there is really possible.
function posKey(fen) {
  const c = new Chess(fen), f = fen.split(' ');
  const ep = f[3] !== '-' && c.moves({ verbose: true }).some(m => m.flags.includes('e')) ? f[3] : '-';
  return f.slice(0, 3).join(' ') + ' ' + ep;
}

function tokenize(chess, fen, rep) {
  const T = 104, t = new Float32Array(64 * T);
  const white = chess.turn() === 'w', board = chess.board();       // board[0] is rank 8
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
    const p = board[r][f]; if (!p) continue;
    let idx = (7 - r) * 8 + f; if (!white) idx ^= 56;
    const ch = PIECES.indexOf(p.type) + ((p.color === 'w') === white ? 0 : 6);
    for (let k = 0; k < 8; k++) t[idx * T + k * 12 + ch] = 1;
  }
  const parts = fen.split(' '), cs = parts[2] || '-';
  const own = white ? ['K', 'Q'] : ['k', 'q'], opp = white ? ['k', 'q'] : ['K', 'Q'];
  const flags = [cs.includes(own[0]), cs.includes(own[1]), cs.includes(opp[0]), cs.includes(opp[1])];
  const half = Math.min(+parts[4] || 0, 100);
  for (let s = 0; s < 64; s++) {
    for (let k = 0; k < 4; k++) t[s * T + 96 + k] = flags[k] ? 1 : 0;
    t[s * T + 101] = rep[0] ? 1 : 0; t[s * T + 102] = rep[1] ? 1 : 0;
    t[s * T + 103] = half;
  }
  const ep = parts[3];
  if (ep && ep !== '-' && chess.moves({ verbose: true }).some(m => m.flags.includes('e'))) {
    let e = sq(ep); if (!white) e ^= 56;
    t[e * T + 100] = 1;
  }
  return t;
}

function moveIndex(m, white) {
  let f = sq(m.from), to = sq(m.to);
  if (!white) { f ^= 56; to ^= 56; }
  return (f * 64 + to) * 4 + (m.promotion ? PROMO[m.promotion] : 0);
}

async function sha256Hex(buf) {
  const d = await crypto.subtle.digest('SHA-256', buf);
  return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('');
}

async function init({ modelUrl, sha256, cacheName }) {
  if (session) return { backend: 'wasm' };
  const cache = await caches.open(cacheName);
  const hit = await cache.match(modelUrl);
  if (!hit) throw new Error('The DSC model is not downloaded yet');
  const buf = await hit.arrayBuffer();
  if (sha256 && (await sha256Hex(buf)) !== sha256) { await cache.delete(modelUrl); throw new Error('The DSC model file is damaged, please download it again'); }
  ort.env.wasm.wasmPaths = new URL('ort/', self.location.href).href;
  ort.env.wasm.numThreads = self.crossOriginIsolated ? Math.min(4, navigator.hardwareConcurrency || 1) : 1;
  session = await ort.InferenceSession.create(new Uint8Array(buf), { executionProviders: ['wasm'] });
  return { backend: 'wasm', threads: ort.env.wasm.numThreads };
}

async function move({ fen, whiteElo = 2500, blackElo, timeControl = 'classical', history = [], temperature = 0, topP = 1, multiPv = 5 }) {
  if (!session) throw new Error('DSC is not loaded');
  const chess = new Chess(fen);
  const legal = chess.moves({ verbose: true });
  if (!legal.length) return { bestmove: null, moves: [], wdl: null, ms: 0 };
  const white = chess.turn() === 'w';
  if (blackElo == null) blackElo = whiteElo;
  // repetition flags from the earlier positions of the game, when the caller gives them
  const key = posKey(fen); let seen = 0;
  for (const h of history || []) if (posKey(h) === key) seen++;
  const t0 = performance.now();
  const one = (type, v) => new ort.Tensor(type, type === 'int64' ? BigInt64Array.of(BigInt(v)) : Float32Array.of(v), [1]);
  const out = await session.run({
    tokens: new ort.Tensor('float32', tokenize(chess, fen, [seen >= 1, seen >= 2]), [1, 64, 104]),
    elo_mover: one('float32', white ? whiteElo : blackElo),
    elo_opp: one('float32', white ? blackElo : whiteElo),
    tc: one('int64', TC[timeControl] || 4), rsys: one('int64', RSYS_FIDE), venue: one('int64', VENUE_OTB), hist: one('int64', 0),
  });
  const ms = Math.round(performance.now() - t0);
  const logits = out.policy.data, v = out.wdl.data;
  const cand = legal.map(m => ({ uci: m.from + m.to + (m.promotion || ''), san: m.san, logit: logits[moveIndex(m, white)] }));
  const mx = Math.max(...cand.map(c => c.logit));
  let sum = 0; cand.forEach(c => { c.p = Math.exp(c.logit - mx); sum += c.p; });
  cand.forEach(c => { c.p /= sum; delete c.logit; });
  cand.sort((a, b) => b.p - a.p);
  let pick = cand[0];
  if (temperature > 0) {                  // same rule as chessds_dsc.sampling.select_move
    let pool = cand.map(c => ({ c, w: Math.pow(c.p, 1 / temperature) }));
    const tot = pool.reduce((s, x) => s + x.w, 0); pool.forEach(x => { x.w /= tot; });
    if (topP < 1) { let cum = 0; pool = pool.filter((x, i) => { cum += x.w; return i === 0 || cum <= topP; }); }
    let r = Math.random() * pool.reduce((s, x) => s + x.w, 0);
    pick = pool[pool.length - 1].c; for (const x of pool) { r -= x.w; if (r <= 0) { pick = x.c; break; } }
  }
  const e = [v[0], v[1], v[2]], m2 = Math.max(...e), ex = e.map(x => Math.exp(x - m2)), s2 = ex[0] + ex[1] + ex[2];
  const wdl = { loss: ex[0] / s2, draw: ex[1] / s2, win: ex[2] / s2 };   // for the side to move
  return { bestmove: pick.uci, san: pick.san, moves: cand.slice(0, multiPv), wdl, ms };
}

self.onmessage = async e => {
  const msg = e.data;
  try {
    const r = msg.type === 'init' ? await init(msg) : await move(msg);
    self.postMessage({ id: msg.id, ok: true, ...r });
  } catch (err) {
    self.postMessage({ id: msg.id, ok: false, error: String(err && err.message || err) });
  }
};
