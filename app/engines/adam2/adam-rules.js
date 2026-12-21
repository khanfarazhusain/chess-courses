/* Adam, part 2: the rules of each phase, as checks a machine can run.
 *
 * Each rule names the section of HOW_TO_PLAY_A_GAME.md it comes from and its lessons (U###).
 * A rule looks at one candidate move (x) and answers null (does not apply) or [points, reason].
 * Points are centipawns added to the move's calculated value. Rules only choose between moves the
 * calculation already found safe: tactics come first (U230), so no rule can make Adam drop a piece.
 *
 * The order of the lists is the order of the guide. Adam runs every rule of the current phase on
 * every candidate, and the trace of each move lists every rule with what it found.
 */
(function (root) {
  'use strict';
  const C = root.AdamCore || (typeof require !== 'undefined' ? require('./adam-core.js') : null);
  const { VAL, opp, fileOf, rankOf, relRank, dist, centreDist, lightSq, attacksFrom, attackers, see, isPassed, undeveloped,
    castledLike, rooksConnected, kingSq, kingZone, pinned, pawnFiles, sqName, NAME } = C;

  const R = (id, phase, guide, lessons, title, fn) => ({ id, phase, guide, lessons, title, fn });
  const isCentre = s => [27, 28, 35, 36].includes(s);              // d4 e4 d5 e5
  const centreHits = (a, c) => { let n = 0; for (const s of [27, 28, 35, 36]) n += attackers(a, s, c).length; return n; };
  // can a pawn of colour c attack square s now, or after one pawn move?
  const pawnCanHit = (a, s, c) => {
    const dr = c === 'w' ? 1 : -1, home = c === 'w' ? 1 : 6;
    const at = (f, r) => (f < 0 || f > 7 || r < 0 || r > 7 ? null : a[r * 8 + f]);
    const isP = q => q && q.t === 'p' && q.c === c;
    for (const df of [-1, 1]) {
      const f = fileOf(s) + df, r = rankOf(s) - dr;              // the square the pawn must stand on
      if (f < 0 || f > 7 || r < 0 || r > 7) continue;
      if (isP(at(f, r))) return true;
      if (at(f, r)) continue;
      if (isP(at(f, r - dr))) return true;
      if (r - 2 * dr === home && !at(f, r - dr) && isP(at(f, r - 2 * dr))) return true;
    }
    return false;
  };
  const kingMoves = (a, c) => { const k = kingSq(a, c); let n = 0; for (const t of attacksFrom(a, k)) if (!(a[t] && a[t].c === c) && !attackers(a, t, opp(c)).length) n++; return n; };
  const mobility = (a, s) => attacksFrom(a, s).filter(t => !(a[t] && a[t].c === a[s].c)).length;
  const focalSquares = (a, c) => {                                 // U182: squares next to his king hit by 2+ of my pieces
    const o = opp(c), out = [];
    for (const z of kingZone(a, o)) { const n = attackers(a, z, c).length; if (n >= 2) out.push({ sq: z, att: n, def: attackers(a, z, o).length }); }
    return out;
  };
  const trades = x => x.cap && x.cap !== 'p' && x.see <= 50 && x.see >= -50;   // an even trade of pieces
  const developedMinor = (s, c, t) => !(t === 'n' || t === 'b') || !(c === 'w' ? [1, 2, 5, 6] : [57, 58, 61, 62]).includes(s);

  /* Adam 2.0 only: two opening moves the player does not want */
  // Nc3 in a d4 opening before the c-pawn has moved: it shuts the c4 break
  const blocksC = x => {
    const c2 = x.me === 'w' ? 10 : 50, d4 = x.me === 'w' ? 27 : 35, c3 = x.me === 'w' ? 18 : 42, e4 = x.me === 'w' ? 28 : 36;
    const has = s => x.a[s] && x.a[s].t === 'p' && x.a[s].c === x.me;
    return x.pt === 'n' && x.to === c3 && has(c2) && has(d4) && !has(e4);
  };
  // e3 (...e6) while the queen's bishop is still at home and its diagonal is open: it is shut in behind the pawns
  const shutsBishop = x => {
    const c1 = x.me === 'w' ? 2 : 58, d2 = x.me === 'w' ? 11 : 51, e3 = x.me === 'w' ? 20 : 44, b = x.a[c1];
    return x.pt === 'p' && !x.cap && x.to === e3 && b && b.t === 'b' && b.c === x.me && !x.a[d2];
  };

  // his piece of the same worth attacks my developed knight or bishop on s: a trade is offered
  const offered = (a, s, me) => {
    const p = a[s];
    return !!p && (p.t === 'n' || p.t === 'b') && developedMinor(s, me, p.t) && attackers(a, s, opp(me)).some(q => a[q].t === 'n' || a[q].t === 'b');
  };

  /* ================= ROOM ONE: THE OPENING (guide section 3) ================= */
  const OPENING = [
    R('O1', 'opening', '3.1 / 3.2.6', ['U098', 'U102', 'U011', 'U099'], 'King safety first: castle as soon as the path is clear, or as soon as he castles', x => {
      if (x.castle) return [70, 'castles: the king is safe and a rook comes towards the centre'];
      if (x.pt === 'k' && x.canCastle) return [-70, 'moves the king and gives up castling'];
      if (x.pt === 'r' && x.canCastle && relRank(x.from, x.me) === 0 && (fileOf(x.from) === 0 || fileOf(x.from) === 7)) return [-25, 'moves a rook and loses a castling right'];
      if (x.canCastleNow && !x.castle && (x.hisCastled || x.fullmove >= 8)) return [-15, 'castling is possible now and this move delays it'];
      return null;
    }),
    R('O2', 'opening', '3.2.7', ['U105'], 'Do not open the centre while your king is in it', x => {
      if (x.kingCentral && x.pt === 'p' && x.cap && (fileOf(x.to) === 3 || fileOf(x.to) === 4 || fileOf(x.from) === 3 || fileOf(x.from) === 4) && x.queensOn) return [-25, 'opens the centre with my own king still there'];
      return null;
    }),
    R('O3', 'opening', '3.2.1', ['U100', 'U099', 'U228'], 'Mine the centre: control d4, e4, d5, e5 with pawns or from a distance', x => {
      if (x.pt === 'p' && isCentre(x.to)) {
        const first = ![27, 28, 35, 36].some(s => x.a[s] && x.a[s].t === 'p' && x.a[s].c === x.me);
        return [first ? 55 : 30, first ? `one pawn in the centre on move one: ${sqName(x.to)}` : `puts a pawn on the central square ${sqName(x.to)}`];
      }
      const d = centreHits(x.b, x.me) - centreHits(x.a, x.me);
      if (d > 0) return [Math.min(20, 6 * d), `adds ${d} control${d > 1 ? 's' : ''} of the centre`];
      return null;
    }),
    R('O4', 'opening', '3.2.2', ['U099', 'U141'], 'Develop a new piece with each move; knights before bishops; toward the centre', x => {
      let v = 0; const why = [];
      if ((x.pt === 'n' || x.pt === 'b') && !developedMinor(x.from, x.me, x.pt)) { v += 35; why.push('brings out a new piece'); }
      if (x.pt === 'b' && !developedMinor(x.from, x.me, x.pt) && x.knightsHome > 0 && !x.pins) { v -= 6; why.push('a bishop before the knights'); }
      if (x.pt === 'n' && (fileOf(x.to) === 0 || fileOf(x.to) === 7)) { v -= 20; why.push('a knight on the rim is dim'); }
      return v ? [v, why.join('; ')] : null;
    }),
    R('O5', 'opening', '3.2.3', ['U103', 'U099'], 'Do not bring the queen out early, unless it wins something free or answers a real attack', x => {
      if (x.pt !== 'q' || x.goesHome) return null;
      if (x.cap && x.see > 0) return [0, 'the queen comes out, but it takes something for free (allowed)'];
      if (x.fullmove < 6 || x.undevMe >= 2) return [-40, 'brings the queen out before the minor pieces'];
      return null;
    }),
    R('O6', 'opening', '3.2.4', ['U104', 'U101', 'U230'], 'Do not move the same piece twice without a tempo', x => {
      if (!x.movedBefore || x.pt === 'p' || x.pt === 'k' || x.castle || x.goesHome) return null;
      if (x.cap || x.check || x.threat) return [0, 'moves a piece again, but with a tempo (allowed)'];
      if (x.wasAttacked) return [0, 'moves a piece again because it was attacked (allowed)'];
      if (offered(x.a, x.from, x.me) && (relRank(x.to, x.me) < relRank(x.from, x.me) || !offered(x.b, x.to, x.me))) return [0, 'moves a piece again to keep it from a trade (allowed)'];
      return [-25, 'moves the same piece twice without forcing a reply'];
    }),
    R('O7', 'opening', '3.2.4', ['U099', 'U104', 'U162'], 'A pawn moves only to mine the centre or free a bishop; no a, b, g or h pawn before the minors are out and you have castled', x => {
      if (x.pt !== 'p' || x.cap) return null;
      const f = fileOf(x.from);
      if ([0, 1, 6, 7].includes(f) && (x.undevMe > 0 || !x.castledMe)) {
        if ((f === 1 || f === 6) && relRank(x.to, x.me) === 2 && x.undevMe > 0) return [-8, 'a fianchetto pawn: frees a bishop, but early'];
        // Adam 2.0: much stronger while a knight or bishop is still at home, unless the pawn move gives check
        return [x.undevMe > 0 && !x.check ? -90 : -25, `an ${'abcdefgh'[f]}-pawn move before development is finished`];
      }
      if (isCentre(x.to) || f === 3 || f === 4 || f === 2 || f === 5) return null;
      return [-15, 'a pawn move that neither takes the centre nor frees a bishop'];
    }),
    R('O8', 'opening', '3.2.5', ['U101'], 'Make threats that cost him a move, but do not chase with a piece that must move again', x => {
      let v = 0; const why = [];
      if (x.threat && !x.cap && !x.undevMe) { v += 15; why.push('makes a threat he must answer'); }
      if (x.pt !== 'p' && x.pt !== 'k' && pawnCanHit(x.b, x.to, x.o)) { v -= 12; why.push('the piece can be chased by a pawn'); }
      return v ? [v, why.join('; ')] : null;
    }),
    R('O9', 'opening', '3.2.7', ['U105'], 'No pointless checks', x => (x.check && !x.mate && x.calcGain <= 0 && x.pt !== 'p' ? [-12, 'a check that wins nothing'] : null)),
    R('O10', 'opening', '3.2.8', ['U106', 'U099', 'U148'], 'Connect the rooks; then put them on open files', x => {
      if (!rooksConnected(x.a, x.me) && rooksConnected(x.b, x.me)) return [45, 'connects the rooks: the opening is finished'];
      if (x.pt === 'q' && relRank(x.from, x.me) === 0 && x.undevMe === 0 && x.castledMe && relRank(x.to, x.me) === 1) return [12, 'clears the back rank for the rooks'];
      return null;
    }),
    R('O11', 'opening', '3.2.9', ['U108', 'U099', 'U022'], 'Exchanges: equal captures are fine when they do not develop his pieces; do not trade a developed piece for an undeveloped one (unless it is his queen)', x => {
      if (!x.cap) return null;
      if (x.cap !== 'q' && (x.pt === 'n' || x.pt === 'b') && developedMinor(x.from, x.me, x.pt) && !developedMinor(x.to, x.o, x.cap) && x.see <= 0) return [-15, 'trades my developed piece for his undeveloped one'];
      if (x.recaptureDevelops) return [-8, 'the recapture develops one of his pieces'];
      if (Math.abs(x.see) <= 50 && x.cap !== 'p') return [5, 'an equal trade that does not help his development'];
      return null;
    }),
    R('O12', 'opening', '3.2.10', ['U109', 'U099', 'U110'], 'Greed: do not grab pawns with your development behind (a pawn is about three tempi)', x => {
      if (x.cap !== 'p' || isCentre(x.to)) return null;
      if (x.undevMe > x.undevHim && (x.pt === 'q' || x.pt === 'r')) return [-25, 'grabs a side pawn with development behind'];
      return null;
    }),
    R('O13', 'opening', '3.3', ['U107', 'U111', 'U228'], 'His king stays in the centre: attack now, open lines, keep it there', x => {
      if (!x.hisKingCentral || x.undevMe > x.undevHim) return null;
      let v = 0; const why = [];
      if (x.pt === 'p' && x.cap && (fileOf(x.to) === 3 || fileOf(x.to) === 4)) { v += 20; why.push('opens the centre against his uncastled king'); }
      const k = kingSq(x.b, x.o); const hits = kingZone(x.b, x.o).reduce((n, z) => n + attackers(x.b, z, x.me).length, 0) - kingZone(x.a, x.o).reduce((n, z) => n + attackers(x.a, z, x.me).length, 0);
      if (hits > 0 && k >= 0) { v += Math.min(15, hits * 5); why.push('adds pressure on his king in the centre'); }
      return v ? [v, why.join('; ')] : null;
    }),
    R('O14', 'opening', '3.2.1', ['U163'], 'Recapture toward the centre', x => {
      if (x.pt !== 'p' || !x.cap) return null;
      const d0 = Math.abs(fileOf(x.from) - 3.5), d1 = Math.abs(fileOf(x.to) - 3.5);
      return d1 < d0 ? [10, 'takes toward the centre'] : [-8, 'takes away from the centre'];
    }),
    R('O15', 'opening', '3.2.6', ['U162', 'U102'], 'Do not push the pawns in front of your castled king', x => {
      if (x.pt !== 'p' || !x.castledMe) return null;
      const kf = fileOf(kingSq(x.a, x.me));
      if (Math.abs(fileOf(x.from) - kf) <= 1 && !x.cap) return [-25, 'pushes a pawn of my king\'s shelter'];
      return null;
    }),
    R('O16', 'opening', '3.2.2', ['U099'], 'In d4 openings, no Nc3 before c4: the knight takes the square of the c-pawn break', x => {
      return blocksC(x) ? [-90, 'blocks the c-pawn in a d4 opening'] : null;
    }),
    R('O17', 'opening', '3.4', ['U114', 'U146', 'U144'], 'Light and dark squares: a bishop trade gives up the squares of its colour', x => {
      if (x.pt === 'b' && x.cap === 'n' && Math.abs(x.see) <= 50) return [-10, 'gives up a bishop for a knight'];
      return null;
    }),
    R('O18', 'opening', '3.3', ['U230', 'U030'], 'The exceptions: a bishop before a knight when it pins', x => (x.pins && x.pt === 'b' && !developedMinor(x.from, x.me, x.pt) ? [12, 'develops with a pin'] : null)),
    R('O20', 'opening', '3.2.8', ['U099', 'U106'], 'Finish the opening as early as possible: every move develops, castles or connects the rooks', x => {
      if (rooksConnected(x.a, x.me) || rooksConnected(x.b, x.me)) return null;
      if (x.castle || (x.cap && x.see > 0) || x.check || x.wasAttacked) return null;
      if (x.goesHome || (offered(x.a, x.from, x.me) && !x.cap)) return null;                 // saving a piece he offers to trade
      if ((x.pt === 'n' || x.pt === 'b') && !developedMinor(x.from, x.me, x.pt)) return null;
      if (x.pt === 'p' && [2, 3, 4].includes(fileOf(x.from))) return null;
      if (x.pt === 'q' && relRank(x.from, x.me) === 0 && relRank(x.to, x.me) > 0) return null;
      return [-25, 'does not help to finish the opening'];
    }),
    R('O22', 'opening', '3.2.9', ['U099', 'U104'], 'No trade and no attack of my own until development is complete: keep the piece and bring out the next one', x => {
      if (!x.undevMe) return null;
      if (x.cap && x.cap !== 'p' && x.see <= 0) return [-120, 'starts a trade before development is finished'];
      // keeping it means stepping back, or to a square where no trade is on offer
      if (offered(x.a, x.from, x.me) && !x.cap && x.toSafe && (relRank(x.to, x.me) < relRank(x.from, x.me) || !offered(x.b, x.to, x.me))) return [55, 'keeps the piece he offers to trade'];
      // a developed piece that goes forward or sideways and offers the trade itself is an attack before development
      if (!x.cap && (x.pt === 'n' || x.pt === 'b') && developedMinor(x.from, x.me, x.pt) && relRank(x.to, x.me) >= relRank(x.from, x.me) && offered(x.b, x.to, x.me)) return [-120, 'offers a trade before development is finished'];
      return null;
    }),
    R('O23', 'opening', '3.2.2', ['U099'], 'After taking a free piece during development, bring the piece back home if that square is safe', x => (x.goesHome && !x.cap && x.toSafe ? [100, 'brings the piece home after taking a free one'] : null)),
    R('O21', 'opening', '3.2.2', ['U099'], 'Bring the queen\'s bishop out before e3 shuts it in', x => (shutsBishop(x) ? [-70, 'shuts in the queen\'s bishop: bring it out first'] : null)),
  ];

  /* ================= ROOM TWO: THE MIDDLEGAME (guide section 5) ================= */
  const MIDDLEGAME = [
    R('M1', 'middlegame', '5.1', ['U026', 'U058', 'U059'], 'Is there a tactic? If the move loop finds a forcing line, play it', x => (x.calcGain >= 150 && (x.check || x.cap || x.threat) ? [20, `a forcing move that wins about ${(x.calcGain / 100).toFixed(1)} pawns`] : null)),
    R('M2', 'middlegame', '5.2', ['U181', 'U182', 'U099'], 'Attack only when your count is ahead and your king is safe; build a focal square and add one attacker each move', x => {
      const before = focalSquares(x.a, x.me), after = focalSquares(x.b, x.me);
      const added = after.reduce((n, f) => n + f.att, 0) - before.reduce((n, f) => n + f.att, 0);
      if (!x.attackOn) {
        if (x.pt === 'p' && x.towardHisKing && relRank(x.to, x.me) >= 3) return [-10, 'a pawn storm without the right to attack (count not ahead or my king unsafe)'];
        return null;
      }
      if (added > 0) return [Math.min(30, 12 * added), 'adds an attacker to a focal square next to his king'];
      return null;
    }),
    R('M3', 'middlegame', '5.2.3', ['U184'], 'When the attack is real, the queen goes first and in front', x => (x.attackOn && x.pt === 'q' && kingZone(x.b, x.o).some(z => attacksFrom(x.b, x.to).includes(z)) ? [10, 'the queen leads the attack'] : null)),
    R('M4', 'middlegame', '5.2.3', ['U183'], 'Do not trade while attacking; regroup afterwards', x => (x.attackOn && trades(x) && x.cap !== 'q' ? [-20, 'trades a piece while my attack is on'] : null)),
    R('M5', 'middlegame', '5.2.4', ['U190', 'U191'], 'Opposite-side castling is a race: push the pawns at his king', x => (x.oppositeCastling && x.pt === 'p' && x.towardHisKing && !x.cap ? [15, 'a pawn storm in the opposite-castling race'] : null)),
    R('M6', 'middlegame', '5.3', ['U182', 'U196'], 'Is he attacking me? Mirror scan: remove his attacker, add a defender or block the line', x => {
      const before = focalSquares(x.a, x.o), after = focalSquares(x.b, x.o);
      const s0 = before.reduce((n, f) => n + f.att - f.def, 0), s1 = after.reduce((n, f) => n + f.att - f.def, 0);
      if (before.length && s1 < s0) return [Math.min(30, 10 * (s0 - s1)), 'answers his pressure next to my king'];
      return null;
    }),
    R('M7', 'middlegame', '5.3', ['U195'], 'Answer a flank attack with a strike in the centre', x => (x.hisStorm && x.pt === 'p' && (fileOf(x.to) === 3 || fileOf(x.to) === 4) ? [15, 'answers his flank attack in the centre'] : null)),
    R('M8', 'middlegame', '5.3', ['U197', 'U051'], 'Make luft before the rooks leave the back rank', x => {
      if (!x.backRankWeak) return null;
      if (x.pt === 'p' && Math.abs(fileOf(x.from) - fileOf(kingSq(x.a, x.me))) <= 1 && relRank(x.to, x.me) === 2 && !x.cap) return [15, 'makes luft for my king'];
      if (x.pt === 'r' && relRank(x.from, x.me) === 0 && relRank(x.to, x.me) !== 0) return [-15, 'the rook leaves the back rank before luft'];
      return null;
    }),
    R('M9', 'middlegame', '1.1', ['U182'], 'Drive away intruders at once', x => {
      if (x.pt !== 'p' || x.cap) return null;
      const hit = attacksFrom(x.b, x.to).filter(t => x.b[t] && x.b[t].c === x.o && x.b[t].t !== 'p' && relRank(t, x.me) <= 3);
      return hit.length ? [15, `kicks his ${NAME[x.b[hit[0]].t]} out of my camp`] : null;
    }),
    R('M10', 'middlegame', '5.4.2', ['U199', 'U140'], 'Improve the worst piece', x => {
      if (x.worstSq == null || x.from !== x.worstSq) return null;
      const gain = mobility(x.b, x.to) - x.worstMob;
      return gain > 0 ? [Math.min(20, 5 + gain * 2), `improves my worst piece (${NAME[x.pt]}: ${x.worstMob} to ${mobility(x.b, x.to)} squares)`] : null;
    }),
    R('M11', 'middlegame', '5.4.2', ['U142', 'U141'], 'Knights to outposts: central, pawn-supported, unkickable', x => {
      if (x.pt !== 'n') return null;
      const rr = relRank(x.to, x.me);
      if (rr < 3 || rr > 5) return null;
      const sup = attackers(x.b, x.to, x.me).some(s => x.b[s].t === 'p');
      if (sup && !pawnCanHit(x.b, x.to, x.o) && !hisPawnsCanEverHit(x.b, x.to, x.me)) return [25, `a knight on the outpost ${sqName(x.to)}`];
      return null;
    }),
    R('M12', 'middlegame', '5.4.2', ['U143', 'U144'], 'Bishop or knight by the structure; keep the bishop pair in open positions', x => {
      if (x.pt === 'b' && x.cap === 'n' && Math.abs(x.see) <= 50 && x.bishopsMe === 2) return [-15, 'gives up the bishop pair'];
      if (x.pt === 'n' && x.cap === 'b' && Math.abs(x.see) <= 50 && x.bishopsHim === 2) return [10, 'takes away his bishop pair'];
      return null;
    }),
    R('M13', 'middlegame', '5.4.2', ['U145', 'U146'], 'Trade your bad bishop, or make his bishop bad', x => {
      if (x.pt === 'b' && x.cap === 'b' && x.myBadBishop === x.from) return [12, 'trades my bad bishop'];
      return null;
    }),
    R('M14', 'middlegame', '5.4.2', ['U148', 'U149', 'U150'], 'Rooks on open files, doubled, then the seventh rank', x => {
      if (x.pt !== 'r') return null;
      const f = fileOf(x.to), mine = x.files[x.me][f].length, his = x.files[x.o][f].length;
      const was = fileOf(x.from), wasOpen = !x.files[x.me][was].length;
      let v = 0; const why = [];
      if (!mine && !wasOpen) { v += his ? 10 : 20; why.push(his ? 'a rook to a half-open file' : 'a rook to the open file'); }
      for (let r = 0; r < 8; r++) { const s = r * 8 + f; if (s !== x.to && x.b[s] && x.b[s].c === x.me && (x.b[s].t === 'r' || x.b[s].t === 'q') && !mine) { v += 20; why.push('doubles on the file'); break; } }
      if (relRank(x.to, x.me) === 6 && relRank(x.from, x.me) !== 6) { v += 25; why.push('a rook to the seventh rank'); }
      return v ? [v, why.join('; ')] : null;
    }),
    R('M36', 'middlegame', '5.4.2', ['U148', 'U149'], 'Work towards doubled rooks and the seventh rank: a rook move that prepares either one', x => {
      if (x.pt !== 'r') return null;
      const pawnHit = s => attackers(x.b, s, x.o).some(q => x.b[q].t === 'p');
      const free = s => !x.b[s] && !pawnHit(s);
      let v = 0; const why = [];
      const seventh = attacksFrom(x.b, x.to).some(s => relRank(s, x.me) === 6 && free(s));
      if (relRank(x.to, x.me) !== 6 && seventh) { v += 10; why.push('next it can go to the seventh rank'); }
      for (let s = 0; s < 64; s++) {
        const q = x.b[s];
        if (s === x.to || !q || q.t !== 'r' || q.c !== x.me || fileOf(s) === fileOf(x.to)) continue;
        if (attacksFrom(x.b, s).some(t => fileOf(t) === fileOf(x.to) && free(t))) { v += 10; why.push('next the other rook can double on this file'); break; }
      }
      return v ? [v, why.join('; ')] : null;
    }),
    R('M15', 'middlegame', '5.4.2', ['U151'], 'Where the queen belongs: not where a lesser piece can chase it', x => (x.pt === 'q' && pawnCanHit(x.b, x.to, x.o) ? [-10, 'the queen can be chased by a pawn'] : null)),
    R('M16', 'middlegame', '5.4.3', ['U152'], 'Space: take it with pawns that attack nothing; with more space keep the pieces on', x => (x.moreSpace && trades(x) ? [-8, 'trades pieces although I have more space'] : x.lessSpace && trades(x) ? [8, 'trades pieces because I have less space'] : null)),
    R('M17', 'middlegame', '5.4.3', ['U153'], 'Restrict his pieces rather than chase them', x => {
      const d = x.hisMobBefore - x.hisMobAfter;
      return d >= 4 && !x.cap ? [Math.min(15, 3 * d), `takes ${d} squares away from his pieces`] : null;
    }),
    R('M18', 'middlegame', '5.4.4', ['U154'], 'Prophylaxis: ask what he would do with two moves in a row, and stop it', x => {
      const d = x.hisThreatBefore - x.hisThreatAfter;
      return d >= 100 && !x.cap ? [Math.min(30, d / 10), 'stops what he wanted to do next'] : null;
    }),
    R('M19', 'middlegame', '5.4.3', ['U155', 'U156', 'U202'], 'Fix a weakness, then attack it; win with two weaknesses', x => {
      const hits = attacksFrom(x.b, x.to).filter(t => x.weakPawns.has(t)).length;
      return hits ? [8 + (x.weakWings >= 2 ? 6 : 0), 'attacks a weak pawn' + (x.weakWings >= 2 ? ' (he has weaknesses on two wings)' : '')] : null;
    }),
    R('M20', 'middlegame', '4.2', ['U161', 'U164', 'U165', 'U166', 'U167'], 'Keep the pawn structure healthy: no new isolated, doubled or backward pawns without a reason', x => {
      const d = x.myPawnFlawsAfter - x.myPawnFlawsBefore;
      return d > 0 && x.calcGain < 100 ? [-8 * d, 'leaves a new weak pawn in my structure'] : null;
    }),
    R('M21', 'middlegame', '4.2', ['U168', 'U169', 'U056'], 'Passed pawns: push them, stop them, blockade them', x => {
      if (x.pt === 'p' && isPassed(x.a, x.from, x.me) && !x.cap && x.toSafe) return [12 + 4 * relRank(x.to, x.me), 'pushes my passed pawn'];
      const front = x.hisPasserStops; if (front.has(x.to) && x.toSafe) return [x.pt === 'n' ? 25 : 18, 'blockades his passed pawn' + (x.pt === 'n' ? ' (the knight is the best blockader)' : '')];
      return null;
    }),
    R('M22', 'middlegame', '5.4.3', ['U170', 'U171', 'U172'], 'Play the pawn break he cannot answer; play in the direction of the chain; minority attack', x => {
      if (x.pt !== 'p' || x.cap) return null;
      const lever = attacksFrom(x.b, x.to).some(t => x.b[t] && x.b[t].c === x.o && x.b[t].t === 'p');
      if (lever && x.toSafe) return [10, 'a pawn break that attacks his chain'];
      return null;
    }),
    R('M23', 'middlegame', '5.4.5', ['U157', 'U230'], 'Exchanges with a purpose: ahead, trade pieces not pawns; behind, trade pawns not pieces', x => {
      if (!x.cap) return null;
      if (x.ahead && trades(x)) return [20, 'ahead in material: trades pieces'];
      if (x.behind && trades(x)) return [-20, 'behind in material: avoids trading pieces'];
      if (x.ahead && x.cap === 'p' && Math.abs(x.see) <= 50) return [-6, 'ahead: trades pawns'];
      if (x.behind && x.cap === 'p' && Math.abs(x.see) <= 50) return [6, 'behind: trades pawns'];
      return null;
    }),
    R('M24', 'middlegame', '5.4.5', ['U160'], 'The initiative is a loan: use it (keep asking questions)', x => (x.devLead && (x.threat || x.check) && x.calcGain >= 0 ? [8, 'keeps the initiative with a threat'] : null)),
    R('M25', 'middlegame', '5.4.7', ['U199'], 'Do not play a random pawn move or a trade "to create something"', x => (x.pt === 'p' && !x.cap && !x.passerPush && !x.lever && !x.luft && !x.towardHisKing && !isCentre(x.to) ? [-8, 'a pawn move with no purpose'] : null)),
    R('M26', 'middlegame', '5.2.5', ['U107'], 'His king in the centre: keep it there and open lines', x => (x.hisKingCentral && x.pt === 'p' && x.cap && (fileOf(x.to) === 3 || fileOf(x.to) === 4) ? [15, 'opens a central line toward his king'] : null)),
    R('M27', 'middlegame', '5.4.2', ['U166'], 'The isolated queen pawn: blockade the square in front of it', x => (x.iqpStop != null && x.to === x.iqpStop && x.toSafe ? [15, 'blockades his isolated queen pawn'] : null)),
  ];

  /* ================= THE TRANSITION (guide section 6) ================= */
  const TRANSITION = [
    R('T1', 'transition', '6.1-6.3', ['U207', 'U118'], 'Before any trade, see the board without the pieces: know the result of the ending first', x => {
      if (!x.cap || !x.intoEnding) return null;
      return x.endingWord === 'winning' || x.endingWord === 'better' ? [15, `trades into an ending that is ${x.endingWord} for me`]
        : x.endingWord === 'worse' || x.endingWord === 'losing' ? [-25, `would trade into an ending that is ${x.endingWord} for me`] : null;
    }),
    R('T2', 'transition', '6.3', ['U207', 'U147', 'U226'], 'Never trade into an ending that draws by force (opposite-coloured bishops) when ahead; head for it when behind', x => {
      if (!x.cap || !x.intoOCB) return null;
      return x.ahead ? [-30, 'would trade into opposite-coloured bishops, a likely draw'] : x.behind ? [30, 'heads for opposite-coloured bishops, a drawing chance'] : null;
    }),
    R('T3', 'transition', '6.5', ['U223'], 'The queen trade is its own decision', x => {
      if (x.cap !== 'q' || x.pt !== 'q') return null;
      if (x.ahead) return [25, 'ahead: trades queens'];
      if (x.behind) return [-25, 'behind: keeps the queens on'];
      if (x.myKingWeaker) return [15, 'my king is weaker: the queen trade helps'];
      return null;
    }),
  ];

  /* ================= ROOM THREE: THE ENDGAME (guide section 7) ================= */
  const ENDGAME = [
    R('E1', 'endgame', '7.1', ['U206', 'U228'], 'The 10-point rule: when he has 10 points or less in pieces, bring the king out to the centre', x => {
      if (x.pt !== 'k' || x.hisPts > 10) return null;
      const d = centreDist(x.from) - centreDist(x.to);
      const toPawns = x.nearestPawnDist(x.a, x.from) - x.nearestPawnDist(x.b, x.to);
      if (d > 0 || toPawns > 0) return [15 + 5 * Math.max(d, toPawns), 'brings the king toward the centre and the pawns'];
      if (d < 0 && toPawns < 0) return [-10, 'the king goes away from the action'];
      return null;
    }),
    R('E2', 'endgame', '7.2', ['U206', 'U218'], 'Activate by value: the rook first, then the king, then the minor piece', x => {
      if (x.pt === 'p' || x.pt === 'k' || x.pt === 'q') return null;
      const gain = mobility(x.b, x.to) - mobility(x.a, x.from);
      if (gain <= 0) return null;
      return [Math.min(x.pt === 'r' ? 20 : 10, gain * (x.pt === 'r' ? 3 : 1.5)), `activates the ${NAME[x.pt]}`];
    }),
    R('E3', 'endgame', '7.3', ['U168', 'U227', 'U206'], 'Create a passed pawn and push it', x => {
      if (x.pt !== 'p') return null;
      if (!isPassed(x.a, x.from, x.me) && isPassed(x.b, x.to, x.me)) return [25, 'creates a passed pawn'];
      if (isPassed(x.a, x.from, x.me) && x.toSafe) return [15 + 5 * relRank(x.to, x.me), 'pushes the passed pawn'];
      return null;
    }),
    R('E4', 'endgame', '7.3', ['U218'], 'Rook behind the passed pawn, yours or his', x => {
      if (x.pt !== 'r') return null;
      for (const [c, list] of [[x.me, x.passers[x.me]], [x.o, x.passers[x.o]]]) for (const p of list) {
        if (fileOf(p) !== fileOf(x.to)) continue;
        const behind = c === 'w' ? rankOf(x.to) < rankOf(p) : rankOf(x.to) > rankOf(p);
        if (behind && fileOf(x.from) !== fileOf(p)) return [25, `a rook behind ${c === x.me ? 'my' : 'his'} passed pawn`];
      }
      return null;
    }),
    R('E5', 'endgame', '7.3', ['U218', 'U206'], 'Cut the enemy king off before you push', x => {
      if (x.pt !== 'r' || !x.passers[x.me].length) return null;
      const hk = kingSq(x.b, x.o), p = x.passers[x.me][0], f = fileOf(x.to);
      if ((fileOf(hk) - f) * (fileOf(p) - f) < 0 && Math.abs(fileOf(hk) - fileOf(p)) >= 2) return [20, 'cuts his king off from my passed pawn'];
      return null;
    }),
    R('E6', 'endgame', '7.4', ['U208'], 'The rule of the square', x => {
      if (x.pt === 'k' && x.hisPasserNotCaught && x.inSquareAfter) return [40, 'steps into the square of his passed pawn'];
      return null;
    }),
    R('E7', 'endgame', '7.4', ['U018', 'U209', 'U211', 'U210'], 'Opposition, key squares, shouldering: in pawn endings the king fights for the key squares', x => {
      if (x.pt !== 'k' || x.myPts || x.hisPts) return null;
      const hk = kingSq(x.b, x.o), sameFile = fileOf(hk) === fileOf(x.to), sameRank = rankOf(hk) === rankOf(x.to);
      const gap = sameFile ? Math.abs(rankOf(hk) - rankOf(x.to)) : sameRank ? Math.abs(fileOf(hk) - fileOf(x.to)) : 0;
      if (gap === 2) return [15, 'takes the opposition'];
      for (const p of x.passers[x.me]) {                       // key squares of my pawn (not a rook pawn)
        const f = fileOf(p), r = relRank(p, x.me), kr = relRank(x.to, x.me);
        if (f === 0 || f === 7 || Math.abs(fileOf(x.to) - f) > 1) continue;
        if (r <= 3 ? kr === r + 2 : kr === r + 1 || kr === r + 2) return [20, 'puts the king on a key square of my pawn'];
      }
      return null;
    }),
    R('E8', 'endgame', '7.5', ['U013', 'U014', 'U015', 'U016', 'U017'], 'The basic mates: shrink the box, bring the king, never stalemate', x => {
      // Adam 2.0: the technique also applies when he still has a pawn or one minor piece but I am far ahead
      if (!x.hisBare && !(x.hisPts <= 5 && x.myPts - x.hisPts >= 5)) return null;
      if (x.mate || x.stalemates) return null;
      const box0 = x.hisKingMoves0, box1 = kingMoves(x.b, x.o);
      let v = 0; const why = [];
      if (box1 < box0 && (box1 > 0 || x.check)) { v += 20 + 8 * (box0 - box1); why.push('shrinks his king\'s box'); }
      if (x.pt === 'k' && dist(x.to, kingSq(x.b, x.o)) < dist(x.from, kingSq(x.a, x.o))) { v += 30; why.push('brings my king closer'); }
      if (x.check && box1 >= box0) { v -= 30; why.push('a check that does not shrink the box'); }
      return v ? [v, why.join('; ')] : null;
    }),
    R('E22', 'endgame', '7.5', ['U013', 'U017'], 'When ahead, do not go round in circles: a repeated position is a move towards a draw', x => (
      x.repeats && x.ahead && !x.mate ? [-60 * x.repeats, 'repeats a position: no progress'] : null)),
    R('E9', 'endgame', '7.6', ['U218', 'U224'], 'Rook endings: activity beats material; a rook in front of its own pawn blocks it', x => {
      if (x.pt !== 'r') return null;
      for (const p of x.passers[x.me]) if (fileOf(p) === fileOf(x.to) && (x.me === 'w' ? rankOf(x.to) > rankOf(p) : rankOf(x.to) < rankOf(p))) return [-15, 'the rook stands in front of its own pawn'];
      return null;
    }),
    R('E10', 'endgame', '7.7', ['U145', 'U225', 'U206'], 'Pawns on the colour your bishop does not control', x => {
      if (x.pt !== 'p' || x.myBishopLight == null) return null;
      return lightSq(x.to) === x.myBishopLight ? [-8, 'puts a pawn on the colour of my own bishop'] : [6, 'puts a pawn on the other colour from my bishop'];
    }),
    R('E11', 'endgame', '7 card', ['U012', 'U057', 'U206'], 'Check for stalemate before every capture or king move next to his last pieces', x => (x.stalemates ? [x.behind ? 200 : -400, x.behind ? 'stalemate saves the game' : 'would stalemate him: a win thrown away'] : null)),
    R('E12', 'endgame', '7.9', ['U053', 'U005'], 'Promotion: usually a queen, under-promote when the queen stalemates or a knight forks', x => (x.promo && x.promo !== 'q' ? (x.calcGain >= 0 ? [5, 'under-promotes for a concrete reason'] : [-50, 'an under-promotion without a reason']) : null)),
    R('E13', 'endgame', '7.8', ['U222', 'U226', 'U220', 'U057', 'U196'], 'Defending: head for a fortress, opposite bishops, the wrong rook pawn or a perpetual', x => (x.behind && x.leadsToKnownDraw ? [30, 'heads for a known drawn ending'] : null)),
    R('E14', 'endgame', '7.10', ['U055', 'U210', 'U228'], 'Zugzwang and the waiting move: patience is a move', x => (x.waiting ? [8, 'a waiting move that keeps everything (he must move)'] : null)),
    R('E15', 'endgame', '7.5', ['U216', 'U215', 'U217'], 'Rook endings: the Philidor third rank, Lucena\'s bridge, Vancura and the short side', x => {
      if (x.pt !== 'r' || x.myPts !== 5 || x.hisPts !== 5) return null;
      if (x.behind && relRank(x.to, x.me) === 5 && x.passers[x.o].some(p => relRank(p, x.o) <= 4)) return [20, 'the Philidor defence: rook on the third rank'];
      if (x.ahead && relRank(x.to, x.me) === 3 && x.passers[x.me].some(p => relRank(p, x.me) === 6)) return [20, 'Lucena: the rook to the fourth rank to build the bridge'];
      return null;
    }),
    R('E16', 'endgame', '7.6', ['U157', 'U207'], 'Trade only into endings you can win; ahead, trade pieces not pawns', x => {
      if (!x.cap) return null;
      if (x.ahead && trades(x)) return [20, 'ahead: trades pieces'];
      if (x.ahead && x.cap === 'p' && Math.abs(x.see) <= 50 && x.pt !== 'k') return [-10, 'ahead: should keep pawns on'];
      if (x.behind && x.cap === 'p') return [8, 'behind: every pawn trade brings the draw nearer'];
      return null;
    }),
  ];


  /* ================= ADDED RULES (the leftover rules of RULES-NOT-FOLLOWED.md that a board can check) ================= */
  const sq = n => (n.charCodeAt(1) - 49) * 8 + (n.charCodeAt(0) - 97);
  const roleSq = (n, W) => (W === 'w' ? sq(n) : (7 - rankOf(sq(n))) * 8 + fileOf(sq(n)));   // a square in White's words, for the side W
  const isRole = (s, names, W) => names.some(n => roleSq(n, W) === s);
  const piecesOnLine = (b, s, df, dr) => { const out = []; let f = fileOf(s) + df, r = rankOf(s) + dr; while (f >= 0 && f < 8 && r >= 0 && r < 8) { const q = r * 8 + f; if (b[q]) out.push(q); f += df; r += dr; } return out; };

  // the opening book (U113): the lines the course quotes; it only chooses between moves the calculation keeps
  OPENING.push(
    R('O19', 'opening', '0 / 3.1', ['U113', 'U098'], 'Play the repertoire: the opening lines the course quotes, as long as the calculation keeps them', x => {
      if (!x.book || blocksC(x) || shutsBishop(x)) return null;
      return [Math.min(40, 20 + 4 * Math.log2(1 + x.book.n)), `a book move: the course plays it here (${x.book.n} time${x.book.n === 1 ? '' : 's'}, first in ${x.book.src})`];
    }));

  // the named structures of part 09 and their plans: every rule checks whose side of the structure I am on
  const STRUCTURE = [
    R('S1', 'structure', '5.5', ['U174'], 'The Maroczy bind: the binder keeps the pieces on and breaks with f4 or c5; the defender trades and breaks with ...b5, ...d5 or ...f5', x => {
      const s = x.struct.find(q => q.id === 'maroczy'); if (!s) return null;
      if (x.me === s.W) {
        if (x.pt === 'p' && !x.cap && isRole(x.to, ['f4', 'c5'], s.W) && x.toSafe) return [10, `the bind's break ${sqName(x.to)}`];
        if (trades(x) && x.cap !== 'q') return [-8, 'trades a piece: the bind needs pieces on the board'];
        return null;
      }
      if (trades(x)) return [6, 'trades a piece: simplification is the answer to the bind'];
      if (x.pt === 'p' && isRole(x.to, ['b5', 'd5', 'f5'], s.W) && x.toSafe) return [12, `breaks the bind with ${sqName(x.to)}`];
      return null;
    }),
    R('S2', 'structure', '5.5', ['U175'], 'The Stonewall: its owner puts a knight on e5 and swings queen and rook to the kingside; the other side occupies e4 and trades the good bishop', x => {
      const s = x.struct.find(q => q.id === 'stonewall'); if (!s) return null;
      if (x.me === s.W) {
        if (x.pt === 'n' && x.to === roleSq('e5', s.W) && x.toSafe) return [12, 'the Stonewall knight on its outpost'];
        if (x.pt === 'r' && isRole(x.to, ['f3', 'g3', 'h3'], s.W) && relRank(x.from, x.me) === 0) return [10, 'the Stonewall rook lift'];
        if (x.pt === 'q' && isRole(x.to, ['f3', 'g3', 'h3', 'h4', 'e1'], s.W) && x.undevMe === 0) return [5, 'the queen swings to the kingside'];
        return null;
      }
      if (x.pt === 'n' && x.to === roleSq('e4', s.W) && x.toSafe) return [12, 'a knight on the hole in front of the Stonewall'];
      if (x.pt === 'b' && x.cap === 'b' && Math.abs(x.see) <= 50) return [6, 'trades bishops: the Stonewall\'s light squares get weaker'];
      return null;
    }),
    R('S3', 'structure', '5.5', ['U176'], 'Benoni structures: White breaks with e5 (count two attackers) or f4; Black with ...b5 or ...f5', x => {
      const s = x.struct.find(q => q.id === 'benoni'); if (!s || x.pt !== 'p' || !x.toSafe) return null;
      const n = attackers(x.b, x.to, x.me).length;
      if (x.me === s.W && isRole(x.to, ['e5'], s.W)) return n >= 2 ? [12, 'the e5 break with two pieces behind it'] : [-5, 'the e5 break without two attackers'];
      if (x.me === s.W && isRole(x.to, ['f4'], s.W)) return [8, 'f4: prepares the e5 break'];
      if (x.me === s.B && isRole(x.to, ['b5', 'f5'], s.W)) return n >= 1 ? [12, `the Benoni break ${sqName(x.to)}`] : [4, `the Benoni break ${sqName(x.to)}, not yet supported`];
      return null;
    }),
    R('S4', 'structure', '5.5', ['U177'], 'Caro-Kann and Slav: Black breaks with ...c5 or ...e5; White with d5 or e4', x => {
      const s = x.struct.find(q => q.id === 'caro-slav'); if (!s || x.pt !== 'p' || !x.toSafe) return null;
      if (x.me === s.B && isRole(x.to, ['c5'], s.W)) return [20, 'the ...c5 break against his d-pawn'];
      if (x.me === s.B && isRole(x.to, ['e5'], s.W)) return [8, 'the ...e5 break'];
      if (x.me === s.W && isRole(x.to, ['e4', 'd5'], s.W)) return [8, `the central break ${sqName(x.to)}`];
      return null;
    }),
    R('S5', 'structure', '5.5', ['U178', 'U171'], 'The French chain: Black hits the base with ...c5 and the head with ...f6; White plays on the kingside with f4-f5', x => {
      const s = x.struct.find(q => q.id === 'french'); if (!s || x.pt !== 'p' || !x.toSafe) return null;
      if (x.me === s.B && isRole(x.to, ['c5'], s.W)) return [20, '...c5: hits the base of his chain (d4)'];
      if (x.me === s.B && isRole(x.to, ['f6'], s.W)) return [8, '...f6: hits the head of his chain (e5)'];
      if (x.me === s.W && isRole(x.to, ['f4', 'f5'], s.W)) return [10, 'f4-f5: plays on the side the chain points at'];
      return null;
    }),
    R('S6', 'structure', '5.5', ['U179'], 'Sicilian structures: Black breaks with ...d5 and plays on the c-file and with ...b5; White storms the kingside and takes d5', x => {
      const s = x.struct.find(q => q.id === 'sicilian'); if (!s) return null;
      if (x.me === s.B) {
        if (x.pt === 'p' && isRole(x.to, ['d5'], s.W) && x.toSafe) return [20, 'the freeing ...d5 break'];
        if (x.pt === 'p' && isRole(x.to, ['b5'], s.W) && x.toSafe) return [8, '...b5: queenside space'];
        if (x.pt === 'r' && fileOf(x.to) === 2 && !x.files[x.me][2].length) return [8, 'a rook on the half-open c-file'];
        return null;
      }
      if (x.pt === 'n' && x.to === roleSq('d5', s.W) && x.toSafe) return [12, 'a knight on d5, the hole of the Sicilian'];
      if (x.pt === 'p' && !x.cap && isRole(x.to, ['f4', 'f5', 'g4', 'g5'], s.W) && x.toSafe && x.castledMe) return [6, 'the kingside pawn storm'];
      return null;
    }),
    R('S7', 'structure', '5.5', ['U180'], 'The Alekhine: White keeps the big centre supported; Black hits it with ...d6, ...c5 and captures on e5 and d4', x => {
      const s = x.struct.find(q => q.id === 'alekhine'); if (!s || x.pt !== 'p') return null;
      if (x.me === s.B && x.cap && isRole(x.to, ['e5', 'd4', 'd5'], s.W)) return [10, 'takes a pawn of his overextended centre'];
      if (x.me === s.B && !x.cap && isRole(x.to, ['d6', 'c5'], s.W) && x.toSafe) return [8, `${sqName(x.to)} hits his centre`];
      if (x.me === s.W && !x.cap && isRole(x.to, ['c4', 'f4'], s.W) && x.toSafe) return [6, `${sqName(x.to)} supports the big centre`];
      return null;
    }),
  ];

  MIDDLEGAME.push(
    R('M28', 'middlegame', '5.4.2', ['U150'], 'Rook lift: a rook goes up the board and swings across to his king', x => {
      if (x.pt !== 'r' || !x.hisCastled || !x.queensOn) return null;
      const rr0 = relRank(x.from, x.me), rr = relRank(x.to, x.me);
      if (rr0 !== 0 || (rr !== 2 && rr !== 3) || fileOf(x.from) !== fileOf(x.to)) return null;
      const hkF = fileOf(kingSq(x.b, x.o));
      const across = attacksFrom(x.b, x.to).some(t => rankOf(t) === rankOf(x.to) && Math.abs(fileOf(t) - hkF) <= 1);
      return across ? [12, `a rook lift to ${sqName(x.to)}: it can swing across to his king's file`] : null;
    }),
    R('M29', 'middlegame', '5.2.3', ['U189', 'U184'], 'Batteries: double the heavy pieces on a file (the Alekhine gun: queen behind two rooks); queen and bishop on a diagonal at his king', x => {
      if (!'rqb'.includes(x.pt)) return null;
      const dirs = x.pt === 'b' ? [[1, 1], [1, -1], [-1, 1], [-1, -1]] : x.pt === 'r' ? [[0, 1], [0, -1]] : [[0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
      for (const [df, dr] of dirs) {
        const fwd = piecesOnLine(x.b, x.to, df, dr), back = piecesOnLine(x.b, x.to, -df, -dr);
        const stack = [x.to]; for (const q of back) { if (x.b[q].c === x.me && (dr && !df ? 'rq' : 'bq').includes(x.b[q].t)) stack.push(q); else break; }
        for (const q of fwd) { if (x.b[q].c === x.me && (dr && !df ? 'rq' : 'bq').includes(x.b[q].t)) stack.push(q); else break; }
        if (stack.length < 2) continue;
        if (!df) {                                                   // a file battery
          const f = fileOf(x.to); if (x.files[x.me][f].length) continue;
          const types = stack.map(q => x.b[q].t).sort().join('');
          if (stack.length >= 3 && types.includes('q')) return [15, `the Alekhine gun on the ${'abcdefgh'[f]}-file (queen behind the rooks)`];
          return [8, `a battery on the ${'abcdefgh'[f]}-file (${stack.map(q => NAME[x.b[q].t]).join(' + ')})`];
        }
        if (!stack.some(q => x.b[q].t === 'q') || !stack.some(q => x.b[q].t === 'b')) continue;
        const zone = new Set(kingZone(x.b, x.o));
        let aimed = false;
        for (const [ef, er] of [[df, dr], [-df, -dr]]) { let f = fileOf(x.to) + ef, r = rankOf(x.to) + er;
          while (f >= 0 && f < 8 && r >= 0 && r < 8) { const q = r * 8 + f; if (zone.has(q)) { aimed = true; break; } if (x.b[q] && x.b[q].c === x.o) break; f += ef; r += er; } }
        if (aimed) return [10, 'a queen and bishop battery aimed at his king'];
      }
      return null;
    }),
    R('M30', 'middlegame', '5.2.2', ['U187', 'U188'], 'Demolish the pawn shield: take or lever the pawns in front of his castled king', x => {
      if (!x.hisCastled || !x.queensOn) return null;
      const k = kingSq(x.a, x.o), shield = s => x.a[s] && x.a[s].c === x.o && x.a[s].t === 'p' && Math.abs(fileOf(s) - fileOf(k)) <= 1 && relRank(s, x.o) >= 1 && relRank(s, x.o) <= 2;
      if (x.cap === 'p' && shield(x.to) && x.calcGain >= -30) return [x.attackOn ? 18 : 10, `breaks his pawn shield on ${sqName(x.to)}`];
      if (x.pt === 'p' && !x.cap && x.attackOn && attacksFrom(x.b, x.to).some(shield) && x.toSafe) return [10, 'a lever against his pawn shield'];
      return null;
    }),
    R('M31', 'middlegame', '5.4.3', ['U172', 'U171', 'U170'], 'Minority attack; and play on the wing your pawn chain points at', x => {
      if (x.pt !== 'p' || x.cap) return null;
      const f = fileOf(x.to), wing = f <= 2 ? 'q' : f >= 5 ? 'k' : 'c';
      if (wing === 'q' && x.wingsMe.q >= 1 && x.wingsMe.q < x.wingsHim.q && relRank(x.to, x.me) >= 3 && x.toSafe) return [10, 'the minority attack: fewer pawns attack more, to leave him a weakness'];
      if (x.chain && wing === x.chain && x.toSafe) return [6, `plays on the ${wing === 'k' ? 'kingside' : 'queenside'}, where my pawn chain points`];
      if (x.chain && wing !== 'c' && wing !== x.chain && x.centre.type === 'closed') return [-6, 'a pawn move on the wing my chain does not point at'];
      return null;
    }),
    R('M32', 'middlegame', '5.4.1', ['U173', 'U143'], 'Open or closed centre: in a closed centre knights beat bishops and play goes to the wings; in an open one the bishops and rooks rule', x => {
      if (x.centre.type === 'closed') {
        if (x.pt === 'b' && x.cap === 'n' && Math.abs(x.see) <= 50) return [6, 'closed centre: a bishop for a knight is fine'];
        if (x.pt === 'p' && !x.cap && (fileOf(x.to) === 3 || fileOf(x.to) === 4) && !x.lever) return [-5, 'closed centre: the play is on the wings'];
      }
      if (x.centre.type === 'open') {
        if (x.pt === 'b' && x.cap === 'n' && Math.abs(x.see) <= 50) return [-8, 'open centre: the bishop is worth more than the knight'];
        if (x.pt === 'r' && !x.files.w[fileOf(x.to)].length && !x.files.b[fileOf(x.to)].length && !(x.a[x.from] && !x.files.w[fileOf(x.from)].length && !x.files.b[fileOf(x.from)].length)) return [6, 'open centre: a rook takes an open file'];
      }
      return null;
    }),
    R('M33', 'middlegame', '5.4.2', ['U146', 'U145', 'U204'], 'Colour complexes: use the squares his missing bishop left; keep the bishop that has no counterpart', x => {
      if (x.weakColour == null) return null;
      if (x.pt === 'b' && x.cap && Math.abs(x.see) <= 50 && lightSq(x.from) === x.weakColour) return [-10, 'trades the bishop that has no counterpart (it rules his weak colour)'];
      const zone = kingZone(x.b, x.o);
      if (x.pt !== 'p' && x.pt !== 'k' && lightSq(x.to) === x.weakColour && (zone.includes(x.to) || zone.some(z => attacksFrom(x.b, x.to).includes(z) && lightSq(z) === x.weakColour)) && x.toSafe)
        return [8, `uses the ${x.weakColour ? 'light' : 'dark'} squares round his king (he has no bishop for them)`];
      return null;
    }),
    R('M34', 'middlegame', '5.4.6', ['U198', 'U199'], 'Follow the written plan: one advantage after another, in the same direction', x => (x.planMoves && x.planMoves.has(x.from * 64 + x.to) ? [6, 'a move of the three-move plan'] : null)),
    R('M35', 'middlegame', '5.5', ['U203', 'U174'], 'The Botvinnik setup (c4, e4, no d4): put a knight on d5, keep the bind, break with f4', x => {
      if (!x.botvinnik) return null;
      if (x.pt === 'n' && x.to === roleSq('d5', x.me) && x.toSafe) return [10, 'the Botvinnik knight on d5'];
      if (x.pt === 'p' && !x.cap && x.to === roleSq('f4', x.me) && x.toSafe) return [6, 'the f4 break of the Botvinnik setup'];
      if (x.pt === 'p' && !x.cap && x.to === roleSq('d4', x.me)) return [-6, 'd4 gives up the Botvinnik bind'];
      return null;
    }),
  );

  ENDGAME.push(
    R('E17', 'endgame', '7.5', ['U217'], 'Vancura: against a rook pawn, the defending rook attacks the pawn from the side', x => {
      if (x.pt !== 'r' || x.myPts !== 5 || x.hisPts !== 5) return null;
      const hp = []; for (let s = 0; s < 64; s++) if (x.a[s] && x.a[s].c === x.o && x.a[s].t === 'p') hp.push(s);
      if (hp.length !== 1 || (fileOf(hp[0]) !== 0 && fileOf(hp[0]) !== 7) || relRank(hp[0], x.o) < 4) return null;
      if (rankOf(x.to) === rankOf(hp[0]) && Math.abs(fileOf(x.to) - fileOf(hp[0])) >= 3) return [25, 'Vancura: my rook attacks the rook pawn from the side'];
      return null;
    }),
    R('E18', 'endgame', '7.5', ['U017'], 'Bishop and knight: the W manoeuvre drives the king to a corner of the bishop\'s colour', x => {
      if (!x.kbnCorner) return null;
      const d0 = kingMoves(x.a, x.o), d1 = kingMoves(x.b, x.o);
      if (d1 < d0) return [Math.min(15, 5 * (d0 - d1)), `takes squares from his king on the way to the ${x.kbnCorner} corner`];
      return null;
    }),
    R('E19', 'endgame', '7.4', ['U211', 'U210'], 'Shouldering: put your king between his king and where it wants to go', x => {
      if (x.pt !== 'k' || x.myPts || x.hisPts || !x.raceTargets.length) return null;
      const hk = kingSq(x.b, x.o);
      for (const T of x.raceTargets) {
        const closer = s => s >= 0 && dist(s, T) < dist(hk, T) && !(x.b[s] && x.b[s].c === x.o);
        const nb = attacksFrom(x.b, hk).filter(closer);
        const free0 = nb.filter(s => !attackers(x.a, s, x.me).length).length, free1 = nb.filter(s => !attackers(x.b, s, x.me).length && s !== x.to).length;
        if (nb.length && free1 < free0 && free1 === 0) return [12, `shoulders his king away from ${sqName(T)}`];
      }
      return null;
    }),
    R('E20', 'endgame', '7.8', ['U196', 'U222'], 'The fortress band: when a little worse (-1.5 to -3), keep the position closed and the pieces protected; do not trade pawns', x => {
      if (!x.fortressBand) return null;
      if (x.cap === 'p' && x.pt !== 'p' && Math.abs(x.see) <= 50) return [-8, 'trades pawns: a fortress needs pawns on the board'];
      if (x.pt === 'p' && x.lever) return [-8, 'opens lines: the fortress stays closed'];
      if (!x.myLooseAfter && x.hisMobAfter <= x.hisMobBefore) return [6, 'holds the fortress: nothing loose, his pieces get no more squares'];
      return null;
    }),
    R('E21', 'endgame', '7.3', ['U204', 'U168'], 'Two pawns against one on a wing make a passed pawn: push the majority, the candidate first', x => {
      if (x.pt !== 'p' || x.cap || !x.toSafe) return null;
      const f = fileOf(x.to), wing = f <= 2 ? 'q' : f >= 5 ? 'k' : 'c';
      if (x.wingsMe[wing] > x.wingsHim[wing] && x.wingsHim[wing] >= 0) {
        const files = x.files[x.o], open = !files[f].length;
        return [open ? 10 : 6, `pushes the ${wing === 'q' ? 'queenside' : wing === 'k' ? 'kingside' : 'central'} majority${open ? ' (the candidate pawn: no pawn of his in front)' : ''}`];
      }
      return null;
    }),
  );

  // rules of every room: name the tactic a move creates, and keep it simple when the clock is short
  const ALWAYS = [
    /* the key takeaways of the app course, applied to the move itself (B13, M159, M160, M161, M185, M186) */
    R('K1', 'every room', 'takeaway', ['M159', 'M161', 'M186'], 'Ahead: trade pieces, keep pawns', x => {
      if (!x.ahead) return null;
      if (trades(x)) return [18, 'takeaway: ahead, so trade pieces (M159)'];
      if (x.cap === 'p' && x.pt === 'p' && x.phaseName === 'endgame') return [-8, 'takeaway: ahead, keep pawns on (M186)'];
      return null;
    }),
    R('K2', 'every room', 'takeaway', ['M159', 'M186'], 'Behind: keep pieces active, trade pawns not pieces', x => {
      if (!x.behind) return null;
      if (trades(x)) return [-18, 'takeaway: behind, do not trade pieces (M159)'];
      if (x.phaseName === 'endgame' && x.pt === 'p' && x.cap === 'p') return [10, 'takeaway: behind, so trade pawns (M186)'];
      return null;
    }),
    R('K3', 'every room', 'takeaway', ['M161', 'M186'], 'Do not push a pawn just to make a move', x => {
      if (x.phaseName === 'opening' || x.pt !== 'p' || x.cap || x.check || x.threat || x.passerPush || x.lever || x.promo) return null;
      return [x.phaseName === 'endgame' ? -14 : -8, 'takeaway: a pawn move that neither passes, breaks nor threatens; it never comes back (M161)'];
    }),
    R('K4', 'every room', 'takeaway', ['M161'], 'Do not trade your active piece for their passive one', x => {
      if (!trades(x) || x.ahead || x.pt === 'p' || x.pt === 'k') return null;
      return mobility(x.a, x.from) >= mobility(x.a, x.to) + 4 ? [-10, 'takeaway: gives an active piece for a passive one (M161)'] : null;
    }),
    R('K5', 'every room', 'takeaway', ['M160', 'M161'], 'Guard the king: do not loosen the pawns in front of it', x => {
      if (x.phaseName !== 'middlegame' || x.pt !== 'p' || x.cap || x.check || x.threat) return null;
      const k = kingSq(x.a, x.me);
      return relRank(k, x.me) <= 1 && (fileOf(k) <= 2 || fileOf(k) >= 5) && Math.abs(fileOf(x.from) - fileOf(k)) <= 1 && relRank(x.from, x.me) === 1 && relRank(x.to, x.me) === 3
        ? [-12, 'takeaway: opens squares in front of my own king (M160)'] : null;
    }),
    R('K6', 'every room', 'takeaway', ['M185'], 'Queen endings: the queen in the centre attacks and defends at once', x => (
      x.phaseName === 'endgame' && x.pt === 'q' && !x.cap && isCentre(x.to) && !isCentre(x.from) ? [8, 'takeaway: centralises the queen (M185)'] : null)),
    R('K7', 'every room', 'takeaway', ['B15', 'M186'], 'Endgame with little material: walk the king towards the centre', x => {
      if (x.phaseName !== 'endgame' || x.pt !== 'k' || x.hisPts > 10) return null;
      return centreDist(x.to) < centreDist(x.from) ? [8, 'takeaway: the king walks to the centre (B15)'] : null;
    }),
    R('X1', 'every room', '1.1 / 5.1', ['U026', 'U027', 'U028', 'U030', 'U034', 'U036', 'U039', 'U042', 'U048', 'U051'], 'Make the tactic: a move that creates a fork, pin, skewer, discovered attack, overload or trapped piece asks him a question', x => {
      const m = (x.motifs || []).filter(q => q.weight > 0);
      if (!m.length || x.calcGain < -30) return null;
      const v = Math.min(20, m.reduce((n, q) => n + q.weight, 0) * 0.6);
      return [Math.round(v), `tactic created: ${m.map(q => q.name).join(', ')}`];
    }),
    R('X2', 'every room', '1.4', ['U132', 'U231'], 'The clock: in time trouble play the safe move, trade when ahead, and do not sacrifice', x => {
      if (!x.timeLow) return null;
      if (!x.toSafe && !x.check && x.pt !== 'p') return [-20, 'time trouble: no unclear sacrifices'];
      if (x.ahead && trades(x)) return [12, 'time trouble and ahead: trade and simplify'];
      if (x.kind === 'safe' && x.toSafe) return [4, 'time trouble: a safe, simple move'];
      return null;
    }),
  ];

  // can his pawns ever attack square s (any pawn of his on an adjacent file behind s, from his side)?
  function hisPawnsCanEverHit(a, s, me) {
    const o = opp(me), dr = o === 'w' ? 1 : -1;
    for (const df of [-1, 1]) {
      const f = fileOf(s) + df; if (f < 0 || f > 7) continue;
      for (let r = 0; r < 8; r++) { const q = a[r * 8 + f]; if (q && q.t === 'p' && q.c === o && (rankOf(s) - r) * dr > 0) return true; }
    }
    return false;
  }

  const Rules = { OPENING, MIDDLEGAME, TRANSITION, ENDGAME, STRUCTURE, ALWAYS, helpers: { focalSquares, mobility, kingMoves, pawnCanHit, centreHits, isCentre, hisPawnsCanEverHit } };
  Rules.ALL = [].concat(OPENING, MIDDLEGAME, STRUCTURE, TRANSITION, ENDGAME, ALWAYS);
  if (typeof module !== 'undefined' && module.exports) module.exports = Rules; else root.AdamRules = Rules;
})(typeof self !== 'undefined' ? self : this);
