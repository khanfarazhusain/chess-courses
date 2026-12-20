/* Adam 2.0: plays like a person who finished the course. No neural network, no borrowed engine.
 * Rules: docs/key-takeaways-by-phase.md, and "take a free piece". This first part covers the opening in full;
 * all three phases. The takeaway points themselves choose the move (see RULES).
 * Needs: chess.js, adam-core.js (read only: the board helpers), book.js (Adam2Book, Adam2Points). */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports;
  const Core = node ? require('../adam/adam-core.js') : root.AdamCore;
  const Motifs = node ? require('../adam/adam-motifs.js') : root.AdamMotifs;
  const { VAL, NAME } = Core;
  const MATE = 100000, DEPTH = 3;
  const key = g => g.fen().split(' ').slice(0, 3).join(' ');
  const uciOf = m => m.from + m.to + (m.promotion || '');
  const opp = c => (c === 'w' ? 'b' : 'w');

  /* ---------- the course lines, by position ---------- */
  let MAP = null;
  function lines() {
    if (MAP) return MAP;
    MAP = new Map();
    for (const [id, o] of Object.entries(root.Adam2Book)) o.lines.forEach((line, n) => {
      const g = new root.Chess();
      for (const san of line) {
        const k = key(g); if (!MAP.has(k)) MAP.set(k, []);
        MAP.get(k).push({ id, san, n });
        if (!g.move(san)) break;
      }
    });
    return MAP;
  }

  /* ---------- calculation: every move and answer for DEPTH half-moves, then captures until it is quiet ---------- */
  const material = (a, c) => { let n = 0; for (const p of a) if (p && p.t !== 'k') n += p.c === c ? VAL[p.t] : -VAL[p.t]; return n; };
  const order = ms => ms.sort((x, y) => (y.cap ? VAL[y.cap] + 1 : 0) - (x.cap ? VAL[x.cap] + 1 : 0));
  function quiet(a, c, al, be) {
    let best = material(a, c);
    if (best >= be) return best;
    if (best > al) al = best;
    for (const m of order(Core.legal(a, c, true))) {
      const v = -quiet(Core.make(a, m), opp(c), -be, -al);
      if (v > best) { best = v; if (v > al) al = v; if (al >= be) break; }
    }
    return best;
  }
  function search(a, c, d, al, be) {                       // score for side c, to move
    if (d <= 0 && !Core.inCheck(a, c)) return quiet(a, c, al, be);
    const ms = order(Core.legal(a, c));
    if (!ms.length) return Core.inCheck(a, c) ? -MATE - d : 0;
    if (d <= 0) d = 1;
    let best = -Infinity;
    for (const m of ms) {
      const v = -search(Core.make(a, m), opp(c), d - 1, -be, -al);
      if (v > best) { best = v; if (v > al) al = v; if (al >= be) break; }
    }
    return best;
  }

  /* ---------- facts about a position ---------- */
  const HOME = { w: { b1: 'n', g1: 'n', c1: 'b', f1: 'b' }, b: { b8: 'n', g8: 'n', c8: 'b', f8: 'b' } };
  const rank1 = c => (c === 'w' ? '1' : '8');
  function dev(g, c) {
    let home = 0; for (const [sq, t] of Object.entries(HOME[c])) { const p = g.get(sq); if (p && p.color === c && p.type === t) home++; }
    const k = ['g', 'h', 'c', 'b'].some(f => { const p = g.get(f + rank1(c)); return p && p.type === 'k' && p.color === c; });
    const rooks = []; let between = false;
    for (const f of 'abcdefgh') { const p = g.get(f + rank1(c)); if (p && p.color === c && p.type === 'r') rooks.push(f); else if (p && rooks.length === 1) between = true; }
    return { minors: 4 - home, castled: k, connected: rooks.length === 2 && !between, n: 4 - home + (k ? 1 : 0) };
  }
  // how many moves are still needed to finish the opening (pieces out, king castled, rooks connected)
  function remaining(g, c) {
    const d = dev(g, c); let n = 4 - d.minors;
    const own = (sq, t) => { const p = g.get(sq); return p && p.color === c && (!t || p.type === t); };
    const r = c === 'w' ? ['2', '3', '1'] : ['7', '6', '8'];
    // a bishop at home behind two unmoved pawns needs a pawn move first
    if (own('c' + r[2], 'b') && own('b' + r[0], 'p') && own('d' + r[0], 'p')) n += 1;
    if (own('f' + r[2], 'b') && own('e' + r[0], 'p') && own('g' + r[0], 'p')) n += 1;
    if (!d.castled) n += canCastle(g, c) ? 1 : 3;
    if (!d.connected) {                                   // every piece between the rooks is one more move
      const back = [...'abcdefgh'].map(f => g.get(f + r[2])), at = back.map((p, i) => (p && p.color === c && p.type === 'r' ? i : -1)).filter(i => i >= 0);
      n += at.length === 2 ? Math.max(1, back.slice(at[0] + 1, at[1]).filter(p => p && p.type !== 'k').length) : 2;
    }
    return n;
  }
  const devText = d => `${d.minors} of 4 minor pieces out, ${d.castled ? 'castled' : 'not castled'}, rooks ${d.connected ? 'connected' : 'not connected'}`;
  const canCastle = (g, c) => { const f = g.fen().split(' ')[2]; return c === 'w' ? /[KQ]/.test(f) : /[kq]/.test(f); };
  const flip = g => { const f = g.fen().split(' '); f[1] = opp(f[1]); f[3] = '-'; return new root.Chess(f.join(' ')); };
  const loose = (g, c) => Core.loosePieces(Core.fromChess(g), c).map(x => `${NAME[x.piece.t]} on ${Core.sqName(x.sq)}`);
  const CENTRE = ['d4', 'e4', 'd5', 'e5'];
  const centre = (g, c) => { const a = Core.fromChess(g); return CENTRE.filter(s => { const p = g.get(s); return (p && p.color === c) || Core.attackers(a, Core.sqIdx(s), c).length; }); };
  function doubled(g, c) { let n = 0; for (const f of 'abcdefgh') { let k = 0; for (let r = 1; r <= 8; r++) { const p = g.get(f + r); if (p && p.type === 'p' && p.color === c) k++; } if (k > 1) n += k - 1; } return n; }
  const piecePoints = (g, c) => { let n = 0; for (const p of Core.fromChess(g)) if (p && p.c === c && p.t !== 'p' && p.t !== 'k') n += Core.PTS[p.t]; return n; };

  function phaseOf(g, me) {
    const d = dev(g, me), no = +g.fen().split(' ')[5];
    if (piecePoints(g, opp(me)) <= 10) return { name: 'endgame', why: 'the opponent has 10 points of pieces or fewer' };
    if (no > 20 || (d.minors === 4 && d.castled && d.connected)) return { name: 'middlegame', why: no > 20 ? 'past move 20' : 'development is complete' };
    return { name: 'opening', why: 'development is not finished: ' + devText(d) };
  }

  /* ---------- middlegame: tactics (names and tests from adam-motifs, read only), facts, habits, points ---------- */
  const toMv = m => ({ f: Core.sqIdx(m.from), t: Core.sqIdx(m.to) });
  // the tactics that the side to move can play now (only moves whose piece is not simply lost, or that check)
  function tacticsFor(g, only) {
    const c = g.turn(), a = Core.fromChess(g), out = [];
    for (const m of g.moves({ verbose: true })) {
      if (only && m.san !== only) continue;
      g.move(m); const b = Core.fromChess(g), mate = g.in_checkmate(), check = g.in_check(); g.undo();
      const mv = toMv(m), found = mate ? [{ name: 'checkmate', why: 'no answer' }] : Motifs.tactics(a, b, mv, c);
      if (!found.length) continue;
      const gain = (m.captured ? VAL[m.captured] : 0) - Math.max(0, Core.see(b, mv.t, opp(c)));
      if (mate || gain >= 0 || check) out.push({ san: m.san, names: found.map(x => x.name), why: found[0].why });
    }
    return out;
  }
  const say = list => list.map(x => `${x.san} (${x.names.join(', ')})`).join('; ') || 'none found';

  function facts(g, c) {
    const a = Core.fromChess(g), him = opp(c), files = Core.pawnFiles(a, c), theirs = Core.pawnFiles(a, him);
    const kz = Core.kingZone(a, him), atk = new Set(), def = new Set();
    for (const s of kz) { Core.attackers(a, s, c).forEach(x => a[x].t !== 'p' && a[x].t !== 'k' && atk.add(x)); Core.attackers(a, s, him).forEach(x => a[x].t !== 'p' && a[x].t !== 'k' && def.add(x)); }
    const weak = [], passed = [], hisPassed = [], outposts = [], rooksGood = [];
    let worst = null;
    for (let s = 0; s < 64; s++) {
      const p = a[s]; if (!p) continue; const f = Core.fileOf(s), name = `${NAME[p.t]} ${Core.sqName(s)}`;
      if (p.t === 'p') {
        const owner = p.c === c ? files : theirs;
        if (p.c === him && !(owner[f - 1] || []).length && !(owner[f + 1] || []).length) weak.push(name);
        else if (p.c === him && owner[f].length > 1) weak.push(name);
        if (Core.isPassed(a, s, p.c)) (p.c === c ? passed : hisPassed).push(Core.sqName(s));
        continue;
      }
      if (p.c !== c) continue;
      if ((p.t === 'n' || p.t === 'b') && Core.relRank(s, c) >= 3 && Core.attackers(a, s, c).some(x => a[x].t === 'p') &&
        !Core.attackers(a, s, him).some(x => a[x].t === 'p')) outposts.push(name);
      if (p.t === 'r' && (!files[f].length || Core.relRank(s, c) === 6)) rooksGood.push(name);
      if (p.t !== 'k') { const mob = Core.attacksFrom(a, s).filter(q => !a[q] || a[q].c !== c).length; if (!worst || mob < worst.mob) worst = { name, mob, sq: s }; }
    }
    const k = Core.kingSq(a, c), kr = Core.relRank(k, c), dr = c === 'w' ? 8 : -8;
    const boxed = kr === 0 && [-1, 0, 1].every(df => { const s = k + dr + df; return (k & 7) + df < 0 || (k & 7) + df > 7 || (a[s] && a[s].c === c) || Core.attackers(a, s, him).length; });
    const heavy = a.some(p => p && p.c === him && (p.t === 'r' || p.t === 'q'));
    return { attackers: atk.size, defenders: def.size, weak, passed, hisPassed, outposts, rooksGood, worst, backRank: boxed && heavy,
      mat: material(a, c), centre: Motifs.centreType(a).type, mine: Core.legal(a, c).length };
  }

  /* ---------- endgame: facts, habits (Tactics, Count, Passers, King, Pieces, Move), known positions, points ---------- */
  const rel = (s, c) => Core.relRank(s, c);
  function egFacts(a, c) {
    const him = opp(c), at = (col, t) => { const out = []; for (let s = 0; s < 64; s++) if (a[s] && a[s].c === col && a[s].t === t) out.push(s); return out; };
    const k = Core.kingSq(a, c), hk = Core.kingSq(a, him);
    const passed = at(c, 'p').filter(s => Core.isPassed(a, s, c)), hisPassed = at(him, 'p').filter(s => Core.isPassed(a, s, him));
    const pieces = col => a.filter(p => p && p.c === col && p.t !== 'p' && p.t !== 'k');
    const mine = pieces(c), theirs = pieces(him), pawnEnding = !mine.length && !theirs.length;
    const promo = (s, col) => (col === 'w' ? 56 : 0) + (s & 7);
    // the square rule: can a lone king catch the passer? (sideToMove: whose turn it is in the position)
    const catches = (s, col, king, stm) => Core.dist(king, promo(s, col)) - (stm !== col ? 1 : 0) <= Math.min(5, 7 - rel(s, col));
    const mopUp = !theirs.length && !at(him, 'p').length && mine.some(p => p.t === 'q' || p.t === 'r');
    const opposition = (() => { const df = Math.abs((k & 7) - (hk & 7)), dr = Math.abs((k >> 3) - (hk >> 3)); return (df === 0 && dr === 2) || (dr === 0 && df === 2); })();
    let cut = 0;
    for (const r of at(c, 'r')) {
      const rf = r & 7, rr = r >> 3, kf = hk & 7, kr = hk >> 3, f = k & 7, q = k >> 3;
      if ((rf - kf) * (rf - f) < 0 || (rr - kr) * (rr - q) < 0) cut++;
    }
    const behind = at(c, 'r').some(r => passed.concat(hisPassed).some(p => (r & 7) === (p & 7) && ((passed.includes(p) ? c : him) === 'w' ? (r >> 3) < (p >> 3) : (r >> 3) > (p >> 3))));
    // the box the enemy king lives in, made by my rooks and queen
    let box = 64;
    for (const r of at(c, 'r').concat(at(c, 'q'))) {
      const w = (r & 7) === (hk & 7) ? 8 : (hk & 7) < (r & 7) ? r & 7 : 7 - (r & 7), h = (r >> 3) === (hk >> 3) ? 8 : (hk >> 3) < (r >> 3) ? r >> 3 : 7 - (r >> 3);
      box = Math.min(box, w * h);
    }
    const bishops = col => at(col, 'b').map(s => Core.lightSq(s));
    const oppBishops = mine.length === 1 && theirs.length === 1 && bishops(c).length === 1 && bishops(him).length === 1 && bishops(c)[0] !== bishops(him)[0];
    const wrongBishop = [c, him].some(col => { const ps = at(col, 'p'), bs = at(col, 'b'); return bs.length === 1 && ps.length && pieces(col).length === 1 && ps.every(s => (s & 7) === (ps[0] & 7) && [0, 7].includes(s & 7)) && Core.lightSq(promo(ps[0], col)) !== Core.lightSq(bs[0]); });
    return { c, him, k, hk, passed, hisPassed, pawnEnding, rookEnding: at(c, 'r').length + at(him, 'r').length > 0 && mine.concat(theirs).every(p => p.t === 'r'),
      queenEnding: mine.concat(theirs).some(p => p.t === 'q'), mopUp, opposition, cut, behind, box, oppBishops, wrongBishop, promo, catches,
      mat: material(a, c), myPoints: mine.reduce((n, p) => n + Core.PTS[p.t], 0), hisPoints: theirs.reduce((n, p) => n + Core.PTS[p.t], 0) };
  }
  function known(f) {
    const out = [];
    if (f.mopUp) out.push('basic mate: shrink the box, bring the king, mate on the edge');
    if (f.pawnEnding && (f.passed.length || f.hisPassed.length)) out.push('pawn ending: square rule, key squares and opposition');
    if (f.rookEnding && (f.passed.length || f.hisPassed.length)) out.push('rook ending: rook behind the passer, cut off the king (Lucena and Philidor ideas)');
    if (f.wrongBishop) out.push('wrong rook pawn and bishop: often a draw');
    if (f.oppBishops) out.push('opposite coloured bishops: often a draw');
    return out;
  }

  /* ---------- the course rules that choose the move ----------
   * Every rule lists the takeaway points it comes from. Among the moves that calculation finds safe, the move
   * that follows the rules best is played. Order of weight (course: tactic, king safety, then the rest):
   *   T = 1000, S = 100, P = 10. A rule returns a number: > 0 follows, < 0 breaks, 0 does not apply. */
  const T = 1000, S = 100, P = 10;
  const cd = s => Core.centreDist(s);
  const squares = list => list.map(Core.sqName).join(', ');
  const zoneHits = (a, c) => { const out = new Set(); for (const s of Core.kingZone(a, c)) for (const x of Core.attackers(a, s, opp(c))) if (a[x].t !== 'p' && a[x].t !== 'k') out.add(x); return out.size; };
  const pawnCount = (a, c) => a.filter(p => p && p.c === c && p.t === 'p').length;
  const onColour = (a, c) => { const b = []; a.forEach((p, s) => { if (p && p.c === c && p.t === 'b') b.push(Core.lightSq(s)); }); return b.length === 1 ? a.filter((p, s) => p && p.c === c && p.t === 'p' && Core.lightSq(s) === b[0]).length : 0; };
  const hitsOn = (a, targets, c) => targets.reduce((n, s) => n + Core.attackers(a, s, c).length, 0);
  const weakPawns = (a, col) => { const files = Core.pawnFiles(a, col), out = []; for (let f = 0; f < 8; f++) if (files[f].length && (files[f].length > 1 || (!(files[f - 1] || []).length && !(files[f + 1] || []).length))) out.push(...files[f]); return out; };
  const activity = (a, s) => Core.attacksFrom(a, s).filter(q => !a[q] || a[q].c !== a[s].c).length;
  const guarded = (a, s) => Core.attacksFrom(a, s).length;
  const pawnEnd = x => x.e0.pawnEnding, lowPoints = x => x.e0.hisPoints <= 10;
  const isPiece = t => t && t !== 'p';

  const RULES = [
    // tactic
    { name: 'play the tactic', w: T, ids: 'B14:4,6 M160:2,3,37 M161:7 B15:11', f: x => (x.myTactic ? 1 : 0), note: x => (x.myTactic ? `${x.myTactic.names.join(', ')}: ${x.myTactic.why}` : `tactics available: ${say(x.mineT)}`) },
    { name: 'give them no tactic', w: T, ids: 'B15:9 M184:1,6,7,8,9,10 M186:6 M160:4,5 M161:6,21', f: x => (x.theirT.length ? -Math.min(x.theirT.length, 2) : 1), note: x => `their tactics after this move: ${say(x.theirT)}` },
    { name: 'mate', w: T * 100, ids: 'M160:10', f: x => (x.after.in_checkmate() ? 1 : 0), note: () => 'mate in one' },
    { name: 'stalemate and repetition', w: T * 10, ids: 'B15:17 M186:11,21,25', f: x => ((x.after.in_stalemate() || x.rep) ? (x.mat > 0 ? -1 : x.mat < -150 ? 1 : 0) : 0), note: x => (x.after.in_stalemate() ? 'stalemate' : 'goes back to a position already seen') },
    // king safety and loose pieces
    { name: 'back rank', w: S * 3, ids: 'B14:11 M160:6,7', f: x => (x.f0.backRank && !x.f1.backRank ? 1 : !x.f0.backRank && x.f1.backRank ? -1 : 0), note: x => (x.f1.backRank ? 'my back rank is weak' : 'gives the king a free square') },
    { name: 'nothing left loose', w: S, ids: 'B13:19,31 B14:14 B15:10 M160:1 M161:17,18,19 M186:14', f: x => (x.looseAfter.length ? -x.looseAfter.length : 1), note: x => `loose after the move: ${x.looseAfter.join(', ') || 'none'}` },
    { name: 'castle', w: S * 2, ids: 'B13:13,15,18,27', f: x => (/^O-O/.test(x.m.san) ? 1 : x.m.piece === 'k' && x.phase !== 'endgame' && canCastle(x.g, x.me) ? -1 : 0), note: x => (/^O-O/.test(x.m.san) ? 'the king castles to safety' : 'gives up castling') },
    { name: 'drive their pieces from my king', w: S, ids: 'B14:8', f: x => x.phase === 'endgame' ? 0 : zoneHits(x.a0, x.me) - zoneHits(x.a1, x.me), note: x => `their pieces on my king zone: ${zoneHits(x.a1, x.me)}` },
    { name: 'the pawn above my king', w: S, ids: 'B14:12', f: x => { const sq = Core.relRank(Core.kingSq(x.a0, x.me), x.me) === 0 ? (x.me === 'w' ? [9, 14] : [49, 54]) : [];
        const eyed = a => sq.filter(s => a[s] && a[s].c === x.me && a[s].t === 'p' && Core.attackers(a, s, x.him).some(q => a[q].t === 'q')).length; return eyed(x.a0) - eyed(x.a1); }, note: () => 'their queen no longer looks at the pawn by my king' },
    { name: 'weak squares', w: P, ids: 'B14:13', f: x => { const holes = a => { let n = 0; for (let s = 0; s < 64; s++) if (Core.relRank(s, x.me) <= 3 && !a[s] && !Core.attackers(a, s, x.me).some(q => a[q].t === 'p') && Core.attackers(a, s, x.him).some(q => a[q].t === 'n') && !Core.attackers(a, s, x.me).length) n++; return n; }; return x.phase === 'opening' ? 0 : Math.sign(holes(x.a0) - holes(x.a1)); }, note: () => 'squares their knight can use in my half' },
    // opening
    { name: 'finish the opening as fast as possible', w: T * 3, ids: 'B13:2', f: x => x.phase !== 'opening' ? 0 : remaining(x.g, x.me) - remaining(x.after, x.me), note: x => `${remaining(x.after, x.me)} moves still needed to finish the opening` },
    { name: 'develop', w: P * 6, ids: 'B13:1,3:skip,21,24,26', f: x => x.d1.minors - x.d0.minors, note: x => `${x.d1.minors} of 4 minor pieces out` },
    { name: 'centre', w: P * 3, ids: 'B13:3,4,5,23,25', f: x => x.phase !== 'opening' ? 0 : Math.sign(x.c1.length - x.c0.length) + (x.m.piece === 'p' && CENTRE.includes(x.m.to) ? 1 : 0), note: x => `centre squares held or attacked: ${x.c1.join(', ') || 'none'}` },
    { name: 'knights toward the centre', w: P * 2, ids: 'B13:7,8,9', f: x => x.phase !== 'opening' || x.m.piece !== 'n' ? 0 : /[cf][36]/.test(x.m.to) ? 1 : /^[ah]/.test(x.m.to) ? -1 : 0, note: x => `knight to ${x.m.to}` },
    { name: 'active bishops', w: P, ids: 'B13:10,11,12', f: x => x.phase !== 'opening' || x.m.piece !== 'b' ? 0 : activity(x.a1, Core.sqIdx(x.m.to)) >= 4 ? 1 : -1, note: x => `the bishop on ${x.m.to} sees ${activity(x.a1, Core.sqIdx(x.m.to))} squares` },
    { name: 'same piece twice', w: P * 4, ids: 'B13:22', f: x => x.phase !== 'opening' || !x.again ? 0 : (x.m.captured || x.looseBefore.length > x.looseAfter.length || x.g.in_check()) ? 0 : -1, note: () => 'moves the same piece again without a reason' },
    { name: 'safe queen', w: P * 3, ids: 'B13:28', f: x => x.phase !== 'opening' || x.m.piece !== 'q' ? 0 : x.d0.minors < 3 ? -1 : Core.relRank(Core.sqIdx(x.m.to), x.me) === 1 ? 1 : 0, note: x => (x.d0.minors < 3 ? 'the queen comes out before the pieces' : 'queen to the second rank') },
    { name: 'connect the rooks', w: P * 2, ids: 'B13:14,29', f: x => (x.d1.connected ? 1 : 0) - (x.d0.connected ? 1 : 0), note: x => (x.d1.connected ? 'rooks connected' : 'rooks not connected') },
    { name: 'no doubled pawns', w: P * 2, ids: 'B13:30', f: x => -Math.max(0, doubled(x.after, x.me) - doubled(x.g, x.me)), note: () => 'doubles my pawns' },
    { name: 'capture toward the centre', w: P, ids: 'B13:32 B14:16', f: x => x.m.piece !== 'p' || !x.m.captured ? 0 : Math.abs(x.m.to.charCodeAt(0) - 100.5) < Math.abs(x.m.from.charCodeAt(0) - 100.5) ? 1 : -1, note: x => `pawn takes from ${x.m.from} to ${x.m.to}` },
    { name: 'stop their castling', w: P * 2, ids: 'B13:20,33', f: x => canCastle(x.g, x.him) && !canCastle(x.after, x.him) ? 1 : 0, note: () => 'they cannot castle any more' },
    // middlegame: attack, squares, files, plan
    { name: 'attack with more pieces than they defend', w: P * 2, ids: 'M160:8,9,27,28', f: x => x.phase !== 'middlegame' ? 0 : x.f1.attackers > x.f0.attackers ? 1 : x.f0.attackers > x.f0.defenders && x.f1.attackers < x.f0.attackers ? -1 : 0, note: x => `${x.f1.attackers} attackers, ${x.f1.defenders} defenders at their king` },
    { name: 'keep my attacking pieces', w: P * 2, ids: 'M160:29', f: x => x.phase === 'middlegame' && x.f0.attackers >= 2 && isPiece(x.m.captured) && x.f1.attackers < x.f0.attackers ? -1 : 0, note: () => 'trades an attacking piece' },
    { name: 'outposts and blockade', w: P * 2, ids: 'B14:5,7 M160:18,24,40', f: x => x.f1.outposts.length - x.f0.outposts.length + (/[nb]/.test(x.m.piece) && x.e0.hisPassed.concat(weakPawns(x.a0, x.him)).some(s => Core.sqName(s + (x.him === 'w' ? 8 : -8)) === x.m.to) ? 1 : 0), note: x => `outposts: ${x.f1.outposts.join(', ') || 'none'}` },
    { name: 'rooks on open files and the seventh', w: P * 2, ids: 'B14:2,9 M160:19,35', f: x => x.f1.rooksGood.length - x.f0.rooksGood.length, note: x => `well placed rooks: ${x.f1.rooksGood.join(', ') || 'none'}` },
    { name: 'improve the worst piece', w: P, ids: 'M160:17,36,52 M161:5,10,14 M185:29 M186:13', f: x => x.f0.worst && x.m.from === Core.sqName(x.f0.worst.sq) && activity(x.a1, Core.sqIdx(x.m.to)) > x.f0.worst.mob ? 1 : 0, note: x => (x.f0.worst ? `least active piece: ${x.f0.worst.name}` : 'no piece to improve') },
    { name: 'good bishop', w: P, ids: 'M160:20', f: x => Math.sign(onColour(x.a0, x.me) - onColour(x.a1, x.me)), note: x => `my pawns on the bishop's colour: ${onColour(x.a1, x.me)}` },
    { name: 'attack weak pawns', w: P * 2, ids: 'M160:23,32,34,39 M186:15', f: x => { const w = weakPawns(x.a0, x.him); return w.length ? Math.sign(hitsOn(x.a1, w, x.me) - hitsOn(x.a0, w, x.me)) : 0; }, note: x => `their weak pawns: ${squares(weakPawns(x.a0, x.him)) || 'none'}` },
    { name: 'a pawn never goes back', w: P, ids: 'M160:22 M161:15 M186:16,27,28,30', f: x => x.m.piece !== 'p' || x.m.captured || x.phase === 'opening' || x.e0.passed.includes(Core.sqIdx(x.m.from)) ? 0 : -1, note: () => 'a pawn move with no passed pawn behind it leaves squares unguarded' },
    { name: 'pawn break only when ready', w: P, ids: 'M160:26', f: x => x.phase !== 'middlegame' || x.m.piece !== 'p' ? 0 : Core.attacksFrom(x.a1, Core.sqIdx(x.m.to)).some(s => x.a1[s] && x.a1[s].c === x.him && x.a1[s].t === 'p') ? (x.d0.minors === 4 ? 1 : -1) : 0, note: () => 'a pawn break' },
    { name: 'trade when ahead, not when behind', w: P * 3, ids: 'B14:15 B15:7 M161:12,13,16 M184:14 M186:17,23', f: x => isPiece(x.m.captured) ? (x.mat >= 150 ? 1 : x.mat <= -150 ? -1 : 0) : x.m.captured === 'p' && x.mat <= -150 ? 1 : 0, note: x => `material ${x.mat / 100}` },
    // endgame: passers
    { name: 'push my passed pawn', w: P * 4, ids: 'B15:3,12 M184:18 M186:8 M185:25 M186:20', f: x => x.m.piece === 'p' && Core.isPassed(x.a1, Core.sqIdx(x.m.to), x.me) && !x.theirT.length ? Core.relRank(Core.sqIdx(x.m.to), x.me) / 3 : 0, note: x => `passed pawn to ${x.m.to}` },
    { name: 'make a passed pawn', w: P * 2, ids: 'M184:19 M185:24', f: x => x.phase === 'opening' ? 0 : Math.max(0, x.e1.passed.length - x.e0.passed.length), note: x => `my passed pawns: ${squares(x.e1.passed) || 'none'}` },
    { name: 'the square rule', w: S * 3, ids: 'M185:1 M184:22 M184:16', f: x => pawnEnd(x) && x.m.piece === 'p' && x.e1.passed.includes(Core.sqIdx(x.m.to)) && !x.e1.catches(Core.sqIdx(x.m.to), x.me, x.e1.hk, x.him) ? 1 : 0, note: () => 'their king is outside the square' },
    { name: 'outside passer', w: P, ids: 'M184:20 M185:27', f: x => x.m.piece === 'p' && x.e0.passed.length > 1 && x.e0.passed.includes(Core.sqIdx(x.m.from)) ? Math.abs((x.e0.hk & 7) - (Core.sqIdx(x.m.from) & 7)) / 4 : 0, note: () => 'the pawn furthest from their king' },
    { name: 'stop their passed pawn', w: P * 4, ids: 'B15:13 M184:17 M186:18', f: x => { if (!x.e0.hisPassed.length) return 0; const d = a => x.e0.hisPassed.reduce((n, p) => n + Core.dist(Core.kingSq(a, x.me), x.e0.promo(p, x.him)), 0); const block = x.e0.hisPassed.some(p => Core.sqName(p + (x.him === 'w' ? 8 : -8)) === x.m.to); return (x.phase === 'endgame' ? Math.sign(d(x.a0) - d(x.a1)) : 0) + (block ? 1 : 0); }, note: x => `their passed pawns: ${squares(x.e0.hisPassed) || 'none'}` },
    // endgame: king
    { name: 'activate the king', w: P * 3, ids: 'B15:2 M184:12,13 M186:9,12,19 M185:30', f: x => x.phase === 'endgame' && lowPoints(x) && x.m.piece === 'k' && !x.e0.mopUp ? Math.sign(cd(Core.sqIdx(x.m.from)) - cd(Core.sqIdx(x.m.to))) : 0, note: x => `their pieces: ${x.e0.hisPoints} points` },
    { name: 'king escorts the pawn', w: P * 3, ids: 'B15:5,15 M185:2,3,26', f: x => { if (x.m.piece !== 'k' || x.phase !== 'endgame' || !x.e0.passed.length) return 0; const goal = p => p + (x.me === 'w' ? 16 : -16); const d = k => Math.min(...x.e0.passed.map(p => Core.dist(k, Math.max(0, Math.min(63, goal(p)))))); return Math.sign(d(Core.sqIdx(x.m.from)) - d(Core.sqIdx(x.m.to))); }, note: x => `my passed pawns: ${squares(x.e0.passed) || 'none'}` },
    { name: 'opposition', w: P * 4, ids: 'B15:4 M185:4,5', f: x => pawnEnd(x) && x.m.piece === 'k' && x.e1.opposition ? 1 : 0, note: () => 'takes the opposition' },
    { name: 'keep a spare pawn move', w: P, ids: 'M185:6 M186:29', f: x => pawnEnd(x) && x.m.piece === 'p' && !x.e1.passed.includes(Core.sqIdx(x.m.to)) ? -1 : 0, note: () => 'uses up a waiting move' },
    // endgame: pieces
    { name: 'basic mate: small box, king near, edge', w: S, ids: 'B15:6', f: x => { if (!x.e0.mopUp) return 0; const steps = e => Math.abs((e.k & 7) - (e.hk & 7)) + Math.abs((e.k >> 3) - (e.hk >> 3));   // the king walks up, the box never grows
        return (x.e0.box - x.e1.box) / 3 + (x.e1.box > x.e0.box ? -4 : 0) + (steps(x.e0) - steps(x.e1)) * 1.5 + (x.after.in_checkmate() ? 50 : 0); }, note: x => `their king lives in ${x.e1.box} squares; distance between kings ${Core.dist(x.e1.k, x.e1.hk)}` },
    { name: 'rook behind the passed pawn', w: P * 4, ids: 'B15:16 M185:8,31', f: x => x.e0.mopUp ? 0 : (x.e1.behind ? 1 : 0) - (x.e0.behind ? 1 : 0), note: x => (x.e1.behind ? 'rook behind a passer' : 'rook not behind a passer') },
    { name: 'cut their king off', w: P * 2, ids: 'M185:9', f: x => x.e0.rookEnding && !x.e0.mopUp ? Math.sign(x.e1.cut - x.e0.cut) : 0, note: x => (x.e1.cut ? 'their king is cut off' : 'their king is free') },
    { name: 'active rook', w: P * 2, ids: 'M185:7 M186:22', f: x => x.e0.rookEnding && x.m.piece === 'r' ? Math.sign(activity(x.a1, Core.sqIdx(x.m.to)) - activity(x.a0, Core.sqIdx(x.m.from))) : 0, note: () => 'rook activity' },
    { name: 'queen in the centre', w: P * 2, ids: 'M185:19', f: x => x.phase === 'endgame' && x.m.piece === 'q' && !x.e0.mopUp ? Math.sign(cd(Core.sqIdx(x.m.from)) - cd(Core.sqIdx(x.m.to))) : 0, note: () => 'queen toward the centre' },
    { name: 'hide from checks', w: P * 2, ids: 'M185:20', f: x => x.phase === 'endgame' && x.e0.queenEnding && !x.after.moves().some(s => /[+#]/.test(s)) ? 1 : 0, note: () => 'they have no check' },
    { name: 'knight beside the king against a rook', w: P * 2, ids: 'M185:18', f: x => { const n = x.a1.findIndex(p => p && p.c === x.me && p.t === 'n'); return x.phase === 'endgame' && n >= 0 && x.a1.some(p => p && p.c === x.him && p.t === 'r') && !x.a1.some(p => p && p.c === x.me && p.t === 'r') ? (Core.dist(n, x.e1.k) === 1 ? 1 : -1) : 0; }, note: () => 'knight and king together' },
  ];
  // points that the calculation itself carries out on every move (they cannot tell one move from another)
  const CALC = 'B13:6,16,34 B14:10 B15:14 M160:11,12,13,14,15,16,38,42,44,45,46,55,61,62 M161:11,20,25,26 M184:3,4,21,23,24,25 M185:33,34,35';
  const idSet = spec => { const out = []; for (const part of spec.split(' ')) { const [src, nums] = part.split(':'); for (const n of nums.split(',')) if (n !== 'skip' && n !== '3' + ':skip') out.push(`${src}:${n}`); } return out; };
  const RULE_OF = new Map(); for (const r of RULES) for (const id of idSet(r.ids.replace(',3:skip', ''))) RULE_OF.set(id, r);
  const CALC_IDS = new Set(idSet(CALC));

  const score = x => { let total = 0; const got = new Map(); for (const r of RULES) { const v = r.f(x); // in the opening a named pattern that wins nothing must not delay development (real wins and losses show in the calculation)
      const w = x.phase === 'opening' && (r.name === 'play the tactic' || r.name === 'give them no tactic') ? r.w / 10 : r.w;
      if (v) { got.set(r, v); total += v * w; } } return { total, got }; };
  function report(x, got) {
    const n = {};
    return root.Adam2Points[x.phase].map(p => {
      const src = p.src.split(' ')[0]; n[src] = (n[src] || 0) + 1; const id = `${src}:${n[src]}`, r = RULE_OF.get(id);
      if (CALC_IDS.has(id)) return { ...p, id, status: 'done by calculation', note: `every legal move calculated ${x.depth} half-moves and all captures` };
      if (!r) return { ...p, id, status: 'not a move test', note: 'a heading, advice or something the board cannot show' };
      const v = got.get(r) || 0;
      return { ...p, id, status: v > 0 ? 'followed' : v < 0 ? 'broken' : 'does not apply', note: `${r.name}${v ? ': ' + r.note(x) : ''}` };
    });
  }

  /* ---------- the move ---------- */
  function think(fen, o = {}) {
    const t0 = Date.now();
    let g = new root.Chess(); const hist = [];
    for (const u of o.moves || []) { const mv = g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); if (!mv) break; hist.push(mv); }
    if (g.fen().split(' ').slice(0, 2).join(' ') !== fen.split(' ').slice(0, 2).join(' ')) { g = new root.Chess(fen); hist.length = 0; }
    const me = g.turn(), him = opp(me), a0 = Core.fromChess(g), mat = material(a0, me);
    const legal = g.moves({ verbose: true });
    if (!legal.length) return { bestmove: null, reasons: ['There is no legal move.'], loop: [], phase: { name: '', why: '' }, verdict: '', mode: '' };
    const phase = phaseOf(g, me), prev = hist[hist.length - 1];

    // 1. calculate every legal move (deeper when few pieces are left)
    const men = a0.filter(Boolean).length, depth = men <= 5 ? 5 : men <= 9 ? 4 : DEPTH;
    const seen = new Set((o.fens || []).map(f => f.split(' ').slice(0, 2).join(' ')));
    { const r = new root.Chess(); for (const x of hist) { seen.add(r.fen().split(' ').slice(0, 2).join(' ')); r.move(x); } }
    const all = legal.map(m => {
      g.move(m);
      const v = g.in_checkmate() ? MATE * 2 : g.in_draw() || g.in_stalemate() || g.in_threefold_repetition() ? 0 : -search(Core.fromChess(g), him, depth, -Infinity, Infinity);
      const rep = seen.has(g.fen().split(' ').slice(0, 2).join(' '));
      g.undo();
      return { m, rep, v: rep && Math.abs(v) < MATE && v > mat ? mat : v };
    });
    all.sort((x, y) => y.v - x.v);
    const best = all[0].v, safe = all.filter(x => x.v >= best - 40);
    // every safe move is judged by the course rules
    const d0 = dev(g, me), dh = dev(g, him), f0 = facts(g, me), e0 = egFacts(a0, me), c0 = centre(g, me), looseBefore = loose(g, me);
    const mineT = tacticsFor(g), theirsNow = g.in_check() ? [] : tacticsFor(flip(g));
    const judged = new Map();
    const judge = x => {
      if (judged.has(x.m.san)) return judged.get(x.m.san);
      g.move(x.m); const after = new root.Chess(g.fen()); g.undo();
      const a1 = Core.fromChess(after);
      const theirT = after.game_over() ? [] : tacticsFor(after), myTactic = mineT.find(t => t.san === x.m.san);
      const ctx = { g, after, m: x.m, me, him, phase: phase.name, a0, a1, f0, f1: facts(after, me), e0, e1: egFacts(a1, me), d0, d1: dev(after, me), c0, c1: centre(after, me),
        looseBefore, looseAfter: loose(after, me), mineT, theirT, myTactic, mat, rep: x.rep, again: hist.some(h => h.color === me && h.to === x.m.from), depth };
      const out = { ctx, ...score(ctx) }; judged.set(x.m.san, out); return out;
    };
    safe.forEach(judge);
    const rulesPick = safe.slice().sort((x, y) => judge(y).total - judge(x).total || y.v - x.v)[0];
    // a pawn takes a piece and the exchange ends in our favour (all phases)
    const pawnTake = safe.filter(x => {
      if (x.m.piece !== 'p' || !x.m.captured || x.m.captured === 'p') return false;
      g.move(x.m); const back = Core.see(Core.fromChess(g), Core.sqIdx(x.m.to), him); g.undo();
      return VAL[x.m.captured] - Math.max(0, back) >= 150;
    }).sort((x, y) => VAL[y.m.captured] - VAL[x.m.captured] || y.v - x.v)[0];

    // 2. a free piece is taken
    const free = all.filter(x => x.m.captured && x.m.captured !== 'p' && x.v >= best - 40 && x.v - mat >= 250)[0];

    // 3. the course line
    const here = lines().get(key(g)) || [], chosen = o.opening && root.Adam2Book[o.opening];
    const mine = here.filter(e => e.id === o.opening);
    const rest = here.filter(e => e.id !== o.opening).sort((x, y) => (x.id[0] === 'O' ? 0 : 1) - (y.id[0] === 'O' ? 0 : 1));
    let pick, mode, pickWhy = [], lineWhy = [];
    const inSafe = e => safe.find(x => x.m.san === e.san);
    const book = mine.find(inSafe) || rest.find(inSafe);
    const bad = (mine.length ? mine : rest)[0];
    if (chosen) lineWhy.push(mine.length ? `The position is in the ${chosen.name} lines.` : `The position is not in the ${chosen.name} lines.`);
    if (pawnTake) {
      pick = pawnTake; mode = 'pawn takes piece';
      pickWhy.push(`Pawn takes piece: ${pawnTake.m.san} wins a ${NAME[pawnTake.m.captured]} for at most a pawn, so the exchange ends in my favour.`);
    } else if (free) {
      pick = free; mode = 'free piece';
      pickWhy.push(`Free piece: ${free.m.san} takes the ${NAME[free.m.captured]} and the calculation shows no mate, loss or trap afterwards.`);
    } else if (book) {
      const e = book, entry = inSafe(e), develops = x => x.m.piece === 'p' ? CENTRE.includes(x.m.to) : /^O-O/.test(x.m.san) || judge(x).ctx.d1.minors > d0.minors;
      // fastest development comes first; the first three moves of a chosen opening give it its name and are kept
      const speed = x => remaining(g, me) - remaining(judge(x).ctx.after, me);
      const own = hist.filter(h => h.color === me).length;
      const slower = phase.name === 'opening' && !entry.m.captured && !(e.id === o.opening && own < 3) && speed(entry) < speed(rulesPick);
      if (slower) {
        pick = rulesPick; mode = 'development first';
        pickWhy.push(`The course line says ${e.san}, but ${rulesPick.m.san} finishes my development faster (development ${d0.n} v ${dh.n}), so it comes first.`);
      } else {
        pick = entry; const src = root.Adam2Book[e.id];
        mode = e.id === o.opening ? 'opening line' : 'course line';
        pickWhy.push(`${e.san} is the course line of ${src.name}: ${src.lines[e.n].map((s, i) => (i % 2 ? '' : i / 2 + 1 + '.') + s).join(' ')}.`);
        if (chosen && e.id !== o.opening) pickWhy.push(mine.length ? `The ${chosen.name} move was not safe here.` : `The ${chosen.name} cannot be played from this position, so I use this line.`);
      }
    } else {
      pick = rulesPick; mode = 'takeaway rules';
      if (bad) pickWhy.push(`The course line says ${bad.san}, but calculation shows it loses material here, so I leave the line.`);
      else pickWhy.push('No course line covers this position, so I follow the takeaway rules.');
    }
    const m = pick.m;

    // 4. tell everything
    const chosenJ = judge(pick), ctx = chosenJ.ctx, after = ctx.after, looseAfter = ctx.looseAfter, d1 = ctx.d1, again = ctx.again;
    const happening = [];
    if (prev) {
      happening.push(`Opponent played ${prev.san}: ${NAME[prev.piece]} from ${prev.from} to ${prev.to}${prev.captured ? `, taking a ${NAME[prev.captured]}` : ''}.`);
      const a = Core.fromChess(g), hits = Core.attacksFrom(a, Core.sqIdx(prev.to)).filter(s => a[s] && a[s].c === me).map(s => `${NAME[a[s].t]} on ${Core.sqName(s)}`);
      happening.push(hits.length ? `That piece now attacks: ${hits.join(', ')}.` : 'That piece attacks nothing of mine directly.');
    } else happening.push('The game is starting.');
    if (g.in_check()) happening.push('I am in check and must answer it.');
    if (!g.in_check()) {
      const th = flip(g).moves({ verbose: true }), mates = th.filter(x => /#$/.test(x.san)).map(x => x.san);
      if (mates.length) happening.push(`Their threat: mate with ${mates.join(' or ')}.`);
    }
    happening.push(`My pieces attacked or loose: ${looseBefore.join(', ') || 'none'}.`);
    happening.push(`Their pieces attacked or loose: ${loose(g, him).join(', ') || 'none'}.`);
    happening.push(`Development: me ${devText(d0)}; opponent ${devText(dh)}.`);

    const did = [...pickWhy];
    const lines_ = [...chosenJ.got].sort((x, y) => y[0].w - x[0].w);
    const yes = lines_.filter(([, v]) => v > 0).map(([r]) => `${r.name} (${r.note(ctx)})`), no = lines_.filter(([, v]) => v < 0).map(([r]) => `${r.name} (${r.note(ctx)})`);
    if (yes.length) did.push(`Course rules this move follows: ${yes.join('; ')}.`);
    if (no.length) did.push(`Course rules it has to break: ${no.join('; ')}.`);
    if (again) did.push('This piece has moved before. It stays where it is useful, or comes back when the calculation says it is not safe there.');
    did.push(`After ${m.san}: ${looseAfter.length ? 'still loose: ' + looseAfter.join(', ') : 'nothing of mine hangs'}.`);
    const cp = x => (x.v >= MATE ? 'mates' : x.v <= -MATE ? 'gets mated' : x.v - mat === 0 ? 'keeps the material' : `${x.v - mat > 0 ? 'wins' : 'loses'} ${Math.abs(x.v - mat) / 100} points`);
    const moves = all.map(x => `${x.m.san}: ${cp(x)}${x === pick ? ' (chosen)' : x.v < best - 40 ? ' (rejected: unsafe)' : ` (safe; rule score ${Math.round(judge(x).total)}${[...judge(x).got].filter(([, v]) => v > 0).map(([r]) => r.name).length ? ': ' + [...judge(x).got].filter(([, v]) => v > 0).map(([r]) => r.name).join(', ') : ''})`}`);

    const points = report(ctx, chosenJ.got); let steps;
    if (phase.name === 'endgame') did.push(`Known position: ${known(e0).join('; ') || 'none recognised'}.`);
    if (phase.name !== 'opening') did.push(`Structure: ${Motifs.structures(ctx.a1).map(z => z.name).join(', ') || 'no named structure'}.`);
    const count = s => points.filter(p => p.status === s).length;
    steps = [
      { name: 'What was happening', lessons: [], found: happening },
      { name: 'What I did and why', lessons: [], found: did },
      { name: `Takeaway points (${points.length}): ${count('followed')} followed, ${count('broken')} broken, ${count('does not apply')} do not apply here, ${count('done by calculation')} done by calculation, ${count('not a move test')} not a move test`, lessons: [], found: points.map((p, i) => `${i + 1}. [${p.status.toUpperCase()}] ${p.text} (${p.src}) - ${p.note}`) },
      { name: `All ${all.length} legal moves`, lessons: [], found: moves },
    ];
    const op = root.Adam2Book[o.opening] || (book && root.Adam2Book[book.id]);
    if (op && op.take && phase.name === 'opening') steps.splice(2, 0, { name: `Opening takeaway: ${op.name}`, lessons: [], found: op.take.split('\n') });

    const bal = pick.v - 0;
    const verdict = bal >= MATE ? 'winning' : bal >= 250 ? 'winning' : bal >= 100 ? 'better' : bal > -100 ? 'equal' : bal > -250 ? 'worse' : 'losing';
    const reasons = [...happening.slice(0, 2), ...did];
    return { bestmove: uciOf(m), san: m.san, phase, verdict, mode: (lineWhy.length ? lineWhy[0] + ' ' : '') + mode, reasons, loop: steps, points, ms: Date.now() - t0 };
  }

  const Adam2 = { think, dev };
  if (node) module.exports = Adam2; else root.Adam2 = Adam2;
})(typeof self !== 'undefined' ? self : global);
