/* Leela Chess Zero (Lc0) worker: runs an Lc0 network (ONNX) with ONNX Runtime Web (WASM) and a small
 * PUCT tree search written for this app, limited by a node count (1 node = the network's first instinct).
 *
 * Messages in:  {id, type:'init', modelUrl, cacheName}
 *               {id, type:'move', fen, history:[fen...], nodes, movetime, temperature, multiPv}
 * Messages out: {id, ok:true, ...result} or {id, ok:false, error}
 *
 * Network input follows Lc0's "classical 112 plane" format (lc0 src/neural/encoder.cc): 8 positions of
 * history x 13 planes (our P N B R Q K, their P N B R Q K, repetition), then 8 extra planes (our O-O-O,
 * our O-O, their O-O-O, their O-O, black to move, 50-move counter, zeros, ones). Boards are seen from the
 * side to move (ranks flipped when Black moves). The 1858 policy outputs are listed below in Lc0's order;
 * castling is "king takes own rook" (e1h1), and a knight promotion uses the plain move (a7a8).
 */
self.window = self;                      // practice/chess.js attaches itself to window
importScripts('../practice/chess.js', 'ort/ort.wasm.min.js');

/* ---------- the 1858 policy moves (from the side to move's view) ---------- */
const sqName = i => 'abcdefgh'[i & 7] + ((i >> 3) + 1);
const POLICY = (() => {
  const out = [];
  for (let f = 0; f < 64; f++) for (let t = 0; t < 64; t++) {
    if (t === f) continue;
    const df = Math.abs((t & 7) - (f & 7)), dr = Math.abs((t >> 3) - (f >> 3));
    if (df === 0 || dr === 0 || df === dr || df * dr === 2) out.push(sqName(f) + sqName(t));   // queen or knight lines
  }
  for (let ff = 0; ff < 8; ff++) for (let tf = ff - 1; tf <= ff + 1; tf++)
    if (tf >= 0 && tf < 8) for (const p of 'qrb') out.push(sqName(48 + ff) + sqName(56 + tf) + p);
  return out;
})();
const POLICY_INDEX = new Map(POLICY.map((m, i) => [m, i]));
const flipSq = s => s[0] + (9 - +s[1]);

// index of a chess.js move in the 1858 outputs
function policyIndex(m, black) {
  let from = m.from, to = m.to;
  if (m.flags.includes('k')) to = 'h' + from[1];                                // O-O: king takes h-rook
  if (m.flags.includes('q')) to = 'a' + from[1];                                    // O-O-O: king takes a-rook
  if (black) { from = flipSq(from); to = flipSq(to); }
  let key = from + to;
  if (m.promotion && m.promotion !== 'n') key += m.promotion;
  return POLICY_INDEX.get(key);
}

/* ---------- input planes ---------- */
const PIECE_PLANE = { p: 0, n: 1, b: 2, r: 3, q: 4, k: 5 };
const posKey = fen => fen.split(' ').slice(0, 4).join(' ');
const START_BOARD = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR';

function boardOf(fen) {                  // [{sq:0..63, color, type}]
  const out = [], rows = fen.split(' ')[0].split('/');
  for (let r = 0; r < 8; r++) {
    let f = 0;
    for (const ch of rows[r]) {
      if (ch >= '1' && ch <= '8') { f += +ch; continue; }
      out.push({ sq: (7 - r) * 8 + f, color: ch === ch.toUpperCase() ? 'w' : 'b', type: ch.toLowerCase() }); f++;
    }
  }
  return out;
}

// The board as it was before the last double pawn push (used when history is filled from a FEN alone).
function undoDoublePush(board, ep) {
  const file = ep.charCodeAt(0) - 97, rank = +ep[1];        // ep on rank 3: White just pushed; rank 6: Black did
  const to = rank === 3 ? 3 * 8 + file : 4 * 8 + file, from = rank === 3 ? 1 * 8 + file : 6 * 8 + file;
  return board.map(p => (p.sq === to && p.type === 'p') ? { ...p, sq: from } : p);
}

