/* Adam, part 1: the board, the attack map, the exchange count and the one-word judgement.
 *
 * Adam is a purely rule-based engine: no neural network, no borrowed search engine, no opening book.
 * Legal moves at the board come from chess.js (practice/chess.js). Inside a calculation Adam uses its own
 * small move generator on a 64-square array (this file), the way a player moves the pieces in his head.
 *
 * Every number in the judgement below is a rule of the course, tagged with its lesson (U###).
 * Squares are numbered 0..63: a1 = 0, h1 = 7, a8 = 56, h8 = 63.
 */
(function (root) {
  'use strict';
  const VAL = { p: 100, n: 300, b: 300, r: 500, q: 900, k: 0 };      // U019: pawn 1, knight 3, bishop 3, rook 5, queen 9
  const PTS = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
  const MATE = 100000;
  const FILES = 'abcdefgh';
  const opp = c => (c === 'w' ? 'b' : 'w');
  const sqName = i => FILES[i & 7] + ((i >> 3) + 1);
  const sqIdx = s => (s.charCodeAt(1) - 49) * 8 + (s.charCodeAt(0) - 97);
  const fileOf = i => i & 7, rankOf = i => i >> 3;
  const relRank = (i, c) => (c === 'w' ? i >> 3 : 7 - (i >> 3));      // 0 = own back rank
  const dist = (x, y) => Math.max(Math.abs(fileOf(x) - fileOf(y)), Math.abs(rankOf(x) - rankOf(y)));
  const centreDist = i => Math.max(3 - Math.min(fileOf(i), 7 - fileOf(i)), 3 - Math.min(rankOf(i), 7 - rankOf(i)));  // 0 in the centre, 3 on the edge
  const lightSq = i => (fileOf(i) + rankOf(i)) % 2 === 1;
  const PIECE = {};
  for (const c of 'wb') { PIECE[c] = {}; for (const t of 'pnbrqk') PIECE[c][t] = Object.freeze({ t, c }); }
  const NAME = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };

  const KN = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]];
  const KG = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
  const DIAG = [[1, 1], [1, -1], [-1, 1], [-1, -1]], ORTH = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const step = (s, df, dr) => { const f = (s & 7) + df, r = (s >> 3) + dr; return f < 0 || f > 7 || r < 0 || r > 7 ? -1 : r * 8 + f; };

  /* ---------- the board ---------- */
  function fromChess(ch) {
    const B = ch.board(), a = new Array(64).fill(null);
    for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) { const p = B[r][f]; if (p) a[(7 - r) * 8 + f] = PIECE[p.color][p.type]; }
    return a;
  }
  const kingSq = (a, c) => { for (let i = 0; i < 64; i++) { const p = a[i]; if (p && p.t === 'k' && p.c === c) return i; } return -1; };

  // the squares a piece on s attacks (own pieces included: that is "defends")
  function attacksFrom(a, s) {
    const p = a[s], out = [];
    if (!p) return out;
    if (p.t === 'p') { const dr = p.c === 'w' ? 1 : -1; for (const df of [-1, 1]) { const t = step(s, df, dr); if (t >= 0) out.push(t); } return out; }
    if (p.t === 'n' || p.t === 'k') { for (const [df, dr] of p.t === 'n' ? KN : KG) { const t = step(s, df, dr); if (t >= 0) out.push(t); } return out; }
    const dirs = p.t === 'b' ? DIAG : p.t === 'r' ? ORTH : DIAG.concat(ORTH);
    for (const [df, dr] of dirs) { let t = s; for (;;) { t = step(t, df, dr); if (t < 0) break; out.push(t); if (a[t]) break; } }
    return out;
  }

  // the pieces of colour c that attack square sq (skip = a set of squares whose pieces do not count)
  function attackers(a, sq, c, skip) {
    const res = [];
    const add = s => { if (!skip || !skip.has(s)) res.push(s); };
    const pr = c === 'w' ? -1 : 1;
    for (const df of [-1, 1]) { const s = step(sq, df, pr); if (s >= 0 && a[s] && a[s].c === c && a[s].t === 'p') add(s); }
    for (const [df, dr] of KN) { const s = step(sq, df, dr); if (s >= 0 && a[s] && a[s].c === c && a[s].t === 'n') add(s); }
    for (const [df, dr] of KG) { const s = step(sq, df, dr); if (s >= 0 && a[s] && a[s].c === c && a[s].t === 'k') add(s); }
    for (const [df, dr] of DIAG) { let s = sq; for (;;) { s = step(s, df, dr); if (s < 0) break; const p = a[s]; if (p) { if (p.c === c && (p.t === 'b' || p.t === 'q')) add(s); break; } } }
    for (const [df, dr] of ORTH) { let s = sq; for (;;) { s = step(s, df, dr); if (s < 0) break; const p = a[s]; if (p) { if (p.c === c && (p.t === 'r' || p.t === 'q')) add(s); break; } } }
    return res;
  }
  const attacked = (a, sq, c) => attackers(a, sq, c).length > 0;
  const inCheck = (a, c) => { const k = kingSq(a, c); return k >= 0 && attacked(a, k, opp(c)); };

  // U030/U032: a piece pinned to its king defends nothing. Returns a Set of the pinned squares of colour c.
  function pinned(a, c) {
    const k = kingSq(a, c), out = new Set(); if (k < 0) return out;
    for (const [df, dr] of DIAG.concat(ORTH)) {
      const diag = df && dr; let s = k, mine = -1;
      for (;;) {
        s = step(s, df, dr); if (s < 0) break; const p = a[s]; if (!p) continue;
        if (p.c === c) { if (mine >= 0) break; mine = s; continue; }
        if (mine >= 0 && (p.t === 'q' || (diag ? p.t === 'b' : p.t === 'r'))) out.add(mine);
        break;
      }
    }
    return out;
  }

  /* ---------- U022: the exchange count (attackers, defenders, the last recapture) ---------- */
  function leastAttacker(a, sq, c, skip) {
    let best = -1, bv = 1e9;
    for (const s of attackers(a, sq, c, skip)) { const v = a[s].t === 'k' ? 20000 : VAL[a[s].t]; if (v < bv) { bv = v; best = s; } }
    return best;
  }
  // the material that side c wins by starting the captures on sq (both sides may stop when it suits them)
  function see(a, sq, c, pins) {
    if (!a[sq] || a[sq].c === c) return 0;
    const b = a.slice(), gain = []; let d = 0, s = c;
    const skip = pins || null;
    gain[0] = a[sq].t === 'k' ? 20000 : VAL[a[sq].t];
    let at = leastAttacker(b, sq, s, skip);
    if (at < 0) return 0;
    for (;;) {
      const piece = b[at];
      d++; gain[d] = (piece.t === 'k' ? 20000 : VAL[piece.t]) - gain[d - 1];
      b[sq] = piece; b[at] = null;
      s = opp(s);
      const nx = leastAttacker(b, sq, s, skip);
      if (nx < 0) break;
      if (piece.t === 'k') { gain[d] = -20000; break; }            // the king cannot take a defended piece
      at = nx;
      if (d > 30) break;
    }
    while (--d > 0) gain[d - 1] = -Math.max(-gain[d - 1], gain[d]);
    return gain[0];
  }

  // U023: loose pieces of colour c (no defender, or more attackers than defenders, or the exchange loses)
  function loosePieces(a, c) {
    const out = [], pinsMine = pinned(a, c), pinsHis = pinned(a, opp(c));
    for (let s = 0; s < 64; s++) {
      const p = a[s]; if (!p || p.c !== c || p.t === 'k') continue;
      const att = attackers(a, s, opp(c), pinsHis), def = attackers(a, s, c, pinsMine);
      const loss = att.length ? see(a, s, opp(c), pinsHis) : 0;
      if (loss > 0 || (!def.length && att.length)) out.push({ sq: s, piece: p, attackers: att.length, defenders: def.length, loss: Math.max(0, loss) });
    }
    return out;
  }
  // the best capture gain for colour c in this position (the move after which the position is quiet)
  function bestCapture(a, c) {
    const pins = pinned(a, c); let best = 0, sq = -1;
    for (let s = 0; s < 64; s++) { const p = a[s]; if (!p || p.c === c || p.t === 'k') continue; if (VAL[p.t] <= best) continue;
      const g = see(a, s, c, pins); if (g > best) { best = g; sq = s; } }
    return { gain: best, sq };
  }

  /* ---------- Adam's own move generator, for calculation in the head ---------- */
  // pseudo-legal moves of colour c; no castling and no en passant inside a calculation; promotion to a queen
  function gen(a, c, capturesOnly) {
    const out = [];
    for (let s = 0; s < 64; s++) {
      const p = a[s]; if (!p || p.c !== c) continue;
      if (p.t === 'p') {
        const dr = c === 'w' ? 1 : -1, last = c === 'w' ? 7 : 0;
        const one = step(s, 0, dr);
        if (one >= 0 && !a[one] && (!capturesOnly || rankOf(one) === last)) {
          out.push({ f: s, t: one, promo: rankOf(one) === last ? 'q' : null });
          const two = step(one, 0, dr);
          if (!capturesOnly && relRank(s, c) === 1 && two >= 0 && !a[two]) out.push({ f: s, t: two });
        }
        for (const df of [-1, 1]) { const t = step(s, df, dr); if (t >= 0 && a[t] && a[t].c !== c) out.push({ f: s, t, cap: a[t].t, promo: rankOf(t) === last ? 'q' : null }); }
        continue;
      }
      for (const t of attacksFrom(a, s)) {
        const q = a[t];
        if (q && q.c === c) continue;
        if (capturesOnly && !q) continue;
        out.push({ f: s, t, cap: q ? q.t : null });
      }
    }
    return out;
  }
  function make(a, m) {
    const b = a.slice(), p = b[m.f];
    b[m.t] = m.promo ? PIECE[p.c][m.promo] : p; b[m.f] = null;
    if (m.ep != null) b[m.ep] = null;
    if (m.rook) { b[m.rook[1]] = b[m.rook[0]]; b[m.rook[0]] = null; }
    return b;
  }
  function legal(a, c, capturesOnly) {
    return gen(a, c, capturesOnly).filter(m => { const b = make(a, m); return !inCheck(b, c); });
  }

  /* ---------- features of one side ---------- */
  function pieceSum(a, c) { let n = 0; for (const p of a) if (p && p.c === c && p.t !== 'p' && p.t !== 'k') n += PTS[p.t]; return n; }
  function pawnFiles(a, c) {
    const files = [[], [], [], [], [], [], [], []];
    for (let s = 0; s < 64; s++) { const p = a[s]; if (p && p.c === c && p.t === 'p') files[fileOf(s)].push(s); }
    return files;
  }
  function isPassed(a, s, c) {
    const f = fileOf(s), dr = c === 'w' ? 1 : -1;
    for (let r = rankOf(s) + dr; r >= 0 && r < 8; r += dr) for (let ff = f - 1; ff <= f + 1; ff++) {
      if (ff < 0 || ff > 7) continue; const p = a[r * 8 + ff]; if (p && p.t === 'p' && p.c !== c) return false;
    }
    return true;
  }
  const HOME_MINORS = { w: [1, 2, 5, 6], b: [57, 58, 61, 62] };
  function undeveloped(a, c) {               // U099: minor pieces still on their first squares
    let n = 0; for (const s of HOME_MINORS[c]) { const p = a[s]; if (p && p.c === c && (p.t === 'n' || p.t === 'b')) n++; } return n;
  }
  function castledLike(a, c) {               // the king sits on a castled square (g1, h1, c1, b1 and the black ones)
    const k = kingSq(a, c); return k >= 0 && relRank(k, c) === 0 && [1, 2, 6, 7].includes(fileOf(k));
  }
  function rooksConnected(a, c) {            // U106: nothing between the two rooks on the back rank
    const r0 = c === 'w' ? 0 : 7, rooks = [];
    for (let f = 0; f < 8; f++) { const p = a[r0 * 8 + f]; if (p && p.c === c && p.t === 'r') rooks.push(f); }
    if (rooks.length < 2) return true;
    for (let f = rooks[0] + 1; f < rooks[1]; f++) if (a[r0 * 8 + f]) return false;
    return true;
  }
  function kingZone(a, c) { const k = kingSq(a, c), z = [k]; for (const [df, dr] of KG) { const s = step(k, df, dr); if (s >= 0) z.push(s); } return z; }

  /* ---------- U121/U116: judge a quiet position in one number (then in one word) ---------- */
  // U140/U020: a piece is worth its squares. Mobility counts squares not taken by enemy pawns.
  const MOB = { n: 4, b: 4, r: 2, q: 1 }, MOB_END = { n: 3, b: 3, r: 4, q: 2 };
  function sideScore(a, c, ctx) {
    const o = opp(c), myPts = ctx.pts[c], hisPts = ctx.pts[o];
    const end = ctx.endgame, queensOn = ctx.queens;
    let sc = 0;
    const pawnAtt = new Set();
    for (let s = 0; s < 64; s++) { const p = a[s]; if (p && p.c === o && p.t === 'p') for (const t of attacksFrom(a, s)) pawnAtt.add(t); }
    const myFiles = ctx.files[c], hisFiles = ctx.files[o];
    let bishops = 0, bishopLight = null;
    for (let s = 0; s < 64; s++) {
      const p = a[s]; if (!p || p.c !== c) continue;
      sc += VAL[p.t];                                                          // U019
      if (p.t === 'p') continue;
      if (p.t === 'k') continue;
      let mob = 0; for (const t of attacksFrom(a, s)) if (!pawnAtt.has(t) && !(a[t] && a[t].c === c)) mob++;
      sc += mob * (end ? MOB_END : MOB)[p.t];                                  // U020, U140, U206 (activate by value in the ending)
      if (p.t === 'b') { bishops++; bishopLight = lightSq(s); }
      if (p.t === 'n') {
        if (fileOf(s) === 0 || fileOf(s) === 7) sc -= 12;                        // U141: a knight on the rim is dim
        // U142: outpost = in his half, protected by my pawn, no enemy pawn can ever attack it
        if (relRank(s, c) >= 3 && relRank(s, c) <= 5 && attackers(a, s, c).some(x => a[x].t === 'p')) {
          let kick = false; const dr = c === 'w' ? 1 : -1;
          for (const ff of [fileOf(s) - 1, fileOf(s) + 1]) if (ff >= 0 && ff < 8) for (const ps of hisFiles[ff]) if ((rankOf(ps) - rankOf(s)) * dr > 0) kick = true;
          if (!kick) sc += 18;
        }
      }
      if (p.t === 'r') {                                                       // U148, U149
        const f = fileOf(s);
        if (!myFiles[f].length) sc += hisFiles[f].length ? 10 : 20;
        if (relRank(s, c) === 6 && (relRank(kingSq(a, o), c) === 7 || hisFiles.some(fl => fl.some(x => relRank(x, c) === 6)))) sc += 18;
      }
      if (p.t === 'q' && ctx.opening && relRank(s, c) > 1) sc -= 8;            // U103: no early queen (mild, the rules weigh it)
    }
    if (bishops >= 2) sc += 40;                                                // U144: the bishop pair
    if (bishops === 1) {                                                       // U145: pawns on the colour of your own bishop make it bad
      let same = 0; for (let s = 0; s < 64; s++) { const p = a[s]; if (p && p.c === c && p.t === 'p' && lightSq(s) === bishopLight && fileOf(s) >= 2 && fileOf(s) <= 5) same++; }
      sc -= same * 4;
    }
    // pawn structure: U165 doubled, U166 isolated, U167 backward, U168/U169 passed
    const hisKing = kingSq(a, o), myKing = kingSq(a, c);
    for (let f = 0; f < 8; f++) {
      const ps = myFiles[f]; if (!ps.length) continue;
      if (ps.length > 1) sc -= 12 * (ps.length - 1);
      const iso = (f === 0 || !myFiles[f - 1].length) && (f === 7 || !myFiles[f + 1].length);
      if (iso) sc -= 12 * ps.length;
      for (const s of ps) {
        if (!iso) {                                                            // backward: neighbours all in front, and the stop square is hit by an enemy pawn
          const rr = relRank(s, c), behind = [f - 1, f + 1].filter(x => x >= 0 && x < 8).every(x => myFiles[x].every(y => relRank(y, c) > rr));
          const stop = step(s, 0, c === 'w' ? 1 : -1);
          if (behind && stop >= 0 && pawnAtt.has(stop)) sc -= 8;
        }
        if (isPassed(a, s, c)) {
          const rr = relRank(s, c);
          let v = [0, 8, 12, 22, 38, 62, 100, 0][rr];
          if (end) v *= 1.6;                                                   // U205: a pawn gains value as pieces come off
          if (attackers(a, s, c).some(x => a[x].t === 'p')) v += 10;           // U169: protected passer
          if ((f > 0 && myFiles[f - 1].some(x => isPassed(a, x, c))) || (f < 7 && myFiles[f + 1].some(x => isPassed(a, x, c)))) v += 12; // U169 connected
          const stop = step(s, 0, c === 'w' ? 1 : -1);
          if (stop >= 0 && a[stop] && a[stop].c === o) v *= 0.6;               // U168/U056: a blockaded passer
          // U208 the rule of the square: in a pawn ending a passer whose square the enemy king cannot enter queens
          if (hisPts === 0 && hisKing >= 0) {
            const prom = c === 'w' ? 56 + f : f, toGo = 7 - rr - (rr === 1 ? 1 : 0);
            const kd = dist(hisKing, prom) - (ctx.stm === o ? 1 : 0);
            const ownBlock = myFiles[f].some(x => relRank(x, c) > rr);
            if (!ownBlock && kd > toGo) v += 550;
          }
          // U218 rook behind the passed pawn (mine or his)
          for (let r = rankOf(s) + (c === 'w' ? -1 : 1); r >= 0 && r < 8; r += (c === 'w' ? -1 : 1)) {
            const q = a[r * 8 + f]; if (!q) continue; if (q.t === 'r') v += q.c === c ? 15 : -10; break;
          }
          sc += v;
        }
      }
    }
    // king: U098/U181/U187 safety while the heavy pieces are on; U206 the 10-point rule after
    if (myKing >= 0) {
      if (hisPts > 10 && queensOn) {
        const kf = fileOf(myKing);
        if (relRank(myKing, c) <= 1) {
          for (let f = Math.max(0, kf - 1); f <= Math.min(7, kf + 1); f++) {
            const shield = myFiles[f].some(x => relRank(x, c) >= 1 && relRank(x, c) <= 2);
            if (!shield) sc -= 14;
            if (!myFiles[f].length) sc -= hisFiles[f].length ? 10 : 18;       // an open file at the king
          }
        }
        if (kf >= 2 && kf <= 5 && !ctx.opening) sc -= 25;                     // U107: a king left in the centre
        let hits = 0; for (const z of kingZone(a, c)) hits += attackers(a, z, o).length;
        sc -= hits * 7;
      } else if (myPts <= 13 || hisPts <= 10) {
        sc -= centreDist(myKing) * (hisPts <= 10 ? 10 : 5);                    // U206: the king goes to the centre
      }
    }
    // U013-U017: mating a lone king: drive it to the edge, bring your own king
    if (ctx.bare[o] && ctx.mating[c] && hisKing >= 0 && myKing >= 0) {
      // U017: bishop and knight: the W manoeuvre drives the king to a corner of the bishop's colour (a1/h8 dark, h1/a8 light)
      let bs = -1, ns = -1, other = 0;
      for (let s = 0; s < 64; s++) { const p = a[s]; if (!p || p.c !== c || p.t === 'k') continue; if (p.t === 'b') bs = s; else if (p.t === 'n' && ns < 0) ns = s; else other++; }
      if (bs >= 0 && ns >= 0 && !other) {
        const corners = lightSq(bs) ? [7, 56] : [0, 63];
        const md = q => Math.abs(fileOf(hisKing) - fileOf(q)) + Math.abs(rankOf(hisKing) - rankOf(q));
        sc += 300 + (14 - Math.min(md(corners[0]), md(corners[1]))) * 50 + centreDist(hisKing) * 8 + (7 - dist(hisKing, myKing)) * 20 + (7 - dist(hisKing, ns)) * 4;
      } else sc += centreDist(hisKing) * 40 + (7 - dist(hisKing, myKing)) * 12 + 300;
    }
    // U099 development while the opening lasts
    if (ctx.opening) sc -= undeveloped(a, c) * 12;
    return sc;
  }

  // ctx shared by both sides
  function context(a, stm) {
    const pts = { w: pieceSum(a, 'w'), b: pieceSum(a, 'b') };
    let queens = false, pawns = { w: 0, b: 0 };
    for (const p of a) if (p) { if (p.t === 'q') queens = true; if (p.t === 'p') pawns[p.c]++; }
    const bare = { w: pts.w === 0 && pawns.w === 0, b: pts.b === 0 && pawns.b === 0 };
    const mating = { w: pts.w >= 5 || (pts.w >= 6 && pawns.w === 0), b: pts.b >= 5 || (pts.b >= 6 && pawns.b === 0) };
    const endgame = (pts.w <= 13 && pts.b <= 13) || pts.w <= 10 || pts.b <= 10;
    const opening = !endgame && (undeveloped(a, 'w') + undeveloped(a, 'b') >= 3);
    return { pts, queens, pawns, bare, mating, endgame, opening, stm, files: { w: pawnFiles(a, 'w'), b: pawnFiles(a, 'b') } };
  }

  // U220/U226/U222 known draws, so a better side does not walk into them and a worse side heads for them
  function drawish(a, ctx) {
    const { pts, pawns } = ctx;
    if (pawns.w === 0 && pawns.b === 0 && pts.w <= 3 && pts.b <= 3) return 0;          // no mating material
    // opposite-coloured bishops and pawns only
    const bs = []; let other = false;
    for (let s = 0; s < 64; s++) { const p = a[s]; if (!p || p.t === 'k' || p.t === 'p') continue; if (p.t === 'b') bs.push({ c: p.c, l: lightSq(s) }); else other = true; }
    if (!other && bs.length === 2 && bs[0].c !== bs[1].c && bs[0].l !== bs[1].l) return 0.5;
    // the wrong bishop and the rook pawn: bishop + h/a pawns, defending king in the corner the bishop cannot cover
    for (const c of 'wb') {
      const o = opp(c);
      if (pts[o] !== 0 || pawns[o] !== 0 || pts[c] !== 3 || bs.length !== 1 || bs[0].c !== c) continue;
      const files = ctx.files[c].map((x, i) => (x.length ? i : -1)).filter(i => i >= 0);
      if (files.length !== 1 || (files[0] !== 0 && files[0] !== 7)) continue;
      const corner = c === 'w' ? 56 + files[0] : files[0];
      if (lightSq(corner) !== bs[0].l && dist(kingSq(a, o), corner) <= 1) return 0;
    }
    return 1;
  }

  // U209 key squares and U018 opposition: king and one pawn against king
  function kpk(a, ctx) {
    const { pts, pawns } = ctx;
    if (pts.w || pts.b) return 0;
    for (const c of 'wb') {
      const o = opp(c);
      if (pawns[c] !== 1 || pawns[o] !== 0) continue;
      let ps = -1; for (let s = 0; s < 64; s++) if (a[s] && a[s].t === 'p') ps = s;
      const f = fileOf(ps), rr = relRank(ps, c), k = kingSq(a, c), ok = kingSq(a, o), dr = c === 'w' ? 1 : -1;
      const keys = [];
      if (f === 0 || f === 7) { const nf = f === 0 ? 1 : 6; keys.push((c === 'w' ? 6 : 1) * 8 + nf, (c === 'w' ? 7 : 0) * 8 + nf); }
      else {
        const ranks = rr <= 3 ? [rr + 2] : rr <= 5 ? [rr + 1, rr + 2] : [rr, rr + 1];
        for (const r of ranks) if (r <= 7) for (const ff of [f - 1, f, f + 1]) keys.push((c === 'w' ? r : 7 - r) * 8 + ff);
      }
      const sign = c === 'w' ? 1 : -1;
      // pawn not lost: the enemy king cannot take it before my king defends it
      const hang = dist(ok, ps) - (ctx.stm === o ? 1 : 0) < 1 && dist(k, ps) > 1;
      if (hang) return 0;
      if (keys.includes(k)) return sign * 500;
      // the defending king in front of the pawn with the opposition holds (U018)
      if (fileOf(ok) === f && (rankOf(ok) - rankOf(ps)) * dr > 0) return sign * -60;
      return sign * (-dist(k, keys[0]) * 10);
    }
    return 0;
  }

  // the judgement from colour c's point of view, in centipawns
  function judge(a, c, stm) {
    const ctx = context(a, stm || c);
    if (ctx.bare.w && ctx.bare.b) return 0;
    let v = sideScore(a, c, ctx) - sideScore(a, opp(c), ctx);
    const k = kpk(a, ctx); if (k) v += c === 'w' ? k : -k;
    const d = drawish(a, ctx); if (d < 1) v *= d === 0 ? 0.05 : d;
    if ((stm || c) === c) v += 10;                                             // the move is a tempo
    return Math.round(v);
  }
  const word = v => (v >= 250 ? 'winning' : v >= 60 ? 'better' : v > -60 ? 'equal' : v > -250 ? 'worse' : 'losing');   // U121: one word

  const Core = { VAL, PTS, MATE, NAME, opp, sqName, sqIdx, fileOf, rankOf, relRank, dist, centreDist, lightSq, PIECE,
    fromChess, kingSq, drawish, attacksFrom, attackers, attacked, inCheck, pinned, see, loosePieces, bestCapture, gen, make, legal,
    pieceSum, pawnFiles, isPassed, undeveloped, castledLike, rooksConnected, kingZone, context, judge, word, step };
  if (typeof module !== 'undefined' && module.exports) module.exports = Core; else root.AdamCore = Core;
})(typeof self !== 'undefined' ? self : this);
