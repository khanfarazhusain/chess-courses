/* Maia-3 worker: runs the Maia-3 23M network (ONNX, fp16 weights) with ONNX Runtime Web (WASM).
 * Messages in:  {id, type:'init', modelUrl, sha256, cacheName}
 *               {id, type:'move', fen, elo, oppElo, temperature, topP, multiPv}
 * Messages out: {id, ok:true, ...result} or {id, ok:false, error}
 *
 * The board encoding and move vocabulary follow the official Maia-3 code (github.com/CSSLab/maia3,
 * maia3/dataset.py and maia3/utils.py): 64 square tokens x 12 piece channels, the board is mirrored when
 * Black is to move, moves are indexed from*64+to (4096) plus 256 promotion entries (a7..h7 -> a8..h8, q r b n).
 */
self.window = self;                      // practice/chess.js attaches itself to window
importScripts('../practice/chess.js', 'ort/ort.wasm.min.js');

const PIECES = 'pnbrqk';                  // channel order: pawn knight bishop rook queen king (white 0-5, black 6-11)
const PROMO = 'qrbn';
let session = null;

const sqIdx = name => (name.charCodeAt(1) - 49) * 8 + (name.charCodeAt(0) - 97);   // a1=0 .. h8=63
const mirrorSq = name => name[0] + (9 - +name[1]);

function moveIndex(uci) {                 // uci from the side to move's point of view (already mirrored for Black)
  if (uci.length > 4) {
    const ff = uci.charCodeAt(0) - 97, tf = uci.charCodeAt(2) - 97;
    return 4096 + (ff * 8 + tf) * 4 + PROMO.indexOf(uci[4]);
  }
  return sqIdx(uci.slice(0, 2)) * 64 + sqIdx(uci.slice(2, 4));
}

function tokenize(chess) {
  const t = new Float32Array(64 * 12), black = chess.turn() === 'b';
  const board = chess.board();            // board[0] is rank 8
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
    const p = board[r][f]; if (!p) continue;
    let rank = 7 - r, white = p.color === 'w';
    if (black) { rank = 7 - rank; white = !white; }          // board.mirror(): flip ranks and swap colours
    t[(rank * 8 + f) * 12 + PIECES.indexOf(p.type) + (white ? 0 : 6)] = 1;
  }
  return t;
}

async function sha256Hex(buf) {
  const d = await crypto.subtle.digest('SHA-256', buf);
  return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('');
}

async function init({ modelUrl, sha256, cacheName }) {
  if (session) return { backend: 'wasm' };
  const cache = await caches.open(cacheName);
  const hit = await cache.match(modelUrl);
  if (!hit) throw new Error('Maia-3 model is not downloaded yet');
  const buf = await hit.arrayBuffer();
  if (sha256 && (await sha256Hex(buf)) !== sha256) { await cache.delete(modelUrl); throw new Error('Maia-3 model file is damaged, please download it again'); }
  ort.env.wasm.wasmPaths = new URL('ort/', self.location.href).href;
  ort.env.wasm.numThreads = self.crossOriginIsolated ? Math.min(4, navigator.hardwareConcurrency || 1) : 1;
  // 'basic': the model card warns that ORT's extended fusions break on this fp16 graph.
  session = await ort.InferenceSession.create(new Uint8Array(buf), { executionProviders: ['wasm'], graphOptimizationLevel: 'basic' });
  return { backend: 'wasm', threads: ort.env.wasm.numThreads };
}

async function move({ fen, elo = 1500, oppElo, temperature = 0, topP = 1, multiPv = 5 }) {
  if (!session) throw new Error('Maia-3 is not loaded');
  const chess = new Chess(fen);
  const legal = chess.moves({ verbose: true });
  if (!legal.length) return { bestmove: null, moves: [], wdl: null, ms: 0 };
  const black = chess.turn() === 'b';
  const t0 = performance.now();
  const out = await session.run({
    tokens: new ort.Tensor('float32', tokenize(chess), [1, 64, 12]),
    elo_self: new ort.Tensor('float32', Float32Array.of(elo), [1]),
    elo_oppo: new ort.Tensor('float32', Float32Array.of(oppElo == null ? elo : oppElo), [1]),
  });
  const ms = Math.round(performance.now() - t0);
  const logits = out.logits_move.data, v = out.logits_value.data;
  // keep only legal moves, softmax over them
  const cand = legal.map(m => {
    const uci = m.from + m.to + (m.promotion || '');
    const own = black ? mirrorSq(m.from) + mirrorSq(m.to) + (m.promotion || '') : uci;
    return { uci, san: m.san, logit: logits[moveIndex(own)] };
  });
  const mx = Math.max(...cand.map(c => c.logit));
  let sum = 0; cand.forEach(c => { c.p = Math.exp(c.logit - mx); sum += c.p; });
  cand.forEach(c => { c.p /= sum; delete c.logit; });
  cand.sort((a, b) => b.p - a.p);
  let pick = cand[0];
  if (temperature > 0) {                  // sample like a human would, like maia3's sample_from_logits
    let pool = cand.map(c => ({ c, w: Math.pow(c.p, 1 / temperature) }));
    const tot = pool.reduce((s, x) => s + x.w, 0); pool.forEach(x => { x.w /= tot; });
    if (topP < 1) { let cum = 0; pool = pool.filter((x, i) => { const keep = i === 0 || cum < topP; cum += x.w; return keep; }); }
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
