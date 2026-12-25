/* Adam, part 0: the calculation (step 6 of the move loop), done properly.
 *
 * "Calculate to a quiet position and judge it" (U116, U121, U131). The old calculation looked at my move, every
 * reply, and then only captures: a quiet threat two moves deep (a fork set up by a check, a mate after a quiet
 * move) was invisible, and that is how Adam walked into lost positions and gave up pieces. This file calculates
 * the way the course asks a strong player to: every candidate, every reply, every next move, several moves deep
 * (iterative deepening), then the captures and checks until the position is quiet. It judges the end position with
 * the course's own terms (material U019, squares U020/U140, centre U100, the rim U141, development U099, king
 * safety U098/U181, the active king in the ending U206, pawn structure U165-U169, rooks on open files U148, the
 * seventh rank U149, the bishop pair U144).
 *
 * Its own board: Int8Array(64), a1 = 0 .. h8 = 63, white pieces 1-6 (P N B R Q K), black 9-14. Full chess rules
 * (castling, en passant, every promotion), so the move it returns is always legal.
 *
 *   AdamSearch.analyse(fen, {timeMs, maxDepth, nodes, gate, history:[fen...]})
 *     -> {best, value, depth, nodes, moves:[{uci, v, exact, pv:[uci], leafMat, startMat}]}
 *   Every root move gets a value: exact when it is within `gate` of the best, otherwise an upper bound (it is worse).
 */
