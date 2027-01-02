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
  const MOT = root.AdamMotifs || (isNode ? require('./adam-motifs.js') : null);
  const SEARCH = root.AdamSearch || (isNode ? require('./adam-search.js') : null);
  const JUDG = root.AdamJudgment || (isNode ? require('./adam-judgment.js') : null);
  const ChessLib = () => root.Chess || (isNode ? global.Chess : null);
  const BURGER = root.BurgerScan || (isNode ? require('../../burger/scan.js') : null);
  const { VAL, MATE, NAME, opp, sqName, sqIdx, fileOf, rankOf, relRank, dist, centreDist, lightSq, fromChess, kingSq, attacksFrom,
    attackers, inCheck, pinned, see, loosePieces, bestCapture, make, legal, gen, pieceSum, pawnFiles, isPassed, undeveloped,
    castledLike, kingZone, context, judge, word, drawish } = C;
  const H = RULES.helpers;
  const INF = 1e9;
  // U230: tactics first. Only moves whose calculated value is within GATE centipawns of the best go on to the rules
  // and the judgement terms, so no rule or judgement can pay for lost material.
  const GATE = 50;
  // M158/M189: how much better (centipawns) another move must be in the second look before it is played instead
  /* Level 5 takes any better second look, without the hint bonus or the lazy-piece rule, and spends more of its time
     there: 54.6% against the earlier settings in 480 fast games. Levels 2 to 4 gained nothing and keep the old ones.
     Its check and second look then got twice the time (the last number, for games with a clock, stays): with all of
     its search time doubled it scored 71.6% in 320 games. */
  const LOOK = 5;
  const LOOK_GATE = 40;                  // moves this close to the best get an exact value in the second look
  const TIE = 15;                        // M34: quiet moves this close to the played one are shown as about equal
  const WAKE = 5;                        // M189: how much (centipawns) waking up the least active piece may cost
  /* Course mode, where the thinking time goes (ms per level): a short course calculation, a short safety check, and most
   * of it for the second look: key moment, calm position, game with a clock. Against the older split (most time before
   * the rules) this scored about 75% at level 3, at the same time per move. Level 2 (the coach's first arrow) has a short
   * second look too: without it, it showed moves that the longer look then refused (195 games, 16 of 20 shown mistakes). */
  const COURSE_MS = { 2: { calc: 200, check: 400, look: [900, 900, 700] }, 3: { calc: 150, check: 400, look: [9000, 6500, 4000] }, 4: { calc: 300, check: 600, look: [12000, 8000, 6500] }, 5: { calc: 200, check: 666, look: [42132, 32132, 14066] } };
  /* M34, the quiet move when two calculate about equal (tools/quiet_study.js, 71,798 games of Adam against itself):
   * toward the centre, a piece nearer to his king; both castled kingside: a piece nearer to my king; castled on
   * opposite sides: a protected square. Each hint is worth this many centipawns, so it only ever breaks a tie. */
  const HINT = 5;
  // M154, the poisoned pawn: how long a pawn grab by the queen in the opening is checked (fast level, the others), how much
  // better another move must be (centipawns), and how much less that is when my queen would be chased around, or when his
  // knight answers with a jump at c7/c2 and I have won nothing clear
  const POISON_MS = [8000, 12000], POISON = 20, HUNTED = 20, FORKED = 120;
  const WASTE = 40;                      // O8: how much (centipawns) another opening move may cost when the chosen piece would be chased straight back

  /* M187 Noah's Ark trap, checked with legal moves: is m the c-pawn push that wins his bishop on b3 (b6)? */
  function noahsArk(fen, m) {
    const Chess = ChessLib(), g = new Chess(fen), me = g.turn(), bsq = me === 'b' ? 'b3' : 'b6';
    const b = g.get(bsq), from = g.get(m.from);
    if (!b || b.type !== 'b' || b.color === me || !from || from.type !== 'p' || m.from[0] !== 'c') return false;
    const stuck = x => x.moves({ square: bsq, verbose: true }).every(q => {
      x.move(q); const lost = x.moves({ verbose: true }).some(r => r.to === q.to); x.undo();
      return lost && (!q.captured || q.captured === 'p');
    });
    if (m.to === (me === 'b' ? 'c4' : 'c5')) {                        // the last push: his bishop is attacked with no way out
      return !!g.move({ from: m.from, to: m.to }) && g.moves({ verbose: true }).length > 0 && !g.in_check() && stuck(g);
    }
    if (m.to !== (me === 'b' ? 'c5' : 'c4') || !g.move({ from: m.from, to: m.to })) return false;
    const next = me === 'b' ? 'c4' : 'c5';
    const flip = x => { const f = x.fen().split(' '); f[1] = me; f[3] = '-'; return new Chess(f.join(' ')); };
    if (!flip(g).moves({ verbose: true }).some(q => q.from === m.to && g.get(q.to) && g.get(q.to).type === 'q')) return false;      // the push must hit the queen
    const retreats = g.moves({ verbose: true }).filter(q => {          // his safe queen moves: the queen has to go
      if (q.piece !== 'q') return false;
      g.move(q); const hit = g.moves({ verbose: true }).some(r => r.to === q.to); g.undo();
      return !hit;
    });
    return retreats.length > 0 && retreats.every(reply => {
      g.move(reply);
      let trapped = false;
      if (g.move({ from: m.to, to: next })) {
        trapped = !!g.get(bsq) && g.moves({ square: bsq, verbose: true }).every(q => {
          g.move(q); const lost = g.moves({ verbose: true }).some(r => r.to === q.to); g.undo();
          return lost && (!q.captured || q.captured === 'p');
        });
        g.undo();
      }
      g.undo();
      return trapped;
    });
  }

  /* the start of the same trap: I take on d4 (d5), his queen takes back, and then the c-pawn push works */
  function arkSetup(fen, m) {
    const Chess = ChessLib(), g = new Chess(fen), me = g.turn(), d = me === 'b' ? 'd4' : 'd5';
    if (m.to !== d || !m.captured || !g.move({ from: m.from, to: m.to })) return false;
    const take = g.moves({ verbose: true }).find(q => q.to === d && q.piece === 'q');
    if (!take) return false;
    g.move(take);
    const after = g.fen();
    return g.moves({ verbose: true }).some(q => q.piece === 'p' && q.from[0] === 'c' && noahsArk(after, { from: q.from, to: q.to }));
  }

  /* ---------- calculation (step 6): to a quiet position, then judge ---------- */
  const mvv = m => (m.cap ? VAL[m.cap] * 10 : 0) + (m.promo ? 800 : 0);
  /* O8, no wasted move: after the quiet piece move m, can he hit the piece with a safe quiet move of a cheaper man so
   * that it has to go back at once? (Bd3, then ...c4 and Be2.) Returns [his move, the squares it has left], or null. */
  function chasedBack(fen, m) {
    const Chess = ChessLib(), g = new Chess(fen), me = g.turn();
    if (!'nbrq'.includes(m.piece) || m.captured || !g.move({ from: m.from, to: m.to }) || g.in_check()) return null;
    const mine = VAL[m.piece], pass = x => { const f = x.fen().split(' '); f[1] = me; f[3] = '-'; return f.join(' '); };
    for (const r of g.moves({ verbose: true })) {
      if (r.captured || r.promotion || VAL[r.piece] >= mine - 20 || r.piece === 'k') continue;
      // ...h6 or ...a6 costs him a move too and loosens his own side (Stockfish: no loss for me), so only a step that helps him counts
      if (r.piece === 'p' && 'ah'.includes(r.to[0])) continue;
      const quiet = !r.san.includes('+');
      g.move(r);
      const b = fromChess(g), at = sqIdx(m.to), hit = attacksFrom(b, sqIdx(r.to)).includes(at);
      let out = null;
      if (hit && quiet && see(b, sqIdx(r.to), me) <= 0) {                // his man is safe there
        const mv = new Chess(pass(g)).moves({ square: m.to, verbose: true });
        const safe = mv.filter(q => see(make(b, { f: at, t: sqIdx(q.to) }), sqIdx(q.to), opp(me)) <= 0);
        // a capture, a check or a safe step forward is no retreat
        if (!safe.some(q => q.captured || q.san.includes('+') || relRank(sqIdx(q.to), me) > relRank(at, me))) out = [r.san, safe.map(q => q.to)];
      }
      g.undo();
      if (out) return out;
    }
    return null;
  }

  function mateInOne(a, c) {                       // U059/U122: a mate in one for colour c, if there is one
    for (const m of legal(a, c)) { const b = make(a, m); if (inCheck(b, opp(c)) && !legal(b, opp(c)).length) return m; }
    return null;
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
  // each level: how long Adam may calculate (ms), how deep at most, and how deep at least even when time is short
  // mine: for the course method, how many of my forcing moves a line may have (two or three, plus one more: U119, U132)
  const LEVELS = { 1: { ms: 60, maxDepth: 2, minDepth: 1, mine: 1 }, 2: { ms: 200, maxDepth: 4, minDepth: 2, mine: 2 }, 3: { ms: 700, maxDepth: 64, minDepth: 3, mine: 3 }, 4: { ms: 2000, maxDepth: 64, minDepth: 4, mine: 4 }, 5: { ms: 5000, maxDepth: 64, minDepth: 5, mine: 5 } };

  function think(fen, opts = {}) {
    const t0 = Date.now(), Chess = ChessLib();
    const ch = new Chess(fen), me = ch.turn(), o = opp(me);
    // U132/U231: the clock chooses the depth. Short of time, Adam calculates less and plays the safe move.
    const clock = opts.clock && opts.clock.me != null ? opts.clock : null;
    let level = opts.level || 3, timeLow = false, timeNote = null;
    if (clock) {
      const ms = clock.me, cap = ms < 15000 ? 1 : ms < 30000 ? 2 : ms < 60000 ? 3 : 5;
      timeLow = ms < 30000 || (clock.him != null && ms < 60000 && ms < clock.him / 3);
      if (cap < level) { timeNote = `${Math.round(ms / 1000)} s left: level ${level} becomes level ${cap}`; level = cap; }
      else if (timeLow) timeNote = `${Math.round(ms / 1000)} s left: time trouble, play safe`;
    }
    const lv = Object.assign({}, LEVELS[level] || LEVELS[3], opts.ms ? { ms: opts.ms } : {});
    // the Strong method while the coach goes on thinking: more time, and no depth limit
    if (opts.method !== 'course' && opts.deep > 1) Object.assign(lv, { ms: lv.ms * opts.deep, maxDepth: 64 });
    const roots = ch.moves({ verbose: true });
    if (!roots.length) return { bestmove: null, san: null, why: ch.in_checkmate() ? 'checkmate' : 'stalemate' };
    const a = fromChess(ch), castling = fen.split(' ')[2] || '-', fullmove = +(fen.split(' ')[5] || 1);
    const loop = [];

    // history: earlier positions (repetition) and the game's moves (step 1 and "same piece twice")
    const seen = new Map();
    (opts.fens || []).forEach(f => { const k = keyOf(f); seen.set(k, (seen.get(k) || 0) + 1); });
    const moves = opts.moves || [];
    const histFromMoves = [];
    let prev = null, last = null;
    if (moves.length) {
      try {
        // a game from the player's own position: the first of its positions is where the moves begin
        const c2 = new Chess(opts.startFen || (opts.fens && opts.fens.length === moves.length && opts.fens[0]) || undefined);
        for (let i = 0; i < moves.length - 1; i++) { const u = moves[i]; c2.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); }
        if (keyOf(c2.fen()) !== keyOf(fen)) {
          const u = moves[moves.length - 1];
          prev = fromChess(c2);
          const m = c2.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
          if (m && keyOf(c2.fen()) === keyOf(fen)) last = { f: sqIdx(m.from), t: sqIdx(m.to), san: m.san, piece: m.piece, captured: m.captured }; else prev = null;
        }
        if (!opts.fens) { const c3 = new Chess(opts.startFen || undefined); seen.set(keyOf(c3.fen()), 1); histFromMoves.push(c3.fen()); for (const u of moves.slice(0, -1)) { c3.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); const k = keyOf(c3.fen()); seen.set(k, (seen.get(k) || 0) + 1); histFromMoves.push(c3.fen()); } }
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
    // the full calculation system (U136, U129, U130, U131): the king alone is not a defender; the enemy king box;
    // three piles for my pieces; the two-threats ledger
    const myPins = pinned(a, me);
    const realDef = (b, s, c, pins) => attackers(b, s, c, pins).filter(x => b[x].t !== 'k').length;
    const kingOnly = [];
    for (let s = 0; s < 64; s++) if (a[s] && a[s].c === o && a[s].t !== 'k' && a[s].t !== 'p' && attackers(a, s, o, hisPins).length && !realDef(a, s, o, hisPins)) kingOnly.push(s);
    kingOnly.forEach(t => s3.marks.sq.push([S(t), 'target']));
    if (kingOnly.length) s3.found.push(`held only by his king (a zero against zero target): ${kingOnly.map(t => NAME[a[t].t] + ' ' + sqName(t)).join(', ')}`);
    const boxNow = H.kingMoves(a, o);
    s3.found.push(`his king box: ${boxNow} free square${boxNow === 1 ? '' : 's'} from ${sqName(hk)}${boxNow <= 1 ? ' (a net is close: look at checks and at moves that take a square)' : ''}`);
    const laterMe = [];
    for (let s = 0; s < 64; s++) if (a[s] && a[s].c === me && a[s].t !== 'k' && !looseMe.some(x => x.sq === s)) { const at = attackers(a, s, o, hisPins).length; if (at && at >= realDef(a, s, me, myPins)) laterMe.push(s); }
    s3.found.push(`three piles, mine: in trouble now ${looseMe.length ? looseMe.map(x => NAME[x.piece.t] + ' ' + sqName(x.sq)).join(', ') : 'none'}; in trouble later ${laterMe.length ? laterMe.map(t => NAME[a[t].t] + ' ' + sqName(t)).join(', ') : 'none'}; the rest safe`);
    const myThreats = looseHim.length + (mateInOne(a, me) ? 1 : 0), hisThreats = looseMe.length + (hisMate ? 1 : 0);
    s3.found.push(`threats ledger: mine ${myThreats}, his ${hisThreats}${hisMate ? ' (his is a mate: answer it first)' : myThreats >= 2 && !hisThreats ? ' (two against zero: play it)' : myThreats === hisThreats && myThreats ? ' (equal: answer his and make a new one in the same move)' : ''}`);
    loop.push(s3);

    /* PHASE: which room am I in? */
    const phase = phaseOf(a, me, castling);
    const ctxA = context(a, me);
    const judgeNow = SEARCH.evaluate(new SEARCH.Pos(fen));          // the judgement now, on the same scale as the calculation
    const mat = material(a, me);

    /* STEP 4 + 6 + 7: every legal move is a candidate in the fixed order; each one is calculated and verified */
    const keyMoment = [];
    const myCaps = roots.filter(m => m.captured).length;
    if (myCaps >= 2) keyMoment.push('several captures exist');
    if (hisThreatNow.gain >= 100 || hisMate) keyMoment.push('a threat exists against me');
    if (hisPins.size || pinned(a, me).size) keyMoment.push('a piece is pinned (aligned)');
    if (last && (last.captured || last.piece === 'p')) keyMoment.push('the position just changed');
    const extra = keyMoment.length ? 1 : 0;                     // U136/U118: a key moment deserves more calculation (40% more time)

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
    // U136 (the full system, stage 5 and the quiet key rule): a quiet move does not come from a list of forcing moves,
    // so write my own quiet candidates: a safe quiet move that touches two targets, or that shrinks his king box
    // (U130 two targets, U124 different kinds, U120 a backwards move is normal when it hits two targets)
    const isTarget = (b, s) => { const at = attackers(b, s, me).length, df = attackers(b, s, o).filter(x => b[x].t !== 'k').length; return at > 0 && (df === 0 || at > df); };
    const box0 = H.kingMoves(a, o);
    for (const c of cands) if (c.kind === 'safe') {
      const b = c.b, t = c.x.t;
      if (attackers(b, t, o).length > attackers(b, t, me).length || (attackers(b, t, o).length && VAL[b[t].t] > 100)) continue;   // the moved piece must stand safe
      const hits = attacksFrom(b, t).filter(s => b[s] && b[s].c === o && b[s].t !== 'k' && isTarget(b, s));
      const box = H.kingMoves(b, o);
      if (hits.length >= 2) c.quietKey = `quiet move that touches two targets: ${hits.map(s => NAME[b[s].t] + ' ' + sqName(s)).join(', ')}`;
      else if (box < box0 && box <= 1) c.quietKey = `quiet move that shrinks his king box from ${box0} to ${box}`;
    }
    const quietKeys = cands.filter(c => c.quietKey).slice(0, 3);
    // Burger Technique: a quiet move that hits, pins, takes a guard away, opens a line or saves my piece is a candidate too
    if (BURGER) {
      const RANK = { fork: 0, double: 0, trap: 1, threat: 2, save: 3, guard: 4, pin: 5, open: 6, hit: 7 }, found = [];
      for (const c of cands) if (c.kind === 'safe' && !c.quietKey) {
        if (see(c.b, c.x.t, o) > 0) continue;                        // the moved piece must stand safe
        const d = BURGER.does(fen, c.m.from + c.m.to + (c.m.promotion || '')).filter(q => q.k in RANK).sort((p, q) => RANK[p.k] - RANK[q.k])[0];
        if (d) { c.burger = d; c.burgerRank = RANK[d.k]; found.push(c); }
      }
      found.sort((p, q) => p.burgerRank - q.burgerRank);
      for (const c of found.slice(0, 4)) { c.quietKey = `Burger: ${c.burger.t}`; quietKeys.push(c); }
    }
    loop.push({ step: 4, name: 'Candidates: checks, then captures, then threats, then safe moves', lessons: ['U122', 'U123', 'U025'],
      marks: { sq: [], ar: cands.filter(c => c.kind !== 'safe').map(c => [c.m.from, c.m.to, c.kind]) },
      found: ['check', 'capture', 'threat', 'safe'].map(k => { const l = cands.filter(c => c.kind === k); return `${l.length} ${k}${l.length === 1 ? '' : k === 'safe' ? ' moves' : k === 'capture' ? 's' : k === 'check' ? 's' : 's'}${l.length && k !== 'safe' ? ': ' + l.slice(0, 8).map(c => c.m.san).join(' ') : ''}`; })
        .concat(quietKeys.length ? [`my own quiet candidates, proved first: ${quietKeys.map(c => `${c.m.san} (${c.quietKey})`).join('; ')}`] : []) });

    /* STEP 6: calculate. Every candidate, every reply, every next move, several moves deep (iterative deepening),
       then the captures and checks until the position is quiet (adam-search.js). A move within the gate of the
       best gets an exact value; the others are proved worse and get an upper bound. */
    const histFens = opts.fens ? opts.fens.slice() : [...histFromMoves];
    // two methods: the engine's deep search (default), or the course's own method exactly as the guide teaches it
    // (checks, captures, threats and one safe move; all his answers; my forcing moves only; to a quiet position)
    const course = opts.method === 'course';
    let split = course ? COURSE_MS[level] || (level > 5 ? COURSE_MS[5] : null) : null;
    // opts.deep: times the check and second look: below 1 for the coach's quick first answer, above 1 while it goes on thinking
    if (split && opts.deep && opts.deep !== 1) split = { calc: split.calc, check: split.check * opts.deep, look: split.look.map(x => x * opts.deep) };
    const calcMs = split ? split.calc : lv.ms;
    const SA = course
      ? SEARCH.analyseCourse(fen, { timeMs: Math.round(calcMs * (extra ? 1.4 : 1)), maxMine: lv.mine, history: histFens, prefer: MOT.bookMoves(fen).map(q => q.uci), quiet: quietKeys.map(c => c.m.from + c.m.to + (c.m.promotion || '')) })
      : SEARCH.analyse(fen, { timeMs: Math.round(lv.ms * (extra ? 1.4 : 1)), maxDepth: lv.maxDepth, minDepth: lv.minDepth, gate: opts.exactGate || GATE, history: histFens });
    const byUci = new Map(SA.moves.map(x => [x.uci, x]));
    const fromUci = u => ({ f: sqIdx(u.slice(0, 2)), t: sqIdx(u.slice(2, 4)), promo: u[4] || null });
    let bestSoFar = -INF;
    for (const c of cands) {
      ch.move(c.m);
      const k = keyOf(ch.fen());
      if (ch.in_checkmate()) { c.calc = MATE; c.mate = true; }
      else if (ch.in_stalemate()) { c.calc = 0; c.stalemate = true; }
      else if (ch.in_draw() || (seen.get(k) || 0) >= 1) { c.calc = 0; c.draw = true; }
      ch.undo();
      const sr = byUci.get(c.m.from + c.m.to + (c.m.promotion || ''));
      c.exact = c.mate || c.stalemate || c.draw || !!(sr && sr.exact);
      if (c.calc == null) {
        c.calc = sr ? sr.v : -MATE;
        if (sr && sr.notCandidate) { c.notCand = true; c.calc = -MATE + 2000; }   // course method: not on the candidate list
        else if (sr && !sr.exact) c.calc = Math.min(c.calc, SA.value - (opts.exactGate || GATE) - 1);   // proved worse: only an upper bound
      }
      if (sr) { c.pv = sr.pv; c.leafMat = sr.leafMat; c.startMat = sr.startMat; c.reply = sr.pv[1] ? fromUci(sr.pv[1]) : null; }
      c.nodes = 0;
      c.T = opts.trace ? { depth: SA.depth, checks: 0, floor: null, bestBefore: null, line: sr ? sr.pv.slice(1).map(fromUci) : [],
        replies: course && sr ? (sr.replies || []).map(r => ({ m: fromUci(r.uci), v: r.v, bound: r.bound, better: false, nodes: 0 })) : [] } : null;
      if (c.draw && judgeNow > -60) c.calc -= 25;                // U233: play every game for a win (no cheap repetition)
      if (c.calc > bestSoFar) bestSoFar = c.calc;
    }
    // the trace (Learn while playing) shows his replies to the kept moves, each judged by a short calculation
    if (opts.trace && !course) for (const c of cands) if (c.exact && !c.mate && !c.draw && c.calc >= bestSoFar - GATE) {
      const fenB = (() => { ch.move(c.m); const f2 = ch.fen(); ch.undo(); return f2; })();
      const rs = SEARCH.replies(fenB, { timeMs: 25, history: histFens.concat([fen]) });
      c.T.replies = rs.map(r => ({ m: fromUci(r.uci), v: -r.v, bound: false, better: false, nodes: r.nodes }));
      c.T.total = rs.length;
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
    const roomRules = (phase.name === 'opening' ? RULES.OPENING.concat(RULES.STRUCTURE) : phase.name === 'middlegame' ? RULES.MIDDLEGAME.concat(RULES.STRUCTURE, RULES.TRANSITION) : RULES.ENDGAME.concat(RULES.TRANSITION)).concat(RULES.ALWAYS);
    /* GATE: see the top of the file */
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

    /* the names of things (adam-motifs.js): structure, centre, chain, wings, colour complex, book, the three-move plan */
    const struct = MOT.structures(a), centre = MOT.centreType(a), chain = MOT.chainPoint(a, me);
    const wingsMe = MOT.wings(a, me), wingsHim = MOT.wings(a, o);
    const roleP = (c0, n) => { const q = c0 === 'w' ? sqIdx(n) : (7 - rankOf(sqIdx(n))) * 8 + fileOf(sqIdx(n)); return a[q] && a[q].t === 'p' && a[q].c === c0; };
    const botvinnik = roleP(me, 'c4') && roleP(me, 'e4') && !roleP(me, 'd4') && !files[me][3].some(s0 => relRank(s0, me) >= 3);
    let weakColour = null;
    { const hb = [], mb = []; for (let s0 = 0; s0 < 64; s0++) if (a[s0] && a[s0].t === 'b') (a[s0].c === me ? mb : hb).push(lightSq(s0));
      if (hb.length === 1 && mb.includes(!hb[0])) weakColour = !hb[0]; }
    let kbnCorner = null;
    if (ctxA.bare[o]) { let bsq = -1, nn = 0, oth = 0; for (let s0 = 0; s0 < 64; s0++) { const p0 = a[s0]; if (!p0 || p0.c !== me || p0.t === 'k') continue; if (p0.t === 'b') bsq = s0; else if (p0.t === 'n') nn++; else oth++; }
      if (bsq >= 0 && nn === 1 && !oth) kbnCorner = lightSq(bsq) ? 'h1 / a8 (light)' : 'a1 / h8 (dark)'; }
    const raceTargets = [];
    if (!ctxA.pts[me] && !ctxA.pts[o]) { for (const p0 of passersOf(a, me)) raceTargets.push(me === 'w' ? 56 + fileOf(p0) : fileOf(p0)); for (let s0 = 0; s0 < 64; s0++) if (a[s0] && a[s0].t === 'p' && a[s0].c === me) raceTargets.push(s0); }
    const fortressBand = judgeNow <= -150 && judgeNow >= -300;
    const book = new Map(phase.name === 'opening' ? MOT.bookMoves(fen).map(q => [q.uci, q]) : []);
    // Adam 2.0: did my last move take a free piece (no recapture)? Then that piece may come back where it came from
    let tookFree = null;
    { const hf = opts.fens || [], mv = opts.moves || [];
      if (hf.length >= 2 && mv.length >= 2) {
        const u = mv[mv.length - 2], g = new Chess(hf[hf.length - 2]);
        const m = g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
        if (m && m.captured && 'nbrq'.includes(m.piece) && !g.moves({ verbose: true }).some(q => q.to === m.to)) tookFree = { at: sqIdx(m.to), home: sqIdx(m.from) };
      } }
    // Adam 2.0: how often each placement has been on the board, so going round in circles can be seen
    const seenBefore = new Map();
    for (const f of (opts.fens || [])) { const k = f.split(' ')[0]; seenBefore.set(k, (seenBefore.get(k) || 0) + 1); }
    const placedAfter = m => { if (!seenBefore.size) return ''; const g = new Chess(fen); g.move({ from: m.from, to: m.to, promotion: m.promotion }); return g.fen().split(' ')[0]; };
    const lastMv = last ? { f: last.f, t: last.t, captured: last.captured } : null;
    for (const c of cands) {
      c.motifs = MOT.tactics(a, c.b, c.x, me, { mateThreat: c.mateThreat, calcGain: c.calc - judgeNow, kind: c.kind, last: lastMv });
      if (c.mate) c.mateName = MOT.matePattern(c.b, me);
    }
    // U198: the three-move plan: improve the worst piece, the pawn break, the target; written before the rules run
    // U121/U136: the course compares the one-word verdicts, not the numbers; the engine method uses the gate
    const bestWord = word(bestSoFar);
    const gateOut = c => c.notCand || (course ? (bestSoFar < MATE - 1000 && word(c.calc) !== bestWord) || (bestSoFar >= MATE - 1000 && c.calc < MATE - 1000) : c.calc < bestSoFar - GATE);
    const keptPre = cands.filter(c => !(gateOut(c) || c.calc <= -MATE + 1000));
    const plan = [];
    {
      const safeOf = c => see(c.b, c.x.t, o) <= 0;
      if (worstSq != null) { const w = keptPre.filter(c => c.x.f === worstSq && safeOf(c)).map(c => ({ c, g: H.mobility(c.b, c.x.t) - worstMob })).filter(q => q.g > 0).sort((p, q) => q.g - p.g)[0];
        plan.push({ what: 'Improve the worst piece', move: w ? w.c.m.san : null, mv: w ? w.c : null, why: w ? `my ${NAME[a[worstSq].t]} on ${S(worstSq)} has ${worstMob} squares; on ${S(w.c.x.t)} it has ${worstMob + w.g}` : `my ${NAME[a[worstSq].t]} on ${S(worstSq)} (${worstMob} squares) has no better safe square yet` }); }
      const br = keptPre.filter(c => a[c.x.f].t === 'p' && !c.m.captured && attacksFrom(c.b, c.x.t).some(t => c.b[t] && c.b[t].c === o && c.b[t].t === 'p') && safeOf(c))[0];
      const bases = MOT.chainBase(a, o);
      plan.push({ what: 'The pawn break', move: br ? br.m.san : null, mv: br || null, why: br ? `${br.m.san} attacks his pawn${bases.length ? `; the base of his chain is ${bases.map(S).join(', ')}` : ''}` : 'no safe pawn break yet: prepare one' });
      const tgt = looseHim.length ? looseHim[0].sq : hisWeak.set.size ? [...hisWeak.set][0] : null;
      const tg = tgt != null ? keptPre.filter(c => attackers(c.b, tgt, me).length > attackers(a, tgt, me).length && safeOf(c))[0] : null;
      plan.push({ what: 'The target', move: tg ? tg.m.san : null, mv: tg || null, why: tgt != null ? `his ${NAME[a[tgt].t]} on ${S(tgt)}${tg ? `: ${tg.m.san} adds an attacker` : ': no safe move adds an attacker yet'}` : 'no target yet: his king and the centre' });
    }
    const planMoves = new Set(plan.filter(q => q.mv).map(q => q.mv.x.f * 64 + q.mv.x.t));

    const ruleTrace = {};
    for (const c of cands) {
      c.rules = [];
      c.gainRaw = c.calc - judgeNow;
      if (gateOut(c) || c.calc <= -MATE + 1000) { c.out = c.notCand ? 'notcand' : c.calc <= -MATE + 1000 ? 'mated' : course ? 'word' : 'gate'; continue; }
      const b = c.b, x = c.x, pt = a[x.f].t;
      const hisPinsAfter = pinned(b, o);
      const recap = c.m.captured ? (() => { let best = null, bv = 1e9; for (const s of attackers(b, x.t, o)) { const v = VAL[b[s].t] + (b[s].t === 'k' ? 5000 : 0); if (v < bv) { bv = v; best = s; } } return best; })() : null;
      let afterTrade = b; if (recap != null) afterTrade = make(b, { f: recap, t: x.t });
      const ctxT = context(afterTrade, me);
      // the board after his expected reply (from the calculation), for the judgement terms
      const rB = c.reply ? make(b, c.reply) : b;
      c.given = c.startMat != null && c.leafMat != null ? c.startMat - c.leafMat : 0;
      const noPieces = !rB.some(q => q && 'nbrq'.includes(q.t));
      const X = {
        r: rB, given: c.given, phaseName: phase.name, judgeNow, pawnEndingEval: noPieces ? SEARCH.evalArray(rB, me) : null,
        repeats: seenBefore.get(placedAfter(c.m)) || 0,
        goesHome: !!tookFree && x.f === tookFree.at && x.t === tookFree.home,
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
        kind: c.kind, motifs: c.motifs, struct, centre, chain, wingsMe, wingsHim, weakColour, planMoves, botvinnik, kbnCorner, raceTargets,
        fortressBand, myLooseAfter: fortressBand ? loosePieces(b, me).length > 0 : false, timeLow, book: book.get(c.m.from + c.m.to + (c.m.promotion || '')) || null,
      };
      let sum = 0;
      for (const r of roomRules) {
        let res = null; try { res = r.fn(X); } catch (e) { res = null; }
        if (res) { c.rules.push({ id: r.id, v: Math.round(res[0]), why: res[1] }); sum += res[0]; }
      }
      c.ruleSum = Math.round(sum);
      // the judgement terms: each one measured on the board and weighted (adam-judgment.js, adam-weights.js)
      c.judg = JUDG.run(X);
      c.judgSum = c.judg.reduce((n, q) => n + q.v, 0);
      c.comp = Math.max(0, ...c.judg.filter(q => q.id === 'J1' || q.id === 'J2').map(q => q.f));
      c.total = c.calc + c.ruleSum + c.judgSum + (c.kind === 'safe' ? 0 : 3);   // U230: of two equal moves, the one that asks more
    }
    /* THE SAFETY CHECK (U158, U159, U230): never give material away without a concrete, forced return.
       A move whose expected line (my move, his best answers, then the captures until it is quiet) ends with me
       1.5 pawns or more down, and does not end in mate, is a sacrifice. It is played only when
       - it is a positional sacrifice of a pawn or the exchange (2.6 pawns at most) and the judgement terms J1/J2 find
         at least half of the compensation the course asks for (no file for his rooks, a post, his pawns, his king), or
       - every other move is 2 pawns worse (then giving material is the lesser evil, e.g. to stop a mate).
       A queen or a piece is never given for "compensation". */
    const safety = { checked: 0, blocked: [], allowed: [], forced: false };
    const isSac = c => !c.mate && c.calc < MATE - 1000 && (c.given || 0) >= 150;
    for (const c of cands) {
      if (c.out || !isSac(c)) continue;
      safety.checked++;
      if (c.given <= 260 && c.comp >= 0.5) { c.sac = 'judged'; safety.allowed.push(`${c.m.san}: gives ${(c.given / 100).toFixed(1)}, compensation ${Math.round(c.comp * 100)}%`); continue; }
      c.out = 'unsafe'; c.sac = 'blocked';
      safety.blocked.push(`${c.m.san}: the line ${(c.pv || []).slice(0, 6).join(' ')} leaves me ${(c.given / 100).toFixed(1)} down with no forced return`);
    }
    if (!cands.some(c => !c.out) && safety.blocked.length) {
      // every kept move was a sacrifice: calculate the other moves exactly and take the best one that keeps the material
      const others = cands.filter(c => (c.out === 'gate' || c.out === 'word' || c.out === 'notcand') && !c.mate);
      if (others.length) {
        const SB = SEARCH.analyse(fen, { timeMs: Math.max(80, calcMs / 2), maxDepth: lv.maxDepth, minDepth: 1, gate: 200, history: histFens, only: others.map(c => c.m.from + c.m.to + (c.m.promotion || '')) });
        const sacBest = Math.max(...cands.filter(c => c.sac === 'blocked').map(c => c.calc));
        for (const q of SB.moves) {
          const c = others.find(z => z.m.from + z.m.to + (z.m.promotion || '') === q.uci); if (!c || !q.exact) continue;
          const given = q.startMat - q.leafMat;
          if (given >= 150 || q.v < sacBest - 200) continue;
          c.calc = q.v; c.pv = q.pv; c.out = null; c.total = c.calc + (c.kind === 'safe' ? 0 : 3); c.rules = c.rules || []; c.judg = []; c.judgSum = 0; c.ruleSum = 0;
          c.reply = q.pv[1] ? fromUci(q.pv[1]) : null;
        }
      }
      if (!cands.some(c => !c.out)) { safety.forced = true; for (const c of cands) if (c.sac === 'blocked') { c.out = null; c.sac = 'forced'; } }
    }
    /* M33: if a queen wins cleanly, take the queen. A line of the calculation only promotes to a queen, so a rook or
     * bishop looked just as good; they stay only when they mate or when the queen would stalemate. */
    for (const c of cands) {
      if (c.out || c.mate || (c.m.promotion !== 'r' && c.m.promotion !== 'b')) continue;
      const q = cands.find(z => z.m.from === c.m.from && z.m.to === c.m.to && z.m.promotion === 'q');
      if (q && !q.out && !q.stalemate) c.out = 'gate';
    }
    const kept = cands.filter(c => !c.out);
    // tactics end the discussion: a mate is played at once (U230 order 1)
    let pick = kept.find(c => c.calc >= MATE - 1000) || null;
    if (!pick) pick = kept.slice().sort((p, q) => q.total - p.total || (p.burgerRank ?? 9) - (q.burgerRank ?? 9))[0] || cands.slice().sort((p, q) => q.calc - p.calc)[0];
    /* step 7, proved (U024, U230): before the move is played, every reply of his is calculated in full, quiet ones too
     * (a pin, a trap, a fork next move). A move that is clearly worse than the best one (0.8 pawn or more: a piece left
     * to be taken, a free piece not taken) is not played, whatever the rules of the room say. */
    let sound = null;
    if (!pick.mate && !opts.rulesOnly) {                  // rulesOnly: Adam 5.0 asks only for the lessons of each move
      const V = SEARCH.analyse(fen, { timeMs: timeLow ? 200 : split ? split.check : Math.max(600, lv.ms * 2), maxDepth: 64, minDepth: timeLow ? 2 : 4, gate: 80, history: histFens });
      const best = Math.max(...V.moves.filter(q => q.exact).map(q => q.v));
      sound = new Set(V.moves.filter(q => q.exact && q.v >= best - 80).map(q => q.uci));
      const uciC = c => c.m.from + c.m.to + (c.m.promotion || '');
      if (!sound.has(uciC(pick))) {
        const lost = pick.m.san;
        let ok = kept.filter(c => sound.has(uciC(c)));
        if (!ok.length) ok = cands.filter(c => sound.has(uciC(c)));
        if (ok.length) {
          pick = ok.slice().sort((p, q) => (q.total ?? q.calc) - (p.total ?? p.calc))[0];
          pick.rules = pick.rules || []; pick.judg = pick.judg || []; pick.out = null;
          safety.blocked.push(`${lost}: his best answer wins material or worse; not played`);
        }
      }
    }
    /* the development race (B13): in the opening each move brings out a new piece or makes the king safe. Unless the
     * move captures, is a book move or a centre pawn, a sound developing move is played instead of it. */
    let devNote = null;
    if (phase.name === 'opening' && !pick.mate && sound) {
      const home = me === 'w' ? [1, 6, 2, 5] : [57, 62, 58, 61];          // knights first, then bishops
      const uciD = c => c.m.from + c.m.to + (c.m.promotion || '');
      const castles = c => a[c.x.f] && a[c.x.f].t === 'k' && Math.abs(fileOf(c.x.t) - fileOf(c.x.f)) === 2;
      const develops = c => castles(c) || (home.includes(c.x.f) && a[c.x.f] && (a[c.x.f].t === 'n' || a[c.x.f].t === 'b'));
      const centrePawn = c => a[c.x.f] && a[c.x.f].t === 'p' && [2, 3, 4].includes(fileOf(c.x.f)) && relRank(c.x.f, me) === 1 && fullmove <= 4;
      const saves = c => c.rules && c.rules.some(q => (q.id === 'O22' || q.id === 'O23') && q.v > 0);      // a piece kept from his trade stays kept
      if (!develops(pick) && !saves(pick) && !pick.m.captured && !book.get(pick.m.from + pick.m.to) && !centrePawn(pick)) {
        const value = c => (castles(c) ? 60 : a[c.x.f].t === 'n' ? 20 : 10) + (c.total ?? c.calc);
        const best = cands.filter(c => develops(c) && sound.has(uciD(c))).sort((p, q) => value(q) - value(p))[0];
        if (best) {
          devNote = `the development race: ${best.m.san} instead of ${pick.m.san} (B13)`;
          pick = best; pick.rules = pick.rules || []; pick.judg = pick.judg || []; pick.out = null;
        }
      }
    }
    if (opts.varied && !pick.mate) {                                 // optional: pick among moves within 15 points, for variety
      const near = kept.filter(c => c.total >= pick.total - 15 && (!sound || sound.has(c.m.from + c.m.to + (c.m.promotion || '')))); pick = near[Math.floor(Math.random() * near.length)] || pick;
    }
    // the opening chosen in Play: its line is played while the position is in it, gambits included
    // opts.line = {uci, name, id}: the move of the Opening Repertoire (play/opening-line.js), checked with Stockfish there, so nothing below replaces it
    const rep0 = !pick.mate && (opts.line || (opts.opening && MOT.repMove(opts.opening, fen)));
    const repC = rep0 && cands.find(c => c.m.from + c.m.to + (c.m.promotion || '') === rep0.uci);
    if (repC && (opts.line || !sound || sound.has(rep0.uci))) { pick = repC; pick.rules = pick.rules || []; }
    /* Adam 2.0, the player's rule: these course rules are kept, not only scored. When the chosen move breaks one, a
     * sound kept move that breaks none is played instead, if the calculation finds it at most 0.4 pawn worse. */
    const STRICT = ['O8', 'O14', 'O20', 'O22', 'M2', 'M15', 'M23', 'M25', 'K2', 'K3'];
    const breaks = c => (c.rules || []).filter(q => q.v < 0 && STRICT.includes(q.id)).map(q => q.id);
    /* development comes before any trade: a move that starts one (O22, O20) gives way to a sound quiet move that does
     * not, even when that move breaks a smaller rule and even at up to 0.8 pawn in the calculation */
    const early = c => breaks(c).filter(id => id === 'O22' || id === 'O20').length;
    if (!pick.mate && sound && phase.name === 'opening' && early(pick)) {
      const id = c => c.m.from + c.m.to + (c.m.promotion || '');
      const open = kept.filter(c => !c.m.captured && !early(c) && c.calc >= pick.calc - 80);
      let ok = open.filter(c => sound.has(id(c)));
      if (!ok.length && open.length && !timeLow) {                   // the quick verification refused them all: look longer
        const W = SEARCH.analyse(fen, { timeMs: 5000, maxDepth: 64, minDepth: 4, gate: 200, history: histFens, only: open.map(id).concat(id(pick)) });
        const val = u => { const q = W.moves.find(m => m.uci === u && m.exact); return q ? q.v : null; };
        const top = val(id(pick));
        if (top != null) ok = open.filter(c => val(id(c)) != null && val(id(c)) >= top - 80);
      }
      const quiet = ok.sort((p, q) => breaks(p).length - breaks(q).length || q.total - p.total)[0];
      if (quiet) {
        safety.blocked.push(`${pick.m.san}: a trade before development is finished; ${quiet.m.san} instead`);
        pick = quiet;
      }
    }
    if (!pick.mate && sound && breaks(pick).length) {
      const best = kept.filter(c => !breaks(c).length && sound.has(c.m.from + c.m.to + (c.m.promotion || '')) && c.calc >= pick.calc - 40)
        .sort((p, q) => q.total - p.total)[0];
      if (best) {
        safety.blocked.push(`${pick.m.san}: breaks ${breaks(pick).join(', ')}; ${best.m.san} keeps the rules`);
        pick = best;
      } else if (phase.name === 'opening' && breaks(pick).some(id => id === 'O22' || id === 'O20')) {
        // no kept move is clean: finish the development instead of starting a trade, with a move the verification passed
        const dev = c => { const q = a[c.x.f]; return !!q && ((q.t === 'k' && Math.abs(fileOf(c.x.t) - fileOf(c.x.f)) === 2)
          || ((q.t === 'n' || q.t === 'b') && (me === 'w' ? [1, 2, 5, 6] : [57, 58, 61, 62]).includes(c.x.f))); };
        const d = cands.filter(c => !c.m.captured && c.out !== 'unsafe' && dev(c) && sound.has(c.m.from + c.m.to + (c.m.promotion || '')))
          .sort((p, q) => q.calc - p.calc)[0];
        if (d) {
          safety.blocked.push(`${pick.m.san}: a trade before development is finished; ${d.m.san} develops`);
          pick = d; pick.rules = pick.rules || []; pick.judg = pick.judg || []; pick.out = null;
        }
      }
    }
    /* free material (the player's rule): a pawn or piece that can be taken with no recapture is taken, when the capture
     * passed the calculation gate and the safety check. A mate, or a move that wins as much or more, still comes first. */
    let freeTaken = null;
    if (!pick.mate) {
      const VAL = { p: 1, n: 3, b: 3, r: 5, q: 9 };
      const gain = c => (c.m.captured ? VAL[c.m.captured] || 0 : 0);
      const free = c => { if (!gain(c)) return false; const g = new Chess(fen); if (!g.move({ from: c.m.from, to: c.m.to, promotion: c.m.promotion })) return false; return !g.moves({ verbose: true }).some(m => m.to === c.m.to); };
      const best = cands.filter(c => !c.out && (!sound || sound.has(c.m.from + c.m.to + (c.m.promotion || ''))) && free(c))
        .sort((p, q) => gain(q) - gain(p) || q.total - p.total)[0];
      if (best && best !== pick && gain(best) > gain(pick) && !pick.m.promotion) { pick = best; pick.rules = pick.rules || []; freeTaken = best; }
      else if (best === pick) freeTaken = best;
    }
    /* M25 Zwischenzug: after his capture, do not recapture by habit. Checks, captures and threats are calculated much
     * longer against the chosen move; one that is clearly better (0.6 pawn) is played first. */
    let between = null;
    const lastUci = (opts.moves || [])[(opts.moves || []).length - 1];
    if (lastUci && !pick.mate && !timeLow && level >= 3 && pick.m.captured && sqName(pick.x.t) === lastUci.slice(2, 4)) {
      const id = c => c.m.from + c.m.to + (c.m.promotion || '');
      const set = cands.filter(c => c === pick || ((c.kind === 'check' || c.kind === 'capture' || c.kind === 'threat') && c.out !== 'unsafe'));
      const W = SEARCH.analyse(fen, { timeMs: 3000, maxDepth: 64, minDepth: 5, gate: 1500, history: histFens, only: set.map(id) });
      const val = c => { const q = W.moves.find(m => m.uci === id(c) && m.exact); return q ? q.v : null; };
      const base = val(pick);
      const better = base == null ? null : set.filter(c => c !== pick && val(c) != null && val(c) >= base + 60).sort((p, q) => val(q) - val(p))[0];
      if (better) { between = `before taking back (${pick.m.san}), ${better.m.san} is stronger: the in-between move (M25)`; pick = better; pick.rules = pick.rules || []; pick.judg = pick.judg || []; pick.out = null; }
    }
    /* M158, course mode: "when you see a good move, look for a better one". Every move, quiet ones too, is calculated
     * once more; the better move is played instead, even when it is only a little better (LOOK). A capture of free
     * material gives way only to a move at least 0.4 pawn better. */
    let tie = null, look = null, second = null, lazy = null, lazyWhy = null, wake = [], lookV = null;
    // M88: is this a moment to stop and think? (the same signs the student is taught)
    const critical = [];
    if (cands.filter(c => c.kind === 'capture').length >= 2) critical.push('several captures are possible');
    if (hisThreatNow.gain >= 100 || hisMate) critical.push('their move left a threat');
    if (cands.some(c => c.kind === 'check')) critical.push('I can give check');
    if (cands.some(c => c.out === 'unsafe')) critical.push('there is a sacrifice to check');
    const think = critical.length >= 2 || critical.includes('there is a sacrifice to check');
    if (course && !pick.mate && !between && !timeLow && level >= 2 && !(SEARCH.step < 4) && !(repC && pick === repC)) {
      const id = c => c.m.from + c.m.to + (c.m.promotion || '');
      const W = SEARCH.analyse(fen, { timeMs: split.look[opts.clock ? 2 : think ? 0 : 1], maxDepth: 64, minDepth: 4, gate: LOOK_GATE, history: histFens });
      const step = (s, t) => Math.max(Math.abs((s & 7) - (t & 7)), Math.abs((s >> 3) - (t >> 3))), hisK = kingSq(a, o), myK = kingSq(a, me);
      const toMid = s => Math.max(3 - Math.min(s & 7, 7 - (s & 7)), 3 - Math.min(s >> 3, 7 - (s >> 3)));
      const wing = (k, c) => ((c === 'w' ? k >> 3 : 7 - (k >> 3)) > 1 ? '' : (k & 7) >= 5 ? 'K' : (k & 7) <= 2 ? 'Q' : ''), mw = wing(myK, me), hw = wing(hisK, o);
      const queens = a.some(p => p && p.t === 'q');
      const hintsOf = c => {
        if (SEARCH.step) return [];                     // Adam 4.0 has its own single rule (adam-method.js tiePick)
        const { f, t } = c.x, ty = a[f].t, L = [], add = (n, text) => { if (n) L.push([n, text]); };
        add(Math.sign(toMid(f) - toMid(t)), 'goes toward the centre');
        if (ty !== 'p') add(Math.sign(step(f, hisK) - step(t, hisK)), 'comes nearer to his king');
        if (queens && mw === 'K' && hw === 'K' && ty !== 'p' && ty !== 'k') add(Math.max(0, Math.sign(step(f, myK) - step(t, myK))), 'comes nearer to my own king, both kings castled kingside');
        if (queens && mw && hw && mw !== hw && c.b.some((q, s) => q && q.c === me && s !== t && attacksFrom(c.b, s).includes(t))) add(1, 'goes to a protected square, the kings castled on opposite sides');
        return L;
      };
      const quiets = [];
      for (const q of W.moves) {
        const c = q.exact && cands.find(z => id(z) === q.uci);
        if (!c || c.check || c.m.captured || c.m.promotion || Math.abs(q.v) > 1000 || (a[c.x.f].t === 'k' && Math.abs(c.x.f - c.x.t) === 2)) continue;
        const hints = hintsOf(c); quiets.push({ uci: q.uci, san: c.m.san, v: q.v, hints: hints.filter(h => h[0] > 0).map(h => h[1]) });
        q.v += (level >= 5 ? 0 : HINT) * hints.reduce((n, h) => n + h[0], 0);
      }
      const exact = W.moves.filter(q => q.exact), top = exact.slice().sort((p, q) => q.v - p.v)[0];
      const mine = exact.find(q => q.uci === id(pick));
      lookV = new Map(exact.map(q => [q.uci, q]));
      const c = top && cands.find(z => id(z) === top.uci);
      tie = quiets;
      // the long look counts more than the short safety check: it may take back a "refused" move
      const sanOf = u => { const z = cands.find(y => id(y) === u); return z ? z.m.san : u; }, tell = q => ({ uci: q.uci, san: sanOf(q.uci), v: q.v });
      look = { first: { uci: id(pick), san: pick.m.san, v: mine ? mine.v : null }, moves: exact.slice().sort((p, q) => q.v - p.v).slice(0, 4).map(tell) };   // for the student
      const proved = W.depth == null || W.depth >= 6;
      if (c && c !== pick && (c.out !== 'unsafe' || proved) && (!mine || top.v >= mine.v + (pick === freeTaken ? 40 : level >= 5 ? 0 : LOOK))) {
        second = `second look (M158): ${c.m.san} is better than ${pick.m.san}`;
        pick = c; pick.rules = pick.rules || []; pick.judg = pick.judg || []; pick.out = null; pick.calc = top.v; pick.pv = top.pv;
      }
    }
    /* M154, the poisoned pawn: in the opening my queen wants to take a pawn far from home. The pawn is free, but the
     * queen may be shut in, or he develops with threats while she runs. The grab is calculated once more, longer, against
     * the best other moves, and has to be better by itself: "free" is no reason any more. */
    let poison = null;
    if (course && phase.name === 'opening' && !pick.mate && !between && !timeLow && level >= 2 && lookV && !(repC && pick === repC) && pick.m.piece === 'q' && pick.m.captured === 'p') {
      const id = c => c.m.from + c.m.to + (c.m.promotion || ''), grab = pick;
      const seen = c => { const q = lookV.get(id(c)); return q ? q.v : c.calc - 1000; };          // moves the second look did not finish come last
      const rest = cands.filter(c => c !== grab && !c.stalemate && c.out !== 'unsafe').sort((p, q) => seen(q) - seen(p)).slice(0, 4);
      // ...Qxb2, Nb5: the queen has left the c7 square alone, and the knight wants to fork king and rook there
      const c7 = sqIdx(me === 'w' ? 'c2' : 'c7'), home = kingSq(a, me) === sqIdx(me === 'w' ? 'e1' : 'e8');
      const jumps = pv => { const u = pv && pv[1]; if (!u || !home) return false; const f = sqIdx(u.slice(0, 2)), t = sqIdx(u.slice(2, 4)); return !!a[f] && a[f].t === 'n' && attacksFrom(make(a, { f, t }), t).includes(c7); };
      // from level 3 on the second look is long enough for the rest (606 positions: no gain), so only this fork is checked again
      if (rest.length && (level < 3 || jumps((lookV.get(id(grab)) || {}).pv))) {
        const W = SEARCH.analyse(fen, { timeMs: level >= 3 ? POISON_MS[1] : POISON_MS[0], maxDepth: 64, minDepth: 6, gate: 1500, history: histFens, only: [grab, ...rest].map(id) });
        const val = c => { const q = W.moves.find(m => m.uci === id(c) && m.exact); return q ? q : null; };
        const mine = val(grab), other = rest.filter(val).sort((p, q) => val(q).v - val(p).v)[0];
        let runs = 0, at = grab.m.to;                                    // how often does she have to move again in the main line?
        if (mine) mine.pv.slice(1, 10).forEach((u, k) => { if (k % 2 && u.slice(0, 2) === at) { runs++; at = u.slice(2, 4); } });
        const fork = !!mine && jumps(mine.pv) && mine.v < 30;
        if (mine && other && val(other).v >= mine.v + POISON - (fork ? FORKED : runs >= 2 ? HUNTED : 0) && (fork || level < 3)) {
          poison = `the pawn on ${grab.m.to} is poisoned: ${fork ? `after ${grab.m.san} his knight jumps at ${me === 'w' ? 'c2' : 'c7'} and wants to fork king and rook` : 'my queen goes too far from home'}, so ${other.m.san} instead of ${grab.m.san} (M154)`;
          pick = other; pick.rules = pick.rules || []; pick.judg = pick.judg || []; pick.out = null; pick.calc = val(other).v; pick.pv = val(other).pv;
          freeTaken = null; second = null;
        }
      }
    }
    /* M187 Noah's Ark: my c-pawn hits his queen and, whatever he answers, the next push leaves his b3/b6 bishop no square */
    /* M189: no attacking move that wins anything? Then wake up my least active piece.
     * Activity = the squares the piece controls in his half, his men it attacks counting double. */
    {
      const far = sq => (me === 'w' ? (sq >> 3) >= 4 : (sq >> 3) <= 3);
      const work = (b, sq) => attacksFrom(b, sq).reduce((n, t) => n + (far(t) ? 1 : 0) + (b[t] && b[t].c === o ? 2 : 0), 0);
      let worst = null;
      for (let q = 0; q < 64; q++) if (a[q] && a[q].c === me && 'nbr'.includes(a[q].t)) {
        const v = [work(a, q), H.mobility(a, q)];
        if (!worst || v[0] < worst.v[0] || (v[0] === worst.v[0] && v[1] < worst.v[1])) worst = { q, v };
      }
      if (worst && worst.v[0] <= 1) {                                       // a piece that already works is not "lazy"
        lazy = { square: sqName(worst.q), piece: NAME[a[worst.q].t], moves: [] };
        wake = cands.filter(c => c.x.f === worst.q && c.out !== 'unsafe' && see(c.b, c.x.t, o) <= 0 && work(c.b, c.x.t) > worst.v[0]);
        lazy.moves = wake.map(c => c.m.from + c.m.to);
      }
    }
    if (course && level < 5 && lazy && lookV && !pick.mate && !between && !(repC && pick === repC) && (pick.kind === 'safe' || pick.kind === 'threat')) {
      const id = c => c.m.from + c.m.to + (c.m.promotion || '');
      if (wake.includes(pick)) lazyWhy = `it wakes up my least active piece, the ${lazy.piece} on ${lazy.square} (M189)`;
      else {
        const mine = lookV.get(id(pick));
        const good = mine && wake.map(c => ({ c, q: lookV.get(id(c)) })).filter(z => z.q && z.q.v >= mine.v - WAKE).sort((x, y) => y.q.v - x.q.v)[0];
        if (good) {
          lazyWhy = `no attack that wins anything, so I wake up my least active piece, the ${lazy.piece} on ${lazy.square}: ${good.c.m.san} (M189)`;
          pick = good.c; pick.rules = pick.rules || []; pick.judg = pick.judg || []; pick.out = null; pick.calc = good.q.v; pick.pv = good.q.pv; second = null;
        }
      }
    }
    /* O8, no wasted move in the opening: the second look may have chosen a piece move that he answers with a pawn (or a
     * cheaper piece), and the piece has to go back. Another sound move that is about as good is played instead. */
    let wasteWhy = null;
    if (phase.name === 'opening' && !pick.mate && !between && !freeTaken && !pick.m.captured && !pick.check && !book.get(pick.m.from + pick.m.to) && !(repC && pick === repC)) {
      const id = c => c.m.from + c.m.to + (c.m.promotion || ''), back = chasedBack(fen, pick.m);
      // a piece that is attacked now has to move anyway
      if (back && see(a, pick.x.f, o) <= 0) {
        const val = c => { const q = lookV && lookV.get(id(c)); return q ? q.v : lookV ? null : (!sound || sound.has(id(c))) && c.out !== 'unsafe' ? c.calc : null; };
        const mine = val(pick) ?? pick.calc;
        const other = cands.filter(c => c !== pick && !c.stalemate && val(c) != null && val(c) >= mine - WASTE).sort((p, q) => val(q) - val(p)).find(c => !chasedBack(fen, c.m));
        if (other) {
          wasteWhy = `no wasted move: after ${pick.m.san} he plays ${back[0]} and the ${NAME[pick.m.piece]} has to move again, so ${other.m.san} (O8)`;
          const v = val(other), q = lookV && lookV.get(id(other));
          pick = other; pick.rules = pick.rules || []; pick.judg = pick.judg || []; pick.out = null; pick.calc = v; if (q) pick.pv = q.pv;
          second = null; lazyWhy = null;
        }
      }
    }
    /* Adam 4.0 level 5: one rule, in every phase, among the moves that count the most */
    if (SEARCH.step >= 5 && !pick.mate && !(repC && pick === repC)) {
      const id = c => c.m.from + c.m.to + (c.m.promotion || ''), u = SEARCH.tiePick(fen, id(pick), { history: histFens });
      const c = u !== id(pick) && cands.find(x => id(x) === u);
      if (c) { pick = c; pick.rules = pick.rules || []; pick.judg = pick.judg || []; pick.out = null; }
    }
    const forced = !!(opts.line && repC);
    if (forced && pick !== repC) { pick = repC; pick.judg = pick.judg || []; pick.out = null; devNote = between = second = lazyWhy = wasteWhy = freeTaken = null; }
    if (tie) {                                                 // the quiet moves about as good as the one played, for the student (M34)
      const pickId = pick.m.from + pick.m.to + (pick.m.promotion || ''), mine = tie.find(q => q.uci === pickId);
      const near = mine ? tie.filter(q => Math.abs(q.v - mine.v) <= TIE).sort((p, q) => (q === mine) - (p === mine) || q.v - p.v).slice(0, 4) : [];
      tie = near.length > 1 ? near : null;
    }
    let ark = null;
    if (!pick.mate && !forced) {
      const found = cands.filter(c => c.out !== 'unsafe' && (noahsArk(fen, c.m) || arkSetup(fen, c.m)) && c.calc >= pick.calc - 300 && !(lookV && lookV.get(c.m.from + c.m.to) && lookV.get(pick.m.from + pick.m.to) && lookV.get(c.m.from + c.m.to).v < lookV.get(pick.m.from + pick.m.to).v - 60))[0];
      if (found) { ark = `Noah's Ark trap (M187): ${found.m.san} closes the pawn net around his bishop`; pick = found; pick.rules = pick.rules || []; pick.judg = pick.judg || []; pick.out = null; }
    }

    for (const r of roomRules) ruleTrace[r.id] = { id: r.id, title: r.title, guide: r.guide, lessons: r.lessons, fired: pick.rules.find(q => q.id === r.id) || null };

    loop.push({ step: 6, name: 'Calculate to a quiet position, judge in one word', lessons: ['U116', 'U121', 'U131', 'U136', 'U135', 'U132'],
      found: [(course ? `the course's method: ${cands.filter(c => !c.notCand).length} candidates (checks, captures, threats, one safe move), all his answers to each, my forcing moves up to ${SA.depth} deep, then to a quiet position` : `${cands.length} moves calculated ${SA.depth} moves deep plus captures and checks`) + ` (${SA.nodes} positions${extra ? ', key moment: ' + keyMoment.join(', ') + ', so 40% more time' : ''})`,
        `best line value ${(bestSoFar / 100).toFixed(2)}: ${word(bestSoFar)}`, course ? `${kept.length} moves get the same word (${bestWord}); compare the words, not the numbers (U121): the room's rules and the judgement terms choose among them` : `${kept.length} moves keep that value within ${GATE / 100} pawn; the room's rules and the judgement terms choose among them`]
        .concat(safety.blocked.length ? [`safety check refused: ${safety.blocked.join('; ')}`] : [], safety.allowed.length ? [`positional sacrifice judged sound: ${safety.allowed.join('; ')}`] : []),
      marks: { sq: [], ar: kept.map(c => [c.m.from, c.m.to, 'kept']) } });
    const rep = pick.reply;
    loop.push({ step: 7, name: 'His checks, captures and threats against my move', lessons: ['U024', 'U229', 'U045', 'U012'],
      found: [rep ? `his best answer: ${sqName(rep.f)}-${sqName(rep.t)}${rep.cap ? ' (takes ' + NAME[rep.cap] + ')' : ''}; after it the position is ${word(pick.calc)} for me` : pick.mate ? 'none: it is mate' : 'none',
        pick.stalemate ? 'stalemate checked: this move stalemates' : 'stalemate checked'],
      marks: { sq: [], ar: [[pick.m.from, pick.m.to, 'pick']].concat(rep ? [[S(rep.f), S(rep.t), 'threat']] : []) } });
    loop.push({ step: 8, name: 'Play', lessons: ['U229'], found: [`${pick.m.san}`].concat(pick.mateName ? [`${pick.mateName.name}: ${pick.mateName.why}`] : [], (pick.motifs || []).map(q => `${q.name}: ${q.why}`)), marks: { sq: [], ar: [[pick.m.from, pick.m.to, 'pick']] } });

    const verdict = word(pick.calc >= MATE - 1000 ? 1000 : pick.calc);
    const mode = verdict === 'winning' ? 'convert: trade pieces and strip his counterplay' : verdict === 'better' ? 'squeeze: fix one weakness, open a second'
      : verdict === 'equal' ? 'create imbalance and ask questions' : 'defend actively: activity, refuse his trades, look for a fortress';
    const reasons = [];
    if (pick.mate) reasons.push(pick.mateName ? `checkmate: ${pick.mateName.name} (${pick.mateName.lessons[0]})` : 'checkmate');
    if (pick.motifs && pick.motifs.length) reasons.push(pick.motifs.map(q => `${q.name} (${q.lessons[0]})`).join(', '));
    if (pick.kind !== 'safe') reasons.push(`${pick.kind}${pick.spices.length ? ' with spice: ' + pick.spices.join(', ') : ''}`);
    if (course && BURGER && !pick.mate) { const d = BURGER.does(fen, pick.m.from + pick.m.to + (pick.m.promotion || '')).find(q => q.k !== 'quiet' && q.k !== 'push'); if (d) reasons.push(`Burger: ${d.t}`); }
    if (pick.gainRaw >= 100) reasons.push(`the calculation wins about ${(pick.gainRaw / 100).toFixed(1)}`);
    for (const r of pick.rules.filter(q => q.v > 0).sort((p, q) => q.v - p.v).slice(0, 4)) reasons.push(`${r.why} (${r.id})`);
    for (const q of (pick.judg || []).filter(q => q.v > 0).sort((p, q) => q.v - p.v).slice(0, 2)) reasons.push(`judgement: ${q.why} (${q.id}, ${q.v > 0 ? '+' : ''}${q.v})`);
    if (pick.sac === 'judged') reasons.push(`a positional sacrifice of ${(pick.given / 100).toFixed(1)}, judged sound by J1/J2 (U158, U159)`);
    if (safety.blocked.length) reasons.push(`safety check: ${safety.blocked.length} move${safety.blocked.length > 1 ? 's' : ''} that give material without a forced return were refused`);
    if (repC && pick === repC) reasons.unshift(`your chosen opening: ${rep0.name} (${rep0.id || opts.opening})`);
    if (devNote) reasons.unshift(devNote);
    if (between) reasons.unshift(between);
    if (ark) reasons.unshift(ark);
    else if (second) reasons.unshift(second);
    if (tie && !ark && tie[0].hints.length) reasons.push(`about equal quiet moves (${tie.map(q => q.san).join(', ')}): ${pick.m.san} ${tie[0].hints[0]} (M34)`);
    if (lazyWhy) reasons.unshift(lazyWhy);
    if (wasteWhy) reasons.unshift(wasteWhy);
    if (poison) reasons.unshift(poison);
    if (freeTaken) reasons.unshift(`free ${({ p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen' })[freeTaken.m.captured]}: he cannot take back, so take it`);
    if (!reasons.length) reasons.push('the safest move: nothing better was found and nothing is lost (U136 safe move)');

    /* the same move told with the app course's routine: G-S-R-A-I-M (M151-M159) or, in the endgame, T-C-P-K-P-M (M184) */
    const names = L => L.length ? L.map(s => `${NAME[a[s].t]} ${sqName(s)}`).join(', ') : 'none';
    const n = k => cands.filter(c => c.kind === k).length;
    const forcing = `${n('check')} check(s), ${n('capture')} capture(s), ${n('threat')} threat(s) to calculate first`;
    const why = pick.rules.filter(q => q.v > 0).map(q => q.why).slice(0, 3);
    const moveText = `${pick.m.san}: ${loop[6].found.join('; ')}; verdict ${verdict}`;
    const step = (k, lesson, ...found) => ({ k, lesson, found: found.filter(Boolean) });
    const centreNow = MOT.centreType ? MOT.centreType(a) : null;
    const routine = phase.name === 'endgame' ? { code: 'T-C-P-K-P-M', lesson: 'U205', steps: [
      step('Tactics', 'U025', ...loop[0].found.slice(0, 2), forcing),
      step('Count', 'U207', `his pieces: ${ctxA.pts[o]} points, mine: ${ctxA.pts[me]} points`),
      step('Passers', 'U208', `mine: ${names(passersOf(a, me))}`, `his: ${names(passersOf(a, o))}`),
      step('King', 'U206', `my king ${sqName(kingSq(a, me))}, his king ${sqName(kingSq(a, o))}`),
      step('Pieces', 'U227', ...(why.length ? why : ['no special piece rule fired: keep the pieces active'])),
      step('Move', 'U230', moveText)] } : { code: 'G-S-R-A-I-M', lesson: 'U229', steps: [
      step('Guard', 'U024', ...loop[0].found.slice(0, 2), loop[1].found[1]),
      step('Strike', 'U122', forcing, loop[1].found[2]),
      step('Read', 'U161', loop[1].found[0], `room: ${phase.name}`, centreNow && `the centre is ${centreNow.type}`, loop[2].found.find(f => f.startsWith('his weak pawns'))),
      step('Aim', 'U130', ...loop[2].found.filter(f => !f.startsWith('three piles') && !f.startsWith('threats ledger')).slice(0, 3)),
      step('Improve', 'U199', ...(why.length ? why : ['no improving rule fired: the calculation decides'])),
      step('Move', 'U230', moveText)] };

    const out = {
      bestmove: pick.m.from + pick.m.to + (pick.m.promotion || ''), san: pick.m.san, engine: 'adam',
      phase, verdict, mode, score: { cp: Math.max(-9999, Math.min(9999, pick.calc >= MATE - 1000 ? 9999 : pick.calc)) },
      reasons, loop, routine, rules: Object.values(ruleTrace), keyMoment, critical: { think, signs: critical }, lazy, quietTie: ark ? null : tie, secondLook: ark || !look ? null : { ...look, changed: !!second },
      candidates: cands.slice().sort((p, q) => (q.out ? -INF : q.total) - (p.out ? -INF : p.total)).slice(0, opts.all ? 999 : 6).map(c => ({
        pv: (c.pv || []).slice(0, 6), uci: c.m.from + c.m.to + (c.m.promotion || ''), san: c.m.san, kind: c.kind, calc: c.calc, rules: c.rules, judg: c.judg || [], sac: c.sac || null, total: c.out ? null : c.total,
        out: !!c.out, why: c.out || null, quiet: c.quietKey || null, ruleSum: c.ruleSum || 0, judgSum: c.judgSum || 0, spices: c.spices, motifs: (c.motifs || []).map(q => q.name), mate: c.mateName ? c.mateName.name : null })),
      nodes: SA.nodes, depth: SA.depth, method: course ? 'course' : 'engine', ms: Date.now() - t0, level, clock: timeNote,
      structure: struct.map(q => q.name), centre: centre.type, plan: plan.map(q => ({ what: q.what, move: q.move, why: q.why })),
    };
    out.safety = safety;
    if (opts.raw) out.raw = cands.map(c => ({ uci: c.m.from + c.m.to + (c.m.promotion || ''), san: c.m.san, calc: c.calc, out: c.out || null, mate: !!c.mate,
      base: c.out ? null : c.calc + (c.ruleSum || 0) + (c.kind === 'safe' ? 0 : 3), judg: (c.judg || []).map(q => [q.id, q.f]), sac: c.sac || null }));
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
        ['structure', struct.length > 0, struct.map(q => `pawn structure: ${q.name} (${q.lessons[0]}): ${q.why}; I am the ${q.owner === me ? 'side the structure belongs to' : 'other side'}`).join(' · ')],
        ['centre', true, `the centre is ${centre.type} (U173): ${centre.why}`],
        ['chain', !!chain, `my pawn chain points at the ${chain === 'k' ? 'kingside' : 'queenside'}: play there (U171)`],
        ['weakColour', weakColour != null, `he has no ${weakColour ? 'light' : 'dark'}-squared bishop and I have one: the ${weakColour ? 'light' : 'dark'} squares are his weak colour complex (U146)`],
        ['botvinnik', botvinnik, 'my pawns stand on c4 and e4 without d4: the Botvinnik setup (U203): knight to d5, f4 break'],
        ['kbn', !!kbnCorner, `bishop and knight against the king: drive it to the ${kbnCorner} corner, the W manoeuvre (U017)`],
        ['fortress', fortressBand, 'I am a little worse (-1.5 to -3): fortress mode, keep it closed and protected (U196)'],
        ['book', book.size > 0, `the course's book knows this position: ${[...book.values()].map(q => q.uci).join(' ')} (U113)`],
        ['clock', !!timeNote, `the clock: ${timeNote} (U132, U231)`],
        ['worstPiece', worstSq != null, worstSq != null ? `my worst piece: ${NAME[a[worstSq].t]} ${S(worstSq)} (${worstMob} squares)` : ''],
      ].filter(f => f[1]).map(f => ({ id: f[0], text: f[2] }));
      const room = (phase.name === 'opening' ? [['Opening rules', RULES.OPENING], ['Pawn-structure plans', RULES.STRUCTURE]] : phase.name === 'middlegame' ? [['Middlegame rules', RULES.MIDDLEGAME], ['Pawn-structure plans', RULES.STRUCTURE], ['Transition rules', RULES.TRANSITION]] : [['Endgame rules', RULES.ENDGAME], ['Transition rules', RULES.TRANSITION]]).concat([['Rules of every room', RULES.ALWAYS]]);
      return {
        fen, me, level: opts.level || 3, depth: lv.depth, checks: lv.checks, extra, keyMoment, judgeNow, gate: GATE, best: bestSoFar,
        sets: room.map(([n, L]) => ({ name: n, rules: L.map(r => ({ id: r.id, title: r.title, guide: r.guide, lessons: r.lessons })) }))
          .concat([{ name: 'Judgement terms (weighted)', judgement: true, rules: JUDG.TERMS.map(t => ({ id: t.id, title: t.title, guide: `weight ${JUDG.weights()[t.id]}`, lessons: t.lessons, w: JUDG.weights()[t.id] })) }]),
        safety, searchDepth: SA.depth, searchNodes: SA.nodes, searchMs: SA.ms, method: course ? 'course' : 'engine', safeMove: SA.safe || null, bestWord,
        facts, checks: detailChecks(), clock: timeNote, structure: struct.map(q => ({ name: q.name, lessons: q.lessons, why: q.why, mine: q.owner === me })), centre,
        plan: plan.map(q => ({ what: q.what, move: q.move, why: q.why, ar: q.mv ? [[q.mv.m.from, q.mv.m.to, 'kept']] : [] })),
        cands: cands.map(c => {
          const T = c.T || {};
          const line = c.mate || c.draw || c.stalemate && !c.reply ? [] : sanLine(c.b ? afterFen(c.m) : fen, T.line || []);
          // the line names: decoy and deflection need his expected reply; a line that ends in mate gets its pattern
          const mot = T.line && T.line.length ? MOT.tactics(a, c.b, c.x, me, { mateThreat: c.mateThreat, calcGain: c.calc - judgeNow, kind: c.kind, last: lastMv, line: T.line }) : (c.motifs || []);
          let lineMate = null;
          if (!c.mate && T.line && T.line.length && c.calc >= MATE - 1000) { let bb = c.b; for (const m2 of T.line) bb = make(bb, m2); lineMate = MOT.matePattern(bb, me); }
          return {
            uci: c.m.from + c.m.to + (c.m.promotion || ''), san: c.m.san, kind: c.kind, order: c.order, calc: c.calc, word: word(c.calc),
            mate: !!c.mate, stalemate: !!c.stalemate, draw: !!c.draw, out: c.out || null, nodes: c.nodes || 0, spices: c.spices,
            depth: T.depth, checks: T.checks, floor: T.floor, bestBefore: T.bestBefore, total: T.total || 0, cut: T.cut || null,
            line, replies: (T.replies || []).map(r => ({ uci: U(r.m), v: r.v, bound: r.bound, better: r.better, nodes: r.nodes })),
            rules: c.rules || [], ruleSum: c.ruleSum || 0, judg: c.judg || [], judgSum: c.judgSum || 0, sac: c.sac || null, given: c.given || 0, exact: !!c.exact, score: c.out ? null : c.total, gain: c.gainRaw,
            motifs: mot.map(q => ({ id: q.id, name: q.name, lessons: q.lessons, why: q.why, sq: q.sq, ar: q.ar })), mateName: c.mateName || null, lineMate, book: book.get(c.m.from + c.m.to + (c.m.promotion || '')) || null,
          };
        }),
        pick: pick.m.from + pick.m.to + (pick.m.promotion || ''),
      };
    }
    /* every question of every step of the move loop (guide section 1 and 2), each with its answer and what to mark
       on the board, including the questions whose answer is "nothing": Learn while playing shows them one by one */
    function detailChecks() {
      const P = s => `${NAME[a[s].t]} ${S(s)}`, list = L => L.length ? L.join(', ') : 'none';
      const out = {}, ck = (st, q, ans, o2 = {}) => (out[st] = out[st] || []).push(Object.assign({ q, a: ans, sq: [], ar: [], ok: null, lessons: [] }, o2));
      const RAYS = { b: [[1, 1], [1, -1], [-1, 1], [-1, -1]], r: [[1, 0], [-1, 0], [0, 1], [0, -1]] };
      RAYS.q = RAYS.b.concat(RAYS.r);
      const behind = (b0, s0, c0) => {                   // pieces of the other side on the lines of c0's long-range piece, through blockers
        const p0 = b0[s0], hits = [];
        for (const [df, dr] of RAYS[p0.t] || []) { let f = fileOf(s0) + df, r = rankOf(s0) + dr; const line = [];
          while (f >= 0 && f < 8 && r >= 0 && r < 8) { const q = r * 8 + f; if (b0[q] && b0[q].c !== c0) line.push(q); f += df; r += dr; }
          if (line.length) hits.push(line); }
        return hits;
      };
      /* step 1: his move, the five things a move changes, his long-range pieces, his pawns, intruders */
      if (last && prev) {
        const nowHits = attacksFrom(a, last.t).filter(t => a[t] && a[t].c === me);
        ck(1, `What does his ${NAME[last.piece]} on ${S(last.t)} attack now?`, nowHits.length ? nowHits.map(P).join(', ') : 'none of my pieces',
          { ok: !nowHits.length, ar: [[S(last.f), S(last.t), 'his']].concat(nowHits.map(t => [S(last.t), S(t), 'threat'])), lessons: ['U024'] });
        ck(1, 'What did it stop defending? (the weakness of the last move)', lastWeak.size ? [...lastWeak].map(P).join(', ') : 'nothing',
          { ok: lastWeak.size ? true : null, sq: [...lastWeak].map(t => [S(t), 'weak']), lessons: ['U125'] });
        const opened = [], closed = [];
        for (let s0 = 0; s0 < 64; s0++) if (a[s0] && a[s0].c === me) { const now = attackers(a, s0, o).filter(x => x !== last.t), was = attackers(prev, s0, o); if (now.some(x => !was.includes(x))) opened.push(s0); }
        for (let s0 = 0; s0 < 64; s0++) if (a[s0] && a[s0].c === me && 'brq'.includes(a[s0].t)) { const was = attacksFrom(prev, s0), now = new Set(attacksFrom(a, s0)); if (was.some(t => !now.has(t))) closed.push(s0); }
        ck(1, 'Which line did it open onto my pieces?', opened.length ? opened.map(P).join(', ') : 'none', { ok: !opened.length, sq: opened.map(t => [S(t), 'danger']), lessons: ['U024'] });
        ck(1, 'Which line of mine did it close?', closed.length ? closed.map(t => `my ${P(t)} sees less now`).join(', ') : 'none', { ok: !closed.length, sq: closed.map(t => [S(t), 'weak']), lessons: ['U024'] });
        const before = new Set(attacksFrom(prev, last.f)), fresh = attacksFrom(a, last.t).filter(t => !before.has(t) && t !== last.f);
        ck(1, 'Which new squares did it take?', fresh.length ? fresh.map(S).join(' ') : 'none', { sq: fresh.map(t => [S(t), 'zone']), lessons: ['U024'] });
        ck(1, 'Did it capture something?', last.captured ? `yes, my ${NAME[last.captured]}` : 'no', { ok: !last.captured });
      } else ck(1, 'What did his move do?', moves.length ? 'no earlier position was given' : 'nothing yet: first move of the game');
      ck(1, 'What does it prepare? Does he threaten mate in one?', hisMate ? `YES: ${S(hisMate.f)}-${S(hisMate.t)} is mate` : 'no', { ok: !hisMate, ar: hisMate ? [[S(hisMate.f), S(hisMate.t), 'threat']] : [], lessons: ['U059', 'U024'] });
      ck(1, 'Can he win material next move?', hisThreatNow.gain >= 100 ? `yes, about ${(hisThreatNow.gain / 100).toFixed(1)} on ${S(hisThreatNow.sq)}` : 'no', { ok: hisThreatNow.gain < 100, sq: hisThreatNow.gain >= 100 ? [[S(hisThreatNow.sq), 'danger']] : [], lessons: ['U023'] });
      const traced = []; const trAr = [];
      for (let s0 = 0; s0 < 64; s0++) if (a[s0] && a[s0].c === o && 'brq'.includes(a[s0].t)) for (const line of behind(a, s0, o)) { traced.push(`his ${P(s0)} → ${line.map(P).join(' → ')}`); trAr.push([S(s0), S(line[line.length - 1]), 'his']); }
      ck(1, 'Trace his long-range pieces along their lines (through pieces): what of mine stands on them?', traced.length ? traced.join('; ') : 'nothing', { ar: trAr, lessons: ['U024', 'U182'] });
      const pawnSq = new Set(); for (let s0 = 0; s0 < 64; s0++) if (a[s0] && a[s0].c === o && a[s0].t === 'p') attacksFrom(a, s0).forEach(t => pawnSq.add(t));
      ck(1, 'Which squares do his pawns attack? (my pieces worth more than a pawn cannot stand there)', [...pawnSq].map(S).join(' ') || 'none', { sq: [...pawnSq].map(t => [S(t), 'zone']), lessons: ['U024'] });
      ck(1, 'Is a piece of his in my camp (an intruder to drive away)?', intruders.length ? intruders.map(P).join(', ') : 'no', { ok: !intruders.length, sq: intruders.map(t => [S(t), 'intruder']), lessons: ['U182'] });

      /* step 2: material, every piece with its attackers and defenders, pins, alignments, the squares each piece has */
      const cnt = { w: {}, b: {} }; for (const pc of a) if (pc && pc.t !== 'k') cnt[pc.c][pc.t] = (cnt[pc.c][pc.t] || 0) + 1;
      const row = c => ['q', 'r', 'b', 'n', 'p'].map(t => `${cnt[c][t] || 0} ${NAME[t]}${(cnt[c][t] || 0) === 1 ? '' : 's'}`).join(', ');
      ck(2, 'Count the material (pawn 1, knight 3, bishop 3, rook 5, queen 9)', `me: ${row(me)} · him: ${row(o)} · balance ${(material(a, me) / 100).toFixed(0)} for me`, { lessons: ['U019'] });
      const pinsMe = pinned(a, me);
      const tab = c => { const L = []; for (let s0 = 0; s0 < 64; s0++) if (a[s0] && a[s0].c === c && a[s0].t !== 'k') { const pinsAtt = c === me ? hisPins : pinsMe, pinsDef = c === me ? pinsMe : hisPins;
        const at = attackers(a, s0, opp(c), pinsAtt).length, df = attackers(a, s0, c, pinsDef).length; L.push({ sq: S(s0), piece: a[s0].t, attackers: at, defenders: df, loose: !!(at && (!df || at > df)), hanging: !at && !df }); } return L; };
      const tMe = tab(me), tHim = tab(o);
      ck(2, 'Every one of my pieces: attackers and real defenders', `${tMe.filter(x => x.loose).length} loose`, { table: tMe, sq: tMe.filter(x => x.loose).map(x => [x.sq, 'danger']).concat(tMe.filter(x => x.hanging).map(x => [x.sq, 'weak'])), lessons: ['U023', 'U022'] });
      ck(2, 'Every one of his pieces: attackers and real defenders', `${tHim.filter(x => x.loose).length} loose`, { table: tHim, sq: tHim.filter(x => x.loose).map(x => [x.sq, 'target']).concat(tHim.filter(x => x.hanging).map(x => [x.sq, 'weak'])), lessons: ['U023', 'U022'] });
      ck(2, 'Which pieces are pinned (they defend nothing)?', `mine: ${list([...pinsMe].map(P))} · his: ${list([...hisPins].map(P))}`, { sq: [...pinsMe, ...hisPins].map(t => [S(t), 'pin']), lessons: ['U032'] });
      const align = []; const alAr = [];
      for (let s0 = 0; s0 < 64; s0++) if (a[s0] && a[s0].c === o && 'brq'.includes(a[s0].t)) for (const line of behind(a, s0, o)) {
        const vals = line.filter(q => a[q].t !== 'p');
        if (vals.length >= 2 || vals.some(q => a[q].t === 'q' && a[s0].t !== 'q') || vals.some(q => a[q].t === 'k')) { align.push(`${list(vals.map(P))} on the line of his ${P(s0)}`); alAr.push([S(s0), S(line[line.length - 1]), 'threat']); } }
      ck(2, 'Is my queen on a line of his rook or bishop, or two of my pieces on one of his lines? (fork and skewer in one)', align.length ? align.join('; ') : 'no', { ok: !align.length, ar: alAr, lessons: ['U182', 'U034'] });
      const mob = []; for (let s0 = 0; s0 < 64; s0++) if (a[s0] && a[s0].c === me && a[s0].t !== 'p' && a[s0].t !== 'k') mob.push(`${P(s0)} ${H.mobility(a, s0)}`);
      ck(2, 'Correct the count by the squares each of my pieces really has', mob.join(', ') || 'no pieces', { sq: worstSq != null ? [[S(worstSq), 'weak']] : [], lessons: ['U020'] });

      /* step 3: targets and the three questions */
      const noAD = tHim.filter(x => x.hanging), eq = tHim.filter(x => x.attackers && x.attackers === x.defenders);
      ck(3, 'His pieces with no attacker and no defender', list(noAD.map(x => `${NAME[x.piece]} ${x.sq}`)), { sq: noAD.map(x => [x.sq, 'target']), lessons: ['U130'] });
      ck(3, 'His pieces with equal attackers and defenders', list(eq.map(x => `${NAME[x.piece]} ${x.sq}`)), { sq: eq.map(x => [x.sq, 'target']), lessons: ['U130'] });
      ck(3, 'His loose pieces (more attackers than defenders)', list(looseHim.map(x => P(x.sq))), { sq: looseHim.map(x => [S(x.sq), 'target']), lessons: ['U023'] });
      const openToKing = []; for (let f = Math.max(0, fileOf(hk) - 1); f <= Math.min(7, fileOf(hk) + 1); f++) if (!files[o][f].length) openToKing.push('abcdefgh'[f]);
      ck(3, 'Can I target his king? (zone attacks against defence, open files next to it)', `my pieces hit his king zone ${zoneHits} times, he defends it ${zoneDef} times; open files by his king: ${list(openToKing)}`,
        { ok: zoneHits > zoneDef ? true : null, sq: kingZone(a, o).map(z => [S(z), 'zone']), lessons: ['U229', 'U130'] });
      const far = []; for (let s0 = 0; s0 < 64; s0++) if (a[s0] && a[s0].c === o && 'nbrq'.includes(a[s0].t) && dist(s0, hk) >= 5) far.push(s0);
      ck(3, 'Is anything wrong with his pieces? (loose, pinned, far from his king)', `loose: ${list(looseHim.map(x => P(x.sq)))} · pinned: ${list([...hisPins].map(P))} · far from his king: ${list(far.map(P))}`,
        { sq: far.map(t => [S(t), 'weak']).concat([...hisPins].map(t => [S(t), 'pin'])), lessons: ['U229'] });
      const nCh = cands.filter(c => c.kind === 'check').length, nCa = cands.filter(c => c.kind === 'capture').length;
      ck(3, 'What resources do I have? (checks, captures, threats)', `${nCh} check${nCh === 1 ? '' : 's'}, ${nCa} capture${nCa === 1 ? '' : 's'}, ${cands.filter(c => c.kind === 'threat').length} threats`, { lessons: ['U229'] });
      ck(3, 'His weak pawns (isolated or doubled)', list([...hisWeak.set].map(S)), { sq: [...hisWeak.set].map(t => [S(t), 'weak']), lessons: ['U129', 'U155'] });

      /* key moment: the triggers of section 2 */
      const tr = [['several captures exist', myCaps >= 2], ['a threat exists against me', hisThreatNow.gain >= 100 || !!hisMate],
        ['a piece is aligned or pinned', hisPins.size > 0 || pinsMe.size > 0], ['the position just changed (a capture or a pawn move)', !!(last && (last.captured || last.piece === 'p'))]];
      tr.forEach(([q, y]) => ck('key', `Key-moment trigger: ${q}?`, y ? 'yes' : 'no', { ok: y ? true : null, lessons: ['U136', 'U118'] }));

      /* step 4: why each candidate is in its group */
      for (const c of cands) {
        let why = '';
        if (c.kind === 'check') why = 'gives check';
        else if (c.kind === 'capture') { const sv = see(c.b, c.x.t, o); why = `takes a ${NAME[c.m.captured]}; ${sv > 0 ? `he can win back about ${(sv / 100).toFixed(1)}` : 'the recapture does not win anything back'} (U025: forcing only if the recapture is bad)`; }
        else if (c.kind === 'threat') why = c.mateThreat ? 'threatens mate in one next move' : `threatens to win about ${(bestCapture(c.b, me).gain / 100).toFixed(1)} next move`;
        else why = 'no check, capture or threat';
        ck(4, `${c.m.san}`, why, { kind: c.kind, ar: [[c.m.from, c.m.to, c.kind === 'threat' ? 'tq' : c.kind]] });
      }
      /* step 5: each spice on each forcing move, yes or no */
      for (const c of cands) if (c.kind !== 'safe') {
        const names = ['weakness of the last move', 'common square', 'liberation', 'interference', 'lock'];
        const has = names.map(n => c.spices.find(x => x.startsWith(n)) || null);
        ck(5, `${c.m.san}: spices`, names.map((n, i) => `${n}: ${has[i] ? 'yes' : 'no'}`).join(' · '), { ok: has.some(Boolean) ? true : null, ar: [[c.m.from, c.m.to, 'spice']], spices: c.spices });
      }
      if (!cands.some(c => c.kind !== 'safe')) ck(5, 'No forcing move', 'no spice to look for: the quiet moves are judged by the room\'s rules (U054)');
      /* step 7: his checks, captures and threats against the chosen move */
      if (!pick.mate) {
        const b = pick.b, rs = legal(b, o), my0 = bestCapture(b, o).gain;
        const chk = [], cap = [], thr = [];
        for (const r of rs) { const b2 = make(b, r); if (inCheck(b2, me)) chk.push(r); else if (r.cap) cap.push(r); else if (bestCapture(b2, o).gain > my0 + 50 || mateInOne(b2, o)) thr.push(r); }
        const U2 = r => S(r.f) + '-' + S(r.t);
        ck(7, 'His checks after my move', list(chk.map(U2)), { ok: !chk.length ? true : null, ar: chk.map(r => [S(r.f), S(r.t), 'check']), fen: 'after', lessons: ['U024'] });
        ck(7, 'His captures after my move', list(cap.map(r => `${U2(r)} (takes ${NAME[r.cap]})`)), { ok: !cap.length ? true : null, ar: cap.map(r => [S(r.f), S(r.t), 'capture']), fen: 'after', lessons: ['U024'] });
        ck(7, 'His threats after my move', list(thr.map(U2)), { ok: !thr.length ? true : null, ar: thr.map(r => [S(r.f), S(r.t), 'threat']), fen: 'after', lessons: ['U024', 'U229'] });
        const rep2 = pick.reply;
        ck(7, 'His best answer (from the calculation)', rep2 ? `${U2(rep2)}; then the position is ${word(pick.calc)} for me` : 'none', { ar: rep2 ? [[S(rep2.f), S(rep2.t), 'his']] : [], fen: 'after', lessons: ['U131'] });
        if (pick.m.captured) ck(7, 'Before a capture: what does it give him? (a developing move, an open file, a tempo)', pick.rules.some(r => r.why === 'the recapture develops one of his pieces') ? 'his recapture develops a piece' : 'nothing the rules see', { lessons: ['U228', 'U045'] });
        ck(7, 'Stalemate check', pick.stalemate ? 'THIS MOVE STALEMATES' : 'no stalemate', { ok: !pick.stalemate, lessons: ['U012', 'U206'] });
      }
      return out;
    }
    function afterFen(m) { const c2 = new Chess(fen); c2.move(m.san); return c2.fen(); }
  }

  /* ---------- the coach: how Adam judges one move ---------- */
  function explainMove(fen, uci, opts = {}) {
    const r = think(fen, Object.assign({ exactGate: 400 }, opts, { all: true }));
    const c = r.candidates.find(x => x.uci === uci || x.uci.slice(0, 4) === uci.slice(0, 4));
    if (!c) return { ok: false, why: 'not a legal move' };
    const best = r.candidates[0];
    return { ok: true, move: c, adam: { san: r.san, uci: r.bestmove }, phase: r.phase, loop: r.loop, routine: r.routine, verdict: r.verdict, mode: r.mode, reasons: r.reasons,
      lost: Math.max(0, best.calc - c.calc), followed: c.rules.filter(x => x.v > 0), broke: c.rules.filter(x => x.v < 0) };
  }

  /* ---------- after the game (U234, U134): which step of the loop was skipped? ---------- */
  function review(moves, opts = {}) {
    const Chess = ChessLib(), ch = new Chess(opts.startFen || undefined), out = [], fens = [ch.fen()];
    const color = opts.color || 'w', level = opts.level || 1;
    moves.forEach((u, i) => {
      const fen = ch.fen();
      if (ch.turn() === color) {
        const r = think(fen, { moves: moves.slice(0, i), fens: fens.slice(0, -1), level, all: true, startFen: opts.startFen, exactGate: 400 });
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