// fens: oldest first, last one is the position to evaluate.
function encode(fens) {
  const x = new Float32Array(112 * 64);
  const cur = fens[fens.length - 1].split(' '), us = cur[1], black = us === 'b';
  const put = (plane, board) => board.forEach(p => {
    const sq = black ? (p.sq ^ 56) : p.sq;
    x[(plane + PIECE_PLANE[p.type] + (p.color === us ? 0 : 6)) * 64 + sq] = 1;
  });
  const keys = fens.map(posKey);
  for (let i = 0; i < 8; i++) {
    const idx = fens.length - 1 - i;
    if (idx >= 0) {
      put(i * 13, boardOf(fens[idx]));
      if (keys.indexOf(keys[idx]) < idx) x.fill(1, (i * 13 + 12) * 64, (i * 13 + 13) * 64);     // seen before: repetition
    } else {                              // Lc0's default "fen_only" history fill
      const oldest = fens[0].split(' ');
      if (oldest[0] === START_BOARD) break;
      let b = boardOf(fens[0]);
      if (oldest[3] !== '-') b = undoDoublePush(b, oldest[3]);
      put(i * 13, b);
    }
  }
  const c = cur[2], A = 104 * 64;
  const set = (pl, v = 1) => x.fill(v, A + pl * 64, A + pl * 64 + 64);
  if (c.includes(black ? 'q' : 'Q')) set(0);
  if (c.includes(black ? 'k' : 'K')) set(1);
  if (c.includes(black ? 'Q' : 'q')) set(2);
  if (c.includes(black ? 'K' : 'k')) set(3);
  if (black) set(4);
  set(5, +cur[4] || 0);
  set(7);
  return x;
}

/* ---------- network ---------- */
let session = null, inName, outPolicy, outWdl;
const nnCache = new Map();               // fen history key -> {priors, q, wdl}
const POLICY_TEMP = 1.359;               // Lc0's default policy softmax temperature

async function evaluate(fens, chess) {
  const key = fens.slice(-8).join('|');
  if (nnCache.has(key)) return nnCache.get(key);
  const legal = chess.moves({ verbose: true }), black = chess.turn() === 'b';
  const out = await session.run({ [inName]: new ort.Tensor('float32', encode(fens), [1, 112, 8, 8]) });
  const logits = out[outPolicy].data, w = out[outWdl].data;
  const moves = legal.map(m => ({ m, logit: logits[policyIndex(m, black)] / POLICY_TEMP }));
  const mx = Math.max(...moves.map(e => e.logit));
  let sum = 0; moves.forEach(e => { e.p = Math.exp(e.logit - mx); sum += e.p; });
  moves.forEach(e => { e.p /= sum; });
  const r = { moves, q: w[0] - w[2], wdl: { win: w[0], draw: w[1], loss: w[2] } };
  if (nnCache.size > 20000) nnCache.clear();
  nnCache.set(key, r);
  return r;
}

async function init({ modelUrl, cacheName }) {
  if (session) return { backend: 'wasm' };
  const cache = await caches.open(cacheName);
  const hit = await cache.match(modelUrl);
  if (!hit) throw new Error('The Lc0 network is not downloaded yet');
  ort.env.wasm.wasmPaths = new URL('ort/', self.location.href).href;
  ort.env.wasm.numThreads = self.crossOriginIsolated ? Math.min(4, navigator.hardwareConcurrency || 1) : 1;
  session = await ort.InferenceSession.create(new Uint8Array(await hit.arrayBuffer()), { executionProviders: ['wasm'], graphOptimizationLevel: 'all' });
  inName = session.inputNames[0];
  outPolicy = session.outputNames.find(n => /policy/.test(n));
  outWdl = session.outputNames.find(n => /wdl/.test(n));
  return { backend: 'wasm', threads: ort.env.wasm.numThreads };
}

/* ---------- search (PUCT, like Lc0 but much simpler) ---------- */
const CPUCT = 1.745, FPU_REDUCTION = 0.33;

