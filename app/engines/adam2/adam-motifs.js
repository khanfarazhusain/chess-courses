/* Adam, part 3: the names of things. Tactics (part 04 of the course), mating patterns (part 05),
 * pawn structures (part 09), the centre and the pawn chain, the three-move plan (U198) and the opening book (U113).
 *
 * Everything here reads the board only: it never searches. Rules use these names to give small bonuses for moves
 * that create a pattern (the calculation has already decided that the move is safe), and Learn while playing uses
 * them to say what a move is, in the words of the course.
 *
 * Squares are numbered 0..63: a1 = 0, h1 = 7, a8 = 56, h8 = 63 (as in adam-core.js).
 */
(function (root) {
  'use strict';
  const C = root.AdamCore || (typeof require !== 'undefined' ? require('./adam-core.js') : null);
  const { VAL, NAME, opp, sqName, sqIdx, fileOf, rankOf, relRank, dist, lightSq, attacksFrom, attackers, inCheck, pinned, see,
    kingSq, kingZone, make, legal, pawnFiles, isPassed, step } = C;
  const S = sqName, F = 'abcdefgh';
  const P = (a, s) => `${NAME[a[s].t]} ${S(s)}`;
  const LINE = { b: [[1, 1], [1, -1], [-1, 1], [-1, -1]], r: [[1, 0], [-1, 0], [0, 1], [0, -1]] };
  LINE.q = LINE.b.concat(LINE.r);
  const KG = LINE.q;
  const VK = t => (t === 'k' ? 10000 : VAL[t]);

  // the pieces on one line from s, in order (any colour), up to the edge
  function ray(a, s, df, dr) { const out = []; let t = s; for (;;) { t = step(t, df, dr); if (t < 0) break; if (a[t]) out.push(t); } return out; }
  function mateInOne(a, c) {
    for (const m of legal(a, c)) { const b = make(a, m); if (inCheck(b, opp(c)) && !legal(b, opp(c)).length) return m; }
    return null;
  }
  const neighbours = s => KG.map(([df, dr]) => step(s, df, dr)).filter(t => t >= 0);

  /* ================= TACTICS: what pattern does my move mv (a -> b) create? ================= */
  // extra: { mateThreat, calcGain, kind, last: {f, t, captured}, line: [Adam moves after mv: his reply, my next, ...] }
  // returns [{ id, name, lessons, why, sq: [[sq, kind]], ar: [[from, to, kind]], weight }]
  function tactics(a, b, mv, me, extra = {}) {
    const o = opp(me), t = mv.t, p = b[t], out = [];
    if (!p) return out;
    const add = (id, name, lessons, why, sq = [], ar = [], weight = 10) => { if (!out.some(x => x.id === id)) out.push({ id, name, lessons, why, sq, ar, weight }); };
    const hk = kingSq(b, o), check = hk >= 0 && inCheck(b, o);
    const checkers = check ? attackers(b, hk, me) : [];
    const safeHere = see(b, t, o) <= 0;
    const defended = (bb, s, c) => attackers(bb, s, c, pinned(bb, c)).length;

    // double check and discovered check (U037)
    if (checkers.length >= 2) add('double-check', 'double check', ['U037'], `two pieces give check at once (${checkers.map(s => P(b, s)).join(' and ')}): only a king move answers it`,
      checkers.map(s => [S(s), 'target']), checkers.map(s => [S(s), S(hk), 'check']), 15);
    else if (checkers.length === 1 && checkers[0] !== t) add('discovered-check', 'discovered check', ['U037'], `the ${NAME[p.t]} moves out of the way and the ${P(b, checkers[0])} gives check`,
      [[S(t), 'target']], [[S(checkers[0]), S(hk), 'check']], 12);

    // discovered attack (U036): a piece of mine that now hits something it did not hit before, because mv left its line
    for (let s = 0; s < 64; s++) {
      if (s === t || !b[s] || b[s].c !== me || !'brq'.includes(b[s].t)) continue;
      const was = new Set(attacksFrom(a, s));
      const hits = attacksFrom(b, s).filter(q => !was.has(q) && b[q] && b[q].c === o && b[q].t !== 'k' && (VAL[b[q].t] > VAL[b[s].t] || !defended(b, q, o)));
      if (hits.length && was.size) { add('discovered-attack', 'discovered attack', ['U036'], `the ${NAME[p.t]} uncovers my ${P(b, s)}, which now attacks ${hits.map(q => P(b, q)).join(', ')}`,
        hits.map(q => [S(q), 'target']), hits.map(q => [S(s), S(q), 'threat']), 10); break; }
    }

    // fork / pawn fork / double attack (U027, U028, U029): the moved piece attacks two targets
    if (safeHere || check) {
      const tg = attacksFrom(b, t).filter(q => b[q] && b[q].c === o && (b[q].t === 'k' || VK(b[q].t) > VAL[p.t] || (b[q].t !== 'p' && !defended(b, q, o))));
      if (tg.length >= 2) {
        const royal = tg.some(q => b[q].t === 'k') && tg.some(q => b[q].t === 'q');
        const id = p.t === 'p' ? 'pawn-fork' : p.t === 'n' ? 'fork' : 'double-attack';
        const name = p.t === 'p' ? 'pawn fork' : p.t === 'n' ? (royal ? 'royal fork' : 'knight fork') : 'double attack';
        add(id, name, p.t === 'p' ? ['U029', 'U027'] : p.t === 'n' ? ['U028', 'U027'] : ['U027'], `the ${NAME[p.t]} on ${S(t)} attacks ${tg.map(q => P(b, q)).join(' and ')} at once; he can save only one`,
          tg.map(q => [S(q), 'target']), tg.map(q => [S(t), S(q), 'threat']), 15);
      }
    }
    // two different pieces of mine each attack a loose piece of his (a double attack by two pieces)
    if (!out.some(x => ['fork', 'pawn-fork', 'double-attack'].includes(x.id))) {
      const newly = [];
      for (let q = 0; q < 64; q++) if (b[q] && b[q].c === o && b[q].t !== 'k' && b[q].t !== 'p') {
        const now = attackers(b, q, me), was = attackers(a, q, me);
        if (now.length > was.length && see(b, q, me) > 0) newly.push(q);
      }
      if (newly.length >= 2) add('double-attack', 'double attack', ['U027'], `after the move two of his pieces are attacked and loose: ${newly.map(q => P(b, q)).join(' and ')}`,
        newly.map(q => [S(q), 'target']), [], 12);
    }

    // pin, skewer, x-ray (U030, U034, U035): the moved long-range piece looks along a line
    if ('brq'.includes(p.t)) {
      for (const [df, dr] of LINE[p.t]) {
        const L = ray(b, t, df, dr); if (!L.length) continue;
        const x1 = L[0], x2 = L[1];
        if (b[x1].c === o && x2 != null && b[x2].c === o) {
          const v1 = VK(b[x1].t), v2 = VK(b[x2].t);
          if (b[x2].t === 'k' && b[x1].t !== 'k') add('pin', 'pin', ['U030', 'U031'], `the ${NAME[p.t]} pins his ${P(b, x1)} to his king: it cannot move and defends nothing`,
            [[S(x1), 'pin']], [[S(t), S(x2), 'threat']], 12);
          else if (b[x1].t !== 'p' && v2 > v1 && v2 > VAL[p.t] - 1) add('pin', 'pin', ['U030', 'U031'], `the ${NAME[p.t]} pins his ${P(b, x1)} to his ${P(b, x2)} (if it moves, the ${NAME[b[x2].t]} is taken)`,
            [[S(x1), 'pin']], [[S(t), S(x2), 'threat']], 8);
          else if (v1 > v2 && v1 > VAL[p.t] && (b[x2].t !== 'p' || !defended(b, x2, o))) add('skewer', 'skewer', ['U034'], `the ${NAME[p.t]} attacks his ${P(b, x1)}; when it moves, the ${P(b, x2)} behind it is taken`,
            [[S(x1), 'target'], [S(x2), 'target']], [[S(t), S(x2), 'threat']], 12);
        }
        if (b[x1].c === me && x2 != null && b[x2].c === o && (b[x2].t === 'k' || b[x2].t === 'q') && VAL[p.t] < VK(b[x2].t))
          add('x-ray', 'x-ray', ['U035'], `the ${NAME[p.t]} looks through my own ${P(b, x1)} at his ${P(b, x2)}: when the ${NAME[b[x1].t]} moves, the line opens`,
            [[S(x2), 'target']], [[S(t), S(x2), 'spice']], 4);
      }
    }

    // back rank (U051): a heavy piece on his back rank, or a mate threat there
    const backRank = (bb, s, k) => 'rq'.includes(bb[s].t) && relRank(s, o) === 0 && relRank(k, o) === 0
      && neighbours(k).filter(z => relRank(z, o) === 1).every(z => bb[z] && bb[z].c === o);
    if (check && checkers.some(s => backRank(b, s, hk))) add('back-rank', 'back rank', ['U051'], 'a check on his back rank: his own pawns take the king\'s flight squares', [[S(hk), 'target']], [[S(t), S(hk), 'check']], 12);
    let mateMove = null;
    if (extra.mateThreat || (!check && extra.kind === 'threat')) mateMove = mateInOne(b, me);
    if (mateMove) {
      const k2 = kingSq(b, o), bb = make(b, mateMove);
      const isBack = backRank(bb, mateMove.t, k2);
      add('mate-threat', isBack ? 'back-rank mate threat' : 'threat of mate', isBack ? ['U051', 'U059'] : ['U059'],
        `threatens ${S(mateMove.f)}-${S(mateMove.t)} mate next move${isBack ? ' on his back rank' : ''}`, [[S(k2), 'target']], [[S(mateMove.f), S(mateMove.t), 'threat']], 15);
    }

    // removing the guard / undermining (U039, U049): I take the piece that defended another of his pieces
    if (a[t] && a[t].c === o) {
      for (let q = 0; q < 64; q++) {
        if (q === t || !b[q] || b[q].c !== o || b[q].t === 'k') continue;
        if (attackers(a, q, o).includes(t) && attackers(b, q, me).length && see(b, q, me) > 0 && see(a, q, me) <= 0) {
          const und = a[t].t === 'p';
          add(und ? 'undermining' : 'remove-guard', und ? 'undermining' : 'removing the guard', und ? ['U049', 'U039'] : ['U039'],
            `takes the ${NAME[a[t].t]} that defended his ${P(b, q)}; now it is loose`, [[S(q), 'target']], [[S(t), S(q), 'threat']], 12);
          break;
        }
      }
    }

    // overload (U042): one of his pieces is the only defender of two attacked pieces
    {
      const pinsO = pinned(b, o), duty = {};
      for (let q = 0; q < 64; q++) {
        if (!b[q] || b[q].c !== o || b[q].t === 'k' || b[q].t === 'p') continue;
        if (!attackers(b, q, me).length) continue;
        const d = attackers(b, q, o, pinsO);
        if (d.length === 1) (duty[d[0]] = duty[d[0]] || []).push(q);
      }
      for (const d of Object.keys(duty)) if (duty[d].length >= 2) {
        const was = (() => { let n = 0; for (const q of duty[d]) if (attackers(a, q, me).length && a[q] && a[q].c === o) n++; return n; })();
        if (was < duty[d].length) { add('overload', 'overload', ['U042'], `his ${P(b, +d)} is the only defender of ${duty[d].map(q => P(b, q)).join(' and ')}: it cannot do both jobs`,
          [[S(+d), 'pin']].concat(duty[d].map(q => [S(q), 'target'])), [], 10); break; }
      }
    }

    // trapped piece (U048): a piece of his is attacked and every square it can go to loses it
    for (let q = 0; q < 64; q++) {
      const x = b[q]; if (!x || x.c !== o || !'nbrq'.includes(x.t)) continue;
      if (!attackers(b, q, me).length || see(b, q, me) <= 0) continue;
      if (check) break;                                                     // in check every move is forced: not a trap
      if (attackers(a, q, me).length && see(a, q, me) > 0) continue;            // it was already hanging: not new
      const esc = attacksFrom(b, q).filter(d => !(b[d] && b[d].c === o));
      const safe = esc.some(d => { const b2 = make(b, { f: q, t: d }); if (inCheck(b2, o)) return false; return see(b2, d, me) <= (b[d] ? VAL[b[d].t] : 0); });
      if (!safe) { add('trapped', 'trapped piece', ['U048'], `his ${P(b, q)} is attacked and has no safe square to go to`, [[S(q), 'target']], [], 15); break; }
    }

    // promotion tactics (U052, U053)
    if (mv.promo) add(mv.promo === 'q' ? 'promotion' : 'underpromotion', mv.promo === 'q' ? 'promotion' : `underpromotion to a ${NAME[mv.promo]}`, mv.promo === 'q' ? ['U052', 'U005'] : ['U053'],
      mv.promo === 'q' ? 'the pawn becomes a queen' : `a ${NAME[mv.promo]}, not a queen: ${check ? 'it gives check' : 'a queen would stalemate or give less'}`, [[S(t), 'target']], [], 10);
    else if (p.t === 'p' && relRank(t, me) === 6 && safeHere) add('promotion-threat', 'promotion threat', ['U052'], 'the pawn reaches the seventh rank and threatens to queen', [[S(t + (me === 'w' ? 8 : -8)), 'target']], [], 10);

    // intermediate move (U045): he just took something and I play a forcing move first instead of taking back
    const last = extra.last;
    if (last && last.captured && t !== last.t && (check || extra.kind === 'threat') && (extra.calcGain == null || extra.calcGain >= -30))
      add('intermediate', 'intermediate move (zwischenzug)', ['U045'], `before taking back on ${S(last.t)}, a ${check ? 'check' : 'threat'} he must answer first`, [[S(last.t), 'weak']], [], 10);

    // the quiet move (U054): no check, no capture, no threat, and still the calculation wins material
    if (extra.kind === 'safe' && extra.calcGain >= 150) add('quiet-move', 'quiet move', ['U054'], `no check, capture or threat, and still it wins about ${(extra.calcGain / 100).toFixed(1)}: he cannot stop what comes next`, [], [], 0);

    // a sacrifice, and what the expected line makes of it: decoy (U041) or deflection (U040)
    if (!safeHere && extra.calcGain != null && extra.calcGain >= -30 && !mv.promo) {
      const giv = see(b, t, o);
      if (giv >= 200) {
        const line = extra.line || [];
        const r = line[0], next = line[1];
        let id = 'sacrifice', name = 'sacrifice', les = ['U058'], why = `offers the ${NAME[p.t]} (he can take about ${(giv / 100).toFixed(0)} points) because the calculation gets more back`;
        if (r && r.t === t) {
          const taker = b[r.f];
          if (taker && (taker.t === 'k' || taker.t === 'q')) { id = 'decoy'; name = 'decoy'; les = ['U041', 'U058']; why = `lures his ${NAME[taker.t]} to ${S(t)}, where the next move hits it`; }
          else if (taker && next) {
            const duty = attacksFrom(b, r.f).filter(q => q !== t && (q === next.t || (b[q] && b[q].c === o && attackers(b, q, me).length)));
            if (duty.length) { id = 'deflection'; name = 'deflection'; les = ['U040', 'U058']; why = `drags his ${NAME[taker.t]} away from ${S(r.f)}, where it guarded ${duty.map(S).join(', ')}`; }
          }
        }
        add(id, name, les, why, [[S(t), 'target']], [], 0);
      }
    }
    return out;
  }

  /* ================= MATING PATTERNS (part 05): b is a position where colour o = opp(me) is mated ================= */
  const MP = (id, name, lessons, why) => ({ id, name, lessons, why });
  function matePattern(b, me) {
    const o = opp(me), k = kingSq(b, o); if (k < 0) return null;
    const ch = attackers(b, k, me); if (!ch.length) return null;
    const c0 = ch[0], cp = b[c0].t, nb = neighbours(k);
    const own = nb.filter(z => b[z] && b[z].c === o), free = nb.filter(z => !b[z] || b[z].c !== o);
    const edgeF = fileOf(k) === 0 || fileOf(k) === 7, edgeR = rankOf(k) === 0 || rankOf(k) === 7;
    const corner = edgeF && edgeR;
    const mine = t => { const L = []; for (let s = 0; s < 64; s++) if (b[s] && b[s].c === me && b[s].t === t) L.push(s); return L; };
    const covers = (s, z) => attacksFrom(b, s).includes(z);
    const adj = dist(c0, k) === 1, diagAdj = adj && fileOf(c0) !== fileOf(k) && rankOf(c0) !== rankOf(k);
    const support = adj ? attackers(b, c0, me) : [];
    if (ch.length >= 2) return MP('double-check-mate', 'double-check mate', ['U037', 'U060'], 'two pieces give check; the king has nowhere to go');
    if (cp === 'n' && own.length === nb.length) return MP('smothered', 'smothered mate', ['U061'], 'the knight gives check and every square round the king is taken by his own pieces');
    if (cp === 'n' && corner && mine('r').concat(mine('q')).some(s => free.some(z => covers(s, z)))) return MP('corner', 'corner mate', ['U069'], 'a knight checks the king in the corner while a rook takes the file next to it');
    if ('rq'.includes(cp) && relRank(k, o) === 0 && rankOf(c0) === rankOf(k) && nb.filter(z => relRank(z, o) === 1).every(z => b[z] && b[z].c === o)) {
      if (cp === 'r' && attackers(b, c0, me).some(s => b[s].t === 'b')) return MP('opera', 'Opera mate', ['U083'], 'a rook mates on the back rank, defended by a bishop');
      return MP('back-rank', 'back-rank mate', ['U051', 'U060'], 'a rook or queen mates on the back rank; his own pawns block the king');
    }
    if (cp === 'r' && corner && adj && mine('n').some(s => covers(s, c0))) return MP('arabian', 'Arabian mate', ['U062'], 'a rook next to the king in the corner, defended by the knight that also covers the escape');
    if ('rq'.includes(cp) && edgeF && fileOf(c0) === fileOf(k) && mine('n').some(s => free.some(z => covers(s, z)))) return MP('anastasia', 'Anastasia mate', ['U063'], 'a rook or queen mates along the edge file while a knight takes the escape squares');
    if (cp === 'r' && adj && mine('n').some(s => covers(s, c0) && attackers(b, s, me).some(q => b[q].t === 'p'))) return MP('hook', 'hook mate', ['U076'], 'rook, knight and pawn hook together: the pawn defends the knight, the knight defends the rook');
    if (cp === 'b' && mine('b').length >= 2) {
      const other = mine('b').find(s => s !== c0);
      if (free.some(z => covers(other, z))) return fileOf(k) <= 2
        ? MP('boden', "Boden's mate", ['U068'], 'two bishops on crossing diagonals mate the king, usually after long castling')
        : MP('double-bishop', 'double-bishop mate', ['U068'], 'two bishops on crossing diagonals cover every escape');
    }
    if (cp === 'b' && corner && mine('r').concat(mine('q')).some(s => free.some(z => covers(s, z)))) return MP('morphy', "Morphy's mate", ['U082'], 'a bishop checks the cornered king along the long diagonal; a rook takes the file next to it');
    if (cp === 'r' && corner && mine('b').some(s => free.some(z => covers(s, z)))) return MP('pillsbury', "Pillsbury's mate", ['U084'], 'a rook checks along the file next to the corner while a bishop covers the diagonal');
    if ('rq'.includes(cp) && corner && fileOf(c0) === fileOf(k) && mine('b').some(s => free.some(z => covers(s, z)))) return MP('greco', "Greco's mate", ['U075'], 'the bishop takes the escape square and the queen or rook mates on the edge file');
    if (cp === 'q' && adj) {
      const pawnSup = support.some(s => b[s].t === 'p');
      if (pawnSup && diagAdj) return MP('damiano', "Damiano's mate", ['U071'], 'the queen mates next to the king, defended by a pawn');
      if (pawnSup) return MP('lolli', "Lolli's mate", ['U079'], 'the queen mates in front of the king, defended by a pawn on the square next to it');
      const behind = nb.filter(z => dist(z, c0) === 2);
      if (!diagAdj && behind.filter(z => fileOf(z) !== fileOf(k) && rankOf(z) !== rankOf(k)).every(z => b[z] && b[z].c === o)) return MP('swallow', "swallow's tail mate", ['U087'], 'the queen mates in front of the king; his own pieces block the two squares behind');
      if (diagAdj && behind.filter(z => b[z] && b[z].c === o).length >= 2) return MP('cozio', 'Cozio (dovetail) mate', ['U070'], 'the queen mates diagonally next to the king; his own pieces block the squares behind');
      if (support.length) return MP('support', 'support mate', ['U095', 'U071'], 'the queen mates next to the king, defended by another piece');
    }
    if ('rq'.includes(cp) && dist(c0, k) === 2 && (fileOf(c0) === fileOf(k) || rankOf(c0) === rankOf(k))) {
      const sides = nb.filter(z => (fileOf(c0) === fileOf(k) ? rankOf(z) === rankOf(k) : fileOf(z) === fileOf(k)));
      if (sides.length === 2 && sides.every(z => b[z] && b[z].c === o)) return MP('epaulette', 'epaulette mate', ['U073'], 'the queen checks from in front; his own pieces on both sides of the king (the epaulettes) block it');
    }
    if ('rq'.includes(cp) && (edgeF || edgeR) && mine('r').concat(mine('q')).length >= 2) {
      const line = edgeR ? rankOf(c0) === rankOf(k) : fileOf(c0) === fileOf(k);
      if (line) return MP('ladder', 'ladder (staircase) mate', ['U091', 'U015'], 'two heavy pieces: one checks on the edge, the other takes the line next to it');
    }
    if ('rq'.includes(cp) && (edgeF || edgeR) && mine('k').some(s => dist(s, k) === 2)) return MP('box', 'box mate (king and rook)', ['U094', 'U013', 'U014'], 'the king takes the squares in front, the rook or queen mates on the edge');
    return MP('mating-net', 'mating net', ['U059', 'U060'], 'every square round the king is covered or blocked');
  }

  /* ================= PAWN STRUCTURES (part 09) ================= */
  // role squares: "W" is the side whose structure is described with White's squares; the reversed board is checked too
  function pawnsOf(a, c) { const set = new Set(); for (let s = 0; s < 64; s++) if (a[s] && a[s].t === 'p' && a[s].c === c) set.add(s); return set; }
  const flip = s => (7 - rankOf(s)) * 8 + fileOf(s);
  function structures(a) {
    const out = [];
    for (const W of ['w', 'b']) {
      const B = opp(W), pw = pawnsOf(a, W), pb = pawnsOf(a, B);
      const sq = n => (W === 'w' ? sqIdx(n) : flip(sqIdx(n)));          // a square in White's words, seen from W
      const w = n => pw.has(sq(n)), bl = n => pb.has(sq(n));
      const wFile = f => [...pw].some(s => fileOf(s) === f), bFile = f => [...pb].some(s => fileOf(s) === f);
      const tag = W === 'w' ? '' : ' (colours reversed)';
      const push = (id, name, lessons, owner, why) => out.push({ id, name: name + tag, lessons, W, B, owner, why });
      if (w('c4') && w('e4') && !wFile(3) && !bFile(2) && (bl('d6') || bl('d7'))) push('maroczy', 'Maroczy bind', ['U174'], W, 'pawns on c4 and e4 against a pawn on d6: the bind holds d5 and b5');
      else if (w('e4') && !wFile(3) && !bFile(2) && wFile(2) && (bl('d6') || bl('d7') || bl('e6') || bl('e5'))) {
        const sub = bl('e5') && bl('d6') ? ' (Sveshnikov)' : bl('g6') && bl('d6') ? ' (Dragon)' : '';
        push('sicilian', 'Sicilian structure' + sub, ['U179'], B, 'White has traded the d-pawn, Black the c-pawn: White has space, Black the half-open c-file and the central majority');
      }
      if (w('d4') && w('e3') && w('f4')) push('stonewall', 'Stonewall', ['U175'], W, 'pawns on d4, e3 and f4: e5 is the outpost, e4 is the hole in front of the wall');
      if (w('d5') && bl('c5') && bl('d6') && !bl('e6')) push('benoni', bl('e5') ? 'Czech Benoni structure' : 'Benoni structure', ['U176'], W, 'White\'s pawn on d5 against c5 and d6: White breaks with e5 or f4, Black with ...b5 or ...f5');
      if (bl('c6') && bl('d5') && w('d4') && !bl('e6') || bl('c6') && bl('d5') && w('d4') && w('c4')) push('caro-slav', 'Caro-Kann / Slav structure', ['U177'], B, 'pawns on c6 and d5 against d4: Black breaks with ...c5 or ...e5');
      if (w('d4') && w('e5') && bl('e6') && bl('d5')) push('french', 'French chain', ['U178'], B, 'the chain d4-e5 against e6-d5: Black attacks its base with ...c5 and its head with ...f6; White plays on the kingside');
      if (w('e5') && w('d4') && bl('e7') && !bl('d5') && !bl('c6')) push('alekhine', 'Alekhine structure', ['U180'], B, 'White\'s pawns stand far forward (e5, d4): Black hits the overextended centre with ...d6, ...c5 and the knights');
    }
    // the stonewall and the Caro sometimes both see the same board: keep the first of each id
    return out.filter((s, i) => out.findIndex(q => q.id === s.id && q.W === s.W) === i);
  }

  /* the centre (U173): open, closed, semi-open or fluid */
  function centreType(a) {
    const pw = pawnsOf(a, 'w'), pb = pawnsOf(a, 'b');
    const onDE = s => fileOf(s) === 3 || fileOf(s) === 4;
    const cw = [...pw].filter(onDE), cb = [...pb].filter(onDE);
    const locked = cw.filter(s => pb.has(s + 8)).length;
    if (locked >= 2) return { type: 'closed', why: `${locked} pairs of central pawns block each other: play on the wings, in the direction of the pawn chain` };
    if (cw.length + cb.length <= 1) return { type: 'open', why: 'the d- and e-files are almost empty of pawns: bishops, rooks on open files and fast development count' };
    if (locked === 1) return { type: 'semi-closed', why: 'one pair of central pawns is locked: the breaks next to it decide the play' };
    if (cw.length + cb.length <= 2) return { type: 'semi-open', why: 'few central pawns: open files and the piece play next to them count' };
    return { type: 'fluid', why: 'central pawns can still advance or exchange: tension decides; keep it until the break is good' };
  }

  /* the pawn chain (U171): which wing do my pawns point at? 'k' = the kingside, 'q' = the queenside */
  function chainPoint(a, c) {
    let k = 0, q = 0;
    for (let s = 0; s < 64; s++) {
      if (!a[s] || a[s].t !== 'p' || a[s].c !== c) continue;
      const blocked = a[s + (c === 'w' ? 8 : -8)] && a[s + (c === 'w' ? 8 : -8)].t === 'p';
      if (!blocked) continue;
      for (const df of [-1, 1]) {                                        // the pawn that defends the blocked head is the chain's back
        const back = step(s, df, c === 'w' ? -1 : 1);
        if (back >= 0 && a[back] && a[back].t === 'p' && a[back].c === c) { if (df < 0) k++; else q++; }
      }
    }
    return k > q ? 'k' : q > k ? 'q' : null;
  }

  /* the base of his chain (U171): his pawn that defends another pawn and has no pawn defending it */
  function chainBase(a, c) {
    const out = [];
    for (let s = 0; s < 64; s++) {
      if (!a[s] || a[s].t !== 'p' || a[s].c !== c) continue;
      const defendsPawn = attacksFrom(a, s).some(t => a[t] && a[t].t === 'p' && a[t].c === c);
      const defended = attackers(a, s, c).some(t => a[t].t === 'p');
      if (defendsPawn && !defended) out.push(s);
    }
    return out;
  }

  /* pawn majorities by wing: a-c, d-e, f-h */
  function wings(a, c) {
    const f = pawnFiles(a, c), n = (x, y) => f.slice(x, y + 1).reduce((p, q) => p + q.length, 0);
    return { q: n(0, 2), c: n(3, 4), k: n(5, 7) };
  }

  /* ================= THE OPENING BOOK (U113), built from the lines the course quotes ================= */
  const BOOK = root.AdamBook || (typeof require !== 'undefined' ? (() => { try { return require('./adam-book.js'); } catch (e) { return null; } })() : null);
  const bookKey = fen => fen.split(' ').slice(0, 4).join(' ');
  function bookMoves(fen) { return BOOK && BOOK.pos[bookKey(fen)] ? BOOK.pos[bookKey(fen)].map(([uci, n, src]) => ({ uci, n, src })) : []; }

  // the move of the opening the player chose for Adam, when the position is one of its lines
  function repMove(id, fen) { const r = BOOK && BOOK.reps && BOOK.reps[id]; return r && r.pos[bookKey(fen)] ? { uci: r.pos[bookKey(fen)], name: r.name } : null; }
  const Motifs = { repMove, tactics, matePattern, mateInOne, structures, centreType, chainPoint, chainBase, wings, bookMoves, bookKey, ray };
  if (typeof module !== 'undefined' && module.exports) module.exports = Motifs; else root.AdamMotifs = Motifs;
})(typeof self !== 'undefined' ? self : this);
