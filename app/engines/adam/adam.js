/* Adam: a purely rule-based chess engine and coach, built on HOW_TO_PLAY_A_GAME.md.
 *
 * Every move runs the move loop of section 1 of the guide, in order:
 *   1 What did his move do?  2 Loose pieces of both sides.  3 Targets.
 *   4 Candidates: checks, captures, threats, then safe moves.  5 Spices.
 *   6 Calculate to a quiet position and judge it in one word.  7 His checks, captures and threats against my move.
 *   8 Play.
 * Then it finds the room (phase) by condition, not by move number, and runs every rule of that room
 * (adam-rules.js) on every candidate. When rules collide, the guide's order decides (section 8, U230):
 * tactics, then king safety, then the initiative, then the endgame verdict, then the static rules.
 *
 *   Adam.think(fen, {moves:[uci from the start], startFen, fens:[earlier fens], level:1-3})
 *     -> {bestmove, san, phase, verdict, mode, loop:[8 steps], rules:[...], candidates:[...], ms}
 *   Adam.explainMove(fen, uci, opts)   -> how Adam judges one move (for the coach)
 *   Adam.review(moves, {startFen, color, level}) -> after the game: the step of the loop that was skipped
 */
(function (root) {
  'use strict';
  const isNode = typeof module !== 'undefined' && module.exports;
  const C = root.AdamCore || (isNode ? require('./adam-core.js') : null);
  const RULES = root.AdamRules || (isNode ? require('./adam-rules.js') : null);
  const ChessLib = () => root.Chess || (isNode ? global.Chess : null);
  const { VAL, MATE, NAME, opp, sqName, sqIdx, fileOf, rankOf, relRank, dist, centreDist, lightSq, fromChess, kingSq, attacksFrom,
    attackers, inCheck, pinned, see, loosePieces, bestCapture, make, legal, gen, pieceSum, pawnFiles, isPassed, undeveloped,
    castledLike, kingZone, context, judge, word, drawish } = C;
  const H = RULES.helpers;
  const INF = 1e9;

  /* ---------- calculation (step 6): to a quiet position, then judge ---------- */
  const mvv = m => (m.cap ? VAL[m.cap] * 10 : 0) + (m.promo ? 800 : 0);
  function mateInOne(a, c) {                       // U059/U122: a mate in one for colour c, if there is one
    for (const m of legal(a, c)) { const b = make(a, m); if (inCheck(b, opp(c)) && !legal(b, opp(c)).length) return m; }
    return null;
  }
  // pv (only when the trace is asked for): filled with the line the calculation expects from here
  function quiet(a, c, alpha, beta, depth, checks, ply, N, pv) {
    N.n++;
    if (inCheck(a, c)) {                                       // a check must be answered: every reply is looked at
      const ms = legal(a, c);
      if (!ms.length) return -MATE + ply;
      if (depth <= 0 || N.n > N.max) return judge(a, c, c);
      ms.sort((x, y) => mvv(y) - mvv(x));
      let best = -INF;
      for (const m of ms) {
        const cp = pv ? [] : null;
        const v = -quiet(make(a, m), opp(c), -beta, -Math.max(alpha, best), depth - 1, checks, ply + 1, N, cp);
        if (v > best) { best = v; if (pv) { pv.length = 0; pv.push(m, ...cp); } }
        if (best >= beta) break;
      }
      return best;
    }
    const stand = judge(a, c, c);
    if (depth <= 0 || N.n > N.max) return stand + Math.round(0.9 * bestCapture(a, c).gain);
    if (stand >= beta) return stand;
    if (stand > alpha) alpha = stand;
    const pins = pinned(a, opp(c));
    let ms = legal(a, c, true).filter(m => m.promo || VAL[m.cap] >= VAL[a[m.f].t] || see(a, m.t, c, pins) >= 0);
    if (checks > 0) for (const m of legal(a, c)) if (!m.cap && !m.promo && inCheck(make(a, m), opp(c))) ms.push(m);
    ms.sort((x, y) => mvv(y) - mvv(x));
    for (const m of ms) {
      const cp = pv ? [] : null;
      const v = -quiet(make(a, m), opp(c), -beta, -alpha, depth - 1, checks - 1, ply + 1, N, cp);
      if (v > alpha) { alpha = v; if (pv) { pv.length = 0; pv.push(m, ...cp); } if (alpha >= beta) break; }
    }
    return alpha;
  }
  // U131/U024: after my move, list ALL his answers and assume the best one
  // with T (the trace): every reply he has, what each one gave, the expected line, and where the list was cut short
  function replyValue(b, me, floor, depth, checks, N, T) {
    const o = opp(me), rs = legal(b, o);
    if (!rs.length) return { v: inCheck(b, o) ? MATE - 1 : 0, reply: null, mate: inCheck(b, o), stalemate: !inCheck(b, o) };
    rs.sort((x, y) => mvv(y) - mvv(x));
    let worst = INF, reply = null, line = [];
    if (T) { T.replies = []; T.total = rs.length; }
    for (let i = 0; i < rs.length; i++) {
      const r = rs[i], n0 = N.n, cp = T ? [] : null;
      const v = quiet(make(b, r), me, floor, worst, depth, checks, 2, N, cp);
      if (T) T.replies.push({ m: r, v, bound: v >= worst, better: v < worst, nodes: N.n - n0, line: cp });
      if (v < worst) { worst = v; reply = r; if (T) line = cp; }
      if (worst <= floor) { if (T) T.cut = { after: i + 1, left: rs.length - i - 1 }; break; }
    }
    if (T) T.line = reply ? [reply, ...line] : [];
    return { v: worst, reply };
  }

  /* ---------- helpers for the loop ---------- */
  const keyOf = fen => fen.split(' ').slice(0, 4).join(' ');
  const toMove = (m, a) => {                                   // chess.js verbose move -> Adam move on the array
    const f = sqIdx(m.from), t = sqIdx(m.to), x = { f, t, cap: m.captured || null, promo: m.promotion || null };
    if (m.flags.includes('e')) x.ep = t + (m.color === 'w' ? -8 : 8);
    if (m.flags.includes('k')) x.rook = m.color === 'w' ? [7, 5] : [63, 61];
    if (m.flags.includes('q')) x.rook = m.color === 'w' ? [0, 3] : [56, 59];
    void a; return x;
  };
  const pawnFlaws = (a, c) => {                               // isolated + doubled + backward pawns of colour c
    const files = pawnFiles(a, c); let n = 0;
    for (let f = 0; f < 8; f++) {
      const ps = files[f]; if (!ps.length) continue;
      if (ps.length > 1) n += ps.length - 1;
      if ((f === 0 || !files[f - 1].length) && (f === 7 || !files[f + 1].length)) n += ps.length;
    }
    return n;
  };
  const weakPawnSet = (a, c) => {
    const files = pawnFiles(a, c), out = new Set(); const wings = new Set();
    for (let f = 0; f < 8; f++) for (const s of files[f]) {
      const iso = (f === 0 || !files[f - 1].length) && (f === 7 || !files[f + 1].length);
      if (iso || files[f].length > 1) { out.add(s); wings.add(f < 3 ? 'q' : f > 4 ? 'k' : 'c'); }
    }
    return { set: out, wings: wings.size };
  };
  const totalMob = (a, c) => { let n = 0; for (let s = 0; s < 64; s++) if (a[s] && a[s].c === c && a[s].t !== 'p' && a[s].t !== 'k') n += H.mobility(a, s); return n; };
  const passersOf = (a, c) => { const out = []; for (let s = 0; s < 64; s++) if (a[s] && a[s].c === c && a[s].t === 'p' && isPassed(a, s, c)) out.push(s); return out; };
  const nearestPawnDist = (a, k) => { let d = 9; for (let s = 0; s < 64; s++) if (a[s] && a[s].t === 'p') d = Math.min(d, dist(k, s)); return d; };
  const material = (a, c) => { let n = 0; for (const p of a) if (p) n += (p.c === c ? 1 : -1) * VAL[p.t]; return n; };
  const space = (a, c) => { let n = 0; for (let s = 0; s < 64; s++) { const p = a[s]; if (p && p.c === c && p.t === 'p') for (const t of attacksFrom(a, s)) if (relRank(t, c) >= 4) n++; } return n; };
  function inSquare(a, kingS, pawnS, pc, stmIsKingSide) {      // U208: is the king inside the square of the pawn?
    const rr = relRank(pawnS, pc), prom = pc === 'w' ? 56 + fileOf(pawnS) : fileOf(pawnS);
    const toGo = 7 - rr - (rr === 1 ? 1 : 0);
    return dist(kingS, prom) - (stmIsKingSide ? 1 : 0) <= toGo;
  }
  function phaseOf(a, me, castling) {                          // rooms change by condition, not by move number (U228)
    const ctx = context(a, me);
    const undev = undeveloped(a, me), conn = C.rooksConnected(a, me), safe = castledLike(a, me) || !castling.includes(me === 'w' ? 'K' : 'k') && !castling.includes(me === 'w' ? 'Q' : 'q') && relRank(kingSq(a, me), me) === 0 && fileOf(kingSq(a, me)) !== 4;
    // the tests in the order Adam asks them, with what each found (shown by Learn while playing)
    const tests = [
      { q: 'Does he have 10 points or less in pieces? (the 10-point rule, U206)', a: `${ctx.pts[opp(me)]} points`, yes: ctx.pts[opp(me)] <= 10 },
      { q: 'Do both sides have 13 points or less in pieces?', a: `me ${ctx.pts[me]}, him ${ctx.pts[opp(me)]}`, yes: ctx.pts.w <= 13 && ctx.pts.b <= 13 },
      { q: 'Are all my minor pieces developed?', a: undev ? `${undev} still at home` : 'yes', yes: !undev },
      { q: 'Is my king safe (castled or tucked away)?', a: safe ? 'yes' : 'no', yes: safe },
      { q: 'Are my rooks connected?', a: conn ? 'yes' : 'no', yes: conn },
    ];
    const detail = { pts: ctx.pts, undev, safe, conn, tests };
    if (ctx.pts[opp(me)] <= 10 || (ctx.pts.w <= 13 && ctx.pts.b <= 13))
      return { name: 'endgame', why: ctx.pts[opp(me)] <= 10 ? `he has ${ctx.pts[opp(me)]} points in pieces (10 or less: the 10-point rule)` : 'little material left on both sides', detail };
    if (undev > 0 || !safe || !conn) {
      const left = [undev ? `${undev} minor piece${undev > 1 ? 's' : ''} at home` : '', safe ? '' : 'king not yet safe', conn ? '' : 'rooks not connected'].filter(Boolean).join(', ');
      return { name: 'opening', why: `room one is not finished: ${left}`, detail };
    }
    return { name: 'middlegame', why: 'pieces developed, king safe and rooks connected', detail };
  }

  /* ---------- the move loop ---------- */
  const LEVELS = { 1: { depth: 0, checks: 0, nodes: 20000 }, 2: { depth: 2, checks: 0, nodes: 60000 }, 3: { depth: 4, checks: 1, nodes: 150000 }, 4: { depth: 6, checks: 2, nodes: 400000 } };

  function think(fen, opts = {}) {
    const t0 = Date.now(), Chess = ChessLib();
    const ch = new Chess(fen), me = ch.turn(), o = opp(me);
    const lv = LEVELS[opts.level || 3] || LEVELS[3];
    const roots = ch.moves({ verbose: true });
    if (!roots.length) return { bestmove: null, san: null, why: ch.in_checkmate() ? 'checkmate' : 'stalemate' };
    const a = fromChess(ch), castling = fen.split(' ')[2] || '-', fullmove = +(fen.split(' ')[5] || 1);
    const N = { n: 0, max: lv.nodes * 40 };
    const loop = [];

    // history: earlier positions (repetition) and the game's moves (step 1 and "same piece twice")
    const seen = new Map();
    (opts.fens || []).forEach(f => { const k = keyOf(f); seen.set(k, (seen.get(k) || 0) + 1); });
    const moves = opts.moves || [];
    let prev = null, last = null;
    if (moves.length) {
      try {
        const c2 = new Chess(opts.startFen || undefined);
        for (let i = 0; i < moves.length - 1; i++) { const u = moves[i]; c2.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); }
        if (keyOf(c2.fen()) !== keyOf(fen)) {
          const u = moves[moves.length - 1];
          prev = fromChess(c2);
          const m = c2.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
          if (m && keyOf(c2.fen()) === keyOf(fen)) last = { f: sqIdx(m.from), t: sqIdx(m.to), san: m.san, piece: m.piece, captured: m.captured }; else prev = null;
        }
        if (!opts.fens) { const c3 = new Chess(opts.startFen || undefined); seen.set(keyOf(c3.fen()), 1); for (const u of moves.slice(0, -1)) { c3.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); const k = keyOf(c3.fen()); seen.set(k, (seen.get(k) || 0) + 1); } }
      } catch (e) { prev = null; last = null; }
    }
    const myPrevMoves = moves.filter((_, i) => (moves.length - 1 - i) % 2 === 1);

    /* STEP 1: what did his move do? (U024, U125) */
    // marks: what each step looks at, for the board (sq: [square, kind], ar: [from, to, kind])
    const mk = () => ({ sq: [], ar: [] }), S = sqName;
    const s1 = { step: 1, name: 'What did his move do?', lessons: ['U024', 'U125', 'U182'], found: [], marks: mk() };
    const lastWeak = new Set();
    let hisThreatNow = bestCapture(a, o), hisMate = mateInOne(a, o);
    if (last && prev) {
      const nowHits = attacksFrom(a, last.t).filter(t => a[t] && a[t].c === me);
      s1.marks.ar.push([S(last.f), S(last.t), 'his']);
      nowHits.forEach(t => s1.marks.ar.push([S(last.t), S(t), 'threat']));
      if (nowHits.length) s1.found.push(`his ${NAME[last.piece]} on ${sqName(last.t)} now attacks ${nowHits.map(t => NAME[a[t].t] + ' ' + sqName(t)).join(', ')}`);
      const before = attacksFrom(prev, last.f).filter(t => prev[t] && prev[t].c === o);
      const after = new Set(attacksFrom(a, last.t));
      for (const t of before) if (!after.has(t) && a[t] && a[t].c === o) { lastWeak.add(t); }
      lastWeak.forEach(t => s1.marks.sq.push([S(t), 'weak']));
      if (lastWeak.size) s1.found.push(`weakness of the last move: it stopped defending ${[...lastWeak].map(t => NAME[a[t].t] + ' ' + sqName(t)).join(', ')}`);
      const disc = [];
      for (let s = 0; s < 64; s++) if (a[s] && a[s].c === me) {
        const now = attackers(a, s, o).filter(x => x !== last.t), was = attackers(prev, s, o);
        if (now.some(x => !was.includes(x))) disc.push(s);
      }
      disc.forEach(t => s1.marks.sq.push([S(t), 'danger']));
      if (disc.length) s1.found.push(`it opened a line onto my ${disc.map(t => NAME[a[t].t] + ' ' + sqName(t)).join(', ')}`);
      if (last.captured) s1.found.push(`it captured my ${NAME[last.captured]}`);
    } else s1.found.push(moves.length ? 'no earlier position given' : 'first move of the game (or a position without history)');
    if (hisMate) s1.marks.ar.push([S(hisMate.f), S(hisMate.t), 'threat']);
    else if (hisThreatNow.gain >= 100) s1.marks.sq.push([S(hisThreatNow.sq), 'danger']);
    if (hisMate) s1.found.push(`THREAT: he has a mate in one (${sqName(hisMate.f)}-${sqName(hisMate.t)})`);
    else if (hisThreatNow.gain >= 100) s1.found.push(`THREAT: he can win about ${(hisThreatNow.gain / 100).toFixed(1)} pawns on ${sqName(hisThreatNow.sq)}`);
    // intruders in my camp (U182)
    const intruders = []; for (let s = 0; s < 64; s++) if (a[s] && a[s].c === o && a[s].t !== 'p' && a[s].t !== 'k' && relRank(s, me) <= 3 && relRank(s, me) >= 2) intruders.push(s);
    intruders.forEach(t => s1.marks.sq.push([S(t), 'intruder']));
    if (intruders.length) s1.found.push(`intruder in my camp: ${intruders.map(t => NAME[a[t].t] + ' ' + sqName(t)).join(', ')}`);
    loop.push(s1);

    /* STEP 2: loose pieces of both sides (U023, U022, U032) */
    const looseMe = loosePieces(a, me), looseHim = loosePieces(a, o);
    const desc = L => L.map(x => `${NAME[x.piece.t]} ${sqName(x.sq)} (${x.attackers} att / ${x.defenders} def${x.loss ? `, loses ${(x.loss / 100).toFixed(1)}` : ''})`).join(', ');
    const m2 = mk(); looseMe.forEach(x => m2.sq.push([S(x.sq), 'danger'])); looseHim.forEach(x => m2.sq.push([S(x.sq), 'target']));
    loop.push({ step: 2, name: 'Loose pieces, both sides (real defenders only)', lessons: ['U023', 'U022', 'U032', 'U019'], marks: m2,
      looseMe: looseMe.map(x => ({ sq: S(x.sq), piece: x.piece.t, attackers: x.attackers, defenders: x.defenders, loss: x.loss })),
      looseHim: looseHim.map(x => ({ sq: S(x.sq), piece: x.piece.t, attackers: x.attackers, defenders: x.defenders, loss: x.loss })),
      found: [`material: ${(material(a, me) / 100).toFixed(1)} for me`, looseMe.length ? `mine: ${desc(looseMe)}` : 'mine: none', looseHim.length ? `his: ${desc(looseHim)}` : 'his: none'] });

    /* STEP 3: targets before moves (U130, U026, U229) */
    const s3 = { step: 3, name: 'Targets: his king, his pieces, my resources', lessons: ['U130', 'U026', 'U229', 'U129'], found: [], marks: mk() };
    const hk = kingSq(a, o), hisPins = pinned(a, o);
    const zoneHits = kingZone(a, o).reduce((n, z) => n + attackers(a, z, me).length, 0);
    const zoneDef = kingZone(a, o).reduce((n, z) => n + attackers(a, z, o).length, 0);
    const myZoneHitsByHim = kingZone(a, me).reduce((n, z) => n + attackers(a, z, o).length, 0);
    kingZone(a, o).forEach(z => s3.marks.sq.push([S(z), 'zone']));
    looseHim.forEach(x => s3.marks.sq.push([S(x.sq), 'target']));
    if (looseHim.length) s3.found.push(`his loose pieces: ${looseHim.map(x => NAME[x.piece.t] + ' ' + sqName(x.sq)).join(', ')}`);
    for (let s = 0; s < 64; s++) if (a[s] && a[s].c === o && a[s].t !== 'k') { const at = attackers(a, s, me).length, df = attackers(a, s, o, hisPins).length; if (at && at === df) { s3.marks.sq.push([S(s), 'target']); s3.found.push(`${NAME[a[s].t]} ${sqName(s)}: attackers equal defenders`); } }
    hisPins.forEach(t => s3.marks.sq.push([S(t), 'pin']));
    if (hisPins.size) s3.found.push(`his pinned pieces: ${[...hisPins].map(t => NAME[a[t].t] + ' ' + sqName(t)).join(', ')}`);
    s3.found.push(`his king ${sqName(hk)}: my pieces hit its zone ${zoneHits} times, he defends it ${zoneDef} times`);
    const hisWeak = weakPawnSet(a, o);
    hisWeak.set.forEach(t => s3.marks.sq.push([S(t), 'weak']));
    if (hisWeak.set.size) s3.found.push(`his weak pawns: ${[...hisWeak.set].map(sqName).join(', ')}`);
    loop.push(s3);

    /* PHASE: which room am I in? */
    const phase = phaseOf(a, me, castling);
    const ctxA = context(a, me);
    const judgeNow = judge(a, me, me);
    const mat = material(a, me);

    /* STEP 4 + 6 + 7: every legal move is a candidate in the fixed order; each one is calculated and verified */
    const keyMoment = [];
    const myCaps = roots.filter(m => m.captured).length;
    if (myCaps >= 2) keyMoment.push('several captures exist');
    if (hisThreatNow.gain >= 100 || hisMate) keyMoment.push('a threat exists against me');
    if (hisPins.size || pinned(a, me).size) keyMoment.push('a piece is pinned (aligned)');
    if (last && (last.captured || last.piece === 'p')) keyMoment.push('the position just changed');
    const extra = keyMoment.length && lv.depth ? 2 : 0;           // U136/U118: a key moment deserves more calculation

    const myThreatBefore = bestCapture(a, me).gain;
    const cands = [];
    for (const m of roots) {
      const x = toMove(m, a), b = make(a, x);
      const check = m.san.includes('+') || m.san.includes('#');
      let kind = check ? 'check' : m.captured ? 'capture' : null;
      let threat = false, mateThreat = false;
      if (!kind) {
        const g = bestCapture(b, me).gain;
        mateThreat = !!mateInOne(b, me);
        threat = mateThreat || g > myThreatBefore + 50;
        kind = threat ? 'threat' : 'safe';
      }
      cands.push({ m, x, b, check, kind, threat, mateThreat });
    }
    const ORDER = { check: 0, capture: 1, threat: 2, safe: 3 };
    cands.sort((p, q) => ORDER[p.kind] - ORDER[q.kind] || mvv(q.x) - mvv(p.x));
    cands.forEach((c, i) => { c.order = i; });
    loop.push({ step: 4, name: 'Candidates: checks, then captures, then threats, then safe moves', lessons: ['U122', 'U123', 'U025'],
      marks: { sq: [], ar: cands.filter(c => c.kind !== 'safe').map(c => [c.m.from, c.m.to, c.kind]) },
      found: ['check', 'capture', 'threat', 'safe'].map(k => { const l = cands.filter(c => c.kind === k); return `${l.length} ${k}${l.length === 1 ? '' : k === 'safe' ? ' moves' : k === 'capture' ? 's' : k === 'check' ? 's' : 's'}${l.length && k !== 'safe' ? ': ' + l.slice(0, 8).map(c => c.m.san).join(' ') : ''}`; }) });

    let bestSoFar = -INF;
    for (const c of cands) {
      ch.move(c.m);
      const k = keyOf(ch.fen());
      if (ch.in_checkmate()) { c.calc = MATE; c.mate = true; }
      else if (ch.in_stalemate()) { c.calc = 0; c.stalemate = true; }
      else if (ch.in_draw() || (seen.get(k) || 0) >= 1) { c.calc = 0; c.draw = true; }
      ch.undo();
      if (c.calc == null) {
        const forcing = c.kind !== 'safe';
        const depth = lv.depth + (forcing ? extra : 0), checks = lv.checks + (forcing && lv.depth ? 1 : 0);
        const floor = bestSoFar > -INF ? bestSoFar - 260 : -INF;
        const n0 = N.n;
        c.T = opts.trace ? { depth, checks, floor: floor > -INF ? floor : null, bestBefore: bestSoFar > -INF ? bestSoFar : null } : null;
        const r = replyValue(c.b, me, floor, depth, checks, N, c.T);
        c.calc = r.v; c.reply = r.reply; c.stalemate = r.stalemate; c.nodes = N.n - n0;
      }
      if (c.draw && judgeNow > -60) c.calc -= 25;                // U233: play every game for a win (no cheap repetition)
      if (c.calc > bestSoFar) bestSoFar = c.calc;
    }

    /* STEP 5: spices of each forcing move (U124-U128, U043) */
    const hisKingMoves0 = H.kingMoves(a, o);
    const mobMine = {}; let worstSq = null, worstMob = 99;
    for (let s = 0; s < 64; s++) if (a[s] && a[s].c === me && a[s].t !== 'p' && a[s].t !== 'k') { const mb = H.mobility(a, s); mobMine[s] = mb; if (mb < worstMob) { worstMob = mb; worstSq = s; } }
    const myMobTotal = Object.values(mobMine).reduce((p, q) => p + q, 0);
    function spices(c) {
      const out = [], b = c.b, t = c.x.t;
      if (lastWeak.has(t) || attacksFrom(b, t).some(s => lastWeak.has(s))) out.push('weakness of the last move');
      const common = kingZone(b, o).filter(z => attackers(b, z, me).length >= 2 && attackers(b, z, me).includes(t));
      if (common.length) out.push(`common square ${sqName(common[0])} next to his king`);
      if (totalMob(b, me) - (mobMine[c.x.f] || 0) - (myMobTotal - (mobMine[c.x.f] || 0)) >= 3 + H.mobility(b, t)) out.push('liberation of a blocked piece');
      for (let s = 0; s < 64; s++) { const p = a[s]; if (!p || p.c !== o || !'brq'.includes(p.t)) continue;
        const before = attacksFrom(a, s).filter(z => a[z] && a[z].c === o), after = attacksFrom(b, s);
        if (before.some(z => !after.includes(z)) && attacksFrom(a, s).includes(t)) { out.push(`interference: cuts his ${NAME[p.t]} from a piece it defended`); break; } }
      const km = H.kingMoves(b, o); if (km < hisKingMoves0) out.push(`lock: his king's flight squares ${hisKingMoves0} to ${km}`);
      return out;
    }
    for (const c of cands) c.spices = c.kind === 'safe' ? [] : spices(c);
    const spiced = cands.filter(c => c.spices.length).sort((p, q) => q.spices.length - p.spices.length);
    loop.push({ step: 5, name: 'Spices: last-move weakness, common square, liberation, interference, lock', lessons: ['U124', 'U125', 'U126', 'U127', 'U043', 'U128'],
      marks: { sq: [], ar: spiced.slice(0, 5).map(c => [c.m.from, c.m.to, 'spice']) },
      found: spiced.length ? spiced.slice(0, 5).map(c => `${c.m.san}: ${c.spices.join(', ')}`) : ['no forcing move with a spice'] });

    /* PHASE RULES: every rule of the room, on every candidate that the calculation keeps */
    const roomRules = phase.name === 'opening' ? RULES.OPENING : phase.name === 'middlegame' ? RULES.MIDDLEGAME.concat(RULES.TRANSITION) : RULES.ENDGAME.concat(RULES.TRANSITION);
    const GATE = 70;                                                // U230: tactics first; a rule never pays for lost material
    const files = { w: pawnFiles(a, 'w'), b: pawnFiles(a, 'b') };
    const castlingMine = castling.split('').filter(ch2 => (me === 'w' ? 'KQ' : 'kq').includes(ch2)).length > 0;
    const canCastleNow = roots.some(m => m.flags.includes('k') || m.flags.includes('q'));
    const hisCastled = castledLike(a, o), castledMe = castledLike(a, me);
    const myK = kingSq(a, me);
    const kingCentral = relRank(myK, me) === 0 && (fileOf(myK) === 3 || fileOf(myK) === 4);
    const hisKingCentral = !hisCastled && fileOf(hk) >= 2 && fileOf(hk) <= 5 && relRank(hk, o) <= 1 && ctxA.queens;
    const myAttackCount = zoneHits, myKingSafe = myZoneHitsByHim <= 2;
    const attackOn = phase.name !== 'opening' && myAttackCount > zoneDef && myKingSafe && ctxA.queens;
    const oppositeCastling = castledMe && hisCastled && Math.abs(fileOf(myK) - fileOf(hk)) >= 4;
    let hisStorm = false; for (let f = Math.max(0, fileOf(myK) - 1); f <= Math.min(7, fileOf(myK) + 1); f++) for (const s of files[o][f]) if (relRank(s, o) >= 3) hisStorm = true;
    let backRankWeak = false;
    if (relRank(myK, me) === 0 && (ctxA.pts[o] >= 5)) { backRankWeak = !attacksFrom(a, myK).some(s => relRank(s, me) === 1 && !a[s] && !attackers(a, s, o).length); }
    let bishopsMe = 0, bishopsHim = 0, myBishop = null; for (let s = 0; s < 64; s++) if (a[s] && a[s].t === 'b') { if (a[s].c === me) { bishopsMe++; myBishop = s; } else bishopsHim++; }
    let myBadBishop = null;
    if (myBishop != null) { let same = 0; for (let s = 0; s < 64; s++) if (a[s] && a[s].c === me && a[s].t === 'p' && lightSq(s) === lightSq(myBishop)) same++; if (same >= 4) myBadBishop = myBishop; }
    const spMe = space(a, me), spHim = space(a, o);
    const hisMobBefore = totalMob(a, o);
    const hisThreatBefore = Math.max(hisThreatNow.gain, hisMate ? 1000 : 0);
    const myFlawsBefore = pawnFlaws(a, me);
    const hisPassers = passersOf(a, o), hisPasserStops = new Set(hisPassers.map(s => s + (o === 'w' ? 8 : -8)).filter(s => s >= 0 && s < 64));
    let iqpStop = null; { const fl = files[o][3]; if (fl.length === 1 && !files[o][2].length && !files[o][4].length) iqpStop = fl[0] + (o === 'w' ? 8 : -8); }
    const undevMe = undeveloped(a, me), undevHim = undeveloped(a, o);
    const knightsHome = (me === 'w' ? [1, 6] : [57, 62]).filter(s => a[s] && a[s].t === 'n' && a[s].c === me).length;
    let hisPasserNotCaught = false;
    if (ctxA.pts[me] === 0) for (const p of hisPassers) if (!inSquare(a, myK, p, o, true)) hisPasserNotCaught = true;
    const ahead = mat >= 200, behind = mat <= -200;
    const myKingWeaker = myZoneHitsByHim > zoneHits;
    const wasAttackedSet = new Set(); for (let s = 0; s < 64; s++) if (a[s] && a[s].c === me && a[s].t !== 'k' && attackers(a, s, o).length && (see(a, s, o) > 0 || attackers(a, s, o).some(q => VAL[a[q].t] < VAL[a[s].t]))) wasAttackedSet.add(s);

    const ruleTrace = {};
    for (const c of cands) {
      c.rules = [];
      c.gainRaw = c.calc - judgeNow;
      if (c.calc < bestSoFar - GATE || c.calc <= -MATE + 1000) { c.out = c.calc <= -MATE + 1000 ? 'mated' : 'gate'; continue; }
      const b = c.b, x = c.x, pt = a[x.f].t;
      const hisPinsAfter = pinned(b, o);
      const recap = c.m.captured ? (() => { let best = null, bv = 1e9; for (const s of attackers(b, x.t, o)) { const v = VAL[b[s].t] + (b[s].t === 'k' ? 5000 : 0); if (v < bv) { bv = v; best = s; } } return best; })() : null;
      let afterTrade = b; if (recap != null) afterTrade = make(b, { f: recap, t: x.t });
      const ctxT = context(afterTrade, me);
      const X = {
        me, o, a, b, from: x.f, to: x.t, pt, cap: c.m.captured || null, promo: c.m.promotion || null, san: c.m.san,
        castle: c.m.flags.includes('k') || c.m.flags.includes('q'), check: c.check, mate: !!c.mate, threat: c.threat,
        canCastle: castlingMine, canCastleNow, hisCastled, castledMe, fullmove, kingCentral, hisKingCentral, queensOn: ctxA.queens,
        knightsHome, pins: hisPinsAfter.size > hisPins.size || (pt === 'b' && attacksFrom(b, x.t).some(s => b[s] && b[s].c === o && b[s].t === 'n')
          && (() => { const df = Math.sign(fileOf(attacksFrom(b, x.t).find(s => b[s] && b[s].c === o && b[s].t === 'n')) - fileOf(x.t)); return df !== 0; })()),
        undevMe, undevHim, see: (c.m.captured ? VAL[c.m.captured] : 0) - Math.max(0, see(b, x.t, o)),
        movedBefore: myPrevMoves.some(u => sqIdx(u.slice(2, 4)) === x.f), wasAttacked: wasAttackedSet.has(x.f),
        calcGain: c.gainRaw, recaptureDevelops: recap != null && (b[recap].t === 'n' || b[recap].t === 'b') && (o === 'w' ? [1, 2, 5, 6] : [57, 58, 61, 62]).includes(recap),
        attackOn, towardHisKing: Math.abs(fileOf(x.t) - fileOf(hk)) <= 2 && pt === 'p', oppositeCastling, hisStorm, backRankWeak,
        worstSq, worstMob, files, bishopsMe, bishopsHim, myBadBishop, moreSpace: spMe > spHim + 3, lessSpace: spHim > spMe + 3,
        hisMobBefore, hisMobAfter: totalMob(b, o), hisThreatBefore, hisThreatAfter: Math.max(bestCapture(b, o).gain, 0),
        weakPawns: hisWeak.set, weakWings: hisWeak.wings, myPawnFlawsBefore: myFlawsBefore, myPawnFlawsAfter: pawnFlaws(b, me),
        toSafe: see(b, x.t, o) <= 0, hisPasserStops, ahead, behind, devLead: undevHim - undevMe >= 1 || phase.name !== 'opening',
        passerPush: pt === 'p' && isPassed(a, x.f, me), lever: pt === 'p' && attacksFrom(b, x.t).some(t => b[t] && b[t].c === o && b[t].t === 'p'),
        luft: pt === 'p' && backRankWeak && Math.abs(fileOf(x.f) - fileOf(myK)) <= 1, iqpStop,
        intoEnding: !!c.m.captured && ctxT.endgame && !ctxA.endgame, endingWord: word(judge(afterTrade, me, me)),
        intoOCB: !!c.m.captured && drawish(afterTrade, ctxT) === 0.5 && drawish(a, ctxA) !== 0.5, myKingWeaker,
        hisPts: ctxA.pts[o], myPts: ctxA.pts[me], nearestPawnDist, passers: { [me]: passersOf(b, me), [o]: passersOf(b, o) },
        hisPasserNotCaught, inSquareAfter: pt === 'k' && hisPassers.some(p => inSquare(b, x.t, p, o, false)),
        hisBare: ctxA.bare[o], hisKingMoves0, stalemates: !!c.stalemate, leadsToKnownDraw: drawish(b, context(b, o)) < 1,
        waiting: phase.name === 'endgame' && !c.m.captured && !c.check && pt !== 'p' && c.calc > judgeNow + 30 && !ctxA.pts[me] && !ctxA.pts[o],
        myBishopLight: bishopsMe === 1 && myBishop != null ? lightSq(myBishop) : null,
      };
      let sum = 0;
      for (const r of roomRules) {
        let res = null; try { res = r.fn(X); } catch (e) { res = null; }
        if (res) { c.rules.push({ id: r.id, v: Math.round(res[0]), why: res[1] }); sum += res[0]; }
      }
      c.ruleSum = Math.round(sum);
      c.total = c.calc + c.ruleSum + (c.kind === 'safe' ? 0 : 3);        // U230: of two equal moves, the one that asks more
    }
    const kept = cands.filter(c => !c.out);
    // tactics end the discussion: a mate is played at once (U230 order 1)
    let pick = kept.find(c => c.calc >= MATE - 1000) || null;
    if (!pick) pick = kept.slice().sort((p, q) => q.total - p.total)[0] || cands.slice().sort((p, q) => q.calc - p.calc)[0];
    if (opts.varied && !pick.mate) {                                 // optional: pick among moves within 15 points, for variety
      const near = kept.filter(c => c.total >= pick.total - 15); pick = near[Math.floor(Math.random() * near.length)] || pick;
    }
    for (const r of roomRules) ruleTrace[r.id] = { id: r.id, title: r.title, guide: r.guide, lessons: r.lessons, fired: pick.rules.find(q => q.id === r.id) || null };

    loop.push({ step: 6, name: 'Calculate to a quiet position, judge in one word', lessons: ['U116', 'U121', 'U131', 'U136', 'U135', 'U132'],
      found: [`${cands.length} moves calculated (${N.n} positions${extra ? ', key moment: ' + keyMoment.join(', ') : ''})`,
        `best line value ${(bestSoFar / 100).toFixed(2)}: ${word(bestSoFar)}`, `${kept.length} moves keep that value within ${GATE / 100} pawn; the room's rules choose among them`],
      marks: { sq: [], ar: kept.map(c => [c.m.from, c.m.to, 'kept']) } });
    const rep = pick.reply;
    loop.push({ step: 7, name: 'His checks, captures and threats against my move', lessons: ['U024', 'U229', 'U045', 'U012'],
      found: [rep ? `his best answer: ${sqName(rep.f)}-${sqName(rep.t)}${rep.cap ? ' (takes ' + NAME[rep.cap] + ')' : ''}; after it the position is ${word(pick.calc)} for me` : pick.mate ? 'none: it is mate' : 'none',
        pick.stalemate ? 'stalemate checked: this move stalemates' : 'stalemate checked'],
      marks: { sq: [], ar: [[pick.m.from, pick.m.to, 'pick']].concat(rep ? [[S(rep.f), S(rep.t), 'threat']] : []) } });
    loop.push({ step: 8, name: 'Play', lessons: ['U229'], found: [`${pick.m.san}`], marks: { sq: [], ar: [[pick.m.from, pick.m.to, 'pick']] } });

    const verdict = word(pick.calc >= MATE - 1000 ? 1000 : pick.calc);
    const mode = verdict === 'winning' ? 'convert: trade pieces and strip his counterplay' : verdict === 'better' ? 'squeeze: fix one weakness, open a second'
      : verdict === 'equal' ? 'create imbalance and ask questions' : 'defend actively: activity, refuse his trades, look for a fortress';
    const reasons = [];
    if (pick.mate) reasons.push('checkmate');
    if (pick.kind !== 'safe') reasons.push(`${pick.kind}${pick.spices.length ? ' with spice: ' + pick.spices.join(', ') : ''}`);
    if (pick.gainRaw >= 100) reasons.push(`the calculation wins about ${(pick.gainRaw / 100).toFixed(1)}`);
    for (const r of pick.rules.filter(q => q.v > 0).sort((p, q) => q.v - p.v).slice(0, 4)) reasons.push(`${r.why} (${r.id})`);
    if (!reasons.length) reasons.push('the safest move: nothing better was found and nothing is lost (U136 safe move)');

    const out = {
      bestmove: pick.m.from + pick.m.to + (pick.m.promotion || ''), san: pick.m.san, engine: 'adam',
      phase, verdict, mode, score: { cp: Math.max(-9999, Math.min(9999, pick.calc >= MATE - 1000 ? 9999 : pick.calc)) },
      reasons, loop, rules: Object.values(ruleTrace), keyMoment,
      candidates: cands.slice().sort((p, q) => (q.out ? -INF : q.total) - (p.out ? -INF : p.total)).slice(0, opts.all ? 999 : 6).map(c => ({
        uci: c.m.from + c.m.to + (c.m.promotion || ''), san: c.m.san, kind: c.kind, calc: c.calc, rules: c.rules, total: c.out ? null : c.total,
        out: !!c.out, spices: c.spices })),
      nodes: N.n, ms: Date.now() - t0, level: opts.level || 3,
    };
    if (opts.trace) out.trace = traceOf();
    return out;

    /* ---------- the full trace, for Learn while playing: every step of the thinking, with the board marks ---------- */
    function traceOf() {
      const U = m => S(m.f) + S(m.t) + (m.promo || '');
      const sanLine = (startFen, ms) => {                       // the line in SAN, as far as chess.js accepts it
        const c2 = new Chess(startFen), out2 = [];
        for (const m of ms) {
          const u = typeof m === 'string' ? m : U(m);
          let r2 = null; try { r2 = c2.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || (/^.[18]$/.test(u.slice(2, 4)) && c2.get(u.slice(0, 2)) && c2.get(u.slice(0, 2)).type === 'p' ? 'q' : undefined) }); } catch (e) { r2 = null; }
          if (!r2) break;
          out2.push({ uci: r2.from + r2.to + (r2.promotion || ''), san: r2.san });
        }
        return out2;
      };
      const facts = [
        ['attackOn', attackOn, 'my pieces hit his king zone more than he defends it, my king is safe and queens are on: the attack rules are on'],
        ['oppositeCastling', oppositeCastling, 'kings castled on opposite wings: pawn storms'],
        ['hisStorm', hisStorm, 'his pawns are storming my king'],
        ['backRankWeak', backRankWeak, 'my back rank is weak (no flight square)'],
        ['kingCentral', kingCentral, 'my king is still in the centre'],
        ['hisKingCentral', hisKingCentral, 'his king is still in the centre with queens on'],
        ['canCastleNow', canCastleNow, 'I can castle this move'],
        ['ahead', ahead, 'I am 2 or more points ahead'], ['behind', behind, 'I am 2 or more points behind'],
        ['moreSpace', spMe > spHim + 3, `I have more space (${spMe} v ${spHim})`], ['lessSpace', spHim > spMe + 3, `he has more space (${spHim} v ${spMe})`],
        ['myBadBishop', myBadBishop != null, myBadBishop != null ? `my bishop on ${S(myBadBishop)} is bad (4+ of my pawns on its colour)` : ''],
        ['iqpStop', iqpStop != null, iqpStop != null ? `he has an isolated queen pawn: ${S(iqpStop)} is the blockade square` : ''],
        ['hisPasserNotCaught', hisPasserNotCaught, 'his passed pawn is outside the square of my king'],
        ['myKingWeaker', myKingWeaker, 'my king is under more pressure than his'],
        ['worstPiece', worstSq != null, worstSq != null ? `my worst piece: ${NAME[a[worstSq].t]} ${S(worstSq)} (${worstMob} squares)` : ''],
      ].filter(f => f[1]).map(f => ({ id: f[0], text: f[2] }));
      const room = phase.name === 'opening' ? [['Opening rules', RULES.OPENING]] : phase.name === 'middlegame' ? [['Middlegame rules', RULES.MIDDLEGAME], ['Transition rules', RULES.TRANSITION]] : [['Endgame rules', RULES.ENDGAME], ['Transition rules', RULES.TRANSITION]];
      return {
        fen, me, level: opts.level || 3, depth: lv.depth, checks: lv.checks, extra, keyMoment, judgeNow, gate: GATE, best: bestSoFar,
        sets: room.map(([n, L]) => ({ name: n, rules: L.map(r => ({ id: r.id, title: r.title, guide: r.guide, lessons: r.lessons })) })),
        facts,
        cands: cands.map(c => {
          const T = c.T || {};
          const line = c.mate || c.draw || c.stalemate && !c.reply ? [] : sanLine(c.b ? afterFen(c.m) : fen, T.line || []);
          return {
            uci: c.m.from + c.m.to + (c.m.promotion || ''), san: c.m.san, kind: c.kind, order: c.order, calc: c.calc, word: word(c.calc),
            mate: !!c.mate, stalemate: !!c.stalemate, draw: !!c.draw, out: c.out || null, nodes: c.nodes || 0, spices: c.spices,
            depth: T.depth, checks: T.checks, floor: T.floor, bestBefore: T.bestBefore, total: T.total || 0, cut: T.cut || null,
            line, replies: (T.replies || []).map(r => ({ uci: U(r.m), v: r.v, bound: r.bound, better: r.better, nodes: r.nodes })),
            rules: c.rules || [], ruleSum: c.ruleSum || 0, score: c.out ? null : c.total, gain: c.gainRaw,
          };
        }),
        pick: pick.m.from + pick.m.to + (pick.m.promotion || ''),
      };
    }
    function afterFen(m) { const c2 = new Chess(fen); c2.move(m.san); return c2.fen(); }
  }

  /* ---------- the coach: how Adam judges one move ---------- */
  function explainMove(fen, uci, opts = {}) {
    const r = think(fen, Object.assign({}, opts, { all: true }));
    const c = r.candidates.find(x => x.uci === uci || x.uci.slice(0, 4) === uci.slice(0, 4));
    if (!c) return { ok: false, why: 'not a legal move' };
    const best = r.candidates[0];
    return { ok: true, move: c, adam: { san: r.san, uci: r.bestmove }, phase: r.phase, loop: r.loop,
      lost: Math.max(0, best.calc - c.calc), followed: c.rules.filter(x => x.v > 0), broke: c.rules.filter(x => x.v < 0) };
  }

  /* ---------- after the game (U234, U134): which step of the loop was skipped? ---------- */
  function review(moves, opts = {}) {
    const Chess = ChessLib(), ch = new Chess(opts.startFen || undefined), out = [], fens = [ch.fen()];
    const color = opts.color || 'w', level = opts.level || 1;
    moves.forEach((u, i) => {
      const fen = ch.fen();
      if (ch.turn() === color) {
        const r = think(fen, { moves: moves.slice(0, i), fens: fens.slice(0, -1), level, all: true, startFen: opts.startFen });
        const mine = r.candidates.find(c => c.uci === u) || r.candidates.find(c => c.uci.slice(0, 4) === u.slice(0, 4));
        const best = r.candidates.filter(c => !c.out).sort((p, q) => q.calc - p.calc)[0] || r.candidates[0];
        if (mine && best) {
          const lost = best.calc - mine.calc;
          let step = null, note = '';
          const s1 = r.loop[0].found.find(f => f.startsWith('THREAT'));
          if (lost >= 150) {
            if (s1 && mine.kind === 'safe') { step = 1; note = `you missed his threat: ${s1.slice(8)}`; }
            else if (best.kind !== 'safe' && best.calc - r.candidates.find(c => c.uci === r.bestmove).calc < 50) { step = 4; note = `${best.kind} ${best.san} was on the candidate list and wins about ${((best.calc - mine.calc) / 100).toFixed(1)}`; }
            else { step = 7; note = `your move allows his reply and costs about ${(lost / 100).toFixed(1)}`; }
          } else {
            const broke = mine.rules.filter(x => x.v <= -20);
            if (broke.length) { step = r.phase.name; note = broke.map(b => `${b.why} (${b.id})`).join('; '); }
          }
          if (step != null) out.push({ ply: i, move: mine.san, best: best.san, step, note, lost: Math.max(0, lost) });
        }
      }
      ch.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
      fens.push(ch.fen());
    });
    const STEP = { 1: 'Step 1: read his move first', 4: 'Step 4: list every check, capture and threat', 7: 'Step 7: check his checks, captures and threats before you let go',
      opening: 'Room one: the opening rules', middlegame: 'Room two: the middlegame rules', endgame: 'Room three: the endgame rules' };
    const count = {}; out.forEach(x => { count[x.step] = (count[x.step] || 0) + (x.lost >= 150 ? 3 : 1); });
    const top = Object.keys(count).sort((p, q) => count[q] - count[p])[0];
    return { moments: out, conclusion: top ? `${STEP[top]} (U234: change one step only, and hold it for about 23 days)` : 'No step of the move loop was skipped in a way Adam can see.', stepName: top ? STEP[top] : null };
  }

  const Adam = { think, explainMove, review, LEVELS, version: '1.0' };
  if (isNode) module.exports = Adam; else root.Adam = Adam;
})(typeof self !== 'undefined' ? self : this);
