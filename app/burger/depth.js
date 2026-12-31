/* Seeing ahead and judging the end of a line (needs scan.js, burger.js). Used by the course.
   Depth trainer: some half-moves are played only in the head, then questions about the new picture. It goes deeper when the answers are right.
   Slow drill: the same, one move at a time, with things to notice in the new picture and an honest mark for how clear it is.
   Judge: is the position at the end of a line won, level or lost? Dream states: endings with a known result (data/dreams.json, checked with the tablebase). */
(() => {
  const Bu = window.Burger, S = window.BurgerScan, { NAME, VAL, ix, sq: SQ, list } = S, { pick, shuffle, st, e, after, play, frames: F } = Bu;
  const opp = c => (c === 'w' ? 'b' : 'w'), side = c => (c === 'w' ? 'White' : 'Black'), DEEP = 10;
  const men = (b, c) => b.map((x, i) => i).filter(i => b[i] && (!c || b[i].c === c)), nm = (b, i) => `${b[i].c === 'w' ? 'white' : 'black'} ${NAME[b[i].t]} on ${SQ(i)}`;

  /* what changed on the board with this move: the things to notice before the next move */
  function notice(fen, u) {
    const c = new Chess(fen), b0 = S.read(fen), from = ix(u.slice(0, 2)), to = ix(u.slice(2, 4)), m = play(c, u), b = S.read(c.fen()), me = m.color, he = opp(me), out = [], T = u.slice(2, 4);
    out.push(m.captured ? `The ${NAME[m.piece]} stands on ${T} now. The ${side(he)} ${NAME[m.captured]} is gone from the board.` : m.flags.match(/[kq]/) ? 'King and rook have changed places. See both on their new squares.' : `${u.slice(0, 2)} is empty. The ${NAME[m.promotion || m.piece]} stands on ${T}.`);
    const a = S.hitters(b, to, he), d = S.hitters(b, to, me); out.push(a.length ? `On ${T} it is attacked by ${list(a.slice(0, 3).map(i => `the ${NAME[b[i].t]} on ${SQ(i)}`))}${d.length ? ` and guarded by ${list(d.slice(0, 3).map(i => `the ${NAME[b[i].t]} on ${SQ(i)}`))}` : ' and nobody guards it'}.` : `Nobody attacks it on ${T}.`);
    const opened = men(b).filter(i => i !== to && 'qrb'.includes(b[i].t) && b0[i]).map(i => { const now = men(b).filter(j => b[j].c !== b[i].c && S.hitters(b, j, b[i].c).includes(i) && !S.hitters(b0, j, b[i].c).includes(i)); return now.length ? `the ${nm(b, i)} now looks at the ${NAME[b[now[0]].t]} on ${SQ(now[0])}` : ''; }).filter(Boolean);
    if (opened.length) out.push(`A line has opened: ${opened[0]}.`);
    const lonely = men(b).filter(i => i !== to && b0[i] && !'kp'.includes(b[i].t) && !S.hitters(b, i, b[i].c).length && S.hitters(b0, i, b[i].c).length); if (lonely.length) out.push(`The ${nm(b, lonely[0])} is alone now: it has lost its defender.`);
    if (c.in_check()) out.push(`The ${side(he)} king on ${SQ(S.kingOf(b, he))} is in check.`);
    const old = men(b).find(i => i !== to && b0[i] && b[i].t !== 'k' && b[i].t !== 'p' && S.hitters(b, i, opp(b[i].c)).length && S.hitters(b0, i, opp(b[i].c)).length && !lonely.includes(i)); if (old !== undefined && out.length < 5) out.push(`Do not forget: the ${nm(b, old)} is still under attack.`);
    return out;
  }
  const moveFrames = (fen, L, marks = []) => L.map((u, i) => { const f0 = after(fen, L.slice(0, i)).fen(), z = after(fen, L.slice(0, i + 1)); return { h: `${i + 1}. ${e(Bu.san(f0, u))}`, fen: z.fen(), last: u.slice(0, 4), slide: true, sq: i === L.length - 1 ? marks.map(q => [q, 'hit']) : [], t: i === L.length - 1 ? ['Compare this board with the picture in your head. What looks different?'] : notice(f0, u).slice(0, 3) }; });

  /* questions about the position after L, which is not shown. All answers are read off the real board */
  function questions(fen, L, me, n, x = {}) {
    const f = after(fen, L).fen(), b = S.read(f), he = opp(me), sans = L.map((u, i) => Bu.san(after(fen, L.slice(0, i)).fen(), u)), base = Object.assign({ fen, sans }, x), Q = [], tap = (q, want) => ({ k: 'blind', ...base, q, want, frames: moveFrames(fen, L, want) });
    const text = `Play in your head: <span class="bumoves">${sans.map(e).join(' &nbsp; ')}</span>`, ask = (q, opts, marks, t) => ({ k: 'ask', ...base, q, t: text, opts, kind: 'Seeing ahead', note: t || '', frames: () => [{ h: 'The start', fen, t: ['Now let us play the moves on the board.'] }, ...moveFrames(fen, L, marks)] });
    const loose = c => men(b, c).filter(i => !'kp'.includes(b[i].t) && !S.hitters(b, i, c).length).map(SQ);
    for (const [c, w] of [[he, 'his pieces'], [me, 'your own pieces']]) { const z = loose(c); if (z.length && z.length < 4) Q.push([3, tap(`Tap all of ${w} pieces (not pawns) that nobody protects now.`, z)]); }
    Q.push([1, tap(`Tap the square where ${pick([['his', he], ['your', me]].map(y => () => y))()[0]} king stands.`, [])]);
    { const y = Q[Q.length - 1][1], hisK = y.q.includes('his'); y.want = [SQ(S.kingOf(b, hisK ? he : me))]; y.frames = moveFrames(fen, L, y.want); }
    const sqs = [...new Set(L.flatMap(u => [u.slice(0, 2), u.slice(2, 4)]))], q = pick(sqs), on = b[ix(q)], name = p => (p ? `${side(p.c)} ${NAME[p.t]}` : 'Nothing');
    const was = [...L.map((u, i) => S.read(after(fen, L.slice(0, i)).fen())[ix(q)]), on].map(name), wrong = shuffle([...new Set([...was, 'Nothing', ...['n', 'b', 'r', 'q', 'p'].flatMap(t => ['w', 'b'].map(c => name({ c, t })))])].filter(y => y !== name(on))); const near = [...new Set(was)].filter(y => y !== name(on));
    Q.push([2, ask(`What stands on ${q} after these moves?`, shuffle([[name(on), true], ...[...near, ...wrong.filter(y => !near.includes(y))].slice(0, 3).map(y => [y, false])]), [q])]);
    // passive recall: may this piece go there?
    if (after(fen, L).turn() === me && !after(fen, L).in_check()) {
      const M = after(fen, L).moves({ verbose: true }).filter(m => !m.captured && 'qrbn'.includes(m.piece)), state = m => { const bb = S.read(after(f, [m.from + m.to]).fen()), far = S.hitters(bb, ix(m.to), he).filter(j => 'qrb'.includes(bb[j].t)); return [S.wins(bb, ix(m.to), he) > 0, far.length > 0]; };
      const bad = M.filter(m => state(m).every(Boolean)), ok = M.filter(m => !S.hitters(S.read(after(f, [m.from + m.to]).fen()), ix(m.to), he).length), m = Math.random() < .6 && bad.length ? pick(bad) : ok.length ? pick(ok) : null;
      if (m) { const by = S.hitters(S.read(after(f, [m.from + m.to]).fen()), ix(m.to), he), isBad = bad.includes(m), y = ask(`Now you want to put your ${NAME[m.piece]} on ${m.to}. Can he take it there?`, [['No, it is safe there', !isBad], ['Yes, he can take it', isBad]], [m.to, ...by.map(SQ)], by.length ? `It is attacked from ${list(by.map(SQ))}.` : `Nobody hits ${m.to}.`); Q.push([4, y]); }
    }
    { const d = S.scan(f.replace(/ [wb] /, ` ${me} `)).mat.diff, fm = f.replace(/ [wb] /, ` ${me} `).replace(/ \S+ (\d+) (\d+)$/, ' - $1 $2'); Q.push([2, { k: 'mat', ...base, fen: fm, show: fen, frames: moveFrames(fen, L) }]); }
    const L2 = shuffle(Q).sort((p, r) => (r[0] + Math.random() * 4) - (p[0] + Math.random() * 4)).map(y => y[1]); return L2.slice(0, n);
  }
  /* a line of n half-moves from a real puzzle, starting at any of the solver's turns */
  async function lineOf(n) {
    const L = (await Bu.load('depth')).filter(r => r[1].split(' ').length >= n), r = pick(L), all = r[1].split(' '), max = Math.floor((all.length - n) / 2), s = 2 * Math.floor(Math.random() * (max + 1)); const c = after(r[0], all.slice(0, s));
    return { fen: c.fen(), L: all.slice(s, s + n), me: c.turn() };
  }
  function depthDone(n, ok, move = true) {                       // three right in a row: one half-move deeper; two misses: one less
    const D = st().depth, x = D.by[n] = D.by[n] || [0, 0]; x[1]++; if (ok) x[0]++; if (!move) return;
    D.up = ok ? D.up + 1 : 0; D.down = ok ? 0 : D.down + 1; if (D.up >= 3 && D.lv < DEEP) { D.lv++; D.up = D.down = 0; } else if (D.down >= 2 && D.lv > 1) { D.lv--; D.up = D.down = 0; }
  }
  const plies = n => `${n} half-move${n > 1 ? 's' : ''} deep`;
  async function depthItems(cover) { const n = st().depth.lv, z = await lineOf(n); return questions(z.fen, z.L, z.me, 1, { cover, title: `${plies(n)}${cover ? ', board covered' : ''}`, on: ok => depthDone(n, ok) }); }
  async function slowItems(n, z) {
    z = z || await lineOf(n); const sans = z.L.map((u, i) => Bu.san(after(z.fen, z.L.slice(0, i)).fen(), u)), notes = z.L.map((u, i) => notice(after(z.fen, z.L.slice(0, i)).fen(), u));
    return [{ k: 'slow', fen: z.fen, sans, notes, title: 'Slow drill' }, ...questions(z.fen, z.L, z.me, 3, { title: 'Now the test', on: ok => depthDone(z.L.length, ok, false) })];
  }

  /* ---------- judging ---------- */
  const PASS = (b, c) => men(b, c).filter(i => b[i].t === 'p' && !men(b, opp(c)).some(j => b[j].t === 'p' && Math.abs((j & 7) - (i & 7)) < 2 && (c === 'w' ? j >> 3 > i >> 3 : j >> 3 < i >> 3)));
  function judgeNotes(f, me) {
    const b = S.read(f), he = opp(me), d = S.scan(f.replace(/ [wb] /, ` ${me} `)).mat.diff, z = S.score(f.replace(/ [wb] /, ` ${me} `)), pm = PASS(b, me), ph = PASS(b, he), out = [`<b>Material:</b> ${d ? `you are ${Math.abs(d)} ${d > 0 ? 'ahead' : 'behind'}` : 'level'}.`, `<b>Threats:</b> ${z[0]}–${z[1]}. ${f.split(' ')[1] === me ? 'It is your move' : 'It is his move'}, so ${f.split(' ')[1] === me ? 'yours' : 'his'} come first.`];
    if (pm.length || ph.length) out.push(`<b>Passed pawns:</b> yours ${pm.length ? list(pm.map(SQ)) : 'none'}, his ${ph.length ? list(ph.map(SQ)) : 'none'}.`);
    return out;
  }
  /* the position after one real or tempting move: who stands better? */
  function judgeOne(p) {
    const L = Bu.at(p, 0), cls = v => (v >= 25 ? 0 : v > -25 && Math.abs(v) <= 6 ? 1 : v <= -25 ? 2 : -1), by = [0, 1, 2].map(k => L.filter(x => cls(x.v) === k)), k = pick([0, 1, 2].filter(i => by[i].length)), x = k === undefined ? null : pick(by[k]); if (!x) return null;
    const c = after(p.fen, [x.u]), f1 = c.fen(), s = Bu.san(p.fen, x.u), fr = [{ h: `After ${e(s)}`, fen: f1, last: x.u.slice(0, 4), slide: true, t: judgeNotes(f1, p.me), ar: x.r[0] ? [[x.r[0].slice(0, 2), x.r[0].slice(2, 4), 'his']] : [] }];
    if (x.r[0]) { const D = S.does(f1, x.r[0], x.r[1]); play(c, x.r[0]); fr.push({ h: `Best for him: ${e(Bu.san(f1, x.r[0]))}`, fen: c.fen(), last: x.r[0].slice(0, 4), slide: true, t: [...D.slice(0, 2).map(y => Bu.hisWords(y.t)), ...judgeNotes(c.fen(), p.me), `<b>The verdict: ${Bu.words(x.v)}.</b>`] }); }
    return { k: 'ask', p, fen: p.fen, title: 'Judge the end', q: `After ${e(s)}: how do you stand?`, t: 'Play it in your head. Count the material, look at both kings, count the threats of both sides, and only then decide.', opts: [['I am winning', k === 0], ['About level', k === 1], ['I am losing', k === 2]], frames: () => fr, kind: 'Judging' };
  }

  /* ---------- dream states ---------- */
  const DREAMS = {
    KPvK: ['and nobody protects it', 'The pawn becomes a queen if your king is in front of it with the opposition (kings face to face and it is his turn), or if his king cannot catch it.'],
    KBPvK: ['Bishop and rook pawn', 'The pawn on the side column needs the bishop that controls its corner. With the wrong bishop, his king sits in the corner and it is a draw, unless his king cannot reach it.'],
    KRPvKR: ['Rook and pawn against rook', 'If his king is cut off, you build a bridge and win. If his king is in front of the pawn and his rook is active, it is a draw.'],
    KQvKP: ['Queen against a pawn about to queen', 'Usually a win. But a pawn on the a, c, f or h column, with its king next to it, can draw, because of a corner or stalemate trick. If your king is close, you still win.'],
    KPPvKP: ['Two pawns against one', 'Usually a win: one pawn pulls his king away and your king takes the other one. Watch for cases where your king is too slow.'],
    KBPvKB: ['Bishop and pawn against bishop', 'Bishops on different colours: he can give up his bishop for the pawn or block the square, and it is a draw. Bishops on the same colour: you win if you can push his bishop off the pawn’s path.'],
    KRvKP: ['Rook against pawn', 'It is a win if your king is near or his king is cut off. A pawn far forward with his king beside it often draws.'],
    KPvKP: ['Pawn against pawn', 'Count the race. Becoming a queen one move earlier, or with check, decides everything.'],
    KNPvKB: ['Knight and pawn against bishop', 'The bishop draws if it keeps watching the square in front of the pawn. You win if your knight blocks the bishop’s line.'],
  };
  function endNotes(kind, fen, won) {                            // only what can be read off the board
    const b = S.read(fen), stm = fen.split(' ')[1], out = [], P0 = men(b, 'w').filter(i => b[i].t === 'p')[0], K = S.kingOf(b, 'w'), k = S.kingOf(b, 'b'), dist = (a, c) => Math.max(Math.abs((a & 7) - (c & 7)), Math.abs((a >> 3) - (c >> 3)));
    if (P0 !== undefined) { const q = 56 + (P0 & 7), n = 7 - (P0 >> 3) - (P0 >> 3 === 1 ? 1 : 0), far = dist(k, q) - (stm === 'b' ? 1 : 0); if (['KPvK', 'KPvKP', 'KPPvKP'].includes(kind)) out.push(`<b>The square rule:</b> the pawn on ${SQ(P0)} needs ${n} moves to reach ${SQ(q)}, his king needs ${dist(k, q)}. ${far > n ? 'His king is outside the square and cannot catch it.' : 'His king is inside the square, so your king must help.'}`); if (kind !== 'KPvK' && kind !== 'KPPvKP') out.push(`His king is ${dist(k, q)} steps from the square ${SQ(q)} where the pawn queens, your king is ${dist(K, q)} steps away.`); }
    if (kind === 'KPvK') { const dr = Math.abs((K >> 3) - (k >> 3)), df = Math.abs((K & 7) - (k & 7)); if ((dr === 2 && !df) || (df === 2 && !dr)) out.push(`<b>Opposition</b> (kings face to face): there is one square between the kings and ${stm === 'b' ? 'he has to move: you have the opposition' : 'you have to move: he has the opposition'}.`); out.push(`Your king is ${(K >> 3) > (P0 >> 3) ? 'in front of the pawn, where it belongs' : 'not in front of the pawn'}.`); }
    if (kind === 'KBPvK') { const B = men(b, 'w').find(i => b[i].t === 'b'), q = 56 + (P0 & 7), col = i => ((i & 7) + (i >> 3)) % 2; out.push(`The corner ${SQ(q)} is ${col(q) ? 'light' : 'dark'}, your bishop moves on ${col(B) ? 'light' : 'dark'} squares: so it is the <b>${col(q) === col(B) ? 'right' : 'wrong'} bishop</b>.`); }
    if (kind === 'KBPvKB') { const [x, y] = ['w', 'b'].map(c => men(b, c).find(i => b[i].t === 'b')).map(i => ((i & 7) + (i >> 3)) % 2); out.push(`The two bishops move on ${x === y ? 'the same colour' : '<b>opposite colours</b>'}.`); }
    if (kind === 'KRPvKR') { const df = Math.abs((k & 7) - (P0 & 7)); out.push(df <= 1 && (k >> 3) > (P0 >> 3) ? 'His king stands in front of your pawn: this is what the defender wants.' : `His king is not in front of the pawn${df > 1 ? `, it is ${df} files away` : ''}.`); }
    if (kind === 'KQvKP') { const pw = men(b, 'b').find(i => b[i].t === 'p'); out.push(`The pawn is on the ${'abcdefgh'[pw & 7]} column: ${[0, 2, 5, 7].includes(pw & 7) ? 'on this column (a, c, f, h) he has drawing tricks' : 'there is no drawing trick on this column'}. Your king is ${dist(K, pw)} steps away from it.`); }
    if (kind === 'KRvKP') { const pw = men(b, 'b').find(i => b[i].t === 'p'); out.push(`His pawn on ${SQ(pw)} needs ${pw >> 3} more step${pw >> 3 > 1 ? 's' : ''}. Your king is ${dist(K, pw)} steps from it, his ${dist(k, pw)}.`); }
    return out;
  }
  function dreamTask(kind, row, x) {
    const [fen, won, pv] = row, L = (pv || '').split(' ').filter(Boolean).slice(0, 7), stm = fen.split(' ')[1], [name, idea] = DREAMS[kind];
    return Object.assign({ k: 'ask', fen: fen, flipW: 'w', title: name, q: `${side(stm)} to move. Is it won for White, or a draw?`, t: 'Do not calculate everything. Which dream state (known position) is this, and what is different here?', opts: [['White wins', !!won], ['Draw', !won]], kind: 'Judging', note: `<b>${won ? 'White wins' : 'It is a draw'}.</b>`, frames: () => [{ h: name, fen, t: [idea, ...endNotes(kind, fen, won)] }, ...L.map((u, i) => { const f0 = after(fen, L.slice(0, i)).fen(); return { h: `${after(fen, L.slice(0, i)).turn() === 'w' ? 'White' : 'Black'} plays ${e(Bu.san(f0, u))}`, fen: after(fen, L.slice(0, i + 1)).fen(), last: u.slice(0, 4), slide: true, t: i === L.length - 1 ? [`<b>${won ? 'White makes progress and wins.' : 'White cannot make progress: a draw.'}</b>`] : i ? [] : ['The best play, move by move.'] }; })] }, x);
  }
  async function dreamItem(kind) { const D = await Bu.load('dreams'), k = kind || pick(Object.keys(D.sets)), won = Math.random() < .5 ? 1 : 0; return dreamTask(k, pick(D.sets[k].filter(r => r[1] === won)), { on: ok => { const T = st().dream, y = T.by[k] = T.by[k] || [0, 0]; T.n++; y[1]++; if (ok) { T.ok++; y[0]++; T.run++; T.best = Math.max(T.best, T.run); } else T.run = 0; } }); }

  Bu.deep = { notice, moveFrames, questions, lineOf, depthItems, slowItems, judgeOne, judgeNotes, dreamItem, dreamTask, DREAMS, plies, DEEP };
})();
