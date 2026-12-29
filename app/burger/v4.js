/* Burger upgrade, last part: ten pawn structures, sixty "picture" drills and the theory endings.
   drills.json: Lichess puzzle lines. endgames.json: every move that keeps the result, from the Syzygy tablebase (tools/burger/endgames.py). */
(() => {
  const Bu = window.Burger, S = window.BurgerScan, U = window.BurgerUpgrade, { pick, shuffle, e, frames: F } = Bu, { ix } = S;
  const walk = (title, frames) => ({ k: 'walk', title, frames }), sq = L => L.split(' ').filter(Boolean).map(q => [q, 'hit']), ar = L => L.split(' ').filter(Boolean).map(a => [a.slice(0, 2), a.slice(2, 4), 'move']);

  /* ---------- pawn structures: [id, name, moves, skeleton, target squares, targets, plan, break arrows] ---------- */
  const ST = [
    ['iqp', 'Isolated queen pawn', 'e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3 e6 Nf3 Be7 cxd5 Nxd5 Bd3 Nc6 O-O O-O', 'Pd4 !Pc !Pe', 'd4 d5', 'The pawn on d4 has no neighbour. Black holds the square d5 in front of it. White has the squares e5 and c5.', 'White keeps pieces on and plays Ne5 or the break d5. Black blockades on d5 and trades minor pieces to reach the ending.', 'd4d5'],
    ['carlsbad', 'Carlsbad and the minority attack', 'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 c6 e3 Be7 Bd3 Nbd7 Qc2 O-O Nf3 Re8 O-O Nf8', 'Pd4 !Pc pc6 pd5 !pe', 'c6 b7', 'After b4-b5 one of his pawns on c6 or b7 becomes weak. Black looks at the square e4 and the king side.', 'White: Rb1, b4, b5. Black: a knight to e4 and play on the king side.', 'b2b4'],
    ['maroczy', 'Maroczy bind', 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 c4 Bg7 Be3 Nf6 Nc3 d6 Be2 O-O O-O', 'Pc4 Pe4 !Pd pd6', 'd5 d6', 'The square d5 belongs to White. The pawn on d6 stands on a half open file.', 'White holds d5 and squeezes slowly. Black prepares b5 or f5.', 'b7b5 f7f5'],
    ['hedgehog', 'Hedgehog', 'c4 c5 Nf3 Nf6 Nc3 e6 g3 b6 Bg2 Bb7 O-O Be7 d4 cxd4 Qxd4 d6 Rd1 a6 b3 Nbd7', 'pa6 pb6 pd6 pe6 Pc4', 'd6 b6', 'White hits d6 and the dark squares by b6. Black waits to hit c4 and e4.', 'Black coils behind the third row and breaks with b5 or d5 when a white piece is loose.', 'b6b5 d6d5'],
    ['french', 'French pawn chain', 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6', 'Pd4 Pe5 pd5 pe6', 'd4 f7', 'The foot of the chain is the target: d4 for Black. White looks at the king side, f7 and h7.', 'Black: c5 and f6, pile up on d4. White: hold d4 and storm with f4-f5.', 'c5d4 f7f6'],
    ['kid', 'King’s Indian chain', 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7', 'Pd5 Pe4 pd6 pe5', 'c7 e4', 'Each side attacks where its chain points: White on the queen side, Black on the king side.', 'White: c5. Black: f5, f4, g5. It is a race.', 'c4c5 f7f5'],
    ['benoni', 'Benoni', 'd4 Nf6 c4 c5 d5 e6 Nc3 exd5 cxd5 d6 e4 g6 Nf3 Bg7 Be2 O-O O-O', 'Pd5 pc5 pd6', 'd6 e4', 'The pawn on d6 is the backward target. Black hits e4 and has more pawns on the queen side.', 'White: the break e5. Black: a6 and b5.', 'e4e5 b7b5'],
    ['hanging', 'Hanging pawns', 'd4 d5 c4 e6 Nf3 Nf6 Nc3 Be7 Bg5 h6 Bh4 O-O e3 b6 Be2 Bb7 Bxf6 Bxf6 cxd5 exd5 O-O c5 dxc5 bxc5', 'pc5 pd5 !pb !pe', 'c5 d5', 'Two pawns side by side with no neighbour. Attack them until one must advance, then take the hole behind it.', 'The attacking side hits both. The owner keeps the pieces active and picks the moment for d4 or c4.', 'd5d4'],
    ['stonewall', 'Stonewall', 'd4 f5 g3 Nf6 Bg2 e6 Nf3 d5 O-O Bd6 c4 c6', 'pc6 pd5 pe6 pf5', 'e5 c8', 'The hole on e5 and the shut in bishop on c8 are your targets. His dream is a knight on e4 and an attack.', 'Trade his good bishop and put a knight on e5.', 'f3e5'],
    ['slav', 'Slav and Semi-Slav', 'd4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3 Nbd7 Bd3', 'pc6 pd5 pe6 Pc4 Pd4', 'c8 b2', 'His bishop on c8 is shut in. After a queen move the pawn b2 can fall.', 'Black frees the bishop with dxc4 and b5, or breaks with c5 or e5.', 'c6c5 e6e5'],
  ];
  const fits = (b, rule) => rule.split(' ').every(r => { const no = r[0] === '!', x = no ? r.slice(1) : r, c = x[0] === 'P' ? 'w' : 'b'; return no ? !b.some((p, i) => p && p.c === c && p.t === 'p' && 'abcdefgh'[i & 7] === x[1]) : !!b[ix(x.slice(1))] && b[ix(x.slice(1))].c === c && b[ix(x.slice(1))].t === 'p'; });
  const sLesson = x => async () => {
    const [id, name, moves, rule, t, targets, plan, br] = x, c = new Chess(); moves.split(' ').forEach(m => c.move(m)); const fen = c.fen(), me = fen.split(' ')[1];
    const found = shuffle((await U.book()).filter(([k]) => fits(S.read(k), rule))).slice(0, 5).map(([k, m]) => U.bookTask(U.fromBook(k + ' 0 12', m)));
    const others = shuffle(ST.filter(y => y !== x)).slice(0, 3);
    return [walk(name, [{ h: name, fen, me, t: ['Learn the pawn skeleton first. The pieces come and go, the pawns stay.'] }, { h: 'Step 2: the targets', fen, me, sq: sq(t), t: [targets] }, { h: 'Step 3: the plan', fen, me, sq: sq(t), ar: ar(br), t: [plan] }]),
      { k: 'ask', fen, title: name, q: 'What is the plan in this structure?', opts: shuffle([[plan, true], ...others.map(y => [y[6], false])]), note: targets, kind: name },
      { k: 'ask', fen, title: name, q: 'Where do you look in step 2?', opts: shuffle([[targets, true], ...others.map(y => [y[5], false])]), note: plan, kind: name }, ...found];
  };

  /* ---------- picture drills ---------- */
  const drills = () => Bu.load('../drills');
  const dLesson = n => async () => { const out = [walk(`Picture drill ${n + 1}`, [{ h: 'Do not move the pieces', fen: (await drills())[n * 10][2], t: ['Read one move at a time. After each, say three things: which square is now <b>empty</b>, what is now <b>loose</b>, which <b>line</b> has opened.', 'Then answer the questions from the picture in your head.'] }])];
    for (const [, , fen, line] of (await drills()).slice(n * 10, n * 10 + 10)) out.push(...(await Bu.deep.slowItems(0, { fen, L: line.split(' '), me: fen.split(' ')[1] })).slice(0, 3)); return out; };

  /* ---------- theory endings ---------- */
  const EG = {
    lucena: ['Lucena: build the bridge', 'd4 c8', 'Your pawn is one step from queening and your king hides in front of it. Cut his king off, then put your rook on the fourth rank as a bridge against the checks.'],
    philidor: ['Philidor: the third rank', 'a6 e5', 'Keep your rook on your third rank so his king cannot come forward. Only when the pawn steps there, go to the far end and check from behind.'],
    vancura: ['Vancura: side checks', 'a4 f6', 'Against a rook pawn your rook attacks the pawn from the side and checks from far away when his king leaves it.'],
    wrongbishop: ['The wrong bishop: a fortress', 'h8', 'Your king stands in the corner. His bishop can never chase it from h8, because it walks on the other colour. Stay in the corner.'],
    rightbishop: ['The right bishop wins', 'h8', 'Here the bishop walks on the colour of h8, so there is <b>no fortress</b>. White wins if Black’s king is kept out of the corner.'],
    oppbishops: ['Opposite coloured bishops', 'd6', 'The square in front of the pawn has the colour his bishop cannot reach. Blockade there and nothing can happen.'],
    queenpawn: ['Queen against a pawn', 'c2 c1', 'Check until his king must stand in front of his own pawn. That one free move lets your king come closer.'],
    opposition: ['Opposition and key squares', 'c6 d6 e6', 'The key squares in front of the pawn decide. Whoever has to move gives way. See what the tablebase says before you hope for a win.'],
    knightpawn: ['Knight against a rook pawn', 'a1 b3 c2', 'The knight must control the queening square or a square that leads to it, while your king comes back.'],
  };
  const RES = { 1: 'You can win this.', 0: 'With correct play this is a draw.', '-1': 'This is lost against correct play. Put up the longest fight.' };
  const gLesson = id => async () => {
    const [name, t, text] = EG[id], d = (await Bu.load('../endgames'))[id], me = d.steps[0][0].split(' ')[1];
    return [walk(name, [{ h: name, fen: d.steps[0][0], me, sq: sq(t), t: [text, `<b>Tablebase:</b> ${RES[d.result]}`] }]),
      ...d.steps.map(([fen, keep, best], i) => ({ k: 'move', title: `${name} · move ${i + 1}`, hint: text, p: { id: `eg ${id} ${i}`, rating: 0, fen, me, line: [best], book: keep, pats: [], raw: [''], no: d.result ? 'throws the win away' : 'loses the draw', also: 'keeps the result too', quiet: { name, t: text, sq: sq(t), ar: [], plan: RES[d.result] } } })),
      walk('Play it again from memory', [{ h: 'Say the rule', fen: d.steps[0][0], me, sq: sq(t), t: [text] }])];
  };

  U.PARTS.push(
    ['🧱 Pawn structures', 'Targets, plan and break of ten classic skeletons', ST.map(x => [`ps-${x[0]}`, x[1], 'Skeleton, targets, plan', sLesson(x)])],
    ['🎞 Picture drills', 'Sixty lines played only in your head', [0, 1, 2, 3, 4, 5].map(n => [`vd-${n + 1}`, `Drills ${n * 10 + 1} to ${n * 10 + 10}`, 'Empty square, loose piece, open line', dLesson(n)])],
    ['🏁 Theory endings', 'Checked move by move with the tablebase', Object.keys(EG).map(id => [`th-${id}`, EG[id][0], 'Play it until it is automatic', gLesson(id)])],
  );
})();
