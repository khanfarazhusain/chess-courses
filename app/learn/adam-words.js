/* Learn like Adam: the words of chess, added to AdamMore after adam-skill.js. The course speaks in plain words; books, videos and other players use these names.
   WORDS[name] = meaning. SEEN[name](look) = the marked squares when this thing stands on the board, so the board questions never run out.
   Two single drills for older topics too: think back from the mate, and two orders of moves that meet in one position (transposition). */
(function (root) {
  const node = typeof module !== 'undefined' && module.exports, X = node ? require('./adam-skill.js') : root.AdamMore, G = node ? require('./adam-gen.js') : root.AdamGen, K = node ? require('../engines/adam2/adam-core.js') : root.AdamCore;
  const Y = X.plans, { see, own, D, T1 } = Y.kit, { tools, men, load, after, lineOf, puz, uci } = X.deep.kit, { look, passers, pair } = Y, { backward } = X.extra;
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
  /* ---------- the same position from another order of moves ---------- */
  function sameOwn(d, x) {
    const w = X.round.walkBook(4, 7); if (!w || (x.seen && x.seen.includes(w.f))) return null; const play = l => { const g = load(START).g; for (const m of l) if (!g.move(m)) return null; return g; }, k3 = f => f.split(' ').slice(0, 3).join(' '), s1 = w.san.slice(); if (!play(s1)) return null; const yes = Math.random() < .5, s2 = s1.slice(), len = s1.length, side = Math.floor(Math.random() * 2), at = Array.from({ length: len }, (_, i) => i).filter(i => i % 2 === side); if (at.length < 2) return null; const [i, j] = G.shuffle(at, w.f + Math.random()); [s2[i], s2[j]] = [s2[j], s2[i]];
    if (!yes) { const q = at.find(v => v !== i) ?? i, g = play(s2.slice(0, q)); if (!g) return null; const o = g.moves({ verbose: true }).filter(m => !m.captured && !s1.includes(m.san) && 'pnb'.includes(m.piece)); if (!o.length) return null; s2[q] = o[Math.floor(Math.random() * o.length)].san; }
    const g2 = play(s2); if (!g2 || s2.join() === s1.join() || (k3(g2.fen()) === k3(w.f)) !== yes) return null; const txt = l => l.map((m, i) => (i % 2 ? m : `${i / 2 + 1}. ${m}`)).join(' '), extra = s2.filter(m => !s1.includes(m)); if (!yes && !extra.length) return null;
    return tools(d, w.f, w.f.split(' ')[1], w.f).pick(`On the board: ${txt(s1)}. Another game: ${txt(s2)}. Is it the same position?`, yes ? 'Yes' : 'No', [yes ? 'No' : 'Yes'], yes ? 'Yes. The same moves in another order. This is a transposition, and everything that I know about the position is still right.' : `No. In the other game ${G.list(extra)} was played, and this move is not in the first one.`, { bk: yes ? 'y' : 'n', h: 'First all moves of White, then all moves of Black. Are they the same?' });
  }
  const say = l => l.map(w => `${w}: ${low(WORDS[w])}.`);
  const WL = ['queen', 'castle', 'space', 'passed', 'rooks', 'pair', 'colours', 'facing', 'far', 'strike'], TOPIC = { id: 'words', t: 'The words of chess', q: 'Tempo, outpost, zugzwang: what do they mean?', icon: '💬', first: ['read'], rules: ['M11', 'M21'],
    say: [['Why I learn them', ['This course uses plain words. Books, videos and other players use names.', 'With the name I find an idea faster, in a book and in my head.']], ['Pawns', say(['Passed pawn', 'Isolated pawn', 'Doubled pawns', 'Backward pawn', 'Pawn chain'])], ['Places and lines', say(['Open file', 'Outpost', 'Battery', 'Fianchetto', 'Seventh rank'])], ['Time and plans', say(['Tempo', 'Initiative', 'Prophylaxis', 'Zugzwang', 'Compensation'])]] };
  const DRILLS = [
    D('words', 'wd-mean', 'What does the word mean?', 9, 'I read a word and choose its meaning.', ['Is it about pawns, time, tactics or the king?'], ['Say it in my own words first.'], own(wordOwn)),
    D('words', 'wd-name', 'What is the word?', 8, 'I read the meaning and choose the word.', ['Which picture do I see?'], ['One meaning, one picture.'], own(wordOwn)),
    D('words', 'wd-see', 'Name what is marked', 9, 'I see it on a real board and say its name.', ['Which men are marked?', 'What is special about their place?'], ['Pawns first, then lines, then pieces.'], see(WL, wordSee, () => true)),
    D('words', 'wd-tap', 'Find it on the board', 12, 'I get a name and tap the squares.', ['What must I look for: a pawn, a line, a piece?'], ['Look at both sides.'], see(WL, wordSee, () => true)),
    D('combo', 'cb-back', 'Think back from the mate', 18, 'I see the last picture first, then the move before it.', ['On which square would I give mate?', 'Which man can come there?', 'Which check brings his king into this picture?'], ['Queen near his king: she gives mate most often.'], { src: 'puz', themes: ['mateIn2'], own: backSee }),
    D('book', 'bk-same', 'Same position, other order', 18, 'Two games, two orders of moves. Do they meet?', ['White’s moves: the same ones?', 'Black’s moves: the same ones?'], ['The order does not matter, the set of moves does.'], own(sameOwn)),
  ];
  X.TOPICS.push(TOPIC); X.DRILLS.push(...DRILLS); { const c = X.CHAPTERS.find(q => q.id === 'see'); c.l.splice(c.l.indexOf('judge') + 1, 0, 'words'); }
  X.TOPICS.forEach(t => { t.ch = X.CHAPTERS.find(c => c.l.includes(t.id)); }); { const all = X.CHAPTERS.flatMap(c => c.l); X.TOPICS.sort((p, q) => all.indexOf(p.id) - all.indexOf(q.id)); }
  X.words = { WORDS, SEEN };
  if (node) module.exports = X;
})(typeof self !== 'undefined' ? self : this);
