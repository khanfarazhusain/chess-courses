/* The Burger upgrade: micro-geometry (8), quiet middlegame targets (10), and the targets of the app's own openings, middlegames and endings.
   Data: geo.json and quiet.json (tools/burger/build.js, every legal move valued by Stockfish), the book of engines/adam2.
   The quiet targets are found here from the pieces alone; a lesson only shows positions where Stockfish's quiet move works on that target. */
(() => {
  const Bu = window.Burger, S = window.BurgerScan, { frames: F, make, pick, shuffle, e } = Bu, { ix, sq: SQ, NAME, VAL } = S;
  const walk = (title, frames) => ({ k: 'walk', title, frames }), say = (h, t, p, x) => Object.assign({ h, t, fen: p.fen, me: p.me }, x);
  const opp = c => (c === 'w' ? 'b' : 'w'), file = i => i & 7, rank = (i, c) => (c === 'w' ? i >> 3 : 7 - (i >> 3)), on = (f, r) => (f >= 0 && f < 8 && r >= 0 && r < 8 ? r * 8 + f : -1);
  const where = (b, c, t) => b.map((p, i) => (p && p.c === c && (!t || t.includes(p.t)) ? i : -1)).filter(i => i >= 0);
  const fwd = c => (c === 'w' ? 1 : -1), light = i => (file(i) + (i >> 3)) % 2 === 1;
  const pawnHits = (b, i, c) => [-1, 1].map(d => on(file(i) + d, (i >> 3) - fwd(c))).some(j => j >= 0 && b[j] && b[j].c === c && b[j].t === 'p');
  const at = (i, c) => on(file(i), (i >> 3) + fwd(c));
  const jumps = i => [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]].map(([x, y]) => on(file(i) + x, (i >> 3) + y)).filter(j => j >= 0);
  const RAYS = { b: [[1, 1], [1, -1], [-1, 1], [-1, -1]], r: [[1, 0], [-1, 0], [0, 1], [0, -1]] }; RAYS.q = [...RAYS.b, ...RAYS.r];
  const goes = (b, i) => { const p = b[i]; if (p.t === 'n') return jumps(i).filter(j => !b[j] || b[j].c !== p.c); const out = []; for (const [x, y] of RAYS[p.t] || []) for (let k = 1; k < 8; k++) { const j = on(file(i) + x * k, (i >> 3) + y * k); if (j < 0 || (b[j] && b[j].c === p.c)) break; out.push(j); if (b[j]) break; } return out; };
  /* squares where a piece can go without being lost at once */
  const safe = (b, i) => goes(b, i).filter(j => { const p = b[i], e2 = opp(p.c), v = b[j] ? VAL[b[j].t] : 0; if (v >= VAL[p.t]) return true; if (p.t !== 'p' && pawnHits(b, j, e2)) return false; b[i] = null; const was = b[j]; b[j] = p; const a = S.hitters(b, j, e2), d = S.hitters(b, j, p.c); b[i] = p; b[j] = was; return !a.length || (d.length && a.every(x => VAL[b[x].t] >= VAL[p.t])); });
  const after = (p, u) => { const c = new Chess(p.fen), m = Bu.play(c, u); return { c, m, b: S.read(c.fen()) }; };
  const more = (x, y, i, c) => S.hitters(y, i, c).length > S.hitters(x, i, c).length;

  /* ---------- the ten quiet targets: find(board, me, move) -> { sq, ar, t } when the target is there and the move works on it ---------- */
  const isolated = (b, i) => !where(b, b[i].c, 'p').some(j => Math.abs(file(j) - file(i)) === 1);
  const Q = [
    ['weakpawn', 'Weak and backward pawns', 'A pawn that no other pawn can protect, on a column you can use.', 'Attack it again, or place a piece on the square just in front of it.', (B, me, M) => {
      const he = opp(me), b = B.b; for (const i of where(b, he, 'p')) {
        const behind = !where(b, he, 'p').some(j => Math.abs(file(j) - file(i)) === 1 && rank(j, he) <= rank(i, he)), front = at(i, he);
        if (!(isolated(b, i) || (behind && front >= 0 && pawnHits(b, front, me))) || where(b, me, 'p').some(j => file(j) === file(i)) || rank(i, he) > 4) continue;
        if (more(b, M.b, i, me) || (front >= 0 && (more(b, M.b, front, me) || M.to === front))) return { sq: [i], ar: S.hitters(M.b, i, me).map(j => [j, i, 'hit']), t: `His pawn on ${SQ(i)} cannot be protected by another pawn, and your ${NAME.r}s and queen can reach it.` }; } }],
    ['iqp', 'The lonely queen pawn', 'His d-pawn has no pawn friend next to it: the square in front of it is yours to use.', 'First stop it from moving, then attack it with more pieces.', (B, me, M) => {
      const he = opp(me), b = B.b, i = where(b, he, 'p').find(j => file(j) === 3 && isolated(b, j)); if (i === undefined) return; const front = at(i, he);
      if (front >= 0 && (M.to === front || more(b, M.b, front, me) || more(b, M.b, i, me))) return { sq: [i, front], ar: [[M.to, front, 'line']], t: `His pawn on ${SQ(i)} is alone (isolated). His pawns can never attack the square ${SQ(front)} in front of it.` }; }],
    ['outpost', 'Outposts', 'A square in his half that your pawn protects and his pawns can never attack.', 'Bring a knight there.', (B, me, M) => {
      const he = opp(me), b = B.b, out = i => rank(i, me) >= 3 && rank(i, me) <= 5 && pawnHits(b, i, me) && !where(b, he, 'p').some(j => Math.abs(file(j) - file(i)) === 1 && rank(j, me) > rank(i, me));
      if (M.p !== 'n') return; for (const i of [M.to, ...jumps(M.to)]) if (out(i) && (i === M.to || !(b[i] && b[i].c === me))) return { sq: [i], ar: i === M.to ? [] : [[M.to, i, 'line']], t: i === M.to ? `${SQ(i)} is an outpost (a safe strong square): your pawn protects it and none of his pawns can chase your knight away.` : `Your knight is going to ${SQ(i)}, a square that his pawns can never attack.` }; }],
    ['badbishop', 'His bad bishop', 'His pawns stand on the same colour as his bishop and block it.', 'Keep your knight, keep those pawns stuck, and control squares of the other colour.', (B, me, M) => {
      const he = opp(me), b = B.b; if (!where(b, me, 'n').length) return; for (const i of where(b, he, 'b')) { const own = where(b, he, 'p').filter(j => light(j) === light(i) && file(j) >= 1 && file(j) <= 6); if (own.length < 3 || where(b, he, 'b').length > 1) continue;
        if (M.p === 'n' || (M.p === 'p' && own.some(j => at(j, he) === M.to))) return { sq: [i, ...own], ar: [], t: `His bishop on ${SQ(i)} is blocked behind ${own.length} of its own pawns on the same colour (${own.map(SQ).join(', ')}).` }; } }],
    ['trapped', 'Bury a piece', 'One of his knights or bishops has almost no square to go to.', 'Do not let it escape. Take away its last square, or attack it.', (B, me, M) => {
      const he = opp(me), b = B.b; for (const i of where(b, he, 'nb')) { if (rank(i, he) === 0) continue; const s = safe(b, i); if (s.length > 1) continue; const s2 = M.b[i] && M.b[i].c === he ? safe(M.b, i) : null;
        if (s2 && s2.length <= s.length && (more(b, M.b, i, me) || s.some(j => more(b, M.b, j, me)) || s2.length < s.length)) return { sq: [i], ar: s.map(j => [i, j, 'line']), t: `His ${NAME[b[i].t]} on ${SQ(i)} has ${s.length ? `only one safe square, ${SQ(s[0])}` : 'no safe square'}.` }; } }],
    ['openfile', 'Open columns and the seventh row', 'A column with none of your pawns on it is a road for your rook.', 'Put one rook there first, then the second rook, then go to the seventh row.', (B, me, M) => {
      const b = B.b; if (!'rq'.includes(M.p)) return; const mine = f => where(b, me, 'p').some(j => file(j) === f), f = file(M.to);
      if (rank(M.to, me) === 6 && rank(M.from, me) !== 6) return { sq: [M.to], ar: [], t: 'On the seventh row your rook attacks his pawns from the side and keeps his king locked in.' };
      if (f !== file(M.from) && !mine(f)) return { sq: Array.from({ length: 8 }, (_, r) => on(f, r)).filter(i => !b[i]), ar: [[M.from, M.to, 'line']], t: `The ${'abcdefgh'[f]}-column has none of your pawns. It is ${where(b, opp(me), 'p').some(j => file(j) === f) ? 'half open: his pawn on it is your target' : 'open: whoever puts a rook there first controls it'}.` }; }],
    ['minority', 'The minority attack', 'Attack three pawns with two pawns, to leave him with a weak one.', 'Push the b-pawn (or a-pawn), with your rooks behind it.', (B, me, M) => {
      const he = opp(me), b = B.b, n = c => where(b, c, 'p').filter(j => file(j) <= 2).length; if (M.p !== 'p' || file(M.to) > 1 || !n(me) || n(me) >= n(he) || where(b, me, 'kp').some(i => b[i].t === 'k' && file(i) <= 2)) return;
      const t = where(b, he, 'p').filter(j => file(j) <= 2); return { sq: t, ar: [[M.from, M.to, 'move']], t: `On the queen side you have ${n(me)} pawn${n(me) > 1 ? 's' : ''} and he has ${n(he)}. The side with fewer pawns attacks: after an exchange one of his pawns is left weak.` }; }],
    ['break', 'The pawn break', 'One pawn push that opens the position in a way that helps you.', 'Find a pawn move that attacks the bottom or the top of his pawn chain.', (B, me, M) => {
      const he = opp(me), b = B.b; if (M.p !== 'p') return; const t = [-1, 1].map(d => on(file(M.to) + d, (M.to >> 3) + fwd(me))).filter(j => j >= 0 && b[j] && b[j].c === he && b[j].t === 'p'); if (t.length) return { sq: t, ar: [[M.from, M.to, 'move'], ...t.map(j => [M.to, j, 'hit'])], t: `Pushing the pawn to ${SQ(M.to)} attacks the pawn on ${t.map(SQ).join(' and ')}. It opens lines on the side where you are stronger.` }; }],
    ['storm', 'Weak spots near his king', 'His moved pawns in front of the king give your pawns something to attack.', 'When his king is on one side and yours is not there, push your pawns at it.', (B, me, M) => {
      const he = opp(me), b = B.b, k = S.kingOf(b, he), mk = S.kingOf(b, me); if (M.p !== 'p' || (file(k) > 2 && file(k) < 5) || Math.abs(file(mk) - file(k)) < 3 || Math.abs(file(M.to) - file(k)) > 2) return;
      const t = where(b, he, 'p').filter(j => Math.abs(file(j) - file(k)) <= 1 && rank(j, he) <= 3); if (t.length) return { sq: [k, ...t], ar: [[M.from, M.to, 'move']], t: `His king is on ${SQ(k)} and your king is far away: you can push your pawn without opening up your own king.` }; }],
    ['prophylaxis', 'Prevention: stop his idea first', 'Before making your own plan, ask what he wants to do next.', 'Find his best knight jump or pawn push and stop it.', (B, me, M) => {
      const he = opp(me), b = B.b; for (const i of where(b, he, 'n')) for (const j of safe(b, i)) { if (rank(j, he) < 3 || goes(Object.assign(b.slice(), { [i]: null, [j]: b[i] }), j).some(x => b[x] && b[x].c === me && VAL[b[x].t] >= 3) === false) continue;
        if (M.to === j || more(b, M.b, j, me)) return { sq: [j], ar: [[i, j, 'his']], t: `He wants to move his knight to ${SQ(j)}. Your move takes that square away first.` }; } }],
  ];

  /* ---------- positions ---------- */
  const made = r => ({ id: r[0], kind: r[1], lesson: r[2], type: r[3], rating: 0, fen: r[4], line: [r[5]], raw: r[6], pats: [], me: r[4].split(' ')[1] });
  let LIST = null;
  async function positions() { return LIST || (LIST = (await Bu.load('quiet')).map(made)); }
  /* the quiet moves of a calm position that are as good as the best: no capture, no check, the game still open */
  function calm(p) {
    if (p.calm) return p.calm; const all = Bu.at(p, 0), best = Math.max(...all.map(x => x.v));
    p.calm = []; if (best <= -25 || best >= 60) return p.calm;
    for (const x of all.filter(x => Bu.good(best, x.v)).sort((a, b) => (b.u === p.line[0]) - (a.u === p.line[0]) || b.v - a.v)) { const c = new Chess(p.fen), m = Bu.play(c, x.u); if (!m.captured && !m.promotion && !c.in_check()) p.calm.push({ u: x.u, m, c }); }
    return p.calm;
  }
  function target(p, q) {
    const b = S.read(p.fen);
    for (const z of calm(p)) { const M = { from: ix(z.m.from), to: ix(z.m.to), p: z.m.piece, b: S.read(z.c.fen()) }, x = q[4]({ b }, p.me, M);
      if (x) return { name: q[1], u: z.u, t: x.t, sq: x.sq.map(i => [SQ(i), 'hit']), ar: x.ar.map(a => [SQ(a[0]), SQ(a[1]), a[2]]), plan: q[3] }; }
    return null;
  }
  /* the puzzle then asks for the move that works on the target */
  const aimed = (p, x) => Object.assign({}, p, { quiet: x, line: [x.u || p.line[0]] });
  const FOUND = {};
  async function quietOf(id) {
    if (FOUND[id]) return FOUND[id]; const q = Q.find(x => x[0] === id), L = [];
    for (const p of await positions()) { if (p.kind !== 'mg' || +p.fen.split(' ')[5] < 8) continue; const x = target(p, q); if (x) L.push(aimed(p, x)); }
    return (FOUND[id] = L);
  }
  /* what Stockfish expects after the quiet move */
  function planFrames(p) {
    const best = Bu.at(p, 0).find(x => x.u === p.line[0]), c = new Chess(p.fen), out = [];
    [p.line[0], ...best.r].forEach((u, i) => { const m = Bu.play(c, u); if (m) out.push({ h: `${i % 2 ? 'He answers' : 'You play'} ${e(m.san)}`, fen: c.fen(), me: p.me, last: u.slice(0, 4), slide: true, t: i ? [] : [p.quiet.plan] }); });
    return out;
  }
  const explain = p => walk(p.quiet.name, [say('Find the target first', [p.quiet.t], p, { sq: p.quiet.sq }), say(`The quiet move: ${e(Bu.san(p.fen, p.line[0]))}`, [p.quiet.plan], p, { sq: p.quiet.sq, ar: [[p.line[0].slice(0, 2), p.line[0].slice(2, 4), 'move']] }), ...planFrames(p)]);
  const HINT = 'Nothing can be won right now. Count, use the five fingers, look from his side. Then ask: which quiet move puts pressure on the target?';
  const quietTask = p => ({ k: 'move', p, hint: p.quiet ? `<b>${p.quiet.name}.</b> ${p.quiet.plan}` : HINT });
  const qLesson = q => async () => { const L = shuffle(await quietOf(q[0])); if (!L.length) return [walk(q[1], [{ h: q[1], fen: '8/8/8/4k3/8/8/4K3/8 w - - 0 1', t: ['There is no position of this kind yet.'] }])];
    const [a, b, ...rest] = L; return [walk(q[1], [say(q[1], [`<b>The sign:</b> ${q[2]}`, `<b>The plan:</b> ${q[3]}`, 'When nothing is unprotected and there is no trick, step 2 continues: look for this.'], a, { sq: a.quiet.sq, ar: a.quiet.ar })]), explain(a), ...(b ? [explain(b)] : []), ...rest.slice(0, 5).map(quietTask)]; };
  /* a middlegame or ending without a named target */
  async function plain(ok, n = 1) { const L = shuffle((await positions()).filter(ok)).slice(0, n); return L.map(p => aimed(p, named(p))); }
  function named(p) { for (const q of Q) if (p.kind === 'mg') { const x = target(p, q); if (x) return x; }
    const loose = S.scan(p.fen).his.filter(t => t.f === 0)[0]; return { name: p.kind === 'eg' ? 'Endgame target' : 'Middlegame target', t: loose ? loose.t : 'Nothing is unprotected: make your weakest piece better and take more space.', sq: loose ? [[loose.sq, 'hit']] : [], ar: [], plan: p.kind === 'eg' ? 'In the ending the king should fight, and passed pawns are the targets.' : 'Improve your worst piece without leaving anything unprotected.' }; }

  /* ---------- micro-geometry ---------- */
  const G = [
    ['Quiet_Target_Creation_Or_Trap', 'Make a target, or trap one', 'No check and no capture: one quiet move makes two threats or takes away a piece’s last square.', 'quiet'],
    ['Critical_Square_Deflection_Interference', 'The critical square', 'Only one piece protects a square. Pull it away, or put a piece in between.', 'guard'],
    ['Line_Alignment_Pin_Skewer_XRay', 'Three pieces in one line', 'Two of his pieces are on one column, row or diagonal: your rook, bishop or queen belongs on that line.', 'line'],
    ['Fianchetto_King_Bishop_Target', 'The long diagonal and the king’s bishop', 'If the bishop in front of his castled king (g2 or g7) is gone or blocked, the squares around it become weak.', 'king'],
    ['Back_Rank_Critical_Square', 'The last-row square', 'His king has no escape square: find the one square on his last row that does not have enough defenders.', 'king'],
    ['Shielded_Line_Discovered', 'The hidden line', 'Your own piece blocks your rook, bishop or queen. Move it with a threat, and then both pieces attack.', 'line'],
    ['Intermezzo_And_Loose_Target', 'In between first', 'Before you take back, look for a check or a bigger threat that still wins the unprotected piece later.', 'loose'],
    ['Knight_L_Jump_Geometry', 'The knight jump shape', 'Two targets on squares of the same colour, a knight’s reach apart: there is one square from which a knight attacks both.', 'square'],
  ];
  async function geoOne(name, lv, not = [], file = 'geo') {
    const L = (await Bu.load(file))[name], order = [0, 1, -1, 2, -2, 3, -3, 4, -4].map(d => lv + d).filter(l => L[l] && L[l].length), l = order[0];
    let p; for (let i = 0; i < 12; i++) { const [k, n] = pick(L[l]), r = (await Bu.load(`${k}-${l}`))[n]; p = Bu.puzzle(r); if (!not.includes(p.id) && !Bu.st().seen.includes(p.id)) break; } return p;
  }
  const gLesson = g => async () => { const got = []; for (let i = 0; i < 8; i++) got.push(await geoOne(g[0], Math.floor(i / 3), got.map(p => p.id))); const [a, b, ...rest] = got;
    return [walk(g[1], [say(g[1], [`<b>The geometry:</b> ${g[2]}`, 'Find this shape on the board before you continue.'], a), F.key(a), ...F.line(a), ...F.wrong(a, 1)]), walk('The same shape again', [say('Another board', [g[2]], b), F.key(b), ...F.line(b)]),
      ...rest.slice(0, 5).map(p => ({ k: 'move', p, hint: `<b>${g[1]}.</b> ${g[2]}` })), ...make.burger(rest[5], 'short')]; };

  /* ---------- the app's own openings ---------- */
  let BOOK = null;
  const book = () => BOOK || (BOOK = new Promise((ok, no) => { if (window.AdamBook) return ok(); const s = document.createElement('script'); s.src = Bu.base + '../engines/adam2/adam-book.js'; s.onload = ok; s.onerror = () => { BOOK = null; no(new Error('book')); }; document.head.append(s); }).then(() => Object.entries(window.AdamBook.pos)));
  const FAM = { B: 'Basics lines', G: 'Gambits', O: 'Openings', S: 'Systems' };
  /* a book position (move 4 or later in shape) where he has something to mark */
  /* a rook still in its corner is loose in every opening: not worth marking */
  const loose = fen => S.scan(fen).his.filter(x => x.f === 0 && !(S.read(fen)[ix(x.sq)]?.t === 'r' && /^[ah][18]$/.test(x.sq)));
  async function bookOne(fam, not = []) {
    const L = (await book()).filter(([k, m]) => (!fam || m[0][2][0] === fam) && !not.includes(k)); let fen, m, t;
    for (let i = 0; i < 200; i++) { [fen, m] = pick(L); fen += ' 0 8'; if (fen.split(' ')[0].replace(/[\d/]/g, '').length > 30) continue; t = loose(fen).filter(x => !x.pawn)[0] || (i > 100 && loose(fen)[0]); if (t) break; }
    return fromBook(fen, m, t);
  }
  function fromBook(fen, m, t = loose(fen)[0]) {
    const top = m[0][0];
    return { id: 'book ' + fen, rating: 0, fen, me: fen.split(' ')[1], line: [top], pats: [], book: m.map(x => x[0]), raw: [''], lesson: m[0][2],
      quiet: { name: `${m[0][2]}: your opening`, t: t ? t.t : 'Notice what could become unprotected.', sq: t ? [[t.sq, 'hit']] : [], ar: [], plan: `This is the move from lesson ${m[0][2]}. Play it while keeping the targets in mind.` } };
  }
  const bookTask = p => ({ k: 'move', p, title: `Lesson ${p.lesson}`, hint: `Your opening, lesson ${p.lesson}. First say which of his pieces is unprotected, then play the course move.` });
  const oLesson = f => async () => { const L = []; for (let i = 0; i < 7; i++) L.push(await bookOne(f, L.map(p => p.fen.slice(0, -4)))); const a = L[0];
    return [walk(`${FAM[f]}: targets`, [say('Your openings have targets too', ['Every position here is from your own lessons. Before you play the move you know, do step 2 (find the targets).', a.quiet.t], a, { sq: a.quiet.sq })]), ...L.slice(1).flatMap((p, i) => (i % 2 ? [bookTask(p)] : [{ k: 'tap', side: 'his', p, set: 1 }, bookTask(p)]))]; };

  const EG = [['rook', 'Rook endings', t => t.startsWith('Rook')], ['minor', 'Bishop, knight and rook endings', t => /Minor|Bishop|Knight/.test(t)], ['queen', 'Queen and pawn endings', t => /Queen|^Pawn/.test(t)]];
  const eLesson = x => async () => { const L = await plain(p => p.kind === 'eg' && x[2](p.type), 7); return [walk(x[1], [say(x[1], ['These endings come from your own openings. Count, find the passed pawns and the unprotected pawns, then bring your king forward.'], L[0], { sq: L[0].quiet.sq })]), explain(L[0]), ...L.slice(1).map(quietTask)]; };
  const mLesson = f => async () => { const L = await plain(p => p.kind === 'mg' && p.lesson[0] === f, 7); return [walk(`After your ${FAM[f].toLowerCase()}`, [say('The middlegame after your opening', ['Nothing is unprotected yet? Then look for quiet targets: weak pawns, safe strong squares, open columns, his worst piece.', L[0].quiet.t], L[0], { sq: L[0].quiet.sq })]), explain(L[0]), ...L.slice(1).map(quietTask)]; };

  /* ---------- the 64 themes of the course, and the positions of the app's own exercises ---------- */
  const THEMES = 'advancedPawn advantage anastasiaMate arabianMate attackingF2F7 attraction backRankMate bishopEndgame blindSwineMate bodenMate capturingDefender castling clearance cornerMate crushing defensiveMove deflection discoveredAttack discoveredCheck doubleBishopMate doubleCheck dovetailMate enPassant endgame epauletteMate equality exposedKing fork hangingPiece hookMate interference intermezzo killBoxMate kingsideAttack knightEndgame long mate mateIn1 mateIn2 mateIn3 middlegame morphysMate opening operaMate pawnEndgame pillsburysMate pin promotion queenEndgame queensideAttack quietMove rookEndgame sacrifice short skewer smotheredMate swallowstailMate trappedPiece triangleMate underPromotion veryLong vukovicMate xRayAttack zugzwang'.split(' ');
  const words = t => t.replace(/([a-z])([A-Z0-9])/g, '$1 $2').replace(/^./, c => c.toUpperCase());
  async function courseOne(lab) {
    const L = (await Bu.load('../coursex')).filter(r => r[1].startsWith('PuzzleLab') === lab), seen = Bu.st().seen; let r; for (let i = 0; i < 12; i++) { r = pick(L); if (!seen.includes('cx ' + r[0])) break; }
    const [id, title, fen, u] = r, t = loose(fen)[0], name = lab ? 'Puzzle-Lab position' : title;
    return { id: 'cx ' + id, rating: 0, fen, me: fen.split(' ')[1], line: [u], book: [u], pats: [], raw: [''], lesson: lab ? 'Puzzle-Lab' : id.split('.')[0], no: 'is not the answer of this exercise',
      quiet: { name, t: t ? t.t : 'Nothing of his is unprotected: look at lines, defenders, the king and important squares.', sq: t ? [[t.sq, 'hit']] : [], ar: [], plan: 'This is the answer of the app’s own exercise. Say which target this move works on.' } };
  }

  /* ---------- the course parts and the lab ---------- */
  const PARTS = [
    ['🔬 Micro-geometry', 'Eight exact shapes on 10,000 new puzzles', G.map((g, i) => [`mg${i + 1}`, g[1], g[2], gLesson(g)])],
    ['🧭 Quiet targets', 'What to look for when nothing can be taken', Q.map(q => [`qp-${q[0]}`, q[1], q[2], qLesson(q)])],
    ['📖 Your openings', 'Targets in the lines of this app', Object.keys(FAM).map(f => [`op-${f}`, `${FAM[f]}: targets`, 'Mark the target, play the course move', oLesson(f)])],
    ['⚔ Your middlegames', 'The positions that come after your openings', Object.keys(FAM).map(f => [`mm-${f}`, `After your ${FAM[f].toLowerCase()}`, 'Quiet plans checked by Stockfish', mLesson(f)])],
    ['♔ Your endings', 'Targets are now squares and pawns', EG.map(x => [`eg-${x[0]}`, x[1], 'Endings from your own openings', eLesson(x)])],
  ];
  const LAB = [['Micro-geometry', G.map(g => [`geo:${g[0]}`, g[1]])], ['Quiet targets', Q.map(q => [`q:${q[0]}`, q[1]])], ['Your app lines', [['book', 'Opening targets'], ['course', 'Course exercises with targets'], ['plab', 'Puzzle-Lab positions with targets'], ['mg', 'Middlegames after your openings'], ...EG.map(x => [`eg:${x[0]}`, x[1]])]], ['Course themes (Lichess)', THEMES.map(t => [`th:${t}`, words(t)])]];
  /* upgrade v6: puzzles by the opening they came from */
  LAB.push(['Openings, gambits and systems', 'Alekhine_Defense Benko_Gambit Benoni_Defense Bishops_Opening Blackmar-Diemer_Gambit Caro-Kann_Defense Catalan_Opening Center_Game Colle_System Danish_Gambit Dutch_Defense English_Opening Englund_Gambit Four_Knights_Game French_Defense Grunfeld_Defense Italian_Game Kings_Gambit Kings_Indian_Defense London_System Modern_Defense Nimzo-Indian_Defense Petrovs_Defense Philidor_Defense Pirc_Defense Ponziani_Opening Queens_Gambit_Accepted Queens_Gambit_Declined Queens_Indian_Defense Reti_Opening Ruy_Lopez Scandinavian_Defense Scotch_Game Semi-Slav_Defense Sicilian_Defense Slav_Defense Torre_Attack Trompowsky_Attack Vienna_Game'.split(' ').map(o => [`th:op_${o}`, o.replace(/_/g, ' ').replace(/ (Defense|Defence)$/, ' Defence')])]);
  const label = v => { for (const g of LAB) for (const o of g[1]) if (o[0] === v) return o[1]; return ''; };
  /* one lab puzzle of an upgrade choice */
  async function labOne(v, lv) {
    if (v.startsWith('geo:')) return geoOne(v.slice(4), lv);
    if (v === 'book') return bookOne('');
    if (v === 'course' || v === 'plab') return courseOne(v === 'plab');
    if (v.startsWith('th:')) return geoOne(v.slice(3), lv, [], 'themes');
    const seen = Bu.st().seen, fresh = L => { const n = L.filter(p => !seen.includes(p.id)); return Object.assign({}, pick(n.length ? n : L)); };
    if (v.startsWith('q:')) return fresh(await quietOf(v.slice(2)));
    const x = EG.find(y => `eg:${y[0]}` === v), p = fresh((await positions()).filter(q => (x ? q.kind === 'eg' && x[2](q.type) : q.kind === 'mg'))); p.quiet = named(p); return p;
  }
  window.BurgerUpgrade = { book, fromBook, bookTask, PARTS, LAB, label, labOne, quietOf, targets: Q.map(q => q[0]) };
})();
