/* chess-autocomplete worker: runs Alfredvc's chess-autocomplete model (a GPT-style network that reads the game's
 * moves and predicts the next one, no board and no search) with ONNX Runtime Web on WebGPU.
 * Messages in:  {id, type:'init', modelUrl, sha256, cacheName}
 *               {id, type:'move', moves:[uci...from the start position], whiteElo, blackElo, timeControl, temperature, topP, multiPv}
 * Messages out: {id, ok:true, ...result} or {id, ok:false, error, code}
 *
 * Written for this app from the format description in github.com/Alfredvc/chess-autocomplete
 * (rust/docs/wire-format.md, chess_autocomplete/protocol.py and dataset.py, Apache-2.0). Input is a list of
 * 16-bit "bin words": [time control, White rating, Black rating, GAME_START, move, move, ...]. A move word is
 *   (kind << 12) | (fromFile << 9) | (fromRank << 6) | (toFile << 3) | toRank
 * with kind 0..5 = pawn knight bishop rook queen king, 9..12 = promotion to knight bishop rook queen, and castling
 * as four fixed words (king "takes" its own rook: e1h1, e1a1, e8h8, e8a8). The model file used here
 * (model-int8-blk128-last.onnx) returns one logit per bin word (65536) for the next move.
 */
self.window = self;
importScripts('../practice/chess.js', 'ort/ort.webgpu.min.js');

const KIND = { p: 0, n: 1, b: 2, r: 3, q: 4, k: 5 };
const PROMO_KIND = { n: 9, b: 10, r: 11, q: 12 };
const CASTLE = { e1g1: 26680, e1c1: 30720, e8g8: 55807, e8c8: 59847 };
const GAME_START = 0x8006;
const SPECIAL = 0b1111, RATING = 0b001, TIME_CONTROL = 0b010;
const TC_BITS = { rapid: 1, blitz: 2, bullet: 3, classical: 4 };
const MAX_PLIES = 590;                     // the model's context holds 600 half-moves including the 4 start tokens
let session = null, inputName = null, inputType = 'int32';

function eloWord(elo) {                    // same buckets as training: nearest 100, 1000..2500
  const c = Math.max(1000, Math.min(+elo || 1500, 2500));
  const bucket = (Math.min(Math.floor((c + 50) / 100) * 100, 2500) - 1000) / 100;
  return (SPECIAL << 12) | (RATING << 9) | ((bucket + 1) << 3);
}
const tcWord = tc => (SPECIAL << 12) | (TIME_CONTROL << 9) | (TC_BITS[tc] || TC_BITS.rapid);

function moveWord(m) {                      // m: chess.js verbose move
  const uci = m.from + m.to;
  if (m.piece === 'k' && CASTLE[uci] && (m.flags.includes('k') || m.flags.includes('q'))) return CASTLE[uci];
  const kind = m.promotion ? PROMO_KIND[m.promotion] : KIND[m.piece];
  const f = s => [s.charCodeAt(0) - 97, s.charCodeAt(1) - 49];
  const [ff, fr] = f(m.from), [tf, tr] = f(m.to);
  return (kind << 12) | (ff << 9) | (fr << 6) | (tf << 3) | tr;
}

async function sha256Hex(buf) {
  const d = await crypto.subtle.digest('SHA-256', buf);
  return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('');
}

function fail(msg, code) { const e = new Error(msg); e.code = code; return e; }