(function (root) {
  'use strict';
  const P = 1, N = 2, B = 3, R = 4, Q = 5, K = 6, BLACK = 8;
  const VALS = [0, 100, 300, 300, 500, 900, 0];                            // U019: 1, 3, 3, 5, 9
  const SEEV = [0, 100, 300, 300, 500, 900, 20000];
  const MATE = 100000, INF = 1e9;
  const FILES = 'abcdefgh';
  const sq = s => (s.charCodeAt(1) - 49) * 8 + (s.charCodeAt(0) - 97);
  const nm = i => FILES[i & 7] + ((i >> 3) + 1);
  const fileOf = i => i & 7, rankOf = i => i >> 3;
  const colourOf = p => (p & BLACK ? 1 : 0);                                  // 0 white, 1 black
  const typeOf = p => p & 7;

  /* ---------- attack tables ---------- */
  const KN = [], KG = [];
  const RAYS = [[], [], [], [], [], [], [], []];                              // 8 directions, the squares in order
  const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
  for (let s = 0; s < 64; s++) {
    const f = s & 7, r = s >> 3;
    KN[s] = []; KG[s] = [];
    for (const [df, dr] of [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]]) { const ff = f + df, rr = r + dr; if (ff >= 0 && ff < 8 && rr >= 0 && rr < 8) KN[s].push(rr * 8 + ff); }
    for (const [df, dr] of DIRS) { const ff = f + df, rr = r + dr; if (ff >= 0 && ff < 8 && rr >= 0 && rr < 8) KG[s].push(rr * 8 + ff); }
    for (let d = 0; d < 8; d++) { const L = []; let ff = f + DIRS[d][0], rr = r + DIRS[d][1]; while (ff >= 0 && ff < 8 && rr >= 0 && rr < 8) { L.push(rr * 8 + ff); ff += DIRS[d][0]; rr += DIRS[d][1]; } RAYS[d][s] = L; }
  }
  const DIST = (a, b) => Math.max(Math.abs((a & 7) - (b & 7)), Math.abs((a >> 3) - (b >> 3)));
  const CDIST = i => Math.max(3 - Math.min(i & 7, 7 - (i & 7)), 3 - Math.min(i >> 3, 7 - (i >> 3)));  // 0 centre .. 3 edge

  /* ---------- Zobrist keys (two 32-bit halves) ---------- */
  let seed = 0x9e3779b9;
  const rnd = () => { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return seed >>> 0; };
  const ZP1 = new Uint32Array(16 * 64), ZP2 = new Uint32Array(16 * 64);
  for (let i = 0; i < 16 * 64; i++) { ZP1[i] = rnd(); ZP2[i] = rnd(); }
  const ZC1 = new Uint32Array(16), ZC2 = new Uint32Array(16), ZE1 = new Uint32Array(8), ZE2 = new Uint32Array(8);
  for (let i = 0; i < 16; i++) { ZC1[i] = rnd(); ZC2[i] = rnd(); }
  for (let i = 0; i < 8; i++) { ZE1[i] = rnd(); ZE2[i] = rnd(); }
  const ZS1 = rnd(), ZS2 = rnd();

  /* ---------- the position ---------- */
  function Pos(fen) {
    const parts = fen.trim().split(/\s+/);
    this.b = new Int8Array(64);
    let r = 7, f = 0;
    for (const ch of parts[0]) {
      if (ch === '/') { r--; f = 0; continue; }
      if (ch >= '1' && ch <= '8') { f += +ch; continue; }
      const lower = ch.toLowerCase(), t = 'pnbrqk'.indexOf(lower) + 1;
      this.b[r * 8 + f] = t | (ch === lower ? BLACK : 0); f++;
    }
    this.stm = parts[1] === 'b' ? 1 : 0;
    const c = parts[2] || '-';
    this.castle = (c.includes('K') ? 1 : 0) | (c.includes('Q') ? 2 : 0) | (c.includes('k') ? 4 : 0) | (c.includes('q') ? 8 : 0);
    this.ep = parts[3] && parts[3] !== '-' ? sq(parts[3]) : -1;
    this.half = +(parts[4] || 0);
    this.ksq = [-1, -1];
    for (let s = 0; s < 64; s++) if (typeOf(this.b[s]) === K) this.ksq[colourOf(this.b[s])] = s;
    this.rehash();
    this.stack = [];
  }
  Pos.prototype.rehash = function () {
    let h1 = 0, h2 = 0;
    for (let s = 0; s < 64; s++) if (this.b[s]) { h1 ^= ZP1[this.b[s] * 64 + s]; h2 ^= ZP2[this.b[s] * 64 + s]; }
    h1 ^= ZC1[this.castle]; h2 ^= ZC2[this.castle];
    if (this.ep >= 0) { h1 ^= ZE1[this.ep & 7]; h2 ^= ZE2[this.ep & 7]; }
    if (this.stm) { h1 ^= ZS1; h2 ^= ZS2; }
    this.h1 = h1 >>> 0; this.h2 = h2 >>> 0;
  };
  // is square s attacked by colour `by` (0 white, 1 black)?
  Pos.prototype.attacked = function (s, by) {
    const b = this.b, base = by ? BLACK : 0;
    // pawns: a white pawn attacks s from s-7 / s-9
    const pf = s & 7;
    if (by === 0) { if (s >= 8) { if (pf > 0 && b[s - 9] === (P | base)) return true; if (pf < 7 && b[s - 7] === (P | base)) return true; } }
    else { if (s < 56) { if (pf > 0 && b[s + 7] === (P | base)) return true; if (pf < 7 && b[s + 9] === (P | base)) return true; } }
    for (const t of KN[s]) if (b[t] === (N | base)) return true;
    for (const t of KG[s]) if (b[t] === (K | base)) return true;
    for (let d = 0; d < 8; d++) {
      const ray = RAYS[d][s];
      for (let i = 0; i < ray.length; i++) {
        const p = b[ray[i]]; if (!p) continue;
        if ((p & BLACK ? 1 : 0) === by) { const t = p & 7; if (t === Q || (d < 4 ? t === R : t === B)) return true; }
        break;
      }
    }
    return false;
  };
  Pos.prototype.inCheck = function (c) { return this.attacked(this.ksq[c], c ^ 1); };

  // moves: from | to<<6 | promo<<12 | flag<<15  (flag 1 double push, 2 en passant, 3 castle)
  const mvFrom = m => m & 63, mvTo = m => (m >> 6) & 63, mvPromo = m => (m >> 12) & 7, mvFlag = m => (m >> 15) & 3;
  const mk = (f, t, pr, fl) => f | (t << 6) | ((pr || 0) << 12) | ((fl || 0) << 15);
  const uciOf = m => nm(mvFrom(m)) + nm(mvTo(m)) + (mvPromo(m) ? ' pnbrqk'[mvPromo(m)] : '');

  Pos.prototype.gen = function (out, capsOnly, allPromos) {
    const b = this.b, c = this.stm, base = c ? BLACK : 0, them = c ^ 1;
    const fwd = c ? -8 : 8, startR = c ? 6 : 1, lastR = c ? 0 : 7;
    for (let s = 0; s < 64; s++) {
      const p = b[s]; if (!p || colourOf(p) !== c) continue;
      const t = p & 7;
      if (t === P) {
        const one = s + fwd, f = s & 7;
        const promo = (one >> 3) === lastR;
        if (!b[one] && (!capsOnly || promo)) {
          if (promo) { out.push(mk(s, one, Q)); out.push(mk(s, one, N)); if (allPromos) { out.push(mk(s, one, R)); out.push(mk(s, one, B)); } }
          else { out.push(mk(s, one)); if ((s >> 3) === startR && !b[one + fwd]) out.push(mk(s, one + fwd, 0, 1)); }
        }
        for (const df of [-1, 1]) {
          if ((df < 0 && f === 0) || (df > 0 && f === 7)) continue;
          const to = one + df, q = b[to];
          if (q && colourOf(q) === them) {
            if (promo) { out.push(mk(s, to, Q)); out.push(mk(s, to, N)); if (allPromos) { out.push(mk(s, to, R)); out.push(mk(s, to, B)); } }
            else out.push(mk(s, to));
          } else if (to === this.ep) out.push(mk(s, to, 0, 2));
        }
        continue;
      }
      if (t === N || t === K) {
        for (const to of (t === N ? KN : KG)[s]) { const q = b[to]; if (q ? colourOf(q) === them : !capsOnly) out.push(mk(s, to)); }
        if (t === K && !capsOnly) {
          if (c === 0 && s === 4) {
            if ((this.castle & 1) && !b[5] && !b[6] && b[7] === R && !this.attacked(4, 1) && !this.attacked(5, 1) && !this.attacked(6, 1)) out.push(mk(4, 6, 0, 3));
            if ((this.castle & 2) && !b[3] && !b[2] && !b[1] && b[0] === R && !this.attacked(4, 1) && !this.attacked(3, 1) && !this.attacked(2, 1)) out.push(mk(4, 2, 0, 3));
          } else if (c === 1 && s === 60) {
            if ((this.castle & 4) && !b[61] && !b[62] && b[63] === (R | BLACK) && !this.attacked(60, 0) && !this.attacked(61, 0) && !this.attacked(62, 0)) out.push(mk(60, 62, 0, 3));
            if ((this.castle & 8) && !b[59] && !b[58] && !b[57] && b[56] === (R | BLACK) && !this.attacked(60, 0) && !this.attacked(59, 0) && !this.attacked(58, 0)) out.push(mk(60, 58, 0, 3));
          }
        }
        continue;
      }
      const d0 = t === B ? 4 : 0, d1 = t === R ? 4 : 8;
      for (let d = d0; d < d1; d++) {
        const ray = RAYS[d][s];
        for (let i = 0; i < ray.length; i++) {
          const to = ray[i], q = b[to];
          if (!q) { if (!capsOnly) out.push(mk(s, to)); continue; }
          if (colourOf(q) === them) out.push(mk(s, to));
          break;
        }
      }
    }
    void base;
    return out;
  };

  const CASTLE_MASK = new Uint8Array(64).fill(15);
  CASTLE_MASK[4] = 15 & ~3; CASTLE_MASK[0] = 15 & ~2; CASTLE_MASK[7] = 15 & ~1;
  CASTLE_MASK[60] = 15 & ~12; CASTLE_MASK[56] = 15 & ~8; CASTLE_MASK[63] = 15 & ~4;

  Pos.prototype.make = function (m) {
    const b = this.b, f = mvFrom(m), t = mvTo(m), fl = mvFlag(m), pr = mvPromo(m);
    const p = b[f], c = this.stm;
    let cap = b[t], capSq = t;
    if (fl === 2) { capSq = t + (c ? 8 : -8); cap = b[capSq]; }
    this.stack.push({ m, cap, capSq, castle: this.castle, ep: this.ep, half: this.half, h1: this.h1, h2: this.h2 });
    let h1 = this.h1, h2 = this.h2;
    h1 ^= ZC1[this.castle]; h2 ^= ZC2[this.castle];
    if (this.ep >= 0) { h1 ^= ZE1[this.ep & 7]; h2 ^= ZE2[this.ep & 7]; }
    if (cap) { b[capSq] = 0; h1 ^= ZP1[cap * 64 + capSq]; h2 ^= ZP2[cap * 64 + capSq]; }
    b[f] = 0; h1 ^= ZP1[p * 64 + f]; h2 ^= ZP2[p * 64 + f];
    const np = pr ? (pr | (c ? BLACK : 0)) : p;
    b[t] = np; h1 ^= ZP1[np * 64 + t]; h2 ^= ZP2[np * 64 + t];
    if (fl === 3) {
      const rf = t > f ? f + 3 : f - 4, rt = t > f ? f + 1 : f - 1, rp = b[rf];
      b[rf] = 0; b[rt] = rp; h1 ^= ZP1[rp * 64 + rf] ^ ZP1[rp * 64 + rt]; h2 ^= ZP2[rp * 64 + rf] ^ ZP2[rp * 64 + rt];
    }
    if ((p & 7) === K) this.ksq[c] = t;
    this.castle &= CASTLE_MASK[f] & CASTLE_MASK[t];
    this.ep = fl === 1 ? (f + t) >> 1 : -1;
    this.half = (p & 7) === P || cap ? 0 : this.half + 1;
    h1 ^= ZC1[this.castle]; h2 ^= ZC2[this.castle];
    if (this.ep >= 0) { h1 ^= ZE1[this.ep & 7]; h2 ^= ZE2[this.ep & 7]; }
    h1 ^= ZS1; h2 ^= ZS2;
    this.h1 = h1 >>> 0; this.h2 = h2 >>> 0;
    this.stm ^= 1;
  };
  Pos.prototype.unmake = function () {
    const u = this.stack.pop(), b = this.b, m = u.m, f = mvFrom(m), t = mvTo(m), fl = mvFlag(m), pr = mvPromo(m);
    this.stm ^= 1;
    const c = this.stm;
    let p = b[t];
    if (pr) p = P | (c ? BLACK : 0);
    b[f] = p; b[t] = 0;
    if (u.cap) b[u.capSq] = u.cap;
    if (fl === 3) { const rf = t > f ? f + 3 : f - 4, rt = t > f ? f + 1 : f - 1; b[rf] = b[rt]; b[rt] = 0; }
    if ((p & 7) === K) this.ksq[c] = f;
    this.castle = u.castle; this.ep = u.ep; this.half = u.half; this.h1 = u.h1; this.h2 = u.h2;
  };
  Pos.prototype.makeNull = function () {
    this.stack.push({ m: 0, nul: true, castle: this.castle, ep: this.ep, half: this.half, h1: this.h1, h2: this.h2 });
    let h1 = this.h1, h2 = this.h2;
    if (this.ep >= 0) { h1 ^= ZE1[this.ep & 7]; h2 ^= ZE2[this.ep & 7]; }
    h1 ^= ZS1; h2 ^= ZS2; this.h1 = h1 >>> 0; this.h2 = h2 >>> 0;
    this.ep = -1; this.stm ^= 1; this.half++;
  };
  Pos.prototype.unmakeNull = function () { const u = this.stack.pop(); this.stm ^= 1; this.ep = u.ep; this.half = u.half; this.h1 = u.h1; this.h2 = u.h2; this.castle = u.castle; };
  Pos.prototype.legalMoves = function (all) {
    const out = [], ms = this.gen([], false, all !== false), c = this.stm;
    for (const m of ms) { this.make(m); if (!this.inCheck(c)) out.push(m); this.unmake(); }
    return out;
  };
  Pos.prototype.material = function (c) {     // material balance for colour c, in centipawns
    let n = 0; const b = this.b;
    for (let s = 0; s < 64; s++) { const p = b[s]; if (p) n += (colourOf(p) === c ? 1 : -1) * VALS[p & 7]; }
    return n;
  };

  /* ---------- the judgement of a quiet position (every term is a course rule) ---------- */
  // tables from white's point of view, index a1 = 0. Built from the rules, not copied from an engine.
  const PST = { mg: [], eg: [] };
  for (let t = 0; t <= 6; t++) { PST.mg[t] = new Int16Array(64); PST.eg[t] = new Int16Array(64); }
  for (let s = 0; s < 64; s++) {
    const f = s & 7, r = s >> 3, cd = CDIST(s), centre = 3 - cd;            // centre 0..3
    // pawns: U100 the centre pawns forward; U205 in the ending every step counts
    const cf = f === 3 || f === 4 ? 1 : f === 2 || f === 5 ? 0.5 : 0;
    PST.mg[P][s] = r === 0 || r === 7 ? 0 : Math.round((r - 1) * 4 + cf * (r >= 3 && r <= 4 ? 22 : r === 2 ? 8 : r >= 5 ? 14 : 0) - (f >= 5 && r >= 2 && r <= 3 ? 4 : 0));
    PST.eg[P][s] = r === 0 || r === 7 ? 0 : (r - 1) * 9;
    // knights: U141 a knight on the rim is dim; U142 the centre and the outposts
    PST.mg[N][s] = centre * 10 - (f === 0 || f === 7 ? 18 : 0) - (r === 0 ? 12 : 0) + (r >= 4 && r <= 5 ? 6 : 0);
    PST.eg[N][s] = centre * 8 - (f === 0 || f === 7 ? 12 : 0);
    // bishops: centre and long diagonals; U099 developed off the back rank
    PST.mg[B][s] = centre * 5 + (f === r || f + r === 7 ? 6 : 0) - (r === 0 ? 10 : 0);
    PST.eg[B][s] = centre * 5;
    // rooks: U149 the seventh rank; U106 central files once connected
    PST.mg[R][s] = (r === 6 ? 18 : 0) + (f === 3 || f === 4 ? 4 : 0) - (f === 0 || f === 7 ? 2 : 0);
    PST.eg[R][s] = (r === 6 ? 12 : 0);
    // queen: U103 not too early (the development term weighs it), a little centre
    PST.mg[Q][s] = centre * 2 - (r >= 5 ? 0 : 0);
    PST.eg[Q][s] = centre * 6;
    // king: U098/U102 castled and tucked away while the queens are on; U206 in the centre in the ending
    PST.mg[K][s] = r === 0 ? [10, 22, 14, -6, -10, -4, 24, 14][f] : r === 1 ? [-6, -6, -14, -24, -24, -14, -6, -6][f] : -40 - r * 4;
    PST.eg[K][s] = (3 - cd) * 14 - (cd === 3 ? 10 : 0);
  }
  // evaluation weights fitted to Lichess game results (piece values here are for judging only, not for exchanges)
  const EVMG = [0, 45, 231, 290, 338, 860, 0], EVEG = [0, 155, 458, 452, 792, 1381, 0];
  for (let t = 1; t <= 6; t++) for (let s = 0; s < 64; s++) { PST.mg[t][s] = Math.round(PST.mg[t][s] * [0, 0.705, 1.034, 0.664, 1.922, 1.254, 1.0][t]); PST.eg[t][s] = Math.round(PST.eg[t][s] * [0, 0.915, 2.176, 2.318, 2.471, 1.831, 1.782][t]); }
  const mir = s => (7 - (s >> 3)) * 8 + (s & 7);
  const PHASEW = [0, 0, 1, 1, 2, 4, 0];                                    // 24 = all pieces on

  // returns the judgement from the side to move's point of view
  function evaluate(pos) {
    const b = pos.b;
    let mg = [0, 0], eg = [0, 0], phase = 0;
    const pawnsF = [new Int8Array(8), new Int8Array(8)];
    const minA = [new Int8Array(8).fill(9), new Int8Array(8).fill(9)];     // lowest absolute rank of a pawn per file
    const maxA = [new Int8Array(8).fill(-1), new Int8Array(8).fill(-1)];   // highest absolute rank of a pawn per file
    const bishops = [0, 0], nonPawn = [0, 0], pawnCount = [0, 0], minors = [0, 0], rooks = [0, 0];
    for (let s = 0; s < 64; s++) {
      const p = b[s]; if (!p) continue;
      const c = colourOf(p), t = p & 7, i = c ? mir(s) : s;
      mg[c] += EVMG[t] + PST.mg[t][i]; eg[c] += EVEG[t] + PST.eg[t][i];
      phase += PHASEW[t];
      if (t === P) { const f = s & 7, r = s >> 3; pawnsF[c][f]++; pawnCount[c]++; if (r < minA[c][f]) minA[c][f] = r; if (r > maxA[c][f]) maxA[c][f] = r; }
      else if (t !== K) { nonPawn[c] += VALS[t]; if (t === B) bishops[c]++; if (t === B || t === N) minors[c]++; else if (t === R) rooks[c]++; }
    }
    if (phase > 24) phase = 24;
    // can a pawn of colour pc on file ff still come to attack square s (it stands behind s from its own side)?
    const canChase = (pc, ff, r) => pawnsF[pc][ff] > 0 && (pc === 1 ? maxA[1][ff] > r : minA[0][ff] < r);
    // pieces: mobility (U020/U140), rooks on files (U148), knights outposts (U142)
    for (let s = 0; s < 64; s++) {
      const p = b[s]; if (!p) continue;
      const t = p & 7; if (t === P || t === K) continue;
      const c = colourOf(p), them = c ^ 1;
      let mob = 0;
      if (t === N) { for (const to of KN[s]) { const q = b[to]; if (q && colourOf(q) === c) continue; if (!pawnAttacks(b, to, them)) mob++; } mg[c] += (mob - 4) * 6; eg[c] += (mob - 4) * 6; }
      else {
        const d0 = t === B ? 4 : 0, d1 = t === R ? 4 : 8;
        for (let d = d0; d < d1; d++) { const ray = RAYS[d][s]; for (let k = 0; k < ray.length; k++) { const q = b[ray[k]]; if (q && colourOf(q) === c) break; if (!pawnAttacks(b, ray[k], them)) mob++; if (q) break; } }
        if (t === B) { mg[c] += (mob - 6) * 9; eg[c] += (mob - 6) * 7; }
        else if (t === R) { mg[c] += (mob - 7) * 3; eg[c] += (mob - 7) * 7; }
        else { mg[c] += (mob - 13) * 3; eg[c] += (mob - 13) * 2; }
      }
      if (t === R) {
        const f = s & 7;
        if (!pawnsF[c][f]) { const open = !pawnsF[them][f]; mg[c] += open ? 43 : 19; eg[c] += open ? 16 : 8; }
      }
      if (t === N) {                                                        // U142: an outpost no pawn can chase away
        const r = s >> 3, rr = c ? 7 - r : r, f = s & 7;
        if (rr >= 3 && rr <= 5 && pawnAttacks(b, s, c) && !(f > 0 && canChase(them, f - 1, r)) && !(f < 7 && canChase(them, f + 1, r))) { mg[c] += 42; eg[c] += 14; }
      }
    }
    for (let c = 0; c < 2; c++) {
      const them = c ^ 1;
      if (bishops[c] >= 2) { mg[c] += 28; eg[c] += 91; }                    // U144 the bishop pair
      // two minor pieces are stronger than a rook and a pawn (M188)
      if (minors[c] - minors[c ^ 1] >= 2 && rooks[c ^ 1] > rooks[c]) { mg[c] += 130; eg[c] += 90; }
      // pawns: U165 doubled, U166 isolated, U168 passed (by rank), U169 protected
      for (let f = 0; f < 8; f++) {
        const n = pawnsF[c][f]; if (!n) continue;
        if (n > 1) { mg[c] += (-7) * (n - 1); eg[c] += (-21) * (n - 1); }
        const iso = (f === 0 || !pawnsF[c][f - 1]) && (f === 7 || !pawnsF[c][f + 1]);
        if (iso) { mg[c] += (-14) * n; eg[c] += (-22) * n; }
        // passed: no pawn of his ahead of my most advanced pawn on this file or the two next to it
        const R0 = c ? minA[1][f] : maxA[0][f], rr = c ? 7 - R0 : R0;
        let passed = true;
        for (let ff = f - 1; ff <= f + 1 && passed; ff++) { if (ff < 0 || ff > 7 || !pawnsF[them][ff]) continue; if (c === 0 ? maxA[1][ff] > R0 : minA[0][ff] < R0) passed = false; }
        if (passed) {
          const bonusMg = [0, 5, 7, 11, 28, 52, 76, 0][rr], bonusEg = [0, 10, 12, 40, 88, 145, 219, 0][rr];
          mg[c] += bonusMg; eg[c] += bonusEg;
          // U208 the rule of the square: no pieces left for him, his king outside the square
          if (nonPawn[them] === 0) {
            const s = R0 * 8 + f, promo = c ? f : 56 + f;
            const toGo = 7 - rr - (rr === 1 ? 1 : 0), kd = DIST(pos.ksq[them], promo) - (pos.stm === them ? 1 : 0);
            if (kd > toGo) eg[c] += 400;
            eg[c] += (DIST(pos.ksq[them], s) - DIST(pos.ksq[c], s)) * 6;       // U206 kings near the passer
          }
        }
      }
      // king shelter while the queens are on (U098, U181)
      if (nonPawn[them] >= 1300) {
        const k = pos.ksq[c], kf = k & 7, kr = c ? 7 - (k >> 3) : k >> 3;
        if (kr <= 1) {
          for (let f = Math.max(0, kf - 1); f <= Math.min(7, kf + 1); f++) {
            const r0 = !pawnsF[c][f] ? 9 : c ? 7 - maxA[1][f] : minA[0][f];
            if (r0 > 2) mg[c] += r0 == 9 ? (-35) : (-9);                        // no pawn in front, or it is far up
            if (!pawnsF[them][f] && !pawnsF[c][f]) mg[c] += (-14);              // an open file at the king
          }
        }
        // attackers near the king
        let near = 0;
        for (const z of KG[k]) if (pos.attacked(z, them)) near++;
        mg[c] += (-23) * near;
      }
    }
    // U013-U017 mating a bare king: drive it to the edge, bring my king
    for (let c = 0; c < 2; c++) {
      const them = c ^ 1;
      if (pawnCount[them] === 0 && nonPawn[them] === 0 && nonPawn[c] >= 500) {
        eg[c] += CDIST(pos.ksq[them]) * 30 + (7 - DIST(pos.ksq[0], pos.ksq[1])) * 12;
        // U017 bishop and knight: the corner of the bishop's colour
        let bs = -1, nn = 0, other = 0;
        for (let s = 0; s < 64; s++) { const p = b[s]; if (!p || colourOf(p) !== c) continue; const t = p & 7; if (t === B) bs = s; else if (t === N) nn++; else if (t !== K) other++; }
        if (bs >= 0 && nn === 1 && !other && !pawnCount[c]) {
          const light = ((bs & 7) + (bs >> 3)) % 2 === 1, corners = light ? [7, 56] : [0, 63];
          const k = pos.ksq[them], md = q => Math.abs((k & 7) - (q & 7)) + Math.abs((k >> 3) - (q >> 3));
          eg[c] += (14 - Math.min(md(corners[0]), md(corners[1]))) * 25;
        }
      }
    }
    let v = ((mg[0] - mg[1]) * phase + (eg[0] - eg[1]) * (24 - phase)) / 24;
    // known draws (U220/U226): no mating material; opposite-coloured bishops with pawns only
    if (!pawnCount[0] && !pawnCount[1] && nonPawn[0] <= 300 && nonPawn[1] <= 300) v = 0;
    else if (v > 0 && !pawnCount[0] && nonPawn[0] <= 300) v = Math.min(v, 0) + v * 0.05;
    else if (v < 0 && !pawnCount[1] && nonPawn[1] <= 300) v = Math.max(v, 0) + v * 0.05;
    else if (nonPawn[0] === 300 && nonPawn[1] === 300 && bishops[0] === 1 && bishops[1] === 1) {
      let lw = null, lb = null;
      for (let s = 0; s < 64; s++) { const p = b[s]; if ((p & 7) === B) { const l = ((s & 7) + (s >> 3)) % 2; if (colourOf(p)) lb = l; else lw = l; } }
      if (lw !== lb) v *= 0.5;
    }
    v = Math.round(v);
    return (pos.stm === 0 ? v : -v) + 4;                                   // the move is a tempo
  }
  function pawnAttacks(b, s, c) {                                           // is s attacked by a pawn of colour c?
    const f = s & 7;
    if (c === 0) { if (s < 8) return false; return (f > 0 && b[s - 9] === P) || (f < 7 && b[s - 7] === P); }
    if (s > 55) return false; return (f > 0 && b[s + 7] === (P | BLACK)) || (f < 7 && b[s + 9] === (P | BLACK));
  }

  /* ---------- the exchange count on one square (U022) ---------- */
  function leastAttacker(b, s, c) {
    let best = -1, bv = 1e9;
    const base = c ? BLACK : 0, f = s & 7;
    if (c === 0) { if (s >= 8) { if (f > 0 && b[s - 9] === P) return s - 9; if (f < 7 && b[s - 7] === P) return s - 7; } }
    else if (s < 56) { if (f > 0 && b[s + 7] === (P | BLACK)) return s + 7; if (f < 7 && b[s + 9] === (P | BLACK)) return s + 9; }
    for (const t of KN[s]) if (b[t] === (N | base)) return t;
    for (let d = 0; d < 8; d++) {
      const ray = RAYS[d][s];
      for (let i = 0; i < ray.length; i++) {
        const p = b[ray[i]]; if (!p) continue;
        if (colourOf(p) === c) { const t = p & 7; if ((t === Q || (d < 4 ? t === R : t === B)) && SEEV[t] < bv) { bv = SEEV[t]; best = ray[i]; } }
        break;
      }
    }
    if (best >= 0) return best;
    for (const t of KG[s]) if (b[t] === (K | base)) return t;
    return -1;
  }
  // the material the side to move wins by playing capture m and continuing the exchange on its square
  function seeMove(pos, m) {
    const b = Int8Array.from(pos.b), f = mvFrom(m), t = mvTo(m);
    const gain = []; let d = 0;
    gain[0] = mvFlag(m) === 2 ? 100 : SEEV[b[t] & 7] || 0;
    let piece = b[f], side = pos.stm;
    if (mvFlag(m) === 2) b[t + (side ? 8 : -8)] = 0;
    b[f] = 0;
    for (;;) {
      d++;
      gain[d] = SEEV[piece & 7] - gain[d - 1];
      b[t] = piece; side ^= 1;
      const at = leastAttacker(b, t, side);
      if (at < 0) break;
      if ((piece & 7) === K) { gain[d] = -20000; break; }
      piece = b[at]; b[at] = 0;
      if (d > 30) break;
    }
    while (--d > 0) gain[d - 1] = -Math.max(-gain[d - 1], gain[d]);
    return gain[0];
  }

  /* ---------- the search ---------- */
  const TT_BITS = 20, TT_SIZE = 1 << TT_BITS, TT_MASK = TT_SIZE - 1;
  const ttKey = new Uint32Array(TT_SIZE), ttMove = new Int32Array(TT_SIZE), ttVal = new Int32Array(TT_SIZE), ttDepth = new Int8Array(TT_SIZE), ttFlag = new Uint8Array(TT_SIZE);
  const EXACT = 1, LOWER = 2, UPPER = 3;
  function ttClear() { ttKey.fill(0); ttFlag.fill(0); }

  function Searcher(pos, opts) {
    this.pos = pos; this.nodes = 0; this.stop = false;
    this.deadline = opts.deadline || Infinity; this.maxNodes = opts.nodes || Infinity;
    this.killers = []; for (let i = 0; i < 128; i++) this.killers.push([0, 0]);
    this.hist = new Int32Array(64 * 64);
    this.pv = []; for (let i = 0; i < 160; i++) this.pv.push([]);          // the triangular table of expected lines
    this.rep = opts.rep || [];                                              // hashes (h1) of earlier positions of the game
  }
  const valueToTT = (v, ply) => (v >= MATE - 1000 ? v + ply : v <= -MATE + 1000 ? v - ply : v);
  const valueFromTT = (v, ply) => (v >= MATE - 1000 ? v - ply : v <= -MATE + 1000 ? v + ply : v);

  Searcher.prototype.checkTime = function () {
    if ((this.nodes & 1023) === 0 && (Date.now() > this.deadline || this.nodes > this.maxNodes)) this.stop = true;
  };
  Searcher.prototype.isRep = function () {
    const pos = this.pos, st = pos.stack, h = pos.h1;
    const lim = Math.min(st.length, pos.half);
    for (let i = st.length - 2; i >= st.length - lim && i >= 0; i -= 2) if (st[i].h1 === h) return true;
    if (pos.half >= lim) for (const x of this.rep) if (x === h) return true;
    return false;
  };
  Searcher.prototype.order = function (ms, ttm, ply) {
    const b = this.pos.b, k = this.killers[ply] || [0, 0], sc = new Array(ms.length);
    for (let i = 0; i < ms.length; i++) {
      const m = ms[i]; let s;
      if (m === ttm) s = 1e7;
      else {
        const cap = b[mvTo(m)] & 7, pr = mvPromo(m);
        if (cap || mvFlag(m) === 2) s = 1e6 + (cap ? VALS[cap] : 100) * 10 - VALS[b[mvFrom(m)] & 7] / 10;
        else if (pr === Q) s = 9e5;
        else if (m === k[0]) s = 8e5; else if (m === k[1]) s = 7e5;
        else s = this.hist[mvFrom(m) * 64 + mvTo(m)];
      }
      sc[i] = s;
    }
    const idx = ms.map((_, i) => i).sort((x, y) => sc[y] - sc[x]);
    return idx.map(i => ms[i]);
  };

  Searcher.prototype.qs = function (alpha, beta, ply, qply) {
    this.nodes++; this.checkTime(); if (this.stop) return 0;
    if (ply < 159) this.pv[ply].length = 0;
    const pos = this.pos, c = pos.stm;
    const check = pos.inCheck(c);
    let best = -INF;
    if (!check) {
      const stand = evaluate(pos);
      if (stand >= beta) return stand;
      if (stand > alpha) alpha = stand;
      best = stand;
      if (qply > 8) return stand;
    }
    const ms = pos.gen([], !check, false);
    const ord = this.order(ms, 0, Math.min(ply, 127));
    let legal = 0;
    for (const m of ord) {
      if (!check) {
        const cap = pos.b[mvTo(m)] & 7;
        if (!cap && mvPromo(m) !== Q && mvFlag(m) !== 2) continue;
        if (cap && VALS[cap] < VALS[pos.b[mvFrom(m)] & 7] && seeMove(pos, m) < 0) continue;   // a losing capture is not a capture
      }
      pos.make(m);
      if (pos.inCheck(c)) { pos.unmake(); continue; }
      legal++;
      const v = -this.qs(-beta, -alpha, ply + 1, qply + 1);
      pos.unmake();
      if (this.stop) return 0;
      if (v > best) { best = v; if (v > alpha) { alpha = v; this.setPv(ply, m); if (v >= beta) return v; } }
    }
    if (check && !legal) return -MATE + ply;
    return best;
  };

  Searcher.prototype.setPv = function (ply, m) {
    if (ply >= 159) return;
    const row = this.pv[ply], next = this.pv[ply + 1];
    row.length = 0; row.push(m); for (let i = 0; i < next.length; i++) row.push(next[i]);
  };
  Searcher.prototype.search = function (depth, alpha, beta, ply, nullOk) {
    const pos = this.pos, c = pos.stm;
    if (ply < 159) this.pv[ply].length = 0;
    if (ply > 0) {
      if (pos.half >= 100 || this.isRep()) return 0;
      // mate distance pruning
      const ma = Math.max(alpha, -MATE + ply), mb = Math.min(beta, MATE - ply - 1);
      if (ma >= mb) return ma;
    }
    const check = pos.inCheck(c);
    if (check) depth++;                                                    // a check must be answered: look one move further
    if (depth <= 0) return this.qs(alpha, beta, ply, 0);
    this.nodes++; this.checkTime(); if (this.stop) return 0;
    const pv = beta - alpha > 1;
    const slot = pos.h1 & TT_MASK;
    let ttm = 0;
    if (ttKey[slot] === pos.h2 && ttFlag[slot]) {
      ttm = ttMove[slot];
      if (!pv && ttDepth[slot] >= depth && ply > 0) {
        const v = valueFromTT(ttVal[slot], ply), fl = ttFlag[slot];
        if (fl === EXACT || (fl === LOWER && v >= beta) || (fl === UPPER && v <= alpha)) return v;
      }
    }
    // null move: if even passing keeps me above beta, this position is good enough (not in check, pieces on)
    if (nullOk && !pv && !check && depth >= 3) {
      let pieces = 0; for (let s = 0; s < 64; s++) { const p = pos.b[s]; if (p && colourOf(p) === c && (p & 7) !== P && (p & 7) !== K) pieces++; }
      if (pieces && evaluate(pos) >= beta) {
        pos.makeNull();
        const v = -this.search(depth - 3, -beta, -beta + 1, ply + 1, false);
        pos.unmakeNull();
        if (this.stop) return 0;
        if (v >= beta && v < MATE - 1000) return beta;
      }
    }
    const ms = this.order(pos.gen([], false, false), ttm, ply);
    let best = -INF, bestM = 0, legal = 0; const a0 = alpha;
    for (const m of ms) {
      const quietMove = !(pos.b[mvTo(m)]) && !mvPromo(m) && mvFlag(m) !== 2;
      pos.make(m);
      if (pos.inCheck(c)) { pos.unmake(); continue; }
      legal++;
      let v;
      if (legal === 1) v = -this.search(depth - 1, -beta, -alpha, ply + 1, true);
      else {
        // late quiet moves are looked at less deeply first (they are rarely best), then fully if they surprise
        let red = 0;
        if (depth >= 3 && quietMove && !check && legal > 3 && !pos.inCheck(pos.stm)) red = legal > 8 ? 2 : 1;
        v = -this.search(depth - 1 - red, -alpha - 1, -alpha, ply + 1, true);
        if (!this.stop && v > alpha && red) v = -this.search(depth - 1, -alpha - 1, -alpha, ply + 1, true);
        if (!this.stop && v > alpha && v < beta) v = -this.search(depth - 1, -beta, -alpha, ply + 1, true);
      }
      pos.unmake();
      if (this.stop) return 0;
      if (v > best) {
        best = v; bestM = m;
        if (v > alpha) {
          alpha = v;
          this.setPv(ply, m);
          if (v >= beta) {
            if (quietMove) { const k = this.killers[ply]; if (k && k[0] !== m) { k[1] = k[0]; k[0] = m; } this.hist[mvFrom(m) * 64 + mvTo(m)] += depth * depth; }
            break;
          }
        }
      }
    }
    if (!legal) return check ? -MATE + ply : 0;
    ttKey[slot] = pos.h2; ttMove[slot] = bestM; ttVal[slot] = valueToTT(best, ply); ttDepth[slot] = depth;
    ttFlag[slot] = best >= beta ? LOWER : best > a0 ? EXACT : UPPER;
    return best;
  };

  // the expected line from the table, then the quiet captures, with the material at its end
  Searcher.prototype.pvLine = function (first, rest) {
    const pos = this.pos, line = [first];
    pos.make(first); let made = 1;
    for (const m of rest || []) {
      const legal = pos.legalMoves(true); if (!legal.includes(m)) break;
      pos.make(m); made++; line.push(m);
    }
    // finish with the captures that make the position quiet (the exchange count of step 6)
    for (let i = 0; i < 8; i++) {
      const c = pos.stm, ms = pos.legalMoves(false).filter(m => pos.b[mvTo(m)] || mvFlag(m) === 2 || mvPromo(m));
      let bm = 0, bv = 0;
      for (const m of ms) { const g = seeMove(pos, m) + (mvPromo(m) ? 800 : 0); if (g > bv) { bv = g; bm = m; } }
      if (!bm || bv < 100) break;
      pos.make(bm); made++; line.push(bm);
      void c;
    }
    const mat = [pos.material(0), pos.material(1)];
    for (let i = 0; i < made; i++) pos.unmake();
    return { line, mat };
  };


  /* ---------- the course's own method (guide 1.4-1.7 and section 2), for the "Course method" option ----------
     At the root: every check, every capture, every threat, then ONE safe move (U122). For each candidate, ALL his
     answers are listed and the best one for him is assumed (U131). Inside a line I continue only with forcing moves
     (checks and captures: "calculate the most forcing", section 2.4) or stop; he always gets every answer. The line
     ends only at a quiet position (no capture left that wins something), never at the horizon (U121, U136), and the
     depth is counted in my forcing moves: two or three, plus "one more move" (U119, U132). */
  Searcher.prototype.courseNode = function (mine, alpha, beta, ply, me) {
    const pos = this.pos, c = pos.stm;
    if (ply < 159) this.pv[ply].length = 0;
    if (ply > 0 && (pos.half >= 100 || this.isRep())) return 0;
    this.nodes++; this.checkTime(); if (this.stop) return 0;
    const check = pos.inCheck(c);
    let ms, best = -INF;
    if (c === me) {
      if (!check) {
        const stand = evaluate(pos);                                       // I may stop here: the position is judged
        if (stand >= beta) return stand;
        if (mine <= 0) return this.qs(alpha, beta, ply, 0);                // the end of the line: only captures until quiet
        best = stand; if (stand > alpha) alpha = stand;
        ms = this.order(pos.gen([], false, false), 0, Math.min(ply, 127)).filter(m => pos.b[mvTo(m)] || mvPromo(m) || mvFlag(m) === 2 || (() => { pos.make(m); const g = pos.inCheck(pos.stm); pos.unmake(); return g; })());
      } else {
        if (ply > 30) return this.qs(alpha, beta, ply, 0);
        ms = this.order(pos.gen([], false, false), 0, Math.min(ply, 127));   // in check: every answer
      }
    } else {
      if (mine < 0 || ply > 30) return this.qs(alpha, beta, ply, 0);     // past my last move of the line: only captures until quiet
      ms = this.order(pos.gen([], false, false), 0, Math.min(ply, 127));       // his turn: ALL his answers (U131)
    }
    let legal = 0;
    for (const m of ms) {
      pos.make(m);
      if (pos.inCheck(c)) { pos.unmake(); continue; }
      legal++;
      const v = -this.courseNode(c === me ? mine - 1 : mine, -beta, -alpha, ply + 1, me);
      pos.unmake();
      if (this.stop) return 0;
      if (v > best) { best = v; if (v > alpha) { alpha = v; this.setPv(ply, m); if (v >= beta) break; } }
    }
    if (!legal && (c !== me || check)) {
      if (!pos.legalMoves(false).length) return check ? -MATE + ply : 0;
    }
    return best;
  };

  function analyseCourse(fen, opts = {}) {
    const t0 = Date.now();
    const pos = new Pos(fen), me = pos.stm;
    const rep = [];
    for (const f of opts.history || []) { try { rep.push(new Pos(f).h1); } catch (e) { /* ignore */ } }
    const S = new Searcher(pos, { deadline: t0 + (opts.timeMs || 400), nodes: opts.nodes || Infinity, rep });
    /* one line after my candidate and his answer: in WebAssembly when it is there (with its newer judgement), else here */
    const F = opts.js ? null : wasm();
    const line = F ? (mine, worst) => {
      const input = putPos(F, pos), st = pos.stack;
      let n = 0; const put = h => { if (n < 1000) input[69 + n++] = h | 0; };
      for (const u of st) put(u.h1); for (const h of rep) put(h);
      input[68] = n;
      const at = F.courseLine(mine, Math.min(worst, INF), Math.max(0, Math.min(S.deadline - Date.now(), 1e9)), me) >> 2, o = new Int32Array(F.memory.buffer, at * 4, 260);
      S.nodes += o[2]; if (!o[0]) S.stop = true;
      return { v: o[1], pv: Array.from(o.subarray(4, 4 + o[3])) };
    } : (mine, worst) => { const v = mine < 0 ? S.qs(-INF, worst, 2, 0) : S.courseNode(mine, -INF, worst, 2, me); return { v, pv: S.pv[2].slice() }; };
    const all = pos.legalMoves(true);
    if (!all.length) return { best: null, value: pos.inCheck(me) ? -MATE : 0, depth: 0, nodes: 0, moves: [], method: 'course' };
    // 1.4: checks, captures, threats, then one safe move
    const myThreat = () => { let g = 0; for (const m of pos.legalMoves(false)) if (pos.b[mvTo(m)] || mvFlag(m) === 2) g = Math.max(g, seeMove(pos, m)); return g; };
    const mateInOne = () => { for (const m of pos.legalMoves(false)) { pos.make(m); const mate = pos.inCheck(pos.stm) && !pos.legalMoves(false).length; pos.unmake(); if (mate) return true; } return false; };
    pos.makeNull(); const threatBefore = myThreat(); pos.unmakeNull();
    const cls = [];
    for (const m of all) {
      pos.make(m);
      const check = pos.inCheck(pos.stm), cap = !!(pos.stack[pos.stack.length - 1].cap) || !!mvPromo(m);
      let kind = check ? 'check' : cap ? 'capture' : null;
      if (!kind) { pos.makeNull(); const thr = myThreat() > threatBefore + 50 || mateInOne(); pos.unmakeNull(); kind = thr ? 'threat' : 'safe'; }
      pos.unmake();
      cls.push({ m, kind });
    }
    // the one safe move: the eye's choice (U136 "intuition first"), checked against all his answers and the captures after them
    let safe = null, safeV = -INF;
    S.deadline = t0 + (opts.timeMs || 400) * 0.25;
    for (const x of cls) if (x.kind === 'safe') {
      if (S.stop && safe) break;
      pos.make(x.m); let worst = INF;
      for (const r of pos.legalMoves(false)) { pos.make(r); const v = line(-1, INF).v; pos.unmake(); if (v < worst) worst = v; if (worst <= safeV) break; }
      pos.unmake();
      if (S.stop && safe) break;                 // the clock ran out inside this move: its value is not to be trusted
      if (worst === INF) worst = 0;
      x.safeV = worst;
      if (worst > safeV) { safeV = worst; safe = x; }
    }
    // the eye likes a move the course's book or the room's rules name (opts.prefer): it is the safe move when it is
    // as safe as the best one (within 0.3 pawn)
    for (const u of opts.prefer || []) { const x = cls.find(y => y.kind === 'safe' && uciOf(y.m) === u && y.safeV != null); if (x && x.safeV >= safeV - 30) { safe = x; break; } }
    S.nodes = 0; S.stop = false;
    const ORDER = { check: 0, capture: 1, threat: 2, safe: 3 };
    // U136, the quiet key rule: the quiet candidates written by hand (opts.quiet: a quiet move that touches two
    // targets or shrinks his king box) are candidates too, and they are proved before the checking ones
    const quiet = new Set(opts.quiet || []);
    const rank = x => x.kind === 'safe' && quiet.has(uciOf(x.m)) ? -1 : ORDER[x.kind];
    const cands = cls.filter(x => x.kind !== 'safe' || x === safe || quiet.has(uciOf(x.m))).sort((p, q) => rank(p) - rank(q));
    const maxMine = opts.maxMine || 3, minMine = Math.min(opts.minMine || 1, maxMine);
    let done = null, depthDone = 0;
    for (let mine = 0; mine <= maxMine; mine++) {
      // the first pass (his answers, then the captures) always finishes; the deeper ones stop at the clock
      S.deadline = mine === 0 ? Infinity : t0 + (opts.timeMs || 400); S.maxNodes = mine === 0 ? 3e6 : Infinity; S.stop = false;
      const res = new Map(); let bestV = -INF, bestM = 0, broke = false;
      for (const x of cands) {                                            // the most forcing first (section 2.4)
        pos.make(x.m);
        let worst = INF, reply = 0, his = [];
        const replies = [];
        const rs = S.order(pos.gen([], false, false), 0, 1);
        let n = 0;
        if (pos.half >= 100 || rep.includes(pos.h1)) worst = 0;
        else {
          for (const r of rs) {
            pos.make(r); if (pos.inCheck(pos.stm ^ 1)) { pos.unmake(); continue; }
            n++;
            const { v, pv: pvr } = line(mine, worst);
            pos.unmake();
            if (S.stop) break;
            replies.push({ uci: uciOf(r), v, bound: v >= worst });
            if (v < worst) { worst = v; reply = r; his = pvr; }
          }
          if (!n) worst = pos.inCheck(pos.stm) ? MATE - 1 : 0;
        }
        pos.unmake();
        if (S.stop && mine > 0) { broke = true; break; }
        res.set(x.m, { v: worst, replies, pv: [x.m].concat(reply ? [reply] : [], his) });
        if (worst > bestV) { bestV = worst; bestM = x.m; }
      }
      if (broke) break;
      done = { res, best: bestM, value: bestV }; depthDone = mine;
      if (S.stop) break;
      if (Date.now() - t0 > (opts.timeMs || 400) * 0.45 && mine >= minMine) break;
      void minMine;
    }
    const startMat = pos.material(me), moves = [];
    for (const x of cls) {
      const r = done && done.res.get(x.m);
      if (!r) { moves.push({ uci: uciOf(x.m), m: x.m, v: -INF, exact: false, notCandidate: !cands.includes(x), kind: x.kind, pv: [uciOf(x.m)], leafMat: null, startMat, replies: [] }); continue; }
      const pl = S.pvLine(x.m, r.pv.slice(1));
      moves.push({ uci: uciOf(x.m), m: x.m, v: r.v, exact: true, kind: x.kind, pv: pl.line.map(uciOf), leafMat: pl.mat[me], startMat, replies: r.replies });
    }
    moves.sort((p, q) => q.v - p.v);
    return { best: done ? uciOf(done.best) : uciOf(cands[0].m), value: done ? done.value : 0, depth: depthDone, nodes: S.nodes, ms: Date.now() - t0, moves, method: 'course', safe: safe ? uciOf(safe.m) : null };
  }

  /* ---------- the same search in WebAssembly (wasm/adam-search.c), much faster and deeper ----------
     The C search has its own, newer judgement (weights in wasm/eval-weights.h, fitted by tools/tune_eval.c) and looks
     deeper at the moves that matter. The JavaScript search above is only the fallback, with the older judgement.
     The time limits above this file were set for the JavaScript search; the faster one gets the same work done in
     a fraction of the time, so its clock is divided by SPEED. If WebAssembly cannot start, the JavaScript runs. */
  const SPEED = 4;
  let fast;                                                                   // undefined: not tried yet, null: none
  function wasm() {
    if (fast !== undefined) return fast;
    fast = null;
    try {
      const b64 = root.ADAM_WASM || (typeof require === 'function' ? require('./adam-search-wasm.js').ADAM_WASM || root.ADAM_WASM : null);
      const text = typeof b64 === 'string' ? (typeof atob === 'function' ? atob(b64) : Buffer.from(b64, 'base64').toString('binary')) : null;
      if (text) {
        const bytes = Uint8Array.from(text, ch => ch.charCodeAt(0));
        fast = new WebAssembly.Instance(new WebAssembly.Module(bytes), { env: { now: () => Date.now() } }).exports;
        loadNet(fast);
      }
    } catch (e) { fast = null; }
    return fast;
  }
  /* the learned judgement (adam-net.js): base64 of int16 numbers. Without the file the weights of eval-weights.h judge. */
  function loadNet(W) {
    let net = root.ADAM_NET || null;
    if (!net && typeof require === 'function') { try { net = require('./adam-net.js').ADAM_NET || root.ADAM_NET; } catch (e) { net = null; } }
    if (!net) return;
    const text = typeof atob === 'function' ? atob(net) : Buffer.from(net, 'base64').toString('binary'), size = W.loadNet(0);
    if (text.length !== size) return;
    const to = new Uint8Array(W.memory.buffer, W.netInput(), size);
    for (let i = 0; i < size; i++) to[i] = text.charCodeAt(i);
    W.loadNet(1);
  }
  function putPos(W, pos) {
    const input = new Int32Array(W.memory.buffer, W.input(), 1400);
    input.set(pos.b); input[64] = pos.stm; input[65] = pos.castle; input[66] = pos.ep; input[67] = pos.half;
    return input;
  }
  // the judgement on the scale of the search that runs (WebAssembly's when it is there)
  const judgePos = pos => { const W = wasm(); if (!W) return evaluate(pos); putPos(W, pos); return W.evalpos(); };
  function analyse(fen, opts = {}) {
    const W = opts.js ? null : wasm();
    if (!W) return analyseJS(fen, opts);
    const t0 = Date.now(), pos = new Pos(fen), me = pos.stm;
    const input = putPos(W, pos);
    let n = 0;
    for (const f of opts.history || []) { try { const h = new Pos(f).h1; if (n < 1000) input[69 + n++] = h | 0; } catch (e) { /* ignore */ } }
    input[68] = n;
    let only = null;
    if (opts.only) { const keep = new Set(opts.only); only = pos.legalMoves(true).filter(m => keep.has(uciOf(m))); }
    input[1100] = only ? only.length : -1;
    if (only) input.set(only, 1101);
    const at = W.analyse((opts.timeMs || 400) / (opts.speed || SPEED), opts.nodes || 1e15, opts.gate == null ? 70 : opts.gate, opts.maxDepth || 64, Math.min(opts.minDepth || 2, opts.maxDepth || 64)) >> 2;
    const o = new Int32Array(W.memory.buffer);
    const best = o[at], value = o[at + 1], depth = o[at + 2], nodes = o[at + 3], count = o[at + 4];
    if (!count) return { best: null, value, depth: 0, nodes: 0, moves: [] };
    const startMat = pos.material(me), moves = [];
    let i = at + 5;
    for (let k = 0; k < count; k++) {
      const m = o[i], v = o[i + 1], exact = !!o[i + 2], mat = [o[i + 3], o[i + 4]], len = o[i + 5];
      const pv = []; for (let j = 0; j < len; j++) pv.push(uciOf(o[i + 6 + j]));
      i += 6 + len;
      moves.push({ uci: uciOf(m), m, v, exact, pv, leafMat: mat[me], startMat });
    }
    moves.sort((p, q) => q.v - p.v);
    return { best: best ? uciOf(best) : moves[0].uci, value: best ? value : moves[0].v, depth, nodes, ms: Date.now() - t0, moves };
  }

  /* ---------- the root: every candidate gets a value ---------- */
  function analyseJS(fen, opts = {}) {
    const t0 = Date.now();
    const pos = new Pos(fen);
    const rep = [];
    for (const f of opts.history || []) { try { rep.push(new Pos(f).h1); } catch (e) { /* ignore */ } }
    const S = new Searcher(pos, { deadline: t0 + (opts.timeMs || 400), nodes: opts.nodes || Infinity, rep });
    const gate = opts.gate == null ? 70 : opts.gate;
    const me = pos.stm;
    let roots = pos.legalMoves(true);
    if (opts.only) { const keep = new Set(opts.only); roots = roots.filter(m => keep.has(uciOf(m))); }
    if (!roots.length) return { best: null, value: pos.inCheck(me) ? -MATE : 0, depth: 0, nodes: 0, moves: [] };
    let vals = new Map(roots.map(m => [m, { v: -INF, exact: false }]));
    let done = null, depthDone = 0;
    const maxDepth = opts.maxDepth || 64, minDepth = Math.min(opts.minDepth || 2, maxDepth);
    // a first ordering: captures by value, then the rest
    roots = S.order(roots, 0, 0);
    for (let depth = 1; depth <= maxDepth; depth++) {
      const cur = new Map();
      let best = -INF, bestM = 0;
      for (let i = 0; i < roots.length; i++) {
        const m = roots[i];
        pos.make(m);
        let v;
        const rep0 = pos.half >= 100 || (() => { for (const x of rep) if (x === pos.h1) return true; return false; })();
        if (rep0) v = 0;
        else if (i === 0) v = -S.search(depth - 1, -INF, INF, 1, true);
        else {
          // the gate: is this move within `gate` of the best? A null window answers yes or no cheaply.
          const lo = best - gate;
          v = -S.search(depth - 1, -lo - 1, -lo, 1, true);
          if (!S.stop && v > lo) v = -S.search(depth - 1, -INF, -lo, 1, true);
        }
        pos.unmake();
        if (S.stop && depth > minDepth) break;
        const exact = i === 0 || v > best - gate;
        cur.set(m, { v, exact, line: exact && !rep0 ? S.pv[1].slice() : [] });
        if (v > best) { best = v; bestM = m; }
      }
      if (S.stop && depth > minDepth && cur.size < roots.length) {
        // an unfinished iteration: keep it only if its best move was searched and is better than the last best
        if (done && cur.size && bestM && cur.get(bestM).v > (vals.get(done.best) || { v: -INF }).v) {
          for (const [m, x] of cur) vals.set(m, x);
          done = { best: bestM, value: best };
        }
        break;
      }
      vals = cur; depthDone = depth; done = { best: bestM, value: best };
      // the best move first next time, the rest by their values
      roots = roots.slice().sort((x, y) => (vals.get(y).v - vals.get(x).v));
      if (Math.abs(best) >= MATE - 1000 && depth >= 4) break;               // a mate found: stop
      if (S.stop) break;
      if (Date.now() - t0 > (opts.timeMs || 400) * 0.55 && depth >= minDepth) break;   // the next depth will not finish
    }
    const startMat = pos.material(me);
    const moves = [];
    for (const m of roots) {
      const x = vals.get(m) || { v: -INF, exact: false };
      const pl = x.exact ? S.pvLine(m, x.line) : { line: [m], mat: null };
      if (!pl.mat) { pos.make(m); pl.mat = [pos.material(0), pos.material(1)]; pos.unmake(); }
      moves.push({ uci: uciOf(m), m, v: x.v, exact: x.exact, pv: pl.line.map(uciOf), leafMat: pl.mat[me], startMat });
    }
    moves.sort((p, q) => q.v - p.v);
    return { best: done ? uciOf(done.best) : moves[0].uci, value: done ? done.value : moves[0].v, depth: depthDone, nodes: S.nodes, ms: Date.now() - t0, moves };
  }

  // every reply of the side to move, each judged by a short calculation (for the trace of Learn while playing)
  function replies(fen, opts = {}) {
    const pos = new Pos(fen), rep = [];
    for (const f of opts.history || []) { try { rep.push(new Pos(f).h1); } catch (e) { /* ignore */ } }
    const out = [];
    for (const m of pos.legalMoves(true)) {
      const S = new Searcher(pos, { deadline: Date.now() + (opts.timeMs || 25), rep });
      pos.make(m);
      let v = 0;
      for (let d = 1; d <= 3; d++) { const x = -S.search(d - 1, -INF, INF, 1, true); if (S.stop) break; v = x; }
      pos.unmake();
      out.push({ uci: uciOf(m), v, nodes: S.nodes });
    }
    return out.sort((p, q) => q.v - p.v);
  }

  // a position given as Adam's array of {t, c} (a1 = 0) and the side to move, judged from that side's point of view
  function evalArray(a, stm) {
    let fen = '';
    for (let r = 7; r >= 0; r--) { let e = 0; for (let f = 0; f < 8; f++) { const p = a[r * 8 + f]; if (!p) { e++; continue; } if (e) { fen += e; e = 0; } fen += p.c === 'w' ? p.t.toUpperCase() : p.t; } if (e) fen += e; if (r) fen += '/'; }
    return judgePos(new Pos(fen + ' ' + stm + ' - - 0 1'));
  }

  const API = { hasWasm: () => !!wasm(), analyse, analyseCourse, replies, evalArray, Pos, evaluate: judgePos, seeMove, uciOf, MATE, ttClear,
    // material after a line of uci moves, for the safety check (colour c: 0 white, 1 black)
    lineMaterial(fen, ucis) { const pos = new Pos(fen); const c = pos.stm; let n = 0; for (const u of ucis) { const m = pos.legalMoves(true).find(x => uciOf(x) === u); if (!m) break; pos.make(m); n++; } return { mat: pos.material(c), plies: n }; },
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.AdamSearch = API;
})(typeof self !== 'undefined' ? self : this);
