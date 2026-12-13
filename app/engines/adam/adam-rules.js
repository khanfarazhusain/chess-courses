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
      if (x.pt !== 'q') return null;
      if (x.cap && x.see > 0) return [0, 'the queen comes out, but it takes something for free (allowed)'];
      if (x.fullmove < 6 || x.undevMe >= 2) return [-40, 'brings the queen out before the minor pieces'];
      return null;
    }),
    R('O6', 'opening', '3.2.4', ['U104', 'U101', 'U230'], 'Do not move the same piece twice without a tempo', x => {
      if (!x.movedBefore || x.pt === 'p' || x.pt === 'k' || x.castle) return null;
      if (x.cap || x.check || x.threat) return [0, 'moves a piece again, but with a tempo (allowed)'];
      if (x.wasAttacked) return [0, 'moves a piece again because it was attacked (allowed)'];
      return [-25, 'moves the same piece twice without forcing a reply'];
    }),
    R('O7', 'opening', '3.2.4', ['U099', 'U104', 'U162'], 'A pawn moves only to mine the centre or free a bishop; no a, b, g or h pawn before the minors are out and you have castled', x => {
      if (x.pt !== 'p' || x.cap) return null;
      const f = fileOf(x.from);
      if ([0, 1, 6, 7].includes(f) && (x.undevMe > 0 || !x.castledMe)) {
        if ((f === 1 || f === 6) && relRank(x.to, x.me) === 2 && x.undevMe > 0) return [-8, 'a fianchetto pawn: frees a bishop, but early'];
        return [-25, `an ${'abcdefgh'[f]}-pawn move before development is finished`];
      }
      if (isCentre(x.to) || f === 3 || f === 4 || f === 2 || f === 5) return null;
      return [-15, 'a pawn move that neither takes the centre nor frees a bishop'];
    }),
    R('O8', 'opening', '3.2.5', ['U101'], 'Make threats that cost him a move, but do not chase with a piece that must move again', x => {
      let v = 0; const why = [];
      if (x.threat && !x.cap) { v += 15; why.push('makes a threat he must answer'); }
      if (x.pt !== 'p' && x.pt !== 'k' && pawnCanHit(x.b, x.to, x.o)) { v -= 12; why.push('the piece can be chased by a pawn'); }
      return v ? [v, why.join('; ')] : null;
    }),
    R('O9', 'opening', '3.2.7', ['U105'], 'No pointless checks', x => (x.check && !x.mate && x.calcGain <= 0 && x.pt !== 'p' ? [-12, 'a check that wins nothing'] : null)),
    R('O10', 'opening', '3.2.8', ['U106', 'U099', 'U148'], 'Connect the rooks; then put them on open files', x => {
      if (!rooksConnected(x.a, x.me) && rooksConnected(x.b, x.me)) return [20, 'connects the rooks: the opening is finished'];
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
      const c2 = x.me === 'w' ? 10 : 50, d4 = x.me === 'w' ? 27 : 35, c3 = x.me === 'w' ? 18 : 42, e4 = x.me === 'w' ? 28 : 36;
      const p = x.a[c2], d = x.a[d4], e = x.a[e4];
      if (x.pt === 'n' && x.to === c3 && p && p.t === 'p' && p.c === x.me && d && d.t === 'p' && d.c === x.me && !(e && e.t === 'p' && e.c === x.me)) return [-10, 'blocks the c-pawn in a d4 opening'];
      return null;
    }),
    R('O17', 'opening', '3.4', ['U114', 'U146', 'U144'], 'Light and dark squares: a bishop trade gives up the squares of its colour', x => {
      if (x.pt === 'b' && x.cap === 'n' && Math.abs(x.see) <= 50) return [-10, 'gives up a bishop for a knight'];
      return null;
    }),
    R('O18', 'opening', '3.3', ['U230', 'U030'], 'The exceptions: a bishop before a knight when it pins', x => (x.pins && x.pt === 'b' ? [12, 'develops with a pin'] : null)),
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
      for (let r = 0; r < 8; r++) { const s = r * 8 + f; if (s !== x.to && x.b[s] && x.b[s].c === x.me && (x.b[s].t === 'r' || x.b[s].t === 'q') && !mine) { v += 8; why.push('doubles on the file'); break; } }
      if (relRank(x.to, x.me) === 6 && relRank(x.from, x.me) !== 6) { v += 15; why.push('a rook to the seventh rank'); }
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
      return null;
    }),
    R('E8', 'endgame', '7.5', ['U013', 'U014', 'U015', 'U016', 'U017'], 'The basic mates: shrink the box, bring the king, never stalemate', x => {
      if (!x.hisBare) return null;
      const box0 = x.hisKingMoves0, box1 = kingMoves(x.b, x.o);
      if (box1 < box0 && box1 > 0) return [10 + 5 * (box0 - box1), 'shrinks his king\'s box'];
      if (x.pt === 'k' && dist(x.to, kingSq(x.b, x.o)) < dist(x.from, kingSq(x.a, x.o))) return [10, 'brings my king closer'];
      return null;
    }),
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

  // can his pawns ever attack square s (any pawn of his on an adjacent file behind s, from his side)?
  function hisPawnsCanEverHit(a, s, me) {
    const o = opp(me), dr = o === 'w' ? 1 : -1;
    for (const df of [-1, 1]) {
      const f = fileOf(s) + df; if (f < 0 || f > 7) continue;
      for (let r = 0; r < 8; r++) { const q = a[r * 8 + f]; if (q && q.t === 'p' && q.c === o && (rankOf(s) - r) * dr > 0) return true; }
    }
    return false;
  }

  const Rules = { OPENING, MIDDLEGAME, TRANSITION, ENDGAME, helpers: { focalSquares, mobility, kingMoves, pawnCanHit, centreHits, isCentre, hisPawnsCanEverHit } };
  Rules.ALL = [].concat(OPENING, MIDDLEGAME, TRANSITION, ENDGAME);
  if (typeof module !== 'undefined' && module.exports) module.exports = Rules; else root.AdamRules = Rules;
})(typeof self !== 'undefined' ? self : this);
