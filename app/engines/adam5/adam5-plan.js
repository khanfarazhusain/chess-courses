/* The quiet half of the playbook: what a move does when there is no tactic. Each reason names its lesson.
 *   Plan.why(fen, uci) -> [{t, w}]  (w: how much the lesson's order counts it) */
(function (root) {
  'use strict';
  const isNode = typeof module !== 'undefined' && module.exports;
  const F = 'abcdefgh', sq = (f, r) => F[f] + (r + 1);
  /* Part II, the tables: each opening family, its targets and its middlegame plan */
  const FAMILY = [
    { id: 'italian-spanish', is: at => at('e4', 'wp') && at('e5', 'bp'), t: 'O01-O04, G04: f7/f2 weak square, d5 knight outpost, pin on f6; plan c3-d4 and Nf5.',
      w: { c3: 3, d4: 4, d5: 4, f5: 4, g5: 3 }, b: { c6: 3, d5: 4, d4: 4, f4: 4, g4: 3 } },
    { id: 'sicilian', is: at => at('e4', 'wp') && (at('c5', 'bp') || (!at('c7', 'bp') && !at('e5', 'bp') && at('d6', 'bp'))), t: 'O13, M127: queenside ...b5 against kingside f4-f5 or g4; d6/e6 and the c3/e4 knights.',
      w: { f4: 4, f5: 4, g4: 3 }, b: { b5: 4, a6: 3, c8: 3, c4: 3 } },
    { id: 'french', is: at => at('e6', 'bp') && at('d5', 'bp') && (at('e5', 'wp') || at('e4', 'wp')), t: 'O14, M126: the chain. Hit the d4 base with ...c5 or ...f6; White attacks with f4-f5.',
      w: { f4: 4, f5: 4, d3: 3 }, b: { c5: 5, f6: 4 } },
    { id: 'caro-slav', is: at => at('c6', 'bp') && at('d5', 'bp'), t: 'O15, O22, O23, M125: free the game with ...c5 or ...e5.',
      w: { e5: 3, b3: 3 }, b: { c5: 5, e5: 5 } },
    { id: 'benoni-indian', is: at => at('d5', 'wp') && at('c4', 'wp') || at('d4', 'wp') && at('c4', 'wp') && at('g6', 'bp'), t: 'O28, O31, M124: the e-break in the centre against the b-break on the queenside.',
      w: { e4: 4, e5: 4, b4: 4 }, b: { b5: 4, f5: 4, e5: 4 } },
    { id: 'queen-pawn-system', is: at => at('d4', 'wp') && !at('c4', 'wp'), t: 'S01-S12, M123: the e5 outpost, the h7 gift, the c4 or e4 break.',
      w: { e5: 5, c4: 3, e4: 3, d3: 3 }, b: { c5: 3, e4: 4 } },
    { id: 'queens-gambit', is: at => at('d4', 'wp') && at('c4', 'wp'), t: 'O21, M118: minority attack and the e4 break; Black breaks with ...c5 or ...e5.',
      w: { b4: 4, e4: 4 }, b: { c5: 4, e5: 4 } },
  ];
  function family(c) { const at = (s, pc) => { const p = c.get(s); return !!p && p.color + p.type === pc; }; return FAMILY.find(f => f.is(at)) || null; }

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
    if (!ending && move <= 20) {                                                  // the opening's own plan
      const fam = family(c), to = uci.slice(2, 4), w = fam && fam[me][to];
      if (w && p.type !== 'k' && p.type !== 'q') add(w, fam.t);
    }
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
  const API = { why, family: fen => { const f = family(new root.Chess(fen)); return f && f.t; } };
  if (isNode) module.exports = API; else root.Adam5Plan = API;
})(typeof self !== 'undefined' ? self : typeof window !== 'undefined' ? window : global);
