/* Learn like Adam: the words of chess, added to AdamMore after adam-skill.js. The course speaks in plain words; books, videos and other players use these names.
   WORDS[name] = meaning. SEEN[name](look) = the marked squares when this thing stands on the board, so the board questions never run out.
   The topic `touch`: two pawns that can take each other. Take, push or leave? plans.touch in more.json = [board, 'take' | 'push' | 'keep', best move, good moves, [[a move of another kind, his answer]]].
   plans.reti = [board, best king step, good steps, [[bad move, his answer]]] (ending tables): the king runs after his pawn and to his own pawn at the same time.
   plans.bait = [board, my move, the man he takes too fast, my answer, [two moves without a trap]]: I stand worse and set a trap that costs me nothing.
   plans.both = [board, my result if I move, my result if he moves, my best move, his best move] (ending tables): zugzwang for both sides, or not.
   plans.fort in more.json = [board, 'w' wrong or 'r' right bishop, result for the side to move, best move, all good moves, [bad move, his answer]], from ending tables.
   Two single drills for older topics too: think back from the mate, and two orders of moves that meet in one position (transposition). */
(function (root) {
  const node = typeof module !== 'undefined' && module.exports, X = node ? require('./adam-skill.js') : root.AdamMore, G = node ? require('./adam-gen.js') : root.AdamGen, K = node ? require('../engines/adam2/adam-core.js') : root.AdamCore;
  const Y = X.plans, { see, own, D, T1, S, row, half, worse, turnU, name } = Y.kit, { tools, men, load, after, lineOf, puz, any, uci } = X.deep.kit, { look, passers, pair } = Y, { backward } = X.extra;
  const n = K.sqName, F = K.fileOf, R = K.rankOf, rel = K.relRank, START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

  const WORDS = {
    Tempo: 'One move of time. I win one when he must move the same man again',
    Initiative: 'I make the threats, and he can only answer',
    Development: 'Bringing the pieces from their first squares into the game',
    Outpost: 'A square in his half that no pawn of his can attack, held by my pawn',
    Fianchetto: 'The bishop goes to b2 or g2 (b7 or g7), behind its small pawn step',
    Battery: 'Two long pieces of mine stand behind each other on one line',
    'Open file': 'A file without any pawn',
    'Half-open file': 'A file with only his pawn on it, none of mine',
    'Passed pawn': 'No pawn of his can stop it or take it on the way to a queen',
    'Isolated pawn': 'A pawn without a friend on the two files beside it',
    'Doubled pawns': 'Two pawns of one side on the same file',
    'Backward pawn': 'A pawn behind its neighbours that cannot step forward safely',
    'Pawn chain': 'Pawns that guard each other on a diagonal',
    'Pawn majority': 'More pawns than he has on one side of the board',
    'Pawn storm': 'Several pawns run against his king',
    'Pawn break': 'A pawn step that hits his pawns and opens lines',
    Hook: 'A pawn step near his king that my pawn can hit to open a file',
    'Kingside': 'The files e, f, g and h',
    'Queenside': 'The files a, b, c and d',
    'Minor piece': 'A knight or a bishop',
    'Major piece': 'A rook or a queen',
    'The exchange': 'The difference between a rook and a knight or bishop',
    'Bishop pair': 'I still have both bishops, and he has not',
    'Bad bishop': 'A bishop that is shut in by its own pawns on its colour',
    Fork: 'One man attacks two men at the same time',
    Pin: 'A man may not or should not move, because a bigger one stands behind it',
    Skewer: 'The bigger man stands in front and must go, the one behind it falls',
    'Discovered attack': 'One man moves away, and the man behind it attacks',
    'Double check': 'Two men give check at once. Only the king can move',
    Deflection: 'A guard is pulled away from its job',
    Decoy: 'His man is pulled onto a bad square',
    Overloading: 'One guard has two jobs, and it can do only one',
    Interference: 'A man is put between two of his men, so that one no longer guards',
    Zwischenzug: 'A strong move in between, before I take back',
    Desperado: 'A man that is lost anyway takes as much as it can',
    Windmill: 'Check, take, check, take: the same two men again and again',
    Sacrifice: 'I give material on purpose to get something bigger',
    Gambit: 'A pawn is offered in the opening for quick play',
    Combination: 'A forced line with a gift in it that ends well for me',
    'Quiet move': 'No check and no capture, but it carries a strong idea',
    'Candidate moves': 'The few moves that I really look at',
    Variation: 'One line of moves that I calculate',
    Prophylaxis: 'I stop his plan before it starts',
    Blockade: 'A piece stands directly in front of his pawn, so that it cannot move',
    Overprotection: 'My important point has more guards than it needs',
    Luft: 'A small door for my king, so that there is no mate on the back rank',
    'Back rank': 'The first rank of a player, where the king is often shut in',
    'Seventh rank': 'The rank of his pawns, the best place for my rook',
    'Rook lift': 'The rook goes up one or two ranks and then across to his king',
    Zugzwang: 'He must move, and every move makes his position worse',
    Opposition: 'The kings stand opposite with one square between, and he who must move gives way',
    Triangulation: 'My king uses three moves where two are enough, so that he has to move',
    'Perpetual check': 'Checks without end: the game is a draw',
    Stalemate: 'No legal move and no check: the game is a draw',
    Promotion: 'A pawn on the last rank becomes another piece',
    Underpromotion: 'The pawn becomes a knight, rook or bishop, not a queen',
    'En passant': 'My pawn takes a pawn that has just gone two steps past it',
    Fortress: 'I have less, but he can never come in',
    Swindle: 'In a lost game I set a problem, and he goes wrong',
    Simplification: 'I trade pieces to make my win easy',
    Transposition: 'The same position comes from another order of moves',
    Compensation: 'What I have in return for lost material',
    Repertoire: 'The openings that I play',
    Provocation: 'I invite him to step forward or attack, because it leaves him a weak point',
    Overextension: 'His pawns have gone too far, and his pieces cannot guard them any more',
    'Réti’s idea': 'One king step that comes nearer to two goals at the same time',
    Tension: 'Two pawns can take each other, and nobody takes yet',
    Counterplay: 'I stand worse, but I make my own threats somewhere else',
    'Time trouble': 'Only a little time is left for many moves',
  };
  /* words that mean nearly the same: never offered against each other */
  const NEAR = [['Deflection', 'Overloading', 'Decoy'], ['Combination', 'Sacrifice', 'Gambit', 'Compensation'], ['Variation', 'Candidate moves'], ['Blockade', 'Prophylaxis'], ['Zugzwang', 'Opposition', 'Triangulation'], ['Tempo', 'Initiative', 'Development'], ['Luft', 'Back rank'], ['Pawn storm', 'Hook', 'Pawn break'], ['Promotion', 'Underpromotion'], ['Discovered attack', 'Double check'], ['Fortress', 'Perpetual check', 'Stalemate'], ['Pin', 'Skewer'], ['Sacrifice', 'Desperado', 'Swindle'], ['Passed pawn', 'Isolated pawn', 'Backward pawn', 'Pawn majority']], close = (a, b) => NEAR.some(l => l.includes(a) && l.includes(b));

  /* ---------- the thing itself on a real board ---------- */
  const line = (a, s, t) => { const f = Math.sign(F(t) - F(s)), r = Math.sign(R(t) - R(s)); let x = F(s) + f, y = R(s) + r; while (x !== F(t) || y !== R(t)) { if (a[y * 8 + x]) return false; x += f; y += r; } return true; }, pawnOf = (a, s, c) => !!a[s] && a[s].t === 'p' && a[s].c === c;
  const both = fn => z => { const o = []; for (const c of [z.me, z.him]) for (const s of fn(z, c, c === z.me ? z.him : z.me)) o.push(s); return o; };
  const safeFrom = (a, s, him) => ![-1, 1].some(d => { const f = F(s) + d; return f >= 0 && f < 8 && men(a, him, 'p').some(p => F(p) === f && rel(p, him) < rel(s, him)); });
  const SEEN = {
    Outpost: both((z, c, h) => men(z.a, c, 'n').filter(s => rel(s, c) >= 4 && rel(s, c) < 7 && safeFrom(z.a, s, h) && K.attackers(z.a, s, c).some(q => z.a[q].t === 'p')).map(s => [s])),
    Fianchetto: both((z, c) => men(z.a, c, 'b').filter(s => rel(s, c) === 1 && [1, 6].includes(F(s)) && pawnOf(z.a, s + (c === 'w' ? 8 : -8), c)).map(s => [s, s + (c === 'w' ? 8 : -8)])),
    Battery: both((z, c) => { const q = men(z.a, c, 'q')[0]; if (q === undefined) return []; const o = []; for (const s of men(z.a, c, 'br')) { const st = F(s) === F(q), di = Math.abs(F(s) - F(q)) === Math.abs(R(s) - R(q)); if ((z.a[s].t === 'r' ? st : di) && line(z.a, s, q) && (rel(q, c) > 0 || rel(s, c) > 0) && Math.max(K.attacksFrom(z.a, s).length, K.attacksFrom(z.a, q).length) > 4) o.push([s, q]); } return o; }),
    'Open file': z => { const w = K.pawnFiles(z.a, 'w'), b = K.pawnFiles(z.a, 'b'), o = []; for (let f = 0; f < 8; f++) if (!w[f].length && !b[f].length) o.push(Array.from({ length: 8 }, (_, r) => r * 8 + f)); return o; },
    'Passed pawn': both((z, c) => passers(z.a, c).map(s => [s])),
    'Isolated pawn': both((z, c) => { const l = K.pawnFiles(z.a, c); return l.flatMap((p, f) => (p.length === 1 && !(l[f - 1] || []).length && !(l[f + 1] || []).length ? [[p[0]]] : [])); }),
    'Doubled pawns': both((z, c) => K.pawnFiles(z.a, c).filter(p => p.length === 2).map(p => p.slice())),
    'Backward pawn': z => backward(z.a, z.him).concat(backward(z.a, z.me)).map(s => [Array.isArray(s) ? s[0] : s]),
    'Pawn chain': both((z, c) => { const p = men(z.a, c, 'p'), o = []; for (const s of p) for (const d of [-1, 1]) { const g = c === 'w' ? 8 : -8, ok = (x, k) => Math.abs(F(x) - F(s)) === k, m = s + g + d, e = m + g + d; if (p.includes(m) && ok(m, 1) && p.includes(e) && ok(e, 2)) o.push([s, m, e]); } return o; }),
    'Seventh rank': both((z, c) => men(z.a, c, 'r').filter(s => rel(s, c) === 6).map(s => [s])),
    'Bishop pair': both((z, c, h) => (pair(z.a, c) && !pair(z.a, h) ? [men(z.a, c, 'b')] : [])),
    Blockade: both((z, c, h) => passers(z.a, h).map(p => p + (h === 'w' ? 8 : -8)).filter(s => z.a[s] && z.a[s].c === c && z.a[s].t !== 'p').map(s => [s, s + (h === 'w' ? -8 : 8)])),
    Opposition: z => ((F(z.mk) === F(z.hk) && Math.abs(R(z.mk) - R(z.hk)) === 2) || (R(z.mk) === R(z.hk) && Math.abs(F(z.mk) - F(z.hk)) === 2) ? [[z.mk, z.hk]] : []),
  };
  function wordSee(d, f, key) {
    const z = look(f), all = Object.entries(SEEN).map(([w, fn]) => [w, fn(z)]).filter(q => q[1].length); if (!all.length) return null; const [w, l] = all[Math.floor(Math.random() * all.length)], S = l[Math.floor(Math.random() * l.length)], T = tools(d, f, z.me, key), id = S.map(n).join(), here = all.filter(([, m]) => m.some(q => q.some(s => S.includes(s)))).map(q => q[0]);
    if (d.id === 'wd-tap') { if (w === 'Open file' || l.length !== 1 || S.length > 3) return null; const mine = z.a[S[0]].c === z.me; return T.tap(`${w}: find it on this board. Tap ${S.length === 1 ? 'the square' : `the ${S.length} squares`}.`, S, `${G.list(S.map(n))}. ${w}: ${low(WORDS[w])}.`, { bk: w, h: `${WORDS[w]}. Look at ${w === 'Opposition' ? 'the kings' : mine ? 'my men' : 'his men'}.` }); }
    const no = G.shuffle(Object.keys(SEEN).filter(q => q !== w && !here.includes(q) && !close(q, w)).concat(Object.keys(SEEN).filter(q => q !== w && !here.includes(q) && close(q, w))), id + key).slice(0, 2); return no.length < 2 ? null : T.pick('What is the name of the marked thing?', w, no, `${w}: ${low(WORDS[w])}.`, { bk: w, sq: S.map(s => T1(s, 'zone')), h: 'Which men are marked, and what is special about their place?' });
  }
  const low = s => (/^(I|En) /.test(s) ? s : s[0].toLowerCase() + s.slice(1));
  function wordOwn(d, x) {
    const l = Object.keys(WORDS), w = l[Math.floor(Math.random() * l.length)], key = `${d.id}-${w}`; if (x.seen && x.seen.includes(key)) return null; const no = G.shuffle(l.filter(q => q !== w && !close(q, w)), key + Math.random()).slice(0, 2), mean = d.id === 'wd-mean', opt = q => (mean ? WORDS[q] : q), o = G.shuffle([w, ...no], key + Math.random()).map(opt);
    return { id: d.id, step: '', top: d.t, fen: START, side: 'w', key, k: 'pick', t: mean ? `${w}. What does it mean?` : `${WORDS[w]}. What is the word?`, o, a: o.indexOf(opt(w)), w: `${w}: ${low(WORDS[w])}.`, h: mean ? 'Think of a game where you heard this word.' : 'Say the meaning again in your own words.' };
  }
  /* ---------- think back from the mate: his answer is forced and only one move mates ---------- */
  function backSee(d, x) {
    const z = puz(x, d.themes); if (!z || z.l.length !== 3) return null; const A = after(z.f, z.l[0]); if (A.g.moves().length !== 1) return null; const f2 = after(A.g.fen(), z.l[1]).g.fen(), mates = load(f2).g.moves({ verbose: true }).filter(m => m.san.endsWith('#')); if (mates.length !== 1) return null;
    const B = mates[0], from = B.from === A.m.to ? A.m.from : B.from, L = lineOf(z.f, [z.l[0], z.l[1], uci(B)]), T = tools(d, z.f, A.m.color, z.key); return T.tap('Mate in two. Which man of mine gives the last check? Tap it where it stands now.', [K.sqIdx(from)], `${L.map(q => q[1]).join(' ')}. The ${G.NAME[load(z.f).a[K.sqIdx(from)].t]} from ${from} gives mate on ${B.to}. First I see this picture, then I find the move before it.`, { walk: { line: L, kind: 'check' }, h: 'Where would I like to give mate? Which man can come there?' });
  }
  /* ---------- a whole line, played move by move: mate in three, castling as a weapon, the quiet blow ---------- */
  function lineOwn(d, x) {
    const z = puz(x, d.themes); if (!z) return null; const L = lineOf(z.f, z.l), k = d.id, me = after(z.f, z.l[0]).m.color, mine = L.filter((q, i) => i % 2 === 0).map(q => q[1]), all = L.map(q => q[1]).join(' '); let f = z.f; const out = [];
    if (k === 'a-mate3' ? z.l.length !== 5 || !L[4][1].endsWith('#') : k === 'u-castle' ? !mine.some(q => q.startsWith('O-O')) : z.l.length < 3 || /[x+#=]/.test(L[0][1])) return null;
    for (let i = 0; i < z.l.length; i += 2) {
      const v = after(f, z.l[i]), san = v.m.san, mates = san.endsWith('#') ? load(f).g.moves({ verbose: true }).filter(m => m.san.endsWith('#')).map(uci).filter(u => u !== z.l[i]) : [], end = i + 2 >= z.l.length, castle = san.startsWith('O-O'), ask = i ? `He plays ${L[i - 1][1]}. Go on.` : k === 'a-mate3' ? 'Mate in three. Calculate to the end, then play the first move.' : k === 'u-castle' ? 'Castling is part of the idea here. Find the first move.' : 'The best move is quiet: no check, no capture. Find it.', w = i === 0 && k === 'u-quiet' ? `${san}. A quiet move, and he has no good answer to the threat.` : castle ? `${san}. King and rook move together, and the rook comes into play at once.` : `${san}.`;
      out.push(tools(d, f, me, z.key).move(ask, [z.l[i], ...mates], `${w}${end ? ` The whole line: ${all}.` : ''}`, { last: i ? z.l[i - 1].slice(0, 4) : undefined, ar: [], h: i ? 'It is the same line. What did I plan?' : k === 'a-mate3' ? 'Checks first. Which one leaves him the fewest answers?' : k === 'u-castle' ? 'Where does the rook stand after castling? What does it hit?' : 'What do I threaten if he does nothing? Can he stop it?', ...(i ? {} : { refute: 1 }) }));
      if (!end) f = after(v.g.fen(), z.l[i + 1]).g.fen();
    }
    return out;
  }
  /* ---------- the same position from another order of moves ---------- */
  function sameOwn(d, x) {
    const w = X.round.walkBook(4, 7); if (!w || (x.seen && x.seen.includes(w.f))) return null; const play = l => { const g = load(START).g; for (const m of l) if (!g.move(m)) return null; return g; }, k3 = f => f.split(' ').slice(0, 3).join(' '), s1 = w.san.slice(); if (!play(s1)) return null; const yes = Math.random() < .5, s2 = s1.slice(), len = s1.length, side = Math.floor(Math.random() * 2), at = Array.from({ length: len }, (_, i) => i).filter(i => i % 2 === side); if (at.length < 2) return null; const [i, j] = G.shuffle(at, w.f + Math.random()); [s2[i], s2[j]] = [s2[j], s2[i]];
    if (!yes) { const q = at.find(v => v !== i) ?? i, g = play(s2.slice(0, q)); if (!g) return null; const o = g.moves({ verbose: true }).filter(m => !m.captured && !s1.includes(m.san) && 'pnb'.includes(m.piece)); if (!o.length) return null; s2[q] = o[Math.floor(Math.random() * o.length)].san; }
    const g2 = play(s2); if (!g2 || s2.join() === s1.join() || (k3(g2.fen()) === k3(w.f)) !== yes) return null; const txt = l => l.map((m, i) => (i % 2 ? m : `${i / 2 + 1}. ${m}`)).join(' '), extra = s2.filter(m => !s1.includes(m)); if (!yes && !extra.length) return null;
    return tools(d, w.f, w.f.split(' ')[1], w.f).pick(`On the board: ${txt(s1)}. Another game: ${txt(s2)}. Is it the same position?`, yes ? 'Yes' : 'No', [yes ? 'No' : 'Yes'], yes ? 'Yes. The same moves in another order. This is a transposition, and everything that I know about the position is still right.' : `No. In the other game ${G.list(extra)} was played, and this move is not in the first one.`, { bk: yes ? 'y' : 'n', h: 'First all moves of White, then all moves of Black. Are they the same?' });
  }
  /* ---------- the two kinds of pin: [pinned man, the man behind it, the man that pins] for each man of c ---------- */
  const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
  function linedUp(a, c) {
    const him = c === 'w' ? 'b' : 'w', o = []; for (const s of men(a, him, 'brq')) for (const [df, dr] of DIRS) { const di = !!(df && dr), t = a[s].t; if (t === 'r' && di || t === 'b' && !di) continue; const hit = []; let x = F(s) + df, y = R(s) + dr; while (x >= 0 && x < 8 && y >= 0 && y < 8 && hit.length < 2) { const q = y * 8 + x; if (a[q]) { if (a[q].c !== c) break; hit.push(q); } x += df; y += dr; } if (hit.length === 2) o.push([hit[0], hit[1], s]); }
    return o;
  }
  function kindSee(d, f, key) {
    const z = look(f), T = tools(d, f, z.me, key), tied = [z.me, z.him].filter(q => linedUp(z.a, q).some(v => K.VAL[z.a[v[1]].t] > K.VAL[z.a[v[0]].t] || z.a[v[1]].t === 'k')), c = tied.length ? tied[Math.floor(Math.random() * tied.length)] : Math.random() < .5 ? z.me : z.him, l = linedUp(z.a, c), hard = l.filter(q => z.a[q[1]].t === 'k'), soft = l.filter(([p, q, s]) => z.a[q].t !== 'k' && z.a[p].t !== 'k' && K.VAL[z.a[q].t] > K.VAL[z.a[p].t] && K.VAL[z.a[q].t] > K.VAL[z.a[s].t] && !l.some(v => v[0] === p && z.a[v[1]].t === 'k')), free = men(z.a, c, 'nbr').filter(s => !l.some(q => q[0] === s)), sets = [hard, soft, free], k = [0, 1, 2].filter(i => sets[i].length); if (!k.length || K.inCheck(z.a, c) || (!hard.length && !soft.length && Math.random() < .93)) return null;
    const w = Math.random() < .28 && k.includes(2) ? 2 : k.includes(1) && Math.random() < .6 ? 1 : k[0], e = sets[w][Math.floor(Math.random() * sets[w].length)], p = w === 2 ? e : e[0], O = ['Pinned to the king: it may not leave the line', 'Pinned to a bigger man: it may go, but that costs something', 'Not pinned: it is free to go'], who = c === z.me ? 'My' : 'His', nm = s => G.NAME[z.a[s].t];
    const say = w === 2 ? `No rook, bishop or queen looks through it at a man behind. The ${nm(p)} on ${n(p)} is free.` : w ? `Behind it stands the ${nm(e[1])} on ${n(e[1])}. The ${nm(p)} may leave the line, and then the ${nm(e[2])} on ${n(e[2])} can take the ${nm(e[1])}. So it goes only with something bigger: check, mate, or a man worth more.` : `Behind it stands the king on ${n(e[1])}, and the ${nm(e[2])} on ${n(e[2])} looks through it. It may only move on this line. But it still takes squares away from the other king.`;
    return T.pick(`${who} ${nm(p)} on ${n(p)}: is it pinned, and to what?`, O[w], O.filter((q, i) => i !== w), say, { bk: String(w), sq: [T1(p, 'zone')], ar: w === 2 ? [] : [[n(e[2]), n(e[1]), 'threat']], h: 'Which rook, bishop or queen looks at it? What stands behind it on the same line?' });
  }
  /* ---------- cross out the bad move: two moves are fine, one is not ---------- */
  function outOwn(d, x) {
    const l = x.more.plans[d.jobs[Math.floor(Math.random() * d.jobs.length)]] || [], r = row(x, l.filter(q => q[3].length + q[4].length > 1 && q[5].length)); if (!r) return null; let f = r[0], ok = G.shuffle(r[3].concat(r[4]), r[0] + Math.random()).slice(0, 2), bad = r[5][Math.floor(Math.random() * r[5].length)]; const key = f; if (half()) { f = X.flip(f); ok = ok.map(turnU); bad = bad.map(turnU); }
    const z = look(f), T = tools(d, f, z.me, key), L = [bad[0], ...ok]; return T.pick('Two of these moves are fine, one is not. Which one do I cross out?', S(f, bad[0]), ok.map(u => S(f, u)), `I cross out ${S(f, bad[0])}. ${worse(f, bad, 'and he stands better than after the other two')}. ${S(f, ok[0])} and ${S(f, ok[1])} are both fine.`, { ar: L.map(u => [u.slice(0, 2), u.slice(2, 4), 'mine']), h: 'For each move: what is his best answer? One answer hurts.' });
  }
  /* ---------- the king with two goals ---------- */
  function twoGoals(d, x) {
    const r = row(x, x.more.plans.reti); if (!r) return null; let [f, u, good, bad] = r; const key = f; if (half()) { f = X.flip(f); u = turnU(u); good = good.map(turnU); bad = bad.map(q => q.map(turnU)); }
    const z = look(f), T = tools(d, f, z.me, key), mine = men(z.a, z.me, 'p')[0], his = men(z.a, z.him, 'p')[0], to = K.sqIdx(u.slice(2, 4)), goal = (s, c) => (c === 'w' ? 56 : 0) + F(s), own = K.dist(to, mine) < K.dist(z.mk, mine) ? `my own pawn on ${n(mine)}` : `${n(goal(mine, z.me))}, where my own pawn queens`, why = {}; bad.forEach(q => { why[q[0]] = `${worse(f, q, 'and I am too late')}.`; });
    return T.move('My king is too far from his pawn. A king step still draws. Which one?', good, `${S(f, u)}. The king comes nearer to ${n(goal(his, z.him))}, where his pawn queens, and to ${own}. He cannot stop both, so it is a draw. A slanted step is often the answer: it brings the king two ways at once.`, { why, refute: 1, sq: [T1(his, 'danger'), T1(mine, 'zone')], ar: [], h: 'Which step helps against his pawn and also helps my own pawn?', bk: Math.abs(F(to) - F(z.mk)) && Math.abs(R(to) - R(z.mk)) ? 'slant' : 'straight' });
  }
  /* ---------- who is happy that it is his move? ---------- */
  function bothOwn(d, x) {
    const want = Math.random() < .55, r = row(x, (x.more.plans.both || []).filter(q => (q[1] < q[2]) === want)); if (!r) return null; let [f, a, b, u, v] = r; const key = f; if (half()) { f = X.flip(f); u = turnU(u); v = turnU(v); }
    const p = f.split(' '), z = look(f), T = tools(d, f, z.me, key), f2 = [p[0], z.him, p[2], '-', p[4], p[5]].join(' '), res = q => RES[q].replace(/^It/, 'it').replace(/^I /, 'I '), O = ['He who must move gives something away', 'It makes no difference who moves'];
    return T.pick('Look at both sides. What if I must move, and what if he must move?', O[want ? 0 : 1], [O[want ? 1 : 0]], `If I move, ${res(a)}: best is ${S(f, u)}. If he moves, ${res(b)}: his best is ${S(f2, v)}. ${want ? 'Nobody wants to move here. This is zugzwang for both sides, so I try to reach it when it is his move.' : 'The move changes nothing here.'}`, { bk: want ? 'both' : 'same', h: 'First my moves: do I have to give way? Then his moves: the same question.' });
  }
  /* ---------- one small piece against three pawns: who has the piece? ---------- */
  function threePawns(a) {
    const c = (s, t) => men(a, s, t).length; if (c('w', 'q') !== c('b', 'q') || c('w', 'r') !== c('b', 'r')) return null; const d = c('w', 'nb') - c('b', 'nb'), p = c('b', 'p') - c('w', 'p'); return Math.abs(d) === 1 && p === 3 * d ? (d > 0 ? 'w' : 'b') : null;
  }
  function threeSee(d, f, key) {
    const z = look(f), h = threePawns(z.a); if (!h) return null; const T = tools(d, f, z.me, key), mine = h === z.me, O = ['Keep the pieces on, stop the pawns early and attack', 'Trade pieces, then send my pawns forward together', 'Push one pawn as far as it goes, alone'];
    return T.pick(mine ? 'I have a small piece more, he has three pawns more. How do I play?' : 'He has a small piece more, I have three pawns more. How do I play?', O[mine ? 0 : 1], [O[mine ? 1 : 0], O[2]], mine ? 'In the middlegame one more piece is one more attacker. With few pieces left his pawns get stronger, so I use my piece now and stop them while they are far back.' : 'With every trade there are fewer men to stop my pawns, and my king can help them. They go side by side. One pawn alone is easy to win.', { bk: mine ? 'piece' : 'pawns', sq: mine ? men(z.a, z.me, 'nb').map(q => T1(q, 'zone')) : men(z.a, z.me, 'p').map(q => T1(q, 'zone')), h: 'Whom does a trade of pieces help?' });
  }
  /* ---------- both kings castled on the same side ---------- */
  const sameSide = z => { const w = s => (F(s) > 4 ? 'k' : F(s) < 3 ? 'q' : ''); return w(z.mk) && w(z.mk) === w(z.hk) && K.castledLike(z.a, z.me) && K.castledLike(z.a, z.him) && men(z.a, z.me, 'q').length === 1 && men(z.a, z.him, 'q').length === 1 && men(z.a, z.me, 'rbn').length > 2; };
  /* the move brings a piece to his king: more squares next to him are under fire, or a new piece looks there */
  function toKing(f, u) { const z = look(f), x = after(f, u); return x.m.piece !== 'p' && x.m.piece !== 'k' && !x.m.captured && Y.zoneHits(x.b, z.me) > Y.zoneHits(z.a, z.me); }
  const homePawns = z => men(z.a, z.me, 'p').filter(s => Math.abs(F(s) - F(z.mk)) < 2 && rel(s, z.me) < 3);
  function stayTap(d, f, key) {
    const z = look(f), l = homePawns(z); if (!sameSide(z) || l.length < 2) return null; return tools(d, f, z.me, key).tap('Both kings live on the same side. Which pawns of mine guard my own king? Tap them.', l, `${G.list(l.map(n))}. If I run with them, my own king stands open. So my pieces attack, and these pawns stay at home as long as they can.`, { h: 'The file of my king and the two files next to it.' });
  }
  const bringSay = (z, v) => { const by = Y.zoneHits(v.b, z.me) - Y.zoneHits(z.a, z.me); return `The ${G.NAME[v.m.piece]} goes toward his king: ${by} more ${by === 1 ? 'hit' : 'hits'} on the squares around him, and no pawn of mine had to leave my king.`; };
  /* ---------- rook and pawn against rook, from a full search of all positions: plans.rook = [board, 1 win or 0 draw for the pawn, best move of the side to move, good moves, [[bad move, his answer]]] ---------- */
  function rookOwn(d, x) {
    const ask = d.id === 'r-res', want = Math.random() < .5 ? 1 : 0, l = (x.more.plans.rook || []).filter(q => (ask ? q[1] === want : q[3].length < 4 && q[4].length > 1)), r = row(x, l); if (!r) return null; let [f, v, u, good, bad] = r; const key = f; if (half()) { f = X.flip(f); u = turnU(u); good = good.map(turnU); bad = bad.map(q => q.map(turnU)); }
    const z = look(f), T = tools(d, f, z.me, key), att = men(z.a, z.me, 'p').length ? z.me : z.him, mine = att === z.me, dk = mine ? z.hk : z.mk, p = men(z.a, att, 'p')[0], goal = (att === 'w' ? 56 : 0) + F(p), front = F(dk) === F(p) && rel(dk, att) > rel(p, att), cut = Math.abs(F(dk) - F(p)), left = 7 - rel(p, att), who = mine ? 'His' : 'My', o = { sq: [T1(goal, 'zone'), T1(p, mine ? 'mine' : 'danger')] };
    const fact = `${front ? `${who} king stands in front of the pawn` : cut < 2 ? `${who} king is near the pawn, but not in front of it` : `${who} king is ${cut} files away from the pawn`}, and the pawn needs ${left} more step${left > 1 ? 's' : ''}`, res = v ? (mine ? 'I win' : 'I lose') : 'It is a draw';
    if (ask) return T.pick(mine ? 'Rook and pawn against rook. I have the pawn, and I move. What is the result?' : 'Rook and pawn against rook. He has the pawn, and I move. What is the result?', res, [v ? 'It is a draw' : mine ? 'I win' : 'I lose'], `${res}. ${fact}. Best is ${S(f, u)}.`, Object.assign(o, { bk: `${mine ? 'p' : 'd'}${v}`, h: 'Can the king without the pawn get in front of it? How far is the pawn?' }));
    const why = {}; bad.forEach(q => { why[q[0]] = `${worse(f, q, v ? 'and the win is gone' : 'and I lose')}.`; }); return T.move(v ? 'Rook and pawn against rook. Find the move that wins.' : 'Rook against rook and pawn. Find the move that draws.', good, `${S(f, u)}. ${fact}.`, Object.assign(o, { why, refute: 1, bk: String(v), h: v ? 'Keep his king away, or bring my king to the pawn.' : 'King in front of the pawn, or checks from far away.' }));
  }
  /* ---------- rook and bishop against rook: plans.rbr = [board, 1 won or 0 draw, best, good, bad with his answer], from the complete table of this ending ---------- */
  function bishopRook(d, x) {
    const ask = d.id === 'rb-res', want = half() ? 1 : 0, l = (x.more.plans.rbr || []).filter(q => (ask ? q[1] === want : q[3].length < 4 && q[4].length > 1)), r = row(x, l); if (!r) return null; let [f, v, u, good, bad] = r; const key = f; if (half()) { f = X.flip(f); u = turnU(u); good = good.map(turnU); bad = bad.map(q => q.map(turnU)); }
    const z = look(f), T = tools(d, f, z.me, key), mine = men(z.a, z.me, 'b').length > 0, dk = mine ? z.hk : z.mk, ak = mine ? z.mk : z.hk, edge = [0, 7].includes(F(dk)) + [0, 7].includes(R(dk)), dx = Math.abs(F(dk) - F(ak)), dy = Math.abs(R(dk) - R(ak)), who = mine ? 'His' : 'My', o = { sq: [T1(dk, mine ? 'target' : 'danger'), T1(ak, 'zone')] };
    const fact = `${who} king stands ${edge > 1 ? 'in the corner' : edge ? 'on the edge' : 'off the edge'}${dx + dy === 2 && dx !== dy ? ', and the kings face each other' : ''}`, res = v ? (mine ? 'I win' : 'I lose') : 'It is a draw', end = v ? (mine ? 'The mate threats come one after the other, and his rook cannot stop them all.' : 'The mate threats come one after the other, and my rook cannot stop them all.') : 'The rook gives checks or guards the way out in time.';
    if (ask) return T.pick(mine ? 'Rook and bishop against rook. I have the bishop, and I move. What is the result?' : 'Rook and bishop against rook. He has the bishop, and I move. What is the result?', res, [v ? 'It is a draw' : mine ? 'I win' : 'I lose'], `${res}. ${fact}. ${end} Best is ${S(f, u)}.`, Object.assign(o, { bk: `${mine ? 'b' : 'd'}${v}`, h: 'Is the king without the bishop on the edge? Is there a mate threat with every move?' }));
    const why = {}; bad.forEach(q => { why[q[0]] = `${worse(f, q, v ? 'and the win is gone' : 'and I lose')}.`; }); return T.move(v ? 'Rook and bishop against rook. Find the move that wins.' : 'Rook against rook and bishop. Find the move that draws.', good, `${S(f, u)}. ${fact}. ${end}`, Object.assign(o, { why, refute: 1, bk: String(v), h: v ? 'Which move threatens mate or keeps his king on the edge?' : 'A check from far away, a trade of rooks, or a way off the edge.' }));
  }
  /* ---------- the pawn goes to its goal: queen or rook? plans.under = [board, 'q' or 'r', step]; plans.prun = [board, best, good, bad with his answer]: a pawn that beats a rook ---------- */
  function underOwn(d, x) {
    const want = half() ? 'r' : 'q', r = row(x, (x.more.plans.under || []).filter(q => q[1] === want)); if (!r) return null; let [f, k, u] = r; const key = f; if (half()) f = X.mirror(f), u = u.replace(/[a-h]/g, c => 'hgfedcba'['abcdefgh'.indexOf(c)]); if (half()) { f = X.flip(f); u = turnU(u); }
    const z = look(f), T = tools(d, f, z.me, key), q = after(f, `${u}q`), stale = q.g.in_stalemate(), rook = after(f, `${u}r`), O = ['A queen', 'A rook'];
    return T.pick(`My pawn goes to ${u.slice(2)}. What do I take there?`, O[k === 'r' ? 1 : 0], [O[k === 'r' ? 0 : 1]], k === 'r' ? (stale ? `A rook. With a queen he has no move and no check: stalemate, a draw. After ${rook.m.san} his king can still move, and the rook wins.` : `A rook. With a queen he gives his rook with check, I must take, and it is stalemate. After ${rook.m.san} this trick does not work, and I win.`) : `A queen. After ${q.m.san} ${q.g.in_check() ? 'he is in check and still has a move' : 'he still has a move'}, so it is no stalemate, and the queen is the strongest piece.`, { bk: k, sq: [T1(z.hk, 'target')], ar: [[u.slice(0, 2), u.slice(2), 'mine']], h: 'Put the queen there in my head. Can he still move?' });
  }
  function runOwn(d, x) {
    const r = row(x, x.more.plans.prun); if (!r) return null; let [f, u, good, bad] = r; const key = f, M = v => v.replace(/[a-h]/g, c => 'hgfedcba'['abcdefgh'.indexOf(c)]); if (half()) { f = X.mirror(f); u = M(u); good = good.map(M); bad = bad.map(q => q.map(M)); } if (half()) { f = X.flip(f); u = turnU(u); good = good.map(turnU); bad = bad.map(q => q.map(turnU)); }
    const z = look(f), T = tools(d, f, z.me, key), p = men(z.a, z.me, 'p')[0], h = men(z.a, z.him, 'r')[0], goal = (z.me === 'w' ? 56 : 0) + F(p), why = {}; bad.forEach(q => { why[q[0]] = `${worse(f, q, 'and the win is gone')}.`; });
    return T.move(`My pawn against his rook${z.g.in_check() ? ', and I am in check' : ''}. I can win. Find the only move.`, good, `${S(f, u)}. It is the only move that wins. ${bad.length ? `${worse(f, bad[0], 'and the win is gone')}.` : ''}`, { why, refute: 1, sq: [T1(goal, 'zone'), T1(h, 'danger')], h: 'His rook wants to check, to pin the pawn or to get behind it. Which square of my king stops all of this?' });
  }
  /* ---------- Carlsbad: my c-pawn and his e-pawn are gone, d4 against d5 ---------- */
  const CARL = { carlwhite: ['Push the a- and b-pawn, so that his c-pawn gets weak', 'I have fewer pawns on the queenside. They go forward, he must trade, and one weak pawn stays there. The e-pawn step to e4 or e5 is the second plan.'], carlblack: ['A knight to the e-file post, rooks on the e-file, and play against his king', 'He is quicker on the queenside, so I look at the other side. The e-file is half open for me.'] };
  function carlWhat(d, x) {
    const yes = half(), r = row(x, x.more.plans[yes ? any(['carlwhite', 'carlblack']) : any(['iqp', 'step', 'rooks', 'minority', 'finish'])]); if (!r) return null; const f = half() ? X.flip(r[0]) : r[0], z = look(f), w = Y.carl(z.a); if (!!w !== yes) return null; const O = ['Yes, this is the Carlsbad structure', 'No, these are other pawns'], P = men(z.a, 'w', 'p').concat(men(z.a, 'b', 'p')), mid = P.filter(q => F(q) > 1 && F(q) < 5), miss = [];
    if (!yes) { if (men(z.a, 'w', 'p').length + men(z.a, 'b', 'p').length < 8) return null; ['w', 'b'].forEach(c => ['c', 'd', 'e'].forEach((h, i) => { if (!men(z.a, c, 'p').some(q => F(q) === i + 2)) miss.push(`${c === 'w' ? 'White' : 'Black'} has no ${h}-pawn`); })); }
    return tools(d, f, z.me, r[0]).pick('Is this the Carlsbad structure?', O[yes ? 0 : 1], [O[yes ? 1 : 0]], yes ? `Yes. ${w === z.me ? 'I have' : 'He has'} a d-pawn and an e-pawn, but no c-pawn. ${w === z.me ? 'He has' : 'I have'} a d-pawn and a c-pawn, but no e-pawn. The d-pawns stop each other.` : `No. ${miss.length ? `Here ${G.list(miss)}` : 'Here all pawns of the middle are still there'}. For Carlsbad one side has only lost the c-pawn, the other one only the e-pawn, and the d-pawns stop each other.`, { bk: yes ? 'y' : 'n', sq: mid.map(q => T1(q, z.a[q].c === z.me ? 'zone' : 'target')), h: 'Look at the c-, d- and e-pawn of both sides.' });
  }
  function carlPlan(d, f, key) {
    const z = look(f), w = Y.carl(z.a); if (!w) return null; const k = w === z.me ? 'carlwhite' : 'carlblack', o = k === 'carlwhite' ? 'carlblack' : 'carlwhite'; return tools(d, f, z.me, key).pick('Carlsbad structure. What is my plan?', CARL[k][0], [CARL[o][0], 'Trade everything and wait'], `${CARL[k][0]}. ${CARL[k][1]}`, { bk: k, sq: men(z.a, z.me, 'p').concat(men(z.a, z.him, 'p')).filter(q => F(q) > 1 && F(q) < 5).map(q => T1(q, z.a[q].c === z.me ? 'zone' : 'target')), h: 'Is my c-pawn gone, or my e-pawn?' });
  }
  /* ---------- a trap that costs me nothing ---------- */
  function baitOwn(d, x) {
    const r = row(x, x.more.plans.bait); if (!r) return null; let [f, u, c, a, rest] = r; const key = f; if (half()) { f = X.flip(f); u = turnU(u); c = turnU(c); a = turnU(a); rest = rest.map(turnU); }
    const z = look(f), T = tools(d, f, z.me, key), e = after(f, u), g1 = e.g.fen(), y = after(g1, c), g2 = y.g.fen(), san = S(f, u), line = lineOf(f, [u, c, a]), end = after(g2, a), fin = end.m.san.endsWith('#') ? 'It is mate.' : end.m.captured ? `I take the ${G.NAME[end.m.captured]}, and now I stand better.` : 'Now I stand better.', tale = `After ${san} he can take the ${G.NAME[y.m.captured]} on ${y.m.to}, and it looks free. But ${S(g1, c)} is answered by ${S(g2, a)}. ${fin}`, walk = { line, kind: 'threat' };
    if (d.id === 'wo-trap') return T.pick('I stand worse. Which move sets a trap and costs me nothing?', san, rest.map(q => S(f, q)), tale, { walk, h: 'After which move can he take something that he should not take?' });
    return tools(d, g2, z.me, key).move(`He took on ${y.m.to}, and my trap is shut. Find my move.`, [a], `${S(g2, a)}. ${fin}`, { open: 1, h: 'What did his man guard before it went away? Which line is open now?' });
  }
  /* ---------- two pawns that can take each other ---------- */
  const pawnHits = (a, c) => men(a, c, 'p').flatMap(s => K.attacksFrom(a, s).filter(t => a[t] && a[t].c !== c && a[t].t === 'p').map(t => [s, t]));
  /* one such pair on the board, and the moves of my pawn: { s, t, take, push } */
  function touching(f) { const z = look(f), l = pawnHits(z.a, z.me); if (l.length !== 1) return null; const [s, t] = l[0], L = z.g.moves({ verbose: true }), take = L.find(m => m.from === n(s) && m.to === n(t) && !m.promotion), push = L.find(m => m.from === n(s) && !m.captured && !m.promotion); return take ? { z, s, t, take, push } : null; }
  function touchSee(d, f, key) {
    const z = look(f), l = pawnHits(z.a, z.me), sq = [...new Set(l.flat())]; if (!l.length || sq.length > 5) return null; return tools(d, f, z.me, key).tap('Which pawns can take each other? Tap all of them, mine and his.', sq, `${G.list(l.map(([a, b]) => `${n(a)} and ${n(b)}`))}. Before every move I ask here: what if he takes, what if he steps forward?`, { h: 'A pawn takes one square forward to the side.' });
  }
  const TOUCH = { take: 'I take', push: 'I step past him', keep: 'I leave them there' };
  function touchOwn(d, x) {
    const id = d.id.slice(3), k0 = ['take', 'push', 'keep'][Math.floor(Math.random() * 3)], l = (x.more.plans.touch || []).filter(q => q[1] === k0), r = row(x, l); if (!r) return null; let [f, kind, u, good, bad] = r; const key = f; if (half()) { f = X.flip(f); u = turnU(u); good = good.map(turnU); bad = bad.map(q => q.map(turnU)); }
    const P = touching(f); if (!P) return null; const { z, s, t, push } = P, T = tools(d, f, z.me, key), e = after(f, u), to = K.sqIdx(e.m.to), of = m => (m.slice(0, 2) !== n(s) ? 'keep' : m.slice(2, 4) === n(t) ? 'take' : 'push'); let why;
    if (kind === 'take') { const got = Y.gains(z.a, Y.takenBack(e.b, to, z.him), z.me); why = got.length ? Y.GAIN[got[0]] : men(e.b, z.me, 'p').some(q => F(q) === F(s)) ? 'His pawn is gone from this place' : `The ${'abcdefgh'[F(s)]}-file is free of my pawns, so my rooks can use it`; }
    else if (kind === 'push') { const hit = K.attacksFrom(e.b, to), big = hit.find(q => e.b[q] && e.b[q].c === z.him && e.b[q].t !== 'p'); why = big != null ? `The pawn hits the ${G.NAME[e.b[big].t]} on ${n(big)}` : `The pawn takes ${G.list(hit.map(n))} from his pieces`; }
    else why = `The pawns stay, and ${S(f, u)} does something more useful first`;
    const no = bad.filter(q => of(q[0]) !== kind).slice(0, 2).map(q => `${{ take: 'Taking', push: 'Stepping past', keep: 'Leaving it' }[of(q[0])]} is worse: ${low(worse(f, q, 'and he stands better than before'))}.`).join(' '), base = { sq: [T1(s), T1(t, 'danger')], bk: kind, h: 'Three ways: take, step past, or leave. What does he do after each one?' };
    if (id === 'what') return T.pick(`My pawn on ${n(s)} and his pawn on ${n(t)} can take each other. What is best?`, TOUCH[kind], Object.keys(TOUCH).filter(k => k !== kind && (k !== 'push' || push)).map(k => TOUCH[k]), `${TOUCH[kind]}${kind === 'keep' ? '' : `: ${S(f, u)}`}. ${why}. ${no}`, base);
    const w = {}; bad.forEach(q => { w[q[0]] = `${worse(f, q, 'and he stands better than before')}.`; }); return T.move(`My pawn on ${n(s)} and his pawn on ${n(t)} can take each other. Find my move.`, good, `${S(f, u)}. ${why}. ${no}`, Object.assign(base, { why: w, refute: 1, open: 1 }));
  }
  /* ---------- bishop and edge pawn against the bare king: does the corner save him? ---------- */
  const RES = { 1: 'I win', 0: 'It is a draw', '-1': 'I lose' };
  function cornerOwn(d, x) {
    const ask = d.id === 'l-corner', want = Math.random(), l = (x.more.plans.fort || []).filter(q => (ask ? (want < .5 ? q[2] === 0 : q[2] && (want < .8 ? q[1] === 'w' : q[1] === 'r')) : q[1] === 'w' && q[2] >= 0 && q[4].length < 4 && q[5].length > 1)), r = row(x, l); if (!r) return null; let [f, kind, v, u, good, bad] = r; const key = f; if (half()) { f = X.flip(f); u = turnU(u); good = good.map(turnU); bad = bad.map(q => q.map(turnU)); }
    const z = look(f), T = tools(d, f, z.me, key), att = men(z.a, z.me, 'p').length ? z.me : z.him, mine = att === z.me, p = men(z.a, att, 'p')[0], corner = (att === 'w' ? 56 : 0) + F(p), hold = mine ? z.hk : z.mk, far = K.dist(hold, corner), who = mine ? ['My', 'his'] : ['His', 'my'], place = far ? `${who[1]} king is ${far} step${far > 1 ? 's' : ''} away from it` : `${who[1]} king stands in it`, tone = kind === 'w' ? `${who[0]} bishop never touches the corner ${n(corner)}, and ${place}` : `${who[0]} bishop controls the corner ${n(corner)}, so ${who[1]} king finds no safe place there`, o = { sq: [T1(corner, 'zone')] };
    const end = kind === 'r' ? 'The pawn comes through.' : v ? `${mine ? 'He' : 'I'} cannot get into the corner in time.` : `${mine ? 'He gets' : 'I get'} into the corner, or to the pawn, and nobody can drive ${mine ? 'him' : 'me'} away.`;
    if (ask) return T.pick(`${mine ? 'I have' : 'He has'} a bishop and an edge pawn. I move. What is the result?`, RES[v], [1, 0, -1].filter(q => q !== v && q !== (mine ? -1 : 1)).map(q => RES[q]), `${RES[v]}. ${tone}. ${end} Best is ${S(f, u)}.`, Object.assign(o, { bk: `${kind}${v}`, h: `Which colour has the corner ${n(corner)}? Which colour has the bishop?` }));
    const why = {}; bad.forEach(q => { why[q[0]] = `${worse(f, q, v ? 'and he reaches the draw' : 'and I am too late')}.`; }); return T.move(v ? 'My bishop has the wrong colour. Find the move that still wins.' : 'His bishop has the wrong colour. Find the move that draws.', good, `${S(f, u)}. ${tone}. ${end}`, Object.assign(o, { why, refute: 1, bk: String(v), h: v ? `His king must not reach ${n(corner)}.` : `My king wants to reach ${n(corner)}.` }));
  }
  const say = l => l.map(w => `${w}: ${low(WORDS[w])}.`);
  const WL = ['queen', 'castle', 'space', 'passed', 'rooks', 'pair', 'colours', 'facing', 'far', 'strike'], TOPIC = { id: 'words', t: 'The words of chess', q: 'Tempo, outpost, zugzwang: what do they mean?', icon: '💬', first: ['read'], rules: ['M11', 'M21'],
    say: [['Why I learn them', ['This course uses plain words. Books, videos and other players use names.', 'With the name I find an idea faster, in a book and in my head.']], ['Pawns', say(['Passed pawn', 'Isolated pawn', 'Doubled pawns', 'Backward pawn', 'Pawn chain'])], ['Places and lines', say(['Open file', 'Outpost', 'Battery', 'Fianchetto', 'Seventh rank'])], ['Time and plans', say(['Tempo', 'Initiative', 'Prophylaxis', 'Zugzwang', 'Compensation'])]] };
  const DRILLS = [
    D('words', 'wd-mean', 'What does the word mean?', 9, 'I read a word and choose its meaning.', ['Is it about pawns, time, tactics or the king?'], ['Say it in my own words first.'], own(wordOwn)),
    D('words', 'wd-name', 'What is the word?', 8, 'I read the meaning and choose the word.', ['Which picture do I see?'], ['One meaning, one picture.'], own(wordOwn)),
    D('words', 'wd-see', 'Name what is marked', 9, 'I see it on a real board and say its name.', ['Which men are marked?', 'What is special about their place?'], ['Pawns first, then lines, then pieces.'], see(WL, wordSee, () => true)),
    D('words', 'wd-tap', 'Find it on the board', 12, 'I get a name and tap the squares.', ['What must I look for: a pawn, a line, a piece?'], ['Look at both sides.'], see(WL, wordSee, () => true)),
    D('attack', 'a-mate3', 'Mate in three', 60, 'I calculate three moves to the mate, then I play them.', ['Which check leaves him one answer?', 'Which picture of mate is near?', 'Is there a sacrifice that opens the way?'], ['See the last picture first, then find the way to it.'], { src: 'puz', themes: ['mateIn3'], own: lineOwn, group: 'Mates' }),
    D('tactics2', 'u-castle', 'Castle with a threat', 30, 'Castling moves two men at once. Sometimes that is a tactic.', ['May I still castle?', 'What does the rook hit after it?', 'Is his king on that file?'], ['His king or a loose man on the d- or f-file: think of castling.'], { src: 'puz', themes: ['castling'], own: lineOwn }),
    D('tactics2', 'u-quiet', 'The quiet blow', 40, 'No check, no capture, and still it wins.', ['Checks and captures do not work? What do I threaten with a calm move?', 'Which square does his king need?'], ['Look for the move that takes his last good answer away.'], { src: 'puz', themes: ['x-quiet', 'quietMove'], own: lineOwn }),
    D('combo', 'cb-back', 'Think back from the mate', 18, 'I see the last picture first, then the move before it.', ['On which square would I give mate?', 'Which man can come there?', 'Which check brings his king into this picture?'], ['Queen near his king: she gives mate most often.'], { src: 'puz', themes: ['mateIn2'], own: backSee }),
    D('book', 'bk-same', 'Same position, other order', 18, 'Two games, two orders of moves. Do they meet?', ['White’s moves: the same ones?', 'Black’s moves: the same ones?'], ['The order does not matter, the set of moves does.'], own(sameOwn)),
    D('pins', 'pn-kind', 'Two kinds of pin', 10, 'Is this man pinned, and what stands behind it?', ['Which of his long pieces looks at it?', 'What stands behind it on this line?', 'Is it the king?'], ['King behind: it stays. Queen or rook behind: it may go, if the prize is big enough.'], see(['usepin', 'unpin'].concat(WL), kindSee, z => linedUp(z.a, z.me).concat(linedUp(z.a, z.him)).length > 0)),
    D('key', 'k-out', 'Cross out the bad move', 26, 'Three moves. Two are fine, one is bad.', ['His checks after each move.', 'His captures after each move.', 'What does my move stop guarding?'], ['Finding the bad one is often faster than finding the best one.'], { src: 'pln', jobs: ['rooks', 'step', 'better', 'finish', 'wake', 'press', 'with', 'against'], own: outOwn }),
    D('uneven', 'un-three', 'A piece against three pawns', 12, 'The points are even, but the plans are not.', ['Who has the piece?', 'Many pieces on the board, or few?'], ['Many pieces: the piece is better. Few pieces: the pawns.'], Object.assign(see(['three'], threeSee, z => !!threePawns(z.a)), { own: (d, x) => { const r = row(x, (x.more.plans.best || {}).three); return r && threeSee(d, half() ? X.flip(r[0]) : r[0], r[0]); } })),
    D('uneven', 'un-threef', 'A piece against three pawns: the move', 30, 'I find the right move for the piece or for the pawns.', ['Can the pawns run already?', 'Which trade helps me?'], ['The pawns go side by side. The piece stops them early.'], X.extra.kit.best('three', 'find', z => (threePawns(z.a) === z.me ? 'I have a small piece for three pawns. Find the best move.' : 'I have three pawns for a small piece. Find the best move.'))),
    D('same', 'sm-stay', 'These pawns stay at home', 9, 'I know which pawns I must not use for the attack.', ['Where is my king?', 'Which pawns stand in front of him?'], ['The file of my king and the two next to it.'], see(['press', 'step', 'finish'].concat(WL), stayTap, sameSide)),
    D('same', 'sm-how', 'Which piece goes to his king?', 24, 'Three moves. One brings a piece into the attack.', ['Which piece of mine does not help yet?', 'Is the new square safe?'], ['Look at the squares next to his king.'], X.extra.kit.best('same', 'pick', 'Both kings are on the same side. Which move helps the attack?', { say: bringSay })),
    D('same', 'sm-find', 'Bring the next piece', 32, 'I find the attacking move alone.', ['Queen, rook, knight, bishop: who can come?', 'What can he do in the centre?'], ['No pawn needed? Then no pawn moves.'], X.extra.kit.best('same', 'find', 'Both kings are on the same side. Find the best move.', { say: bringSay })),
    D('endings', 'r-res', 'Rook and pawn against rook', 16, 'One of the most frequent endings. Is it won or a draw?', ['Is the king in front of the pawn?', 'How far is he cut off?', 'How far is the pawn?'], ['King in front of the pawn: mostly a draw. King cut off: mostly won.'], own(rookOwn)),
    D('endings', 'r-resf', 'Rook and pawn against rook: the move', 28, 'I find the move that wins, or the move that draws.', ['Where does his king want to go?', 'Which rook is active?'], ['Attack: cut his king off. Defence: checks from far away.'], own(rookOwn)),
    D('endings', 'rb-res', 'Rook and bishop against rook', 18, 'No pawns are left. Is it won, or can the rook hold?', ['Is the king without the bishop on the edge?', 'Do the kings face each other?', 'Can the rook give checks?'], ['King off the edge: mostly a draw. King on the edge and the other king in front of him: often lost.'], own(bishopRook)),
    D('endings', 'rb-find', 'Rook and bishop against rook: the move', 34, 'I find the move that wins, or the move that holds.', ['Attack: which move makes a mate threat?', 'Defence: which check or which way out is there?'], ['The defender looks for checks first, then for a trade of rooks.'], own(bishopRook)),
    D('endings', 'e-two', 'The king with two goals', 22, 'My king is too late for one goal. So it goes for two.', ['Where does his pawn queen?', 'Where is my own pawn?', 'Which step comes nearer to both?'], ['Try the slanted step first.'], own(twoGoals)),
    D('single', 'sg-under', 'Queen or rook?', 14, 'The pawn is at the goal. Mostly I take a queen, but not always.', ['Has he any move left after the queen?', 'Can he give something away and be stalemate?'], ['His king in the corner or on the edge: I look twice.'], own(underOwn)),
    D('single', 'sg-run', 'The pawn beats the rook', 32, 'I have the pawn, he has the rook, and only one move wins.', ['Where does the rook want to go: behind the pawn, or in front of it?', 'Which king square gives it no check?'], ['Not on the file of the pawn, if the rook can come behind it.'], own(runOwn)),
    D('minority', 'cr-what', 'The Carlsbad structure', 9, 'I know these pawns when I see them.', ['One side has no c-pawn, the other one has no e-pawn.', 'The d-pawns stop each other.'], ['Look only at the c-, d- and e-file.'], own(carlWhat)),
    D('minority', 'cr-plan', 'Carlsbad: my plan', 11, 'I say which side of the board is mine.', ['Which pawn is missing on my side?'], ['No c-pawn: queenside. No e-pawn: kingside and the e-file.'], see(['carlwhite', 'carlblack'], carlPlan, z => !!Y.carl(z.a))),
    D('minority', 'cr-white', 'Carlsbad: the small group goes', 26, 'I have no c-pawn. I find the move that helps my plan.', ['Can the a- or b-pawn go now?', 'Does a rook help first?', 'Or is it time for the e-pawn?'], ['First the rook, then the pawn, if both are possible.'], Y.kit.bank(['carlwhite'], Y.kit.find)),
    D('minority', 'cr-black', 'Carlsbad: the other side', 26, 'I have no e-pawn. I find the move that helps me.', ['Can a knight reach the e-file square that my d-pawn guards?', 'Is a rook on the e-file already?'], ['Do not only defend on the queenside. My chances are near his king.'], Y.kit.bank(['carlblack'], Y.kit.find)),
    D('zug', 'z-both', 'Who wants to move here?', 18, 'I look at the board twice: once with my move, once with his.', ['What must I give up if I move?', 'What must he give up?'], ['Kings next to blocked pawns: he who moves away loses his pawn.'], own(bothOwn)),
    D('worse', 'wo-trap', 'Set a trap that costs nothing', 26, 'I stand worse. I play a good move that also gives him a chance to go wrong.', ['Is the move good even when he sees the trap?', 'What will he want to take?', 'What do I play then?'], ['A trap that makes my position worse is only hope. I do not play it.'], own(baitOwn)),
    D('worse', 'wo-bait', 'He took it: shut the trap', 22, 'He was too greedy. I find the answer.', ['Which guard went away?', 'Which line is open?', 'Checks first.'], ['Look at the square that his man left.'], own(baitOwn)),
    D('touch', 'tn-tap', 'Which pawns touch?', 9, 'I find every pair of pawns that can take each other.', ['Each pawn of mine: what stands one step forward to the side?'], ['Look at the centre first.'], see(WL, touchSee, z => pawnHits(z.a, z.me).length > 0)),
    D('touch', 'tn-what', 'Take, push or leave?', 22, 'Two pawns touch. I choose one of three ways.', ['I take: who takes back, and which line opens?', 'I step past: which squares do I win, and what can he hit then?', 'I leave: can he take with profit?'], ['No clear reason to take? I leave it and bring a piece.'], own(touchOwn)),
    D('touch', 'tn-find', 'Two pawns touch: my move', 32, 'Nobody tells me which way. I find the move.', ['Take, push, leave: his answer to each.', 'If I leave it: which move is most useful?'], ['The side with more pieces out is happy when lines open.'], own(touchOwn)),
    D('save', 'l-corner', 'Bishop and edge pawn: win or draw?', 14, 'A bishop and a pawn on the edge against a king alone. Often it is only a draw.', ['Which colour has the corner where the pawn wants to go?', 'Does the bishop have this colour?', 'Who is first at the corner?'], ['Wrong colour and the king in the corner: draw, always.'], own(cornerOwn)),
    D('save', 'l-cornerf', 'The race to the safe corner', 22, 'I find the king move that gets the draw, or the move that shuts him out.', ['Where is the corner?', 'Which way is the shortest?', 'Which squares does the bishop take?'], ['Two ways are equally long? Take the one the bishop cannot shut.'], own(cornerOwn)),
  ];
  const MORE = {
    zug: [['Zugzwang for both', ['Sometimes nobody wants to move. If I move, I lose something. If he moves, he does.', 'So I count before I go there: whose move will it be? If it will be mine, I lose a move first, with a spare pawn step or a triangle.']]],
    worse: [['A trap that costs nothing', ['When I am worse, I look at two or three good moves. Then I ask: after which one can he go wrong most easily?', 'The move must be good even when he sees everything. Then I lose nothing by trying.', 'The best bait is something that he wants: a pawn, a trade, a quick win.']]],
    uneven: [['A piece against three pawns', ['In points it is even: 3 against 3. In play it depends on the other pieces.', 'Many pieces on the board: the piece is better, because it attacks. Few pieces: the pawns are better, because nobody can stop them all.', 'The pawns want to stand side by side. The piece wants to stop them before they reach the fifth rank.']]],
    single: [['Queen or rook at the goal', ['A queen is right almost always. But when his king has no square and he has no other move, the queen makes stalemate, and it is only a draw. Then I take a rook.', 'With one pawn against a rook there is only one such board, the Saavedra board. Computers looked at all of them.']], ['When the pawn beats the rook', ['The pawn is one or two steps from the goal, his king is far away, and my king is near.', 'The rook has three hopes: check, a pin, or a place behind the pawn. My king chooses the square where none of them works.']]],
    minority: [['The Carlsbad structure', ['One side has a d- and an e-pawn and no c-pawn. The other side has a c- and a d-pawn and no e-pawn. It comes from many games with the queen’s pawn, most often after cxd5 exd5.', 'It is the best known home of this plan: two pawns go against three on the queenside.']], ['Both plans', ['Without the c-pawn: 1. A rook to the b-file, then b4 and b5. 2. Or f3 and e4 in the middle. With Black I mirror it.', 'Without the e-pawn: 1. A knight to e4 (or e5). 2. Rooks on the e-file. 3. Pieces and pawns toward his king. I can slow his pawns down with my a-pawn.']]],
    endings: [['Rook and pawn against rook', ['First question: is the king without the pawn in front of it? Then it is mostly a draw.', 'Is he cut off by a file or more, and does my king go with the pawn? Then it is mostly won.', 'The defender needs an active rook: checks from far away, from behind or from the side.']], ['Rook and small piece against rook', ['No pawns left: with correct play it is mostly a draw, but it is hard to hold with a bishop against me.', 'It is lost when my king is on the edge, his king stands right in front of it, and every move threatens mate.', 'The defender keeps his king out of the corner and off the edge. If he must go to the edge, his rook stays on the rank next to it, beside the king.', 'Against a knight it is easier: keep king and rook away from the forks.']], ['The king with two goals', ['My king cannot catch his pawn any more. But it can go toward his pawn and toward my own pawn with the same step.', 'He has time to stop only one of them. This is a famous idea of Richard Réti.']]],
    pins: [['Two kinds of pin', ['The king stands behind it: the man may only move on this line. That is the hard pin.', 'The queen or a rook stands behind it: the man may go, but then the big one falls. That is the soft pin.', 'A soft pin breaks when the man goes with check, with a mate threat, or takes something bigger. So before I trust my soft pin, I look at these three.']]],
    key: [['Choose by crossing out', ['Three moves look good, and I cannot say which is best. Then I look for the one with a hole and cross it out.', 'What remains needs less time. Two moves that are both fine? I take the one I understand better.']]],
    book: [['My own openings', ['I need only three things: one first move with White, one answer to e4, and one answer to d4.', 'I play the same ones for months. The plans come back again and again, and that teaches more than many openings.', 'After each game I look up only the first move where I left the line.']]],
    save: [['Fortress: he cannot come in', ['A fortress is a place where I stand safely with less material. He can move for ever, but nothing changes.', 'Three to know: 1. His pawn on the edge and the wrong bishop: my king in the corner. 2. Bishops of opposite colours: my king and bishop stop the pawns on my colour. 3. Two knights without pawns cannot force mate.']], ['How I look for one', ['1. Which of his men could break it? 2. Can that man reach the square? If not, I stop everything else and build it.', 'I go for it early. One move later the door is often shut.']]],
    colours: [['Invite his pawns forward', ['A bishop or queen near his king asks his pawns to step. Every step can chase my piece, but it leaves a hole behind it.', 'I only do it when my piece has a good square to go back to.']]],
  };
  for (const k in MORE) X.TOPICS.find(t => t.id === k).say.push(...MORE[k]);
  const TOUCHING = { id: 'touch', t: 'Two pawns that can take', q: 'Our pawns touch. Do I take, push or leave them?', icon: '🤝', first: ['step'], rules: ['O15', 'M21'],
    say: [['Three ways', ['My pawn and his pawn can take each other. Players call this tension.', '1. I take, and lines open. 2. I step past, and the place is shut. 3. I leave it, and he has to think about all three.']], ['Leave it, if nothing speaks for more', ['When I take, he often takes back with a piece or pawn that gets a better place. I have helped him.', 'So I ask first: who is happy about the open line? If it is him, I wait.']], ['When I take', ['My pieces are out and his are not. Or his pawns become weak. Or I win time because he must take back.']], ['When I step past', ['The pawn takes good squares from his pieces, or it hits a piece. But I look what he can hit then: the lowest pawn of my chain.']], ['On every move', ['Each move can change the answer. So while pawns touch, I ask again: what if he takes now?']]] };
  const SAME = { id: 'same', t: 'Castled on the same side', q: 'Both kings live on one side. How do I attack without opening my own king?', icon: '🏘️', first: ['attack'], rules: ['M2', 'M28', 'M7'],
    say: [['The difference', ['With the kings on opposite sides I send pawns. Here my pawns guard my own king too.', 'So here my pieces attack: queen, knight, bishop, and a rook that goes up and across.']], ['Before I start', ['1. The centre is quiet or shut. An open centre is his best answer. 2. I have more pieces near his king than he has guards. 3. My own king has no hole.']], ['May a pawn help?', ['Yes, one: most often the f- or h-pawn, when the centre is shut and he cannot use the open squares.', 'I ask first: which square next to my king do I give away?']], ['When it does not work', ['I trade nothing in a hurry. I keep the better pieces and play in the centre or on the other side.']]] };
  X.TOPICS.push(TOPIC, TOUCHING, SAME); { const l = X.CHAPTERS.find(q => q.id === 'king').l; l.splice(l.indexOf('race') + 1, 0, 'same'); } X.DRILLS.push(...DRILLS); X.CHAPTERS.find(q => q.id === 'pawns').l.splice(1, 0, 'touch'); { const c = X.CHAPTERS.find(q => q.id === 'see'); c.l.splice(c.l.indexOf('judge') + 1, 0, 'words'); }
  X.TOPICS.forEach(t => { t.ch = X.CHAPTERS.find(c => c.l.includes(t.id)); }); { const all = X.CHAPTERS.flatMap(c => c.l); X.TOPICS.sort((p, q) => all.indexOf(p.id) - all.indexOf(q.id)); }
  X.words = { WORDS, SEEN, touching, threePawns, sameSide, toKing };
  if (node) module.exports = X;
})(typeof self !== 'undefined' ? self : this);