function terminal(chess, fens) {          // value for the side to move, or null
  if (chess.in_checkmate()) return -1;
  if (chess.in_stalemate() || chess.insufficient_material() || +chess.fen().split(' ')[4] >= 100) return 0;
  const k = posKey(fens[fens.length - 1]); let n = 0;
  for (const f of fens) if (posKey(f) === k) n++;
  return n >= 2 ? 0 : null;               // a repeat inside the search counts as a draw, as in Lc0
}

function newNode() { return { n: 0, w: 0, kids: null, term: undefined }; }

async function expand(node, fens, isRoot) {
  const chess = new Chess(fens[fens.length - 1]);
  const t = isRoot ? null : terminal(chess, fens);       // the root always gets moves, even in a repeated position
  if (t !== null) { node.term = t; return t; }
  const ev = await evaluate(fens, chess);
  node.kids = ev.moves.map(e => ({ m: e.m, p: e.p, node: newNode() }));
  node.wdl = ev.wdl;
  return ev.q;
}

async function playout(root, rootFens) {
  const path = [root], fens = rootFens.slice();
  let node = root;
  while (node.kids && node.kids.length) {
    let visitedP = 0; node.kids.forEach(k => { if (k.node.n) visitedP += k.p; });
    const parentQ = node.n ? node.w / node.n : 0;
    const fpu = parentQ - FPU_REDUCTION * Math.sqrt(visitedP), sq = Math.sqrt(Math.max(1, node.n));
    let best = null, bestS = -Infinity;
    for (const k of node.kids) {
      const q = k.node.n ? -k.node.w / k.node.n : fpu;            // child stores value for its own mover
      const s = q + CPUCT * k.p * sq / (1 + k.node.n);
      if (s > bestS) { bestS = s; best = k; }
    }
    const ch = new Chess(fens[fens.length - 1]); ch.move(best.m.san);
    fens.push(ch.fen());
    node = best.node; path.push(node);
    if (node.term !== undefined) break;
  }
  let v = node.term !== undefined ? node.term : await expand(node, fens, node === root);
  for (let i = path.length - 1; i >= 0; i--) { path[i].n++; path[i].w += v; v = -v; }
}

async function move({ fen, history = [], nodes = 1, movetime = 0, temperature = 0, multiPv = 5 }) {
  if (!session) throw new Error('Lc0 is not loaded');
  const fens = history.concat([fen]).slice(-8);
  const chess = new Chess(fen);
  if (!chess.moves().length) return { bestmove: null, moves: [], wdl: null, nodes: 0, ms: 0 };
  const t0 = performance.now(), root = newNode();
  nodes = Math.max(1, Math.min(10000, nodes | 0));
  await playout(root, fens);              // first visit expands the root (one network call)
  while (root.n < nodes && !(movetime && performance.now() - t0 > movetime)) await playout(root, fens);
  const kids = root.kids.slice();
  // with 1 node, rank by the network's policy; otherwise by visits (ties: policy)
  kids.sort((a, b) => (b.node.n - a.node.n) || (b.p - a.p));
  let pick = kids[0];
  if (temperature > 0) {                  // optional variety: sample from the policy (or visits) with temperature
    const weight = k => Math.pow(root.n > 1 ? k.node.n + 1e-9 : k.p, 1 / temperature);
    let r = Math.random() * kids.reduce((s, k) => s + weight(k), 0);
    for (const k of kids) { r -= weight(k); if (r <= 0) { pick = k; break; } }
  }
  const uci = m => m.from + m.to + (m.promotion || '');
  const q = kids[0].node.n ? -kids[0].node.w / kids[0].node.n : root.w / root.n;
  return {
    bestmove: uci(pick.m), san: pick.m.san,
    moves: kids.slice(0, multiPv).map(k => ({ uci: uci(k.m), san: k.m.san, p: k.p, visits: k.node.n })),
    wdl: root.wdl, q, nodes: root.n, ms: Math.round(performance.now() - t0),
  };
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
