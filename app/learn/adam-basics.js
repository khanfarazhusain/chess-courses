/* Learn like Adam: the basics. One small skill behind every question of the six steps, each with a short lesson, shortcuts and practice without end.
   AdamBasics = { DRILLS, STEPS, CORE, needs(lesson), make(id, p) }. A drill:
   { id, step, t, goal: seconds, deep: Adam must calculate (slower), late: only later in a game, when(c): which boards fit, what, how: [], fast: [shortcuts] }
   make(id, p) turns a position of Adam (AdamGen.pack) into one question with his answer, or null when the board does not fit. */
(function (root) {
  const node = typeof module !== 'undefined' && module.exports, G = node ? require('./adam-gen.js') : root.AdamGen;
  const C = () => root.AdamCore || (node ? require('../engines/adam2/adam-core.js') : null), Lib = () => root.Chess || global.Chess, game = f => new (Lib())(f);
  /* quick looks at a board, before Adam is asked: they find the rare boards that a drill needs */
  const look = f => c => { const K = C(), a = K.fromChess(c), me = c.turn(); return f(K, a, me, me === 'w' ? 'b' : 'w'); };
  const pinnedMan = look((K, a, me) => K.pinned(a, me).size > 0), focal = look((K, a, me, him) => K.kingZone(a, him).some(z => K.attackers(a, z, me).length > 1)), runner = look((K, a, me, him) => a.some((x, i) => x && x.t === 'p' && K.isPassed(a, i, x.c)));
  const STEPS = [['Guard', 'What can he do to me?'], ['Strike', 'What can I force?'], ['Read', 'What kind of position is it?'], ['Aim', 'What is my target?'], ['Improve', 'Which move helps most?'], ['Move', 'Calculate, then play.']];
  const DRILLS = [
    { id: 'last', step: 0, t: 'What did his last move change?', goal: 8, what: 'Every move does two things: it does something new, and it stops doing something old. Most players see only the new thing.',
      how: ['Look at the square he came to: what does the piece hit from there?', 'Look at the square he left: what did the piece guard from there?', 'Look behind the square he left: is a line open now for his bishop, rook or queen?'],
      fast: ['Start with the square he left. The hidden change is nearly always there.', 'A pawn move can never go back. Look at the two squares it does not guard any more.', 'Nothing new, nothing left, no line? Then say "nothing" at once and think about your own move.'] },
    { id: 'attack', step: 0, t: 'What does his moved piece attack?', goal: 7, what: 'The piece that just moved is the one most likely to hurt me. I name every man of mine that it hits now.',
      how: ['Put your eyes on the piece that moved.', 'Follow all its lines, one direction after the other, until something stands in the way.', 'Name each man of mine at the end of a line.'],
      fast: ['Bishop: two diagonals. Rook: one file and one rank. Queen: both.', 'A knight always hits squares of the other colour. On a light square it hits only dark squares.', 'A pawn hits only two squares, both diagonal in front of it.'] },
    { id: 'next', step: 0, t: 'If I do nothing, what can he do?', goal: 12, what: 'I imagine that it is his turn again. What would he do? That is his threat.',
      how: ['First his checks: is one of them mate?', 'Then my men that he attacks: is one without a guard, or attacked more often than guarded?', 'Then a cheap man against a dear one: his pawn hits my piece, his knight hits my rook.', 'Nothing found? Then I am free to play my own plan.'],
      fast: ['Look only at my men that he touches. The others are not in danger on the next move.', 'A pawn that hits a piece is always a threat, also when the piece is guarded.', 'Mate first, then the queen, then rooks, then the small pieces.'] },
    { id: 'myloose', step: 0, t: 'My loose pieces', goal: 9, what: 'A loose piece is a man of mine that nobody guards. Most tactics work because something is loose.',
      how: ['Go over my men one by one, the big ones first.', 'Ask for each one: if he takes it, can I take back?', 'If the answer is no, it is loose, also when he does not attack it yet.'],
      fast: ['Pieces far away from the others are loose most often: rooks in the corner, a knight on the side.', 'Pawns: the one at the back of a chain has no pawn behind it. Check it.', 'Two loose pieces are a warning: he looks for a double attack.'] },
    { id: 'pin', step: 0, t: 'My pinned men', goal: 8, when: pinnedMan, what: 'A pinned man stands between his bishop, rook or queen and something more valuable of mine. It cannot leave, and it guards nothing for sure.',
      how: ['Start at my king. Look along the lines to his bishops, rooks and queen.', 'Is exactly one man of mine on such a line? It is pinned.', 'Do the same from my queen.'],
      fast: ['Go from my king outwards, not from his pieces. That is only eight directions.', 'No bishop, rook or queen of his on that line? Skip it at once.'] },
    { id: 'check', step: 0, t: 'I am in check: how many ways out?', goal: 15, when: c => c.in_check() && c.moves().length < 9, what: 'A check has three answers only: take the checking piece, put something between, or move the king.',
      how: ['Can I take the piece that gives check? Count each way.', 'Can I block the line? A knight check cannot be blocked.', 'Which squares next to my king are free and not attacked?'],
      fast: ['Take, block, move: always in this order.', 'Two pieces give check at once? Then only the king can move.', 'The king cannot step back along the line of the check.'] },

    { id: 'hisloose', step: 1, t: 'His loose pieces', goal: 8, what: 'The same look, now at his side. Every man of his without a guard is a target for a double attack.',
      how: ['Go over his men, the big ones first.', 'Ask: if I take it, can he take back?', 'If not, it is loose. Remember the square.'],
      fast: ['His last move often made something loose. Look there first.', 'Two loose men? Look for one move of my queen or knight that hits both.', 'Loose man and open king? Look for a check that also hits the man.'] },
    { id: 'checks', step: 1, t: 'Find every check', goal: 12, what: 'A check is the most forcing move. I list all of them, also the silly ones. I judge them later.',
      how: ['Stand on his king and look out like a queen: along these lines my queen, rooks and bishops give check.', 'Look out like a knight: on these squares my knight gives check.', 'Is one of my men standing in front of my own rook, bishop or queen? If it moves away, that is a check too.'],
      fast: ['Start from his king, never from my pieces. That way none is missed.', 'My knight gives check from squares of the other colour than his king stands on.', 'Do not forget pawns, and a pawn that becomes a queen with check.'] },
    { id: 'captures', step: 1, t: 'Find every capture', goal: 14, what: 'I list every man of his that I can take, with every piece that can take it. Bad captures are on the list too: a sacrifice looks bad at first.',
      how: ['Go over his men, not over mine: queen, rooks, bishops, knights, pawns.', 'For each one: which of my men can take it?', 'Two of my men can take the same one? Those are two captures.'],
      fast: ['Queen and rooks of mine: look to the end of every line.', 'Pawns take diagonally. This capture is missed most often.', 'If a pinned man of mine would take, look twice: maybe it is not allowed.'] },
    { id: 'threats', step: 1, t: 'Quiet moves that make a threat', goal: 25, deep: 1, what: 'No check, no capture, but if he does nothing I win something. Adam looks for these after checks and captures.',
      how: ['Take his loose men and his big pieces.', 'Which move of mine attacks one of them that I do not attack yet?', 'Also look for mate in one that I could threaten.', 'Is his own threat bigger? Then mine does not count.'],
      fast: ['Pawn moves that hit a piece come first: they cost nothing.', 'Then small pieces that hit rooks and the queen.', 'Use the list of his loose pieces. A threat needs a target.'] },
    { id: 'quiet', step: 1, t: 'The safe quiet move', goal: 20, deep: 1, what: 'Maybe nothing can be forced. Then one good quiet move must be ready. Adam tries them all and keeps the one that leaves him best.',
      how: ['Take a quiet move and put the piece on its new square in your head.', 'Can he take it there? What did it leave without a guard?', 'If he can take nothing, the move is safe.'],
      fast: ['A square that his pawn hits is never safe for a piece.', 'Look at the old square too: a guard that walks away loses a man.', 'Of two safe moves take the one that brings a sleeping piece to life.'] },

    { id: 'count', step: 2, t: 'Count the pieces', goal: 9, what: 'Pawn 1, knight 3, bishop 3, rook 5, queen 9. I must know who has more before I make a plan.',
      how: ['Do not add everything. Cross out what both sides have.', 'Queen against queen, rook against rook, small piece against small piece.', 'Count the pawns last: only the difference.'],
      fast: ['Only the difference counts. Nobody needs the total.', 'Rook against bishop or knight: two points more for the rook.', 'After every capture in a game change the difference, so you never start again.'] },
    { id: 'phase', step: 2, t: 'Which phase is it?', goal: 7, what: 'Opening, middlegame or endgame: the phase tells me what to do. Adam does not count moves. He looks at the pieces.',
      how: ['Has he 10 points or less in pieces, without pawns? Or do both sides have 13 or less? Endgame.', 'If not: are my small pieces out, is my king safe, do my rooks see each other? If one answer is no: opening.', 'All three are yes: middlegame.'],
      fast: ['Queens on the board with a rook each? It cannot be an endgame.', 'Look at my back rank: a bishop or knight still at home means opening.', 'Two rooks are 10 points. Rook and small piece are 8.'] },
    { id: 'centre', step: 2, t: 'What is the centre like?', goal: 7, what: 'The pawns on the d and e files decide if pieces are fast or slow.',
      how: ['Look only at the pawns on the d and e files.', 'All gone or nearly gone: open. One missing on one side: half open.', 'Locked head to head: closed. Some locked: nearly closed.', 'They can still take each other or push: undecided.'],
      fast: ['Forget all other pawns for this question.', 'Open: speed and bishops. Closed: knights and the wings.', 'Undecided: before each move ask what happens if he takes and if he pushes.'] },
    { id: 'kings', step: 2, t: 'Compare the two kings', goal: 9, what: 'The king with less cover is a target. If it is mine, I am careful. If it is his, I look for an attack.',
      how: ['Where do they stand: same side, other sides, or still in the middle?', 'Count the pawns in front of each king, up to three.', 'Fewer pawns means less cover.'],
      fast: ['King in the middle: look for a way to open the centre.', 'Kings on different sides: speed counts, pawns run.', 'Three pawns not moved: no quick attack.'] },
    { id: 'files', step: 2, t: 'Which file is open?', goal: 7, what: 'A file without pawns is a road for rooks.',
      how: ['Look at the pawns only and go from the a-file to the h-file.', 'No pawn on it: open. Only his pawn: half open for me.'],
      fast: ['Say the letters of the files with my pawns, then his. The missing letter is the open file.', 'After every pawn capture a file changes. Look there first.'] },
    { id: 'weak', step: 2, t: 'His weak pawns', goal: 9, what: 'A pawn is weak when no pawn of his stands on the file beside it, or when two stand on one file. Only pieces can guard it.',
      how: ['Take his pawns one by one.', 'Is there a pawn of his on the next file, left or right? If not, it is alone: weak.', 'Two pawns on one file: both are weak.'],
      fast: ['Look for gaps in his pawn row. The pawns beside a gap are the ones to check.', 'A weak pawn on a file that is open for me is the best target.'] },
    { id: 'passers', step: 2, t: 'Passed pawns', goal: 9, late: 1, when: runner, what: 'A passed pawn has no enemy pawn in front of it, and none on the files beside it. Only pieces and the king can stop it.',
      how: ['Take a pawn. Look forward on its file and on the two files beside it.', 'No enemy pawn there: it is passed.', 'Do it for my pawns and for his.'],
      fast: ['Start with the pawns that are furthest forward.', 'Where one side has more pawns on a wing, a passed pawn will come.', 'Mine I push, his I stop. A rook belongs behind both.'] },

    { id: 'attackking', step: 3, t: 'Can I attack his king now?', goal: 14, when: c => focal(c) || Math.random() < .05, what: 'An attack starts at one square next to his king that two of my pieces hit. Adam calls it a focal square. A real attack needs more hits around the king than he has guards.',
      how: ['Look at the squares next to his king.', 'Is one of them hit by two of my pieces? That is my focal square.', 'No such square: not yet. First bring pieces nearer.', 'Such a square, but he still has more guards: add one more piece with each move.', 'More hits than guards around the king: attack now.'],
      fast: ['Count my pieces that look at his king. None or one: the answer is no.', 'Queen and bishop on one diagonal, or queen and rook on one file, make a focal square at once.', 'A knight on the fifth rank near his king is nearly always part of the attack.'] },
    { id: 'target', step: 3, t: 'My best target', goal: 12, what: 'A plan needs an address: one man of his that is hard to guard.',
      how: ['First his loose men, then his weak pawns.', 'Which one can I reach with the most pieces?', 'Which one can he guard with the fewest?'],
      fast: ['A pawn that cannot move is a better target than one that can run.', 'A target on an open file: my rooks are there already.', 'Attack it once more than he guards it.'] },
    { id: 'job', step: 3, t: 'What is the job of my next move?', goal: 10, deep: 1, what: 'Winning, better, equal or worse: each one asks for a different kind of move.',
      how: ['Say who is better, in one word.', 'Winning: trade pieces and take away his chances.', 'Better: press on one weakness, then on a second.', 'Equal: improve my pieces and set him problems.', 'Worse: defend, but keep my pieces active.'],
      fast: ['Ahead by a rook or a piece: trade.', 'Ahead by a little: do not hurry.', 'Behind: do not trade pieces, trade pawns.'] },
    { id: 'kingwalk', step: 3, t: 'Can my king come out?', goal: 8, late: 1, when: c => points(c) <= 15, what: 'With few pieces left the king is strong. With many pieces left he is a target.',
      how: ['Count his pieces without pawns.', '10 points or less: my king may walk to the centre.', 'More than 10: my king stays safe.'],
      fast: ['His queen alone is 9. Queen and a small piece: stay at home.', 'Two rooks are 10: just enough to walk, but carefully.', 'One rook, or two small pieces: walk at once.'] },

    { id: 'squares', step: 4, t: 'Count the squares of a piece', goal: 9, what: 'A piece is worth as much as it can do. The number of squares it reaches shows how active it is.',
      how: ['Go in one direction until something stands in the way.', 'A man of mine: stop before it. A man of his: count that square and stop.', 'Add the directions.'],
      fast: ['Knight: eight in the middle, four on the side, two in the corner. Take away the ones with my own men.', 'Bishop and rook: count each direction and add only four numbers.', 'Queen: count her as a rook, then as a bishop.'] },
    { id: 'worst', step: 4, t: 'My least active piece', goal: 10, what: 'When there is nothing to win, I improve the piece that does the least.',
      how: ['Look at my knights, bishops, rooks and queen.', 'Count the squares of the ones that look shut in.', 'The smallest number is my least active piece.'],
      fast: ['Do not count all of them. Two or three look bad at once: count only those.', 'Look first at pieces that never moved.', 'A bishop behind its own pawns is a usual answer.'] },
    { id: 'safe', step: 4, t: 'Is this move safe?', goal: 12, what: 'A move is safe when he can win nothing right after it.',
      how: ['Put the piece on its new square. Who attacks it there, who guards it?', 'What did it guard before? Is that man safe now?', 'Did it open a line to something of mine?'],
      fast: ['His pawns first: a square hit by a pawn is not safe for a piece.', 'New square, old square, open line: three looks and the answer is there.'] },
    { id: 'choose', step: 4, t: 'Choose between safe moves', goal: 20, deep: 1, what: 'All moves are safe. Now Adam adds up the points of his rules and takes the move with the most points.',
      how: ['Is a piece still at home? Bringing it out comes first.', 'Does one of the moves hit something or take an open file?', 'Does one of them help two things at once?', 'Avoid moves that push pawns in front of my own king.'],
      fast: ['A move that does two jobs beats a move that does one.', 'Toward the centre is better than toward the side.', 'Still equal? Move the least active piece.'] },

    { id: 'exchange', step: 5, t: 'Count a trade on one square', goal: 14, what: 'He can take back, then I can take back. Who is ahead when it stops? This is the smallest calculation, and it is needed all the time.',
      how: ['What do I take, and what is it worth?', 'Can he take back? Then I lose the piece that took.', 'Can I take again? Go on, always with the cheapest man first.', 'Each side may stop when going on would lose more.'],
      fast: ['Cheap takes dear: always good.', 'Same value and I have more attackers than he has guards: good.', 'Dear takes cheap and he can take back: bad, whatever the numbers are.'] },
    { id: 'answer', step: 5, t: 'His best answer', goal: 20, deep: 1, what: 'My move is only as good as his best answer to it. So I play for him, and I play well.',
      how: ['His checks first.', 'Then his captures, first on the piece I just moved.', 'Then the man he must save or the threat he can make.', 'Take the answer that is worst for me.'],
      fast: ['Did I leave something without a guard? His best answer is often there.', 'If a capture wins a piece, stop looking at quiet answers.', 'Never count with the answer you hope for.'] },
    { id: 'gain', step: 5, t: 'What changed hands?', goal: 15, deep: 1, what: 'After a line I say who took what. Without that, calculation has no result.',
      how: ['Read the line move by move.', 'Every "x" is a capture: put my captures on one hand, his on the other.', 'Cross out what is equal on both hands.'],
      fast: ['Only moves with an "x" matter for this question.', 'Knight for bishop is even.', 'Rook for a small piece is two points.'] },
    { id: 'word', step: 5, t: 'Say one word at the end', goal: 15, deep: 1, what: 'Winning, better, equal, worse, losing. At the end of every line I say one word. Then I can compare moves.',
      how: ['Count the pieces: that gives the first word.', 'Is a king in danger? That moves the word up or down.', 'Whose pieces do more? That moves it a little.'],
      fast: ['For Adam: about two and a half pawns ahead is winning, more than half a pawn is better.', 'A whole piece more with safe kings: winning.', 'Nothing special on either side: equal.'] },
    { id: 'calc', step: 5, t: 'Calculate one move', goal: 30, deep: 1, what: 'Now all parts together: my move, his best answer, what changed hands, one word.',
      how: ['Play his best answer on the board.', 'Say what changed hands.', 'Say the word for my position.'],
      fast: ['One line, to the end, once. Do not start again in the middle.', 'Checks and captures first, for both sides.', 'Stop when nothing can be taken any more.'] },
  ];
  const byId = id => DRILLS.find(d => d.id === id), PTS = { p: 0, n: 3, b: 3, r: 5, q: 9, k: 0 };
  function points(c) { let n = 0; for (const row of c.board()) for (const x of row) if (x && x.color !== c.turn()) n += PTS[x.type]; return n; }

  const FROM = { last: 'last', attack: 'attack', next: 'threat', myloose: 'loose', pin: 'pin', check: 'check', hisloose: 'target', checks: 'find-check', captures: 'find-capture', threats: 'find-threat', quiet: 'safe-one', count: 'count', phase: 'phase', centre: 'centre', kings: 'kings', files: 'files', weak: 'weak',
    target: 'goal', job: 'job', kingwalk: 'king', worst: 'worst', choose: 'rule' };
  const cap = s => s[0].toUpperCase() + s.slice(1), pts = n => `${n} point${n === 1 ? '' : 's'}`;
  function make(id, p, level) {
    const d = byId(id), K = C(), g = game(p.f), me = g.turn(), him = me === 'w' ? 'b' : 'w', a = K.fromChess(g), base = { step: '', top: d.t, fen: p.f, side: me, s: d.step }, seed = p.f + id;
    const pick = (t, right, wrong, w, x) => { const o = G.shuffle([right, ...wrong], seed); return Object.assign({ id, k: 'pick', t, o, a: o.indexOf(right), w }, x, base); };
    if (FROM[id]) {
      const s = G.scenes(p, { level: level || 'beginner', pace: 'full' }).find(x => x.id === FROM[id]); if (!s) return null;
      if (s.k === 'find' && id !== 'threats') { if (s.m.length > 9) return null; s.need = s.m.length; }
      return Object.assign(s, base);
    }
    const men = (c, f) => p[c === me ? 'me' : 'him'].filter(x => x[1] !== 'k' && (!f || f(x)));
    if (id === 'attackking') {
      if (p.ph === 'endgame') return null; const hk = K.kingSq(a, him), Z = K.kingZone(a, him), n = z => K.attackers(a, z, me), foc = Z.filter(z => n(z).length > 1).sort((x, y) => n(y).length - n(x).length), yes = p.zone[0] > p.zone[1];
      const O = ['Not yet: no square next to his king is hit twice', 'Nearly: I have a focal square, one more piece must join', 'Yes: I have more hits than he has guards'], i = yes ? 2 : foc.length ? 1 : 0;
      return pick(d.t, O[i], O.filter((x, j) => j !== i), `Around ${K.sqName(hk)} I count ${p.zone[0]} hits for me and ${p.zone[1]} guards. ${foc.length ? `The focal square is ${K.sqName(foc[0])}: ${G.list(n(foc[0]).map(q => `${G.NAME[a[q].t]} ${K.sqName(q)}`))} hit it.` : 'No square there is hit by two of my pieces.'}`, { sq: foc.length ? foc.slice(0, 3).map(z => [K.sqName(z), 'target']) : Z.map(z => [K.sqName(z), 'zone']), ar: foc.length ? n(foc[0]).map(q => [K.sqName(q), K.sqName(foc[0]), 'mine']) : [], h: 'Find one square next to his king that two of my pieces hit.' });
    }
    if (id === 'passers') {
      const run = c => men(c, x => x[1] === 'p' && K.isPassed(a, K.sqIdx(x[0]), c)).map(x => x[0]), pm = run(me), ph = run(him), n = pm.length + ph.length; if (!n || n > 5) return null;
      return Object.assign({ id, k: 'tap', t: n > 1 ? 'Tap every passed pawn, mine and his.' : 'There is one passed pawn. Tap it.', want: pm.concat(ph), sq: pm.map(q => [q, 'target']).concat(ph.map(q => [q, 'danger'])), w: `${pm.length ? `Mine: ${G.list(pm)}. I push.` : 'I have none.'} ${ph.length ? `His: ${G.list(ph)}. I stop it.` : 'He has none.'}`, h: 'Look forward on its file and on the two files beside it. No enemy pawn there?' }, base);
    }
    if (id === 'squares') {
      const x = G.shuffle(p.mob.filter(z => g.get(z[0])), seed)[0]; if (!x) return null; const n = x[2], to = K.attacksFrom(a, K.sqIdx(x[0])).filter(t => !(a[t] && a[t].c === me)).map(K.sqName); if (to.length !== n) return null;
      return pick(`How many squares does my ${x[1]} on ${x[0]} reach?`, String(n), G.shuffle([n - 2, n - 1, n + 1, n + 2].filter(z => z >= 0), seed).slice(0, 2).map(String), `${n}${n ? `: ${G.list(to)}` : ': it is shut in'}. ${n < 4 ? 'That is little. This piece needs work.' : n > 7 ? 'That is an active piece.' : ''}`.trim(), { sq: [[x[0], 'target']], ar: to.map(t => [x[0], t, 'safe']), only: [[x[0], 'target']], h: 'One direction after the other. Stop before my own men, and on his men.' });
    }
    if (id === 'safe') {
      const L = g.moves({ verbose: true }).filter(m => !m.promotion && !m.captured && !/[+#]/.test(m.san) && m.piece !== 'k').map(m => { const h = game(p.f); h.move(m.san); const b = K.fromChess(h), x = K.bestCapture(b, him), mate = h.moves().some(z => z.endsWith('#')); return { m, x, b, mate }; });
      const ok = L.filter(z => z.x.gain < 60 && !z.mate), no = L.filter(z => z.x.gain >= 100 && !z.mate); if (!ok.length || no.length < 2) return null;
      const right = G.shuffle(ok, seed)[0], wrong = G.shuffle(no, seed).slice(0, 2), ar = z => [z.m.from, z.m.to, 'mine'];
      return pick('Only one of these moves is safe. Which one?', right.m.san, wrong.map(z => z.m.san), `After ${right.m.san} he can win nothing. ${wrong.map(z => `After ${z.m.san} he wins my ${G.NAME[z.b[z.x.sq].t]} on ${K.sqName(z.x.sq)}`).join('. ')}.`, { ar: [right, ...wrong].map(ar), open: 1, h: 'New square, old square, open line: what can he take after each move?' });
    }
    if (id === 'exchange') {
      const L = g.moves({ verbose: true }).filter(m => m.captured && !m.promotion && !m.flags.includes('e') && !/[+#]/.test(m.san) && !g.in_check()), seen = {}, opts = [];
      for (const m of L.sort((x, y) => K.VAL[x.piece] - K.VAL[y.piece])) { if (seen[m.to]) continue; seen[m.to] = 1; const h = game(p.f); h.move(m.san); const b = K.fromChess(h), t = K.sqIdx(m.to), back = K.see(b, t, him, K.pinned(b, him)), guards = K.attackers(a, t, him).length; if (guards) opts.push({ m, back, guards, mine: K.attackers(a, t, me).length, net: Math.round((K.VAL[m.captured] - back) / 100), t }); }
      if (!opts.length) return null; const z = G.shuffle(opts, seed)[0], v = K.VAL[z.m.captured], b = Math.round(z.back / 100), names = c => K.attackers(a, z.t, c).map(q => [K.sqName(q), z.m.to, c === me ? 'capture' : 'his']);
      const say = n => (n > 0 ? 'I win something' : n < 0 ? 'I lose something' : 'It is an even trade');
      return pick(`I take on ${z.m.to} with ${z.m.san}, and both sides take back while it is good for them. How does it end?`, say(z.net), [1, 0, -1].filter(n => n !== Math.sign(z.net)).map(say), `I take a ${G.NAME[z.m.captured]}: ${pts(Math.round(v / 100))}. ${b > 0 ? `When he takes back he gets ${pts(b)}.` : 'Taking back does not pay for him.'} ${z.net > 0 ? `I am ${pts(z.net)} ahead.` : z.net < 0 ? `I am ${pts(-z.net)} behind.` : 'That is even.'} On ${z.m.to} I count ${z.mine} of mine and ${z.guards} of his.`,
        { ar: names(me).concat(names(him)), only: [[z.m.to, 'target']], h: 'What is the man worth that I take? What is my man worth that takes?' });
    }
    if (id === 'answer') { for (const c of G.shuffle(G.pickCands(p, 6), seed)) { const v = G.answers(p, c).counted.map(x => x.v); if (v.length < 3 || v[1] - v[0] < 60 || Math.abs(v[0]) > 900) continue; const s = G.answerScenes(p, c).find(x => x.id === 'his-best'); if (s) return Object.assign(s, { t: `I played ${c.s}. What is his best answer?`, h: 'Checks, then captures, then a man he must save. Which one hurts me most?', step: '', top: d.t }); } return null; }
    const S = G.scenes(p, { level: 'beginner', pace: 'full', depth: id === 'gain' ? 2 : undefined }).filter(x => x.k === 'calc'); if (!S.length) return null;
    if (id === 'calc') return Object.assign(G.shuffle(S, seed)[0], base);
    const s = id === 'gain' ? S.find(x => x.get.length + x.give.length > 1) || S.find(x => x.get.length + x.give.length) : G.shuffle(S.filter(x => x.words.length === 1), seed)[0]; if (!s) return null;
    const text = s.line.map((x, i) => (i % 2 ? '' : `${i / 2 + 1}. `) + x[1]).join(' '), walk = { line: s.line, kind: s.kind, t: `The line of ${s.san}` };
    if (id === 'gain') return pick(`The line is ${text}. What changed hands?`, s.gain, s.opts.filter(x => x !== s.gain), `${s.gain}.`, { walk, ar: [[s.u.slice(0, 2), s.u.slice(2, 4), s.kind]], open: 1, h: 'Look only at the moves with an x.' });
    const e = game(p.f); s.line.forEach(x => e.move({ from: x[0].slice(0, 2), to: x[0].slice(2, 4), promotion: x[0][4] || 'q' })); const o = G.WORDS.slice(), end = [me, him].map(c => { let n = 0; for (const r of e.board()) for (const x of r) if (x && x.color === c) n += G.PTS[x.type]; return n; }), df = end[0] - end[1];
    return Object.assign({ id, k: 'pick', t: `The line ${text} is finished, and this is the board. I am ${me === 'w' ? 'White' : 'Black'}. Say one word.`, o, a: o.indexOf(s.word), w: `${cap(s.word)}. ${df ? `I am ${pts(Math.abs(df))} ${df > 0 ? 'ahead' : 'behind'}` : 'The points are equal'}, and Adam’s count is ${(p.cands.find(c => c.u === s.u).c / 100).toFixed(1)}.`, h: 'Count first. Then look at the kings and at the pieces that do nothing.' }, base, { fen: e.fen(), last: s.line[s.line.length - 1][0].slice(0, 4) });
  }
  /* the kind of answer, so that practice does not ask for the same answer again and again */
  const kind = s => (s.id === 'files' && /^None/.test(s.o[s.a]) ? 'None' : s.k !== 'pick' || ['squares', 'safe', 'quiet', 'choose', 'answer', 'gain', 'check', 'rule', 'safe-one', 'his-best', 'files'].includes(s.id) ? '' : s.o[s.a].split(' ').slice(0, 3).join(' '));

  /* what a lesson needs first */
  const CORE = ['last', 'next', 'myloose', 'hisloose', 'checks', 'captures', 'threats', 'count', 'phase', 'centre', 'attackking', 'job', 'worst', 'safe', 'choose', 'exchange', 'answer'];
  const step = n => DRILLS.filter(d => d.step === n).map(d => d.id);
  const PHASE = { opening: ['phase', 'centre', 'myloose', 'safe', 'worst'], middlegame: ['myloose', 'hisloose', 'checks', 'captures', 'attackking', 'files', 'weak'], structure: ['centre', 'weak', 'files'], transition: ['phase', 'count', 'passers', 'exchange'], endgame: ['passers', 'kingwalk', 'count'], every: ['next', 'myloose', 'safe', 'exchange'] };
  const NEED = { b1: CORE, b2: ['next', 'exchange', 'safe', 'choose'], s1: step(0), s2: step(1), s3a: step(2), s3b: ['centre'], s3: step(2), s4: step(3), s5: step(4), s6: step(5),
    n1: ['checks', 'captures', 'threats', 'quiet'], n2: ['checks', 'captures', 'threats'], n3: ['hisloose', 'threats'], n4: ['hisloose', 'threats'], n5: ['safe', 'quiet'], n6: ['exchange', 'answer'], n7: ['checks', 'captures', 'threats', 'quiet', 'answer'],
    c1: ['checks', 'captures', 'answer'], c2: ['exchange', 'word'], c3: ['choose', 'word'], c4: ['passers', 'kingwalk', 'word'], k0: ['checks', 'captures', 'answer'], k1: ['exchange', 'answer', 'gain', 'word'], k2: ['answer', 'gain', 'word', 'calc'], k3: ['answer', 'gain', 'word', 'calc'], k4: ['gain', 'word', 'calc'],
    q1: ['checks', 'captures', 'threats'], q2: ['checks', 'captures', 'threats', 'hisloose'], q3: ['checks', 'threats'], q4: ['checks', 'threats'], q5: ['hisloose', 'pin', 'threats'], q6: ['next', 'threats'], q7: ['passers', 'squares'], q8: ['worst', 'squares', 'choose'], q9: ['checks', 'captures', 'threats'] };
  const needs = (id, phase) => NEED[id] || PHASE[phase] || CORE;
  const Basics = { DRILLS, STEPS, CORE, byId, needs, make, kind };
  if (node) module.exports = Basics; else root.AdamBasics = Basics;
})(typeof self !== 'undefined' ? self : this);
