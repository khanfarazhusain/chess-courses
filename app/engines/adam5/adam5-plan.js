/* The quiet half of the playbook: what a move does when there is no tactic. Each reason names its lesson.
 *   Plan.why(fen, uci) -> [{t, w}]  (w: how much the lesson's order counts it) */
(function (root) {
  'use strict';
  const isNode = typeof module !== 'undefined' && module.exports;
  const F = 'abcdefgh', sq = (f, r) => F[f] + (r + 1);
  function why(fen, uci) {
    const C = root.Chess, c = new C(fen), me = c.turn(), he = me === 'w' ? 'b' : 'w', out = [];
    const B = []; for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) B[r * 8 + f] = c.get(sq(f, r));
    const at = (f, r) => (f < 0 || f > 7 || r < 0 || r > 7 ? null : B[r * 8 + f]);
    const ff = F.indexOf(uci[0]), fr = +uci[1] - 1, tf = F.indexOf(uci[2]), tr = +uci[3] - 1, p = at(ff, fr);
    if (!p) return out;
    const up = me === 'w' ? 1 : -1, rel = r => (me === 'w' ? r : 7 - r);
    const pawns = (col, f) => { const a = []; for (let r = 0; r < 8; r++) { const x = at(f, r); if (x && x.type === 'p' && x.color === col) a.push(r); } return a; };
    let heavy = 0; for (const x of B) if (x && x.type !== 'p' && x.type !== 'k') heavy += { n: 3, b: 3, r: 5, q: 9 }[x.type];
    const move = +fen.split(' ')[5] || 1, ending = heavy <= 26, opening = !ending && move <= 12;
    const add = (w, t) => out.push({ w, t });
    if (opening) {                                                                // B13, T01-T08
      if (p.type === 'p' && (tf === 3 || tf === 4) && rel(tr) >= 2) add(5, 'B13: a pawn takes the centre.');
      if ((p.type === 'n' || p.type === 'b') && rel(fr) === 0 && rel(tr) > 0 && tf > 0 && tf < 7) add(p.type === 'n' ? 5 : 4, `B13: it develops the ${p.type === 'n' ? 'knight' : 'bishop'}.`);
      if (p.type === 'k' && Math.abs(tf - ff) === 2) add(7, 'B13: the king castles to safety.');
      if (p.type === 'q' && move <= 6) add(-4, 'B13: the queen comes out early.');
    }
    if (ending) {                                                                 // M162-M186: T-C-P-K-P-M
      const passed = p.type === 'p' && [tf - 1, tf, tf + 1].every(f => f < 0 || f > 7 || pawns(he, f).every(r => (r - tr) * up <= 0));
      if (passed) add(7, 'M184: the passed pawn goes forward.');
      if (p.type === 'k' && Math.max(Math.abs(tf - 3.5), Math.abs(tr - 3.5)) < Math.max(Math.abs(ff - 3.5), Math.abs(fr - 3.5))) add(5, 'M162: the king comes to the centre and fights.');
      if (p.type === 'r' && pawns(me, tf).concat(pawns(he, tf)).length && [...Array(8).keys()].some(r => { const x = at(tf, r); return x && x.type === 'p' && (r - tr) * (x.color === 'w' ? 1 : -1) > 0; })) add(4, 'M169: the rook goes behind the pawn.');
    }
    if (p.type === 'r') {                                                         // M98, M99
      if (!pawns(me, tf).length && (pawns(me, ff).length || rel(fr) === 0)) add(4, pawns(he, tf).length ? 'M98: the rook takes a half-open file.' : 'M98: the rook takes the open file.');
      if (rel(tr) === 6) add(5, 'M99: the rook reaches the seventh rank.');
    }
    if (p.type === 'n' && rel(tr) >= 3 && rel(tr) <= 5) {                         // M92
      const guarded = [tf - 1, tf + 1].some(f => { const x = at(f, tr - up); return x && x.type === 'p' && x.color === me; });
      const chased = [tf - 1, tf + 1].some(f => f >= 0 && f < 8 && pawns(he, f).some(r => (r - tr) * up > 0));
      if (guarded && !chased) add(5, 'M92: an outpost, no pawn can chase the knight.');
    }
    if (!opening && p.type !== 'p' && p.type !== 'k' && p.type !== 'r' && rel(fr) === 0 && rel(tr) > 0) add(3, 'M145: the piece that did nothing joins in.');
    // M105: a weak pawn of his that this move now attacks
    const after = new C(fen); after.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
    const turn = new C(); if (turn.load(after.fen().replace(/ [wb] /, ` ${me} `).replace(/ \S+ (\d+ \d+)$/, ' - $1'))) {
      for (const m of turn.moves({ square: uci.slice(2, 4), verbose: true })) {
        if (m.captured !== 'p') continue; const f = F.indexOf(m.to[0]);
        if (!pawns(he, f - 1 < 0 ? 8 : f - 1).length && !(f < 7 && pawns(he, f + 1).length)) { add(4, `M105: it aims at the lonely pawn on ${m.to}.`); break; }
      }
    }
    if (p.type === 'p' && !opening && [-1, 1].some(d => { const x = at(tf + d, tr + up); return x && x.type === 'p' && x.color === he; })) add(3, 'M120: a pawn break opens lines.');
    return out;
  }
  const API = { why };
  if (isNode) module.exports = API; else root.Adam5Plan = API;
})(typeof self !== 'undefined' ? self : typeof window !== 'undefined' ? window : global);
