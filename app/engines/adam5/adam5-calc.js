/* Adam 5.0 calculates the way a player does, only more patiently. Nothing here is a machine trick:
 *   - look at captures first (the biggest piece by the smallest), then checks, then the move that refuted the last line;
 *   - every one of his answers; a check is followed one move further;
 *   - stop only in a quiet position (finish the captures);
 *   - stop looking at a move once one answer shows it is worse than a move already found;
 *   - remember positions already worked out.
 * In C (wasm/adam5.c) the same order is followed with a player's shortcuts, and the position is judged with numbers fitted
 * by computer; the judge() below, with round course numbers, is only the fallback without WebAssembly. */
(function (root) {
  'use strict';
  const isNode = typeof module !== 'undefined' && module.exports;
  const S = isNode ? require('../adam2/adam-search.js') : root.AdamSearch;
  const VAL = [0, 100, 300, 300, 500, 900, 0], MATE = 100000, INF = 1e9, P = 1, N = 2, B = 3, R = 4, Q = 5, K = 6;
  const from = m => m & 63, to = m => (m >> 6) & 63, promo = m => (m >> 12) & 7, ep = m => ((m >> 15) & 3) === 2;
  const STEPS = { n: [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]], b: [[1, 1], [1, -1], [-1, 1], [-1, -1]], r: [[1, 0], [-1, 0], [0, 1], [0, -1]] };

  /* squares a piece can go to: its activity */
  function reach(b, s, t, c) {
    const dirs = t === N ? STEPS.n : t === B ? STEPS.b : t === R ? STEPS.r : STEPS.b.concat(STEPS.r);
    let n = 0;
    for (const [df, dr] of dirs) {
      let f = (s & 7) + df, r = (s >> 3) + dr;
      while (f >= 0 && f < 8 && r >= 0 && r < 8) { const q = b[r * 8 + f]; if (q && (q >> 3) === c) break; n++; if (q || t === N) break; f += df; r += dr; }
    }
    return n;
  }

  function judge(pos) {
    const b = pos.b, v = [0, 0], files = [[[], [], [], [], [], [], [], []], [[], [], [], [], [], [], [], []]], big = [0, 0], bishops = [0, 0], pieces = [], mat = [0, 0];
    for (let s = 0; s < 64; s++) {
      const p = b[s]; if (!p) continue; const t = p & 7, c = p >> 3;
      mat[c] += VAL[t];
      if (t === P) files[c][s & 7].push(c ? 7 - (s >> 3) : s >> 3);
      else if (t !== K) { big[c] += VAL[t]; if (t === B) bishops[c]++; pieces.push([s, t, c]); }
    }
    const ending = big[0] + big[1] <= 2600;
    for (const [s, t, c] of pieces) {
      const rank = c ? 7 - (s >> 3) : s >> 3, f = s & 7;
      if (t !== Q) v[c] += 4 * reach(b, s, t, c);                                      // active pieces
      if ((t === N || t === B) && rank === 0) v[c] -= 20;                              // develop
      if (t === R && !files[c][f].length) v[c] += files[1 - c][f].length ? 15 : 30;     // open files
      if (t === R && rank === 6) v[c] += 30;                                           // the seventh rank
    }
    for (let c = 0; c < 2; c++) {
      const them = 1 - c;
      v[c] += mat[c];
      if (bishops[c] >= 2) v[c] += 40;
      for (let f = 0; f < 8; f++) {
        const mine = files[c][f]; if (!mine.length) continue;
        if (mine.length > 1) v[c] -= 20 * (mine.length - 1);                           // doubled
        if (!(files[c][f - 1] || []).length && !(files[c][f + 1] || []).length) v[c] -= 20;   // isolated
        for (const r of mine) {
          if (r >= 2 && r <= 4 && f >= 2 && f <= 5) v[c] += f === 3 || f === 4 ? 20 : 10;    // the centre
          const stopped = [f - 1, f, f + 1].some(g => (files[them][g] || []).some(x => 7 - x > r));
          if (!stopped) v[c] += [0, 10, 20, 35, 60, 100, 160, 0][r] * (ending ? 1.5 : 1);    // passed pawn
        }
      }
      const k = pos.ksq[c], kf = k & 7, kr = c ? 7 - (k >> 3) : k >> 3;
      if (ending) v[c] += 10 * (3 - Math.max(Math.abs(kf - 3.5), Math.abs(kr - 3.5)));        // the king to the middle
      else {
        if (kr > 1) v[c] -= 40 * (kr - 1); else if (kf >= 2 && kf <= 5) v[c] -= 30;           // the king castles away
        for (let f = Math.max(0, kf - 1); f <= Math.min(7, kf + 1); f++) if (!files[c][f].some(r => r <= kr + 2)) v[c] -= files[them][f].length ? 20 : 35;   // shelter
      }
      // mating a lone king: push him to the edge and bring my king
      if (mat[them] === 0 && mat[c] >= 500) { const e = pos.ksq[them]; v[c] += 30 * Math.max(Math.abs((e & 7) - 3.5), Math.abs((e >> 3) - 3.5)) + 12 * (7 - Math.max(Math.abs((e & 7) - (k & 7)), Math.abs((e >> 3) - (k >> 3)))); }
    }
    for (let c = 0; c < 2; c++) if (!files[c].some(x => x.length) && big[c] <= 300 && v[c] > v[1 - c]) v[c] = v[1 - c];   // not enough to mate
    const d = Math.round(v[0] - v[1]);
    return (pos.stm ? -d : d) + 5;
  }

  function analyse(fen, opts = {}) {
    const t0 = Date.now(), deadline = t0 + (opts.timeMs || 2000), pos = new S.Pos(fen), seen = new Map(), hist = new Map(), killers = [];
    const past = new Set(); for (const f of opts.history || []) { try { past.add(new S.Pos(f).h1); } catch (e) { /* ignore */ } }
    const line = [];
    let nodes = 0, stop = false;
    const check = () => { if (!(++nodes & 2047) && Date.now() > deadline) stop = true; return stop; };
    const worth = (m, ply, known) => {
      if (m === known) return 1e7;
      const cap = pos.b[to(m)] & 7;
      if (cap || ep(m)) return 1e6 + (VAL[cap] || 100) * 10 - VAL[pos.b[from(m)] & 7];
      if (promo(m) === Q) return 9e5;
      if (killers[ply] === m) return 8e5;
      return hist.get(m & 4095) || 0;
    };
    const ordered = (list, ply, known) => list.map(m => [worth(m, ply, known), m]).sort((a, b) => b[0] - a[0]).map(x => x[1]);

    function quiet(alpha, beta, ply) {
      if (check()) return 0;
      const c = pos.stm, inC = pos.inCheck(c);
      let best = -INF;
      if (!inC) { best = judge(pos); if (best >= beta || ply > 40) return best; if (best > alpha) alpha = best; }
      let legal = 0;
      for (const m of ordered(pos.gen([], !inC, false), ply, 0)) {
        if (!inC) { const cap = pos.b[to(m)] & 7; if (!cap && !ep(m) && promo(m) !== Q) continue; if (cap && VAL[cap] < VAL[pos.b[from(m)] & 7] && S.seeMove(pos, m) < 0) continue; }
        pos.make(m); if (pos.inCheck(c)) { pos.unmake(); continue; }
        legal++; const v = -quiet(-beta, -alpha, ply + 1); pos.unmake();
        if (stop) return 0;
        if (v > best) { best = v; if (v > alpha) alpha = v; if (v >= beta) break; }
      }
      return inC && !legal ? -MATE + ply : best;
    }

    function look(depth, alpha, beta, ply) {
      if (check()) return 0;
      if (pos.half >= 100 || past.has(pos.h1) || line.includes(pos.h1)) return 0;
      const c = pos.stm, inC = pos.inCheck(c);
      if (inC && ply < 30) depth++;
      if (depth <= 0) return quiet(alpha, beta, ply);
      const key = pos.h1 + ':' + pos.h2, old = seen.get(key);
      if (old && old.d >= depth && Math.abs(old.v) < MATE - 1000 && (old.f === 0 || (old.f > 0 ? old.v >= beta : old.v <= alpha))) return old.v;
      const a0 = alpha; let best = -INF, bestM = 0, legal = 0;
      line.push(pos.h1);
      for (const m of ordered(pos.gen([], false, false), ply, old && old.m)) {
        pos.make(m); if (pos.inCheck(c)) { pos.unmake(); continue; }
        legal++; const v = -look(depth - 1, -beta, -alpha, ply + 1); pos.unmake();
        if (stop) break;
        if (v > best) { best = v; bestM = m; if (v > alpha) alpha = v; if (v >= beta) { if (!pos.b[to(m)]) { killers[ply] = m; hist.set(m & 4095, (hist.get(m & 4095) || 0) + depth * depth); } break; } }
      }
      line.pop();
      if (stop) return 0;
      if (!legal) return inC ? -MATE + ply : 0;
      if (seen.size > 600000) seen.clear();
      seen.set(key, { d: depth, v: best, m: bestM, f: best >= beta ? 1 : best <= a0 ? -1 : 0 });
      return best;
    }

    const roots = pos.legalMoves(true).map(m => ({ m, uci: S.uciOf(m), v: -INF, exact: false }));
    if (!roots.length) return { best: null, value: 0, depth: 0, moves: [] };
    if (opts.first) { const f = new Set(opts.first); roots.sort((a, b) => f.has(b.uci) - f.has(a.uci)); }   // the candidates are looked at first
    const gate = opts.gate == null ? 45 : opts.gate;
    let done = null, depth = 0;
    for (let d = 1; d <= 40 && !stop; d++) {
      const order = done ? done.slice() : roots;
      let top = -INF; const res = [];
      for (const x of order) {
        pos.make(x.m);
        line.length = 0;
        // exact when within the gate of the best so far, otherwise only "worse than that"
        const floor = top === -INF ? -INF : top - gate;
        const v = -look(d - 1, -INF, -floor, 1);
        pos.unmake();
        if (stop) break;
        res.push({ m: x.m, uci: x.uci, v, exact: v > floor });
        if (v > top) top = v;
      }
      if (stop && done) break;
      res.sort((a, b) => b.v - a.v); done = res; depth = d;
      if (top > MATE - 100 || Date.now() - t0 > (opts.timeMs || 2000) * 0.5) break;
    }
    return { best: done[0].uci, value: done[0].v, depth, nodes, ms: Date.now() - t0, moves: done };
  }
  /* the same calculation in C (wasm/adam5.c), far faster; the JavaScript above is the fallback and the readable form */
  let W;
  function wasm() {
    if (W !== undefined) return W;
    W = null;
    try {
      const b64 = root.ADAM5_WASM || (isNode ? require('./adam5-wasm.js').ADAM5_WASM : null);
      if (b64) { const text = typeof atob === 'function' ? atob(b64) : Buffer.from(b64, 'base64').toString('binary'); W = new WebAssembly.Instance(new WebAssembly.Module(Uint8Array.from(text, ch => ch.charCodeAt(0))), { env: { now: () => Date.now() } }).exports; }
    } catch (e) { W = null; }
    return W;
  }
  function think(fen, opts = {}) {
    const X = opts.js ? null : wasm();
    if (!X) return analyse(fen, opts);
    const t0 = Date.now(), pos = new S.Pos(fen), input = new Int32Array(X.memory.buffer, X.input(), 1400);
    input.set(pos.b); input[64] = pos.stm; input[65] = pos.castle; input[66] = pos.ep; input[67] = pos.half;
    let n = 0; for (const f of opts.history || []) { try { const h = new S.Pos(f).h1; if (n < 1000) input[69 + n++] = h | 0; } catch (e) { /* ignore */ } }
    input[68] = n;
    const first = new Set(opts.first || []), fm = pos.legalMoves(true).filter(m => first.has(S.uciOf(m)));
    input[1100] = fm.length; fm.forEach((m, i) => { input[1101 + i] = m & 32767; });
    const at = X.think5(opts.timeMs || 2000, opts.gate == null ? 45 : opts.gate, opts.judge === 'course' ? 0 : 1) >> 2, o = new Int32Array(X.memory.buffer), count = o[at + 2], moves = [];
    for (let k = 0; k < count; k++) moves.push({ uci: S.uciOf(o[at + 3 + 3 * k]), v: o[at + 4 + 3 * k], exact: !!o[at + 5 + 3 * k] });
    return { best: count ? moves[0].uci : null, value: count ? moves[0].v : 0, depth: o[at], nodes: o[at + 1], ms: Date.now() - t0, moves };
  }
  const API = { analyse: think, judge, analyseJS: analyse };
  if (isNode) module.exports = API; else root.Adam5Calc = API;
})(typeof self !== 'undefined' ? self : this);