async function init({ modelUrl, sha256, cacheName }) {
  if (session) return { backend: 'webgpu' };
  if (!self.navigator.gpu) throw fail('This browser has no WebGPU, which chess-autocomplete needs. Try the latest Chrome on Android, or Chrome or Edge on a computer.', 'NO_WEBGPU');
  const adapter = await navigator.gpu.requestAdapter().catch(() => null);
  if (!adapter) throw fail('WebGPU is switched off or not supported on this device, so chess-autocomplete cannot run here.', 'NO_WEBGPU');
  const cache = await caches.open(cacheName);
  const hit = await cache.match(modelUrl);
  if (!hit) throw new Error('The chess-autocomplete model is not downloaded yet');
  const buf = await hit.arrayBuffer();
  if (sha256 && (await sha256Hex(buf)) !== sha256) { await cache.delete(modelUrl); throw new Error('The chess-autocomplete model file is damaged, please download it again'); }
  ort.env.wasm.wasmPaths = new URL('ort/', self.location.href).href;
  ort.env.wasm.numThreads = 1;
  try {
    session = await ort.InferenceSession.create(new Uint8Array(buf), { executionProviders: ['webgpu'] });
  } catch (e) {
    throw fail('This phone could not load chess-autocomplete on its graphics chip (' + (e.message || e) + '). It may not have enough memory for this model.', 'NO_WEBGPU');
  }
  inputName = session.inputNames[0];
  const meta = session.inputMetadata && session.inputMetadata[0];
  if (meta && /int64/.test(meta.type || '')) inputType = 'int64';
  return { backend: 'webgpu' };
}

async function move({ moves = [], whiteElo = 2500, blackElo, timeControl = 'rapid', temperature = 0, topP = 1, multiPv = 5 }) {
  if (!session) throw new Error('chess-autocomplete is not loaded');
  if (moves.length > MAX_PLIES) throw fail('This game is longer than chess-autocomplete can read (about 295 moves).', 'TOO_LONG');
  const chess = new Chess(), words = [tcWord(timeControl), eloWord(whiteElo), eloWord(blackElo == null ? whiteElo : blackElo), GAME_START];
  for (const u of moves) {
    const m = chess.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
    if (!m) throw new Error('Illegal move in the game list: ' + u);
    words.push(moveWord(m));
  }
  const legal = chess.moves({ verbose: true });
  if (!legal.length) return { bestmove: null, moves: [], ms: 0 };
  const data = inputType === 'int64' ? BigInt64Array.from(words, BigInt) : Int32Array.from(words);
  const t0 = performance.now();
  const out = await session.run({ [inputName]: new ort.Tensor(inputType, data, [1, words.length]) });
  const ms = Math.round(performance.now() - t0);
  const o = out[session.outputNames[0]], dims = o.dims, logits = o.data;
  const base = dims.length === 3 ? (dims[1] - 1) * dims[2] : 0;   // all-positions file: read the last position
  const cand = legal.map(m => ({ uci: m.from + m.to + (m.promotion || ''), san: m.san, logit: logits[base + moveWord(m)] }));
  const mx = Math.max(...cand.map(c => c.logit));
  let sum = 0; cand.forEach(c => { c.p = Math.exp(c.logit - mx); sum += c.p; });
  cand.forEach(c => { c.p /= sum; delete c.logit; });
  cand.sort((a, b) => b.p - a.p);
  let pick = cand[0];
  if (temperature > 0) {
    let pool = cand.map(c => ({ c, w: Math.pow(c.p, 1 / temperature) }));
    const tot = pool.reduce((s, x) => s + x.w, 0); pool.forEach(x => { x.w /= tot; });
    if (topP < 1) { let cum = 0; pool = pool.filter((x, i) => { cum += x.w; return i === 0 || cum <= topP; }); }
    let r = Math.random() * pool.reduce((s, x) => s + x.w, 0);
    pick = pool[pool.length - 1].c; for (const x of pool) { r -= x.w; if (r <= 0) { pick = x.c; break; } }
  }
  return { bestmove: pick.uci, san: pick.san, moves: cand.slice(0, multiPv), ms };
}

self.onmessage = async e => {
  const msg = e.data;
  try {
    const r = msg.type === 'init' ? await init(msg) : await move(msg);
    self.postMessage({ id: msg.id, ok: true, ...r });
  } catch (err) {
    self.postMessage({ id: msg.id, ok: false, error: String(err && err.message || err), code: err && err.code });
  }
};
