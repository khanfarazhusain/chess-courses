/* Learn like Adam: two topics made from real games of students (195 Lichess games, every mistake checked with Stockfish), added to AdamMore after adam-words.js:
   no wasted move in the opening (rule O8: he hits my piece, and it has to go back), and the last look before a move, sorted by the reason why the move was wrong.
   Boards in more.json, plans: best.waste and best.last = [fen, tag, move, good moves, [[bad move, his answer]]] (the first bad move of `last` is the one that was played),
   ask.waste = [fen, move, 1 when he can chase it back or 0, his answer, the squares it has left]. */
(function (root) {
  const node = typeof module !== 'undefined' && module.exports, X = node ? require('./adam-words.js') : root.AdamMore, G = node ? require('./adam-gen.js') : root.AdamGen, K = node ? require('../engines/adam2/adam-core.js') : root.AdamCore;
  const { own, D, S, row, half, worse, turnU } = X.plans.kit, { tools, after, arr, P } = X.deep.kit, { look } = X.plans, { best } = X.extra.kit;
  const N = t => G.NAME[t], idx = K.sqIdx;

  /* ---------- no wasted move ---------- */
  function wasteOwn(d, x) {                                        // can he chase this piece straight back?
    const want = half() ? 1 : 0, r = row(x, ((x.more.plans.ask || {}).waste || []).filter(q => q[2] === want)); if (!r) return null;
    let [f, u, yes, v] = r; const key = f; if (half()) { f = X.flip(f); u = turnU(u); v = turnU(v || ''); }
    const z = look(f), T = tools(d, f, z.me, key), y = after(f, u), a = v ? S(y.g.fen(), v) : '', O = ['Yes, it has to move again', 'No, it can stay'];
    return T.pick(`I think about ${y.m.san}. Can he hit the ${N(y.m.piece)} at once, so that it must go back?`, O[yes ? 0 : 1], [O[yes ? 1 : 0]],
      yes ? `Yes. After ${y.m.san} he plays ${a}. The ${N(y.m.piece)} has to move again: I made two moves and he made one good one.` : `No. ${y.m.san} is a good square: no pawn and no small piece of his drives it back at once.`,
      { bk: String(yes), open: 1, ar: [[y.m.from, y.m.to, 'mine']].concat(yes ? [arr(idx(v.slice(2, 4)), idx(y.m.to), 'threat')] : []), h: d.how[0] });
  }
  /* ---------- the last look: why was the move wrong? ---------- */
  const WHY = { loose: 'I did not see what he attacks', land: 'My piece goes to a square where he wins it', reply: 'He has a quiet answer that hits two things', missed: 'I missed a check or a capture of mine' };
  const LESSON = { loose: 'His threat comes first. Then I may play my own move.', land: 'Before I let go I count who can take on the new square.', reply: 'I look at his pawn steps and quiet moves too, not only at his captures.', missed: 'Checks and captures first. The good move was there.', plan: 'Nothing is lost at once, but the other move was clearly stronger.' };
  function whyOwn(d, x) {
    const r = row(x, ((x.more.plans.best || {}).last || []).filter(q => WHY[q[1]])); if (!r) return null; let [f, tag, u, , [[b, a]]] = r; const key = f; if (half()) { f = X.flip(f); u = turnU(u); b = turnU(b); a = turnU(a); }
    const z = look(f), T = tools(d, f, z.me, key), m = after(f, b).m;
    return T.pick(`In a real game ${m.san} was played here. What went wrong?`, WHY[tag], Object.keys(WHY).filter(k => k !== tag).map(k => WHY[k]), `${worse(f, [b, a])}. ${LESSON[tag]} Better was ${S(f, u)}.`, { bk: tag, open: 1, ar: [[m.from, m.to, 'capture']], h: 'What does he play after it?' });
  }
  const lesson = (z, v, tag) => LESSON[tag] || '';

  const TOPICS = [
    { id: 'waste', t: 'No wasted move', q: 'He hits my piece, and it goes back. How do I avoid that?', icon: '⏳', ch: 'start', at: 'opening', first: ['opening'], rules: ['O8', 'O6', 'O4'],
      say: [['What a wasted move is', ['My piece goes out. He attacks it with a pawn, and it has to go back. I made two moves and stand where I stood before.', 'He made one move, and mostly a useful one: his pawn has taken space.']],
        ['One question before the piece goes out', ['Which pawn of his can hit this square with one step? Then: which knight or bishop can?', 'Nobody can: the square is good. Somebody can: where does my piece go then? Forward or to an equally good square is fine. Back home is a wasted move.']],
        ['An example', ['White has pawns on d4 and e3, Black on d5 and c5. The bishop goes to d3, the pawn steps to c4, and the bishop goes back to e2.', 'To e2 at once, or first the trade on c5: then no move is lost.']],
        ['When it is not wasted', ['His pawn step makes a hole that I can use. Or my piece only wanted to lure the pawn forward. Then I must be able to say what I got for it.', 'Known openings do this too: bishop to b5, pawn to a6, bishop to a4. The bishop still does its job from there.']]] },
    { id: 'last', t: 'The last look', q: 'I like a move. What do I check before I let go?', icon: '🛑', ch: 'safe', at: 'stop', first: ['stop'], rules: ['M1', 'M6'],
      say: [['Where real games are lost', ['These boards come from 195 real games. Two of three big mistakes there have one of four reasons.', '1. I did not see what he attacks. 2. My piece went to a square where he wins it. 3. He had a quiet answer that hits two things. 4. I missed a check or a capture of mine.']],
        ['Four questions, always the same', ['1. What does his last move attack? 2. Who can take on my new square? 3. Which pawn step or quiet move of his hits two of my men? 4. Did I look at all my own checks and captures?']],
        ['A free pawn is a question', ['Before I take it I look at his checks. In one of these games White was winning and took a pawn. Black gave a knight check, and it was mate a few moves later.', 'No good check for him: then I take.', 'My queen wants the pawn on b2 or b7 in the opening? Then I also ask: what does she guard now, who hits her next, and how does she get home?']],
        ['When I am winning', ['One mistake in five was made in a won position. When I am ahead, the safe move is enough. The last look counts double here.']]] },
  ];
  const DRILLS = [
    D('waste', 'ws-yes', 'Can he chase it back?', 12, 'I see a move and say whether the piece can stay.', ['Which pawn of his can hit this square with one step?', 'Where would my piece go then?'], ['Look at the two files next to the square: his pawns come from there.', 'A pawn may also make a double step from its first square.'], own(wasteOwn)),
    D('waste', 'ws-pick', 'Which move is not wasted?', 18, 'Three moves in the opening. One stays, the others cost time.', ['After each move: which pawn of his steps forward?', 'Which piece still sleeps?'], ['A new piece on a square that no pawn can hit: good.'], best('waste', 'pick', 'Which move does not lose time?')),
    D('waste', 'ws-find', 'Find a move that stays', 24, 'I find a good opening move that he cannot chase back.', ['His pawn steps first.', 'Then: which piece, which safe square?'], ['One square less far is often the right one.'], best('waste', 'find', 'Find a good move. Do not lose time.')),
    D('last', 'la-why', 'What went wrong?', 16, 'A real mistake. I say the reason.', ['What does he play after it?', 'Does he take, or does he make a quiet move?'], ['He takes on the new square: wrong square. He takes something else: I missed his threat.'], own(whyOwn)),
    D('last', 'la-pick', 'Which move is safe and good?', 24, 'Three moves from a real game. One passes the last look.', ['His checks and captures after each move.', 'His pawn steps after each move.'], ['Cross out the losing moves first.'], best('last', 'pick', 'One of these moves was a mistake in a real game. Which one is right?', { say: lesson })),
    D('last', 'la-find', 'Play it better', 32, 'Here a real game went wrong. I find the right move.', ['What does he threaten?', 'My checks and captures.', 'The four questions before I let go.'], ['The first move I like is only number one.'], best('last', 'find', 'Here a real game went wrong. Find the right move.', { say: lesson })),
  ];
  X.TOPICS.push(...TOPICS.map(({ ch, at, ...t }) => t)); X.DRILLS.push(...DRILLS);
  for (const t of TOPICS) { const c = X.CHAPTERS.find(q => q.id === t.ch); c.l.splice(c.l.indexOf(t.at) + 1, 0, t.id); }
  X.TOPICS.forEach(t => { t.ch = X.CHAPTERS.find(c => c.l.includes(t.id)); }); { const all = X.CHAPTERS.flatMap(c => c.l); X.TOPICS.sort((p, q) => all.indexOf(p.id) - all.indexOf(q.id)); }
  X.games = { WHY };
  if (node) module.exports = X;
})(typeof self !== 'undefined' ? self : this);
