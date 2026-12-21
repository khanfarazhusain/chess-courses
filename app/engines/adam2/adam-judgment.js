/* Adam, part 3: the judgement rules, as weighted terms.
 *
 * Some rules of the course cannot be checked as yes-or-no: "a positional exchange sacrifice is sound when his rooks
 * have no open file" (U158), "judge the trade by the ending it leaves" (U224, U227), "activate the king before you
 * take pawns" (U227), "drop the check that lets the enemy regroup" (U137). A strong player weighs them against each
 * other. Adam does the same: each judgement rule measures one thing on the board (a number, usually -1 to 1) and
 * multiplies it by its weight. The weights are in adam-weights.js; they were fitted on the worked examples of the
 * course's own lessons (tools/tune_judgment.js), so the terms push Adam toward the moves the lessons recommend.
 *
 * A term looks at one candidate (x: the same facts the rules read, plus the board after his expected reply) and
 * answers null (does not apply) or [feature, reason]. The points are weight x feature, in centipawns.
 * The terms only choose among moves the calculation kept (the gate), so no judgement can pay for lost material,
 * except the sacrifice terms J1 and J2, which the material-safety check reads (see adam.js, "the safety check").
 */
(function (root) {
  'use strict';
  const isNode = typeof module !== 'undefined' && module.exports;
  const C = root.AdamCore || (isNode ? require('./adam-core.js') : null);
  const W = root.AdamWeights || (isNode ? require('./adam-weights.js') : null);
  const { VAL, opp, fileOf, rankOf, relRank, dist, centreDist, lightSq, attacksFrom, attackers, isPassed, kingSq, kingZone, pawnFiles, NAME } = C;

  const kingMoves = (a, c) => { const k = kingSq(a, c); let n = 0; for (const t of attacksFrom(a, k)) if (!(a[t] && a[t].c === c) && !attackers(a, t, opp(c)).length) n++; return n; };
  const mob = (a, c) => { let n = 0; for (let s = 0; s < 64; s++) { const p = a[s]; if (p && p.c === c && p.t !== 'p' && p.t !== 'k') n += attacksFrom(a, s).filter(t => !(a[t] && a[t].c === c)).length; } return n; };
  const flaws = (a, c) => {                                   // doubled + isolated pawns of colour c
    const files = pawnFiles(a, c); let n = 0;
    for (let f = 0; f < 8; f++) { const ps = files[f]; if (!ps.length) continue; if (ps.length > 1) n += ps.length - 1; if ((f === 0 || !files[f - 1].length) && (f === 7 || !files[f + 1].length)) n += 1; }
    return n;
  };
  const passers = (a, c) => { const out = []; for (let s = 0; s < 64; s++) if (a[s] && a[s].c === c && a[s].t === 'p' && isPassed(a, s, c)) out.push(s); return out; };
  const connected = (a, c, ps) => ps.filter(s => ps.some(q => Math.abs(fileOf(q) - fileOf(s)) === 1)).length;
  const zoneHits = (a, c) => kingZone(a, opp(c)).reduce((n, z) => n + attackers(a, z, c).length, 0);
  const shelterGaps = (a, c) => {                              // files next to c's king with no pawn of c in front of it
    const k = kingSq(a, c), files = pawnFiles(a, c); let n = 0;
    for (let f = Math.max(0, fileOf(k) - 1); f <= Math.min(7, fileOf(k) + 1); f++) if (!files[f].some(s => relRank(s, c) > relRank(k, c) && relRank(s, c) <= relRank(k, c) + 2)) n++;
    return n;
  };
  const openFilesFor = (a, c) => {                             // files with no pawn of c on which c has a rook
    const files = pawnFiles(a, c); let n = 0;
    for (let s = 0; s < 64; s++) if (a[s] && a[s].c === c && a[s].t === 'r' && !files[fileOf(s)].length) n++;
    return n;
  };
  const pieces = (a, c, t) => { const out = []; for (let s = 0; s < 64; s++) if (a[s] && a[s].c === c && (!t || t.includes(a[s].t))) out.push(s); return out; };
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const queensOn = a => a.some(p => p && p.t === 'q');
  const ocb = a => { const bs = pieces(a, 'w', 'b').concat(pieces(a, 'b', 'b')); return bs.length === 2 && a[bs[0]].c !== a[bs[1]].c && lightSq(bs[0]) !== lightSq(bs[1]) && !a.some(p => p && 'nrq'.includes(p.t)); };

  const J = (id, lessons, title, fn) => ({ id, lessons, title, fn, guide: 'judgement' });

  /* the compensation a sacrifice buys (U158, U159): his rooks without a file, my minor on an outpost or his colour
     complex, his pawns broken, his king without shelter, his pieces without moves. 0 = nothing, 1 = all of it. */
  function compensation(x) {
    const { me, o } = x, r = x.r;
    const got = [];
    if (!openFilesFor(r, o) && pieces(r, o, 'r').length) got.push('his rooks have no open file');
    if (x.weakColour != null || pieces(r, me, 'n').some(s => relRank(s, me) >= 4 && !attackers(r, s, o).some(q => r[q].t === 'p'))) got.push('my minor piece gets a post or his colour complex');
    if (flaws(r, o) > flaws(x.a, o)) got.push('his pawns are broken');
    if (queensOn(r) && shelterGaps(r, o) >= 1) got.push('his king has no shelter');
    if (mob(r, o) < mob(x.a, o) - 3) got.push('his pieces lose squares');
    if (passers(r, me).length > passers(x.a, me).length) got.push('I get a passed pawn');
    return { v: Math.min(1, got.length / 4), got };
  }

  const TERMS = [
    J('J1', ['U158'], 'The positional exchange sacrifice: a rook for a minor piece is right when he gets no file and I get a post, his pawns or his king', x => {
      if (!(x.given >= 150 && x.given <= 260 && x.pt === 'r')) return null;
      const c = compensation(x);
      return [c.v, c.got.length ? `gives the exchange for: ${c.got.join(', ')}` : 'gives the exchange for nothing I can name'];
    }),
    J('J2', ['U159', 'U110'], 'The positional pawn sacrifice: a pawn for squares, lines and development', x => {
      if (!(x.given >= 60 && x.given < 150)) return null;
      const c = compensation(x);
      const lead = x.undevHim - x.undevMe;
      if (lead >= 2) c.got.push(`he is ${lead} pieces behind in development`);
      return [Math.min(1, c.got.length / 4), c.got.length ? `gives a pawn for: ${c.got.join(', ')}` : 'gives a pawn for nothing I can name'];
    }),
    J('J3', ['U137'], 'A pawn in front of the king is a wall: take it, and the wall is gone', x => {
      if (x.cap !== 'p' || !queensOn(x.b)) return null;
      const hk = kingSq(x.a, x.o);
      if (Math.abs(fileOf(x.to) - fileOf(hk)) > 1 || relRank(x.to, x.o) > relRank(hk, x.o) + 2 || relRank(x.to, x.o) <= relRank(hk, x.o)) return null;
      return [1, `takes the pawn on ${C.sqName(x.to)} in front of his king`];
    }),
    J('J4', ['U137', 'U138'], 'Judge a check by what it leaves: keep the check that locks his king, drop the one that lets him regroup', x => {
      if (!x.check || x.mate) return null;
      const before = kingMoves(x.a, x.o), after = kingMoves(x.r, x.o);
      if (after < before) return [1, `after his answer his king has ${after} squares instead of ${before}`];
      if (after > before) return [-1, `after his answer his king has ${after} squares instead of ${before}: he regroups`];
      return null;
    }),
    J('J5', ['U139', 'U054'], 'The quiet move: no check, no capture, but a threat he must answer', x => {
      if (x.kind !== 'threat') return null;
      return x.mateThreat ? [1, 'a quiet move that threatens mate'] : [0.5, 'a quiet move that threatens to win material'];
    }),
    J('J6', ['U224', 'U218'], 'Rook endings: the active rook, the multi-purpose square that hits two pawns', x => {
      if (x.phaseName !== 'endgame' || x.pt !== 'r') return null;
      const hits = attacksFrom(x.b, x.to).filter(t => x.b[t] && x.b[t].c === x.o && x.b[t].t === 'p').length;
      const gain = (attacksFrom(x.b, x.to).filter(t => !(x.b[t] && x.b[t].c === x.me)).length - attacksFrom(x.a, x.from).filter(t => !(x.a[t] && x.a[t].c === x.me)).length) / 7;
      const v = clamp(gain + (hits >= 2 ? 0.6 : hits ? 0.25 : 0), -1, 1.5);
      return Math.abs(v) < 0.1 ? null : [v, `rook activity ${v > 0 ? 'up' : 'down'}${hits ? `, hits ${hits} pawn${hits > 1 ? 's' : ''}` : ''}`];
    }),
    J('J7', ['U227', 'U224', 'U206'], 'In the ending the king goes first: activate it before you take pawns', x => {
      if (x.phaseName !== 'endgame' || queensOn(x.a)) return null;
      const k0 = kingSq(x.a, x.me), k1 = kingSq(x.b, x.me);
      if (k0 === k1) return x.cap === 'p' && centreDist(k0) >= 2 ? [-0.5, 'takes a pawn while my king is still on the edge'] : null;
      const d = centreDist(k0) - centreDist(k1);
      return d ? [d, d > 0 ? 'the king walks to the centre' : 'the king walks away from the centre'] : null;
    }),
    J('J8', ['U207', 'U223', 'U227'], 'Trade pieces when ahead, keep them when behind', x => {
      if (!x.cap || x.cap === 'p' || Math.abs(x.see) > 60) return null;
      if (x.ahead) return [1, 'I am ahead: an even trade of pieces brings the win closer'];
      if (x.behind) return [-1, 'I am behind: an even trade of pieces helps him'];
      return null;
    }),
    J('J9', ['U224', 'U227', 'U165'], 'Take toward the pawn that fragments his structure', x => {
      const d = flaws(x.r, x.o) - flaws(x.a, x.o);
      return d > 0 && x.cap ? [Math.min(2, d), `his pawn flaws go from ${flaws(x.a, x.o)} to ${flaws(x.r, x.o)}`] : null;
    }),
    J('J10', ['U225', 'U143', 'U145'], 'Bishop or knight: trade the bad bishop, keep the good one, take the bishop that guards his colour', x => {
      if (x.pt === 'b' && x.cap === 'n') {
        if (x.myBadBishop === x.from) return [1, 'my bad bishop goes off for his knight'];
        if (x.bishopsMe >= 2) return [-0.5, 'gives up the bishop pair for a knight'];
      }
      if (x.pt === 'n' && x.cap === 'b' && x.bishopsHim >= 2) return [0.7, 'takes his bishop pair away'];
      if (x.pt === 'b' && x.cap === 'b' && x.myBadBishop === x.from) return [0.7, 'trades my bad bishop'];
      return null;
    }),
    J('J11', ['U226', 'U147'], 'Opposite-coloured bishops: pawns on squares his bishop does not control; head for them when behind', x => {
      if (x.intoOCB) return x.behind ? [1, 'trades into opposite-coloured bishops, the drawing hope'] : x.ahead ? [-1, 'trades into opposite-coloured bishops: the extra material may not win'] : null;
      if (!ocb(x.b) || x.pt !== 'p') return null;
      const hb = pieces(x.b, x.o, 'b')[0];
      return hb != null && lightSq(x.to) !== lightSq(hb) ? [0.6, 'puts the pawn on a square his bishop cannot attack'] : [-0.3, 'puts the pawn on the colour of his bishop'];
    }),
    J('J12', ['U227', 'U168', 'U169'], 'Make the passed pawn, and connect two of them', x => {
      const p0 = passers(x.a, x.me), p1 = passers(x.r, x.me);
      const d = p1.length - p0.length + 0.5 * (connected(x.r, x.me, p1) - connected(x.a, x.me, p0));
      return d ? [clamp(d, -2, 2), d > 0 ? `my passed pawns ${p0.length} to ${p1.length}` : `I lose a passed pawn (${p0.length} to ${p1.length})`] : null;
    }),
    J('J13', ['U159', 'U196'], 'Take his counterplay away: the move that leaves him fewest active moves', x => {
      const d = (mob(x.a, x.o) - mob(x.r, x.o)) / 10;
      return Math.abs(d) >= 0.3 ? [clamp(d, -1, 1), d > 0 ? 'his pieces have fewer squares after it' : 'his pieces get more squares after it'] : null;
    }),
    J('J14', ['U159', 'U181', 'U184'], 'His king safety is the target: bring pieces to his king', x => {
      if (!queensOn(x.b) || x.phaseName === 'endgame') return null;
      const d = (zoneHits(x.r, x.me) - zoneHits(x.a, x.me)) / 3;
      return Math.abs(d) >= 0.3 ? [clamp(d, -1, 1), d > 0 ? 'more of my pieces hit his king zone' : 'fewer of my pieces hit his king zone'] : null;
    }),
    J('J15', ['U225', 'U039'], 'Trade the defender, not just a piece: take the piece that guards his king or his weak squares', x => {
      if (!x.cap || x.cap === 'p') return null;
      const zone = kingZone(x.a, x.o), guards = attacksFrom(x.a, x.to).filter(t => zone.includes(t)).length;
      return guards >= 2 ? [1, `takes the ${NAME[x.cap]} that guarded ${guards} squares around his king`] : null;
    }),
    J('J16', ['U224', 'U207', 'U209'], 'Before trading into a pawn ending, look at the pawn ending first', x => {
      if (!x.cap || x.cap === 'p') return null;
      const leftMe = pieces(x.r, x.me, 'nbrq').length, leftHim = pieces(x.r, x.o, 'nbrq').length;
      if (leftMe || leftHim) return null;
      const v = x.pawnEndingEval;
      if (v == null) return null;
      return v >= 150 ? [1, 'the pawn ending it leaves is won for me'] : v <= -50 ? [-1, 'the pawn ending it leaves is bad for me'] : [-0.3, 'the pawn ending it leaves is only equal'];
    }),
  ];

  function run(x) {
    const out = [];
    for (const t of TERMS) {
      let r = null; try { r = t.fn(x); } catch (e) { r = null; }
      if (!r || !r[0]) continue;
      const w = (W && W.weights[t.id]) != null ? W.weights[t.id] : 0;
      out.push({ id: t.id, f: Math.round(r[0] * 100) / 100, w, v: Math.round(w * r[0]), why: r[1] });
    }
    return out;
  }

  const API = { TERMS, run, compensation, weights: () => (W ? W.weights : {}) };
  if (isNode) module.exports = API; else root.AdamJudgment = API;
})(typeof self !== 'undefined' ? self : this);
