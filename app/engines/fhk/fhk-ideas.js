/* FHK coach, part 1: what a student can see on the board. No search here: everything is read from the position.
 *   FHKIdeas.pawns(a, me)      pawn structure of both sides, each finding with one line of advice and its lesson
 *   FHKIdeas.plans(a, me, x)   the plans the position offers, best first; plan.fits(move) says whether a move belongs to it
 *   FHKIdeas.changes(a, b, mv, me)  what a move changed: squares, king attack, loose pieces, pawns ...
 *   FHKIdeas.board(a, me)      tactics that are already there: pins, loose pieces, weak back ranks
 *   FHKIdeas.ideas(a, b, mv, me)    every idea of one move under a fixed name, so that each can be checked against Stockfish
 * It uses the board tools and the tactics names of Adam 2.0 (../adam2/adam-core.js, adam-motifs.js) and changes nothing there.
 * Lesson codes (U###) are the ones of ../adam2/adam-lessons.js. Squares: a1 = 0 ... h8 = 63; "a" is the array of 64 squares. */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports;
  const C = root.AdamCore || (node ? require('../adam2/adam-core.js') : null), M = root.AdamMotifs || (node ? require('../adam2/adam-motifs.js') : null), X = root.FHKMore || (node ? require('./fhk-more.js') : null);
  const { VAL, NAME, opp, sqName: S, sqIdx, fileOf, rankOf, relRank, dist, centreDist, attacksFrom, attackers, inCheck, pinned, see, kingSq, kingZone, make, pawnFiles, isPassed, loosePieces, undeveloped, castledLike, step } = C;
  const F = 'abcdefgh', P = (a, s) => `${NAME[a[s].t]} on ${S(s)}`, list = l => (l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1]);
  const all = (a, c, t) => { const o = []; for (let s = 0; s < 64; s++) if (a[s] && a[s].c === c && (!t || t.includes(a[s].t))) o.push(s); return o; };
  const fwd = c => (c === 'w' ? 8 : -8);
  const squares = (a, s) => attacksFrom(a, s).filter(t => !(a[t] && a[t].c === a[s].c)).length;
  const mobility = (a, c) => all(a, c, 'nbrq').reduce((n, s) => n + squares(a, s), 0);
  const kingHits = (a, c) => { const z = kingZone(a, opp(c)); return all(a, c, 'nbrq').reduce((n, s) => n + attacksFrom(a, s).filter(t => z.includes(t)).length, 0); };
  const centre = (a, c) => [27, 28, 35, 36].reduce((n, s) => n + attackers(a, s, c).length, 0);
  const material = (a, c) => a.reduce((n, p) => n + (p ? (p.c === c ? 1 : -1) * VAL[p.t] : 0), 0);
  const queens = a => a.some(p => p && p.t === 'q');
  const isEnd = a => all(a, 'w', 'nbrq').concat(all(a, 'b', 'nbrq')).reduce((n, s) => n + VAL[a[s].t], 0) <= 2600;
  // can a pawn of colour c ever attack square s?
  const pawnCanHit = (a, s, c) => [-1, 1].some(d => { const f = fileOf(s) + d; return f >= 0 && f < 8 && all(a, c, 'p').some(q => fileOf(q) === f && relRank(q, c) < relRank(s, c)); });

  /* ---------- pawn structure ---------- */
  function flaws(a, c) {
    const files = pawnFiles(a, c), o = opp(c), r = { isolated: [], doubled: [], backward: [], passed: [] };
    for (let f = 0; f < 8; f++) for (const s of files[f]) {
      const near = (files[f - 1] || []).concat(files[f + 1] || []);
      if (isPassed(a, s, c) && !files[f].some(q => relRank(q, c) > relRank(s, c))) r.passed.push(s);
      if (!near.length) r.isolated.push(s);
      else {
        const stop = s + fwd(c);
        if (near.every(q => relRank(q, c) > relRank(s, c)) && attackers(a, stop, o).some(q => a[q].t === 'p') && !attackers(a, stop, c).some(q => a[q].t === 'p')) r.backward.push(s);
      }
      if (files[f].length > 1 && files[f].some(q => relRank(q, c) > relRank(s, c))) r.doubled.push(s);
    }
    return r;
  }
  // holes: squares in c's camp (3rd to 5th rank, b- to g-file) that c's pawns can never defend and that matter to the other side
  function holes(a, c) {
    const o = opp(c), out = [];
    for (let s = 0; s < 64; s++) if (relRank(s, c) >= 2 && relRank(s, c) <= 4 && fileOf(s) >= 1 && fileOf(s) <= 6 && !(a[s] && a[s].t === 'p') && !pawnCanHit(a, s, c)
      && attackers(a, s, o).some(q => a[q].t === 'p')) out.push(s);
    return out;
  }
  function pawns(a, me) {
    const out = [], o = opp(me);
    const add = (c, kind, sqs, text, advice, lessons) => { if (sqs.length) out.push({ side: c === me ? 'mine' : 'his', kind, sq: sqs.map(S), text, advice, lessons }); };
    for (const c of [me, o]) {
      const mine = c === me, who = mine ? 'My' : 'His', w = flaws(a, c), n = l => list(l.map(S));
      const front = s => S(s + fwd(c));
      add(c, 'passed', w.passed, `${who} passed pawn: ${n(w.passed)}`, mine ? 'Support it and push it; a rook belongs behind it.' : `Block it: put a piece on ${front(w.passed[0] || 8)}.`, mine ? ['U168'] : ['U169']);
      add(c, 'isolated', w.isolated, `${who} isolated pawn: ${n(w.isolated)}`, mine ? 'Keep pieces on and stay active; it is weakest in the ending.' : `Block it on ${front(w.isolated[0] || 8)}, then attack it with rooks.`, ['U166']);
      add(c, 'doubled', w.doubled, `${who} doubled pawn: ${n(w.doubled)}`, mine ? 'Use the open file next to it, or trade one of the two.' : 'It cannot be protected by its neighbour on the same file: aim at it.', ['U165']);
      add(c, 'backward', w.backward, `${who} backward pawn: ${n(w.backward)}`, mine ? `Try to push it to ${front(w.backward[0] || 8)} and be rid of it.` : `Do not let it move: control ${front(w.backward[0] || 8)}, then attack it.`, ['U167']);
      const base = M.chainBase(a, c).filter(s => { const t = s + 7 * (c === 'w' ? 1 : -1), u = s + 9 * (c === 'w' ? 1 : -1); return [t, u].some(q => a[q] && a[q].t === 'p' && a[q + fwd(c)] && a[q + fwd(c)].t === 'p' && a[q + fwd(c)].c !== c); });
      add(c, 'chain', base, `${who} pawn chain has its base on ${n(base)}`, mine ? 'Keep the base protected and play on the side the chain points to.' : 'Attack the base, not the front.', ['U171']);
      const h = all(a, opp(c), 'nb').length ? holes(a, c) : [];
      add(c, 'hole', h, `Weak square${h.length > 1 ? 's' : ''} in ${mine ? 'my' : 'his'} camp: ${n(h)}`, mine ? 'Guard it with pieces; my pawns no longer can.' : 'Put a knight or a bishop there: no pawn can chase it away.', ['U167', 'U142']);
      const posts = all(a, c, 'nb').filter(s => relRank(s, c) >= 3 && relRank(s, c) <= 5 && !pawnCanHit(a, s, opp(c)) && attackers(a, s, c).some(q => a[q].t === 'p'));
      add(c, 'outpost', posts, `${who} ${list(posts.map(s => P(a, s)))} on an outpost`, mine ? 'Keep it there; trade it only for something real.' : 'Trade it off, or take away the pawn that holds it.', ['U142']);
    }
    M.structures(a).slice(0, 1).forEach(s => out.push({ side: 'both', kind: 'structure', sq: [], text: s.name, advice: s.why, lessons: s.lessons }));
    const ct = M.centreType(a); out.push({ side: 'both', kind: 'centre', sq: [], text: `The centre is ${ct.type}`, advice: ct.why, lessons: ['U173'] });
    return out;
  }

  /* ---------- plans ---------- */
  const lazy = (a, c) => all(a, c, 'nbrq').filter(s => !pinned(a, c).has(s)).map(s => [squares(a, s) / { n: 6, b: 9, r: 11, q: 18 }[a[s].t] + (relRank(s, c) > 1 ? 0.15 : 0), s]).sort((p, q) => p[0] - q[0]).map(x => x[1])[0];
  function plans(a, me) {
    const o = opp(me), out = [], hk = kingSq(a, o), k = kingSq(a, me), end = isEnd(a), files = { w: pawnFiles(a, 'w'), b: pawnFiles(a, 'b') };
    const his = flaws(a, o), mine = flaws(a, me), diff = material(a, me), dir = fwd(me);
    const add = (id, name, text, lessons, score, sq, fits) => out.push({ id, name, text, lessons, score, sq: sq.map(S), fits });
    const early = undeveloped(a, me);
    if (early >= 2 && !end) add('develop', 'Finish development', `${early} of my knights and bishops are still at home. Bring them out, then castle.`, ['U099'], 60 + early * 8, [],
      m => ('nb'.includes(a[m.f].t) && relRank(m.f, me) === 0) || !!m.rook);
    if (!castledLike(a, me) && !end && queens(a) && relRank(k, me) === 0) add('castle', 'Make my king safe', 'My king is still in the centre. Castle before I open the game.', ['U102', 'U105'], 62, [k], m => !!m.rook);
    // attack on the king
    if (queens(a) && !end) {
      const hits = kingHits(a, me), def = all(a, o, 'nbrq').filter(s => dist(s, hk) <= 2).length;
      const gaps = [-1, 0, 1].map(d => fileOf(hk) + d).filter(f => f >= 0 && f < 8 && !files[o][f].length);
      const v = hits * 7 - def * 9 + gaps.length * 12 + (Math.abs(fileOf(k) - fileOf(hk)) >= 4 && castledLike(a, me) ? 15 : 0);
      if (hits >= 3 && v >= 14) { const s = lazy(a, me);
        add('attack', 'Attack his king', `My pieces already hit ${hits} squares round his king${gaps.length ? ` and the ${list(gaps.map(f => F[f]))}-file there has no pawn of his` : ''}. Bring one more piece${s != null ? `, for example the ${P(a, s)}` : ''}, and keep the queens on.`, ['U181', 'U183'], 45 + Math.min(45, v), [hk],
          (m, b) => kingHits(b, me) > hits); }
    }
    // a weak pawn to aim at
    const target = [...his.backward, ...his.isolated, ...his.doubled].sort((p, q) => (files[me][fileOf(q)].length ? 0 : 1) - (files[me][fileOf(p)].length ? 0 : 1) || attackers(a, p, o).length - attackers(a, q, o).length)[0];
    if (target != null) { const open = !files[me][fileOf(target)].length, stop = target + fwd(o);
      add('target', `Aim at the weak pawn on ${S(target)}`, `${his.backward.includes(target) ? 'It is backward' : his.isolated.includes(target) ? 'It is isolated' : 'It is doubled'}: no pawn can protect it. First control ${S(stop)}, then attack it${open ? ` along the ${F[fileOf(target)]}-file` : ''} with more pieces than he can defend with.`, ['U202', 'U155'], 38 + (open ? 14 : 0) + (end ? 10 : 0), [target, stop],
        (m, b) => attackers(b, target, me).length > attackers(a, target, me).length || attackers(b, stop, me).length > attackers(a, stop, me).length); }
    // open files
    const rooks = all(a, me, 'rq'), free = [0, 1, 2, 3, 4, 5, 6, 7].filter(f => !files[me][f].length && !all(a, me, 'r').some(s => fileOf(s) === f)).sort((p, q) => files[o][p].length - files[o][q].length || Math.abs(3.5 - p) - Math.abs(3.5 - q));
    if (all(a, me, 'r').length && free.length) { const f = free[0], full = !files[o][f].length;
      add('file', `Take the ${F[f]}-file`, `The ${F[f]}-file is ${full ? 'open' : 'half open'} and no rook of mine stands on it. Put a rook there, then go for the seventh rank.`, ['U148', 'U149'], full ? 58 : 34, rooks.filter(s => a[s].t === 'r'), m => a[m.f].t === 'r' && free.includes(fileOf(m.t))); }
    // passed pawns
    if (mine.passed.length) { const s = mine.passed.sort((p, q) => relRank(q, me) - relRank(p, me))[0];
      add('passer', `Push the passed pawn on ${S(s)}`, `No pawn can stop it any more. Support it, clear ${S(s + dir)} and push.`, ['U168', 'U227'], 34 + relRank(s, me) * 7 + (end ? 14 : 0), [s], (m, b) => m.f === s || attackers(b, s + dir, me).length > attackers(a, s + dir, me).length); }
    if (his.passed.length) { const s = his.passed.sort((p, q) => relRank(q, o) - relRank(p, o))[0], q = s + fwd(o);
      if (relRank(s, o) >= 3) add('block', `Stop his passed pawn on ${S(s)}`, `Put a piece on ${S(q)}, best a knight, and it goes no further.`, ['U169', 'U056'], 30 + relRank(s, o) * 8, [s, q], (m, b) => m.t === q || attackers(b, q, me).length > attackers(a, q, me).length); }
    // outposts for my knights
    const posts = holes(a, o).filter(s => !(a[s] && a[s].c === me) && relRank(s, me) >= 3), nn = all(a, me, 'nb');
    if (posts.length && nn.length) { const s = posts.sort((p, q) => centreDist(p) - centreDist(q))[0];
      add('outpost', `Bring a knight or bishop to ${S(s)}`, `His pawns can never attack ${S(s)} and my pawn protects it. A piece there stays there.`, ['U142'], 44 - centreDist(s) * 4, [s], (m, b) => 'nb'.includes(a[m.f].t) && (posts.includes(m.t) || attacksFrom(b, m.t).some(t => posts.includes(t)) && !attacksFrom(a, m.f).some(t => posts.includes(t)))); }
    // the pawn break against his chain
    const base = M.chainBase(a, o);
    const breaks = C.legal(a, me).filter(m => a[m.f].t === 'p' && !m.cap && attacksFrom(make(a, m), m.t).some(t => a[t] && a[t].c === o && a[t].t === 'p' && (base.includes(t) || [2, 3, 4, 5].includes(fileOf(t)))));
    if (breaks.length && !end) { const b = breaks.sort((p, q) => see(make(a, p), p.t, o) - see(make(a, q), q.t, o))[0];
      add('break', `Prepare the pawn break ${S(b.t)}`, `${S(b.t)} hits his pawn${base.includes(attacksFrom(make(a, b), b.t).find(t => base.includes(t))) ? ' at the base of the chain' : ' in the centre'} and opens lines for my pieces. Play it when my pieces are ready behind it.`, ['U172', 'U171'], 36, [b.t], (m, bb) => breaks.some(x => x.f === m.f && x.t === m.t) || attackers(bb, b.t, me).length > attackers(a, b.t, me).length); }
    // trading
    if (diff >= 200) add('trade', 'Trade pieces, not pawns', 'I am ahead in material. Every even trade of pieces makes the win simpler; keep the pawns.', ['U224', 'U157'], 50 + Math.min(20, diff / 50), [], m => !!m.cap && m.cap !== 'p' && Math.abs(VAL[m.cap] - VAL[a[m.f].t]) <= 50);
    if (diff <= -200) add('keep', 'Keep pieces on and make problems', 'I am behind in material. Avoid even trades of pieces, trade pawns, and look for checks and threats.', ['U196'], 48, [], (m, b) => m.cap === 'p' || kingHits(b, me) > kingHits(a, me));
    if (end) add('king', 'Bring the king to the centre', 'Few pieces are left, so the king is a strong piece now. Walk it towards the centre and the pawns.', ['U206'], centreDist(k) ? 46 + centreDist(k) * 5 : 0, [k], m => a[m.f].t === 'k' && centreDist(m.t) < centreDist(m.f));
    const s = lazy(a, me);
    if (s != null && !end && squares(a, s) <= { n: 4, b: 5, r: 6, q: 8 }[a[s].t]) add('improve', `Improve my worst piece: the ${P(a, s)}`, `It has ${squares(a, s) ? `only ${squares(a, s)} square${squares(a, s) > 1 ? 's' : ''}` : 'no free square'}. When nothing is attacked, give the laziest piece a better square.`, ['U199', 'U140'], 28, [s], (m, b) => m.f === s && squares(b, m.t) > squares(a, s));
    return out.filter(p => p.score > 0).sort((p, q) => q.score - p.score);
  }

  /* ---------- before and after one move ---------- */
  function changes(a, b, mv, me) {
    const o = opp(me), out = [], t = b[mv.t].t;
    const add = (id, good, text, lessons) => out.push({ id, good, text, lessons });
    const d = (f, c) => [f(a, c), f(b, c)];
    if (mv.rook) add('castle', true, 'My king is safe and a rook joins the game.', ['U102']);
    if (t !== 'p' && t !== 'k' && !mv.promo) { const x = squares(a, mv.f), y = squares(b, mv.t); if (Math.abs(y - x) >= 2) add(y > x ? 'piece-up' : 'piece-down', y > x, `The ${NAME[t]} sees ${y} squares, before it was ${x}.`, ['U140']); }
    else { const [x, y] = d(mobility, me); if (y - x >= 3) add('lines-open', true, `The move opens lines: my pieces have ${y} squares, before ${x}.`, ['U152']); }
    { const [x, y] = d(mobility, o); if (!mv.cap && x - y >= 3) add('restrict', true, `His pieces lose squares: ${y}, before ${x}.`, ['U153']); }
    if (queens(b) || queens(a)) {
      const [x, y] = d(kingHits, me); if (y !== x && Math.max(x, y) >= 2) add(y > x ? 'king-hits-up' : 'king-hits-down', y > x, `My pieces hit ${y} squares round his king, before ${x}.`, ['U181']);
      const [p, q] = d(kingHits, o); if (q < p) add('king-safer', true, `He hits ${q} squares round my king, before ${p}.`, ['U197']); else if (q >= p + 2) add('king-weaker', false, `He now hits ${q} squares round my king, before ${p}.`, ['U197']);
    }
    const la = loosePieces(a, me).filter(x => x.loss > 0), lb = loosePieces(b, me).filter(x => x.loss > 0);
    const saved = la.filter(x => !lb.some(y => y.sq === x.sq || (x.sq === mv.f && y.sq === mv.t))), fresh = lb.filter(y => !la.some(x => x.sq === y.sq || (x.sq === mv.f && y.sq === mv.t)));
    if (saved.length) add('saves', true, `${list(saved.map(x => 'My ' + P(a, x.sq)))} ${saved.length > 1 ? 'were' : 'was'} hanging and ${saved.length > 1 ? 'are' : 'is'} safe now.`, ['U023']);
    if (fresh.length) add('leaves-loose', false, `My ${list(fresh.map(x => P(b, x.sq)))} can now be taken.`, ['U023']);
    const ha = loosePieces(a, o).filter(x => x.loss > 0).map(x => x.sq), hb = loosePieces(b, o).filter(x => x.loss > 0 && !ha.includes(x.sq));
    if (hb.length) add('attacks-loose', true, `His ${list(hb.map(x => P(b, x.sq)))} ${hb.length > 1 ? 'are' : 'is'} attacked and not well protected.`, ['U130']);
    const fa = flaws(a, me), fb = flaws(b, me), ga = flaws(a, o), gb = flaws(b, o), bad = f => f.isolated.length + f.doubled.length + f.backward.length;
    if (fb.passed.length > fa.passed.length) add('new-passer', true, `I have a new passed pawn: ${list(fb.passed.filter(s => !fa.passed.includes(s)).map(S))}.`, ['U168']);
    if (bad(gb) > bad(ga)) add('his-pawns-worse', true, 'His pawns are weaker than before.', ['U155']);
    if (bad(fb) > bad(fa)) add('my-pawns-worse', false, 'My pawns are weaker than before.', ['U162']);
    { const [x, y] = d(centre, me); if (y > x && t !== 'k') add('centre-up', true, `I control the centre ${y} times, before ${x}.`, ['U100']); }
    if (t === 'r' && !pawnFiles(b, me)[fileOf(mv.t)].length && fileOf(mv.t) !== fileOf(mv.f)) add('rook-file', true, `The rook stands on the ${pawnFiles(b, o)[fileOf(mv.t)].length ? 'half-open' : 'open'} ${F[fileOf(mv.t)]}-file.`, ['U148']);
    if ('rq'.includes(t) && relRank(mv.t, me) === 6) add('seventh', true, 'It reaches the seventh rank, where his pawns are.', ['U149']);
    return out;
  }

  /* ---------- tactics already on the board ---------- */
  function board(a, me) {
    const out = [], o = opp(me), add = (side, name, why, lessons, sq) => out.push({ side, name, why, lessons, sq: sq.map(S) });
    for (const c of [o, me]) {
      const his = c === o, who = his ? 'his' : 'my';
      for (const x of loosePieces(a, c).filter(x => x.loss > 0)) add(his ? 'mine' : 'his', 'hanging piece', `${who} ${P(a, x.sq)} is attacked ${x.attackers} time${x.attackers === 1 ? '' : 's'} and defended ${x.defenders}: ${his ? 'I' : 'he'} can win about ${Math.max(1, Math.round(x.loss / 100))}`, ['U023', 'U022'], [x.sq]);
      for (const s of pinned(a, c)) if (a[s].t !== 'p') add(his ? 'mine' : 'his', 'pin', `${who} ${P(a, s)} is pinned to the king: it defends nothing`, his ? ['U031', 'U030'] : ['U032', 'U030'], [s]);
      const k = kingSq(a, c), up = [-1, 0, 1].map(d => step(k, d, c === 'w' ? 1 : -1)).filter(s => s >= 0);
      if (relRank(k, c) === 0 && up.every(s => a[s] && a[s].c === c) && all(a, opp(c), 'rq').length && !all(a, c, 'r').some(s => relRank(s, c) === 0)) add(his ? 'mine' : 'his', 'weak back rank', `${who} king has no escape square and no rook guards the back rank`, ['U051', 'U197'], [k]);
    }
    return out;
  }

  /* ---------- the count before every move ---------- */
  // the most he can win with one capture (my best recapture counted), or 20000 when he mates in one
  function loss(b, me) {
    const o = opp(me); let n = 0;
    if (M.mateInOne(b, o)) return 20000;
    for (const m of C.legal(b, o, true)) n = Math.max(n, (m.cap ? VAL[m.cap] : 0) + (m.promo ? 800 : 0) - Math.max(0, see(make(b, m), m.t, me)));
    return n;
  }
  // what a move wins at once minus what he can take back anywhere on the board
  const net = (b, mv, me) => (mv.cap ? VAL[mv.cap] : 0) + (mv.promo ? VAL[mv.promo] - 100 : 0) - loss(b, me);
  /* all moves together: which one wins most, and is one of them the only one that loses nothing? moves = [[b, mv], ...] */
  // two moves deep, as a student can count it: what is left for me after his best answer and my best capture (mate = 20000 and more)
  function after(b, mv, me) {
    const o = opp(me), got = (mv.cap ? VAL[mv.cap] : 0) + (mv.promo ? VAL[mv.promo] - 100 : 0), R = C.legal(b, o); let low = 1e6;
    for (const r of R) {
      const c = C.make(b, r), v = got - (r.cap ? VAL[r.cap] : 0) - (r.promo ? VAL[r.promo] - 100 : 0) + (inCheck(c, o) ? 0 : loss(c, o));
      if (v < low) { low = v; if (low < 100) return low; }
    }
    return R.length ? low : inCheck(b, o) ? 30000 : 0;
  }
  function nets(moves, me) { const v = moves.map(([b, mv]) => net(b, mv, me)), s = v.slice().sort((p, q) => q - p); return { v, max: s[0], second: s.length > 1 ? s[1] : -20000 }; }

  /* ---------- all ideas of one move, by name ---------- */
  const TITLE = {
    'R:best-win': 'Win the most, after counting what he can take', 'R:big-win': 'Win a piece or more, after counting what he can take', 'R:only-safe': 'Play the only move that loses nothing', 'R:win-check': 'Win material with check', 'R:mate-next': 'Mate next move against every answer', 'R:check-wins': 'A check that wins a piece against every answer', 'R:wins-anyway': 'Win a piece against every answer', 'R:sac-pays': 'A sacrifice that pays against every answer',
    'T:checkmate': 'Checkmate ends the game', 'T:wins-material': 'Take a piece that costs nothing', 'T:recapture': 'Take back at once',
    'C:castle': 'Castle', 'C:piece-up': 'Give a piece more squares', 'C:lines-open': 'Open lines for my pieces', 'C:restrict': 'Take squares away from his pieces', 'C:king-hits-up': 'Point one more piece at his king', 'C:king-safer': 'Take attackers away from my king',
    'C:saves': 'Save the piece that hangs', 'C:attacks-loose': 'Attack a piece that is not protected', 'C:new-passer': 'Make a passed pawn', 'C:his-pawns-worse': 'Spoil his pawns', 'C:centre-up': 'Control the centre more', 'C:rook-file': 'Rook to an open file', 'C:seventh': 'Rook or queen to the seventh rank',
  };
  function ideas(a, b, mv, me, extra = {}) {
    const o = opp(me), out = [], add = (id, title, why, lessons) => out.push({ id, title: title || TITLE[id], why, lessons });
    const safe = see(b, mv.t, o) <= (mv.cap ? VAL[mv.cap] : 0);
    if (extra.mate) add('T:checkmate', null, 'the king is attacked and has no square', ['U060']);
    const win = mv.cap ? VAL[mv.cap] - Math.max(0, see(b, mv.t, o)) : 0;
    if (mv.cap && win >= 100) add('T:wins-material', null, `it takes the ${NAME[mv.cap]} on ${S(mv.t)} and he cannot win it all back`, ['U022']);
    if (mv.cap && extra.last && extra.last.captured && extra.last.t === mv.t && win >= 0) add('T:recapture', null, `he took on ${S(mv.t)} and I take back`, ['U021']);
    if (extra.nets) {                                        // the count over all my moves (nets above)
      const { v, max, second } = extra.nets, gain = v > 0 ? `it wins about ${Math.round(v / 100)} and he can take nothing better anywhere` : '';
      if (v >= 100 && v === max) add('R:best-win', null, gain, ['U022', 'U024']);
      if (v >= 300 && v === max) add('R:big-win', null, gain, ['U022', 'U024']);
      if (v >= 100 && v === max && inCheck(b, o)) add('R:win-check', null, 'the capture gives check, so he has no time to take back elsewhere', ['U122', 'U022']);
      if (v > -100 && v === max && second <= v - 200) add('R:only-safe', null, `every other move loses at least ${Math.round((v - second) / 100)} more by simple counting`, ['U023', 'U024']);
    }
    const two = after(b, mv, me), taken = mv.cap ? VAL[mv.cap] : 0, gives = C.legal(b, o).some(q => q.t === mv.t) && see(b, mv.t, o) - taken >= 100 && !mv.promo;
    if (!extra.mate) {
      if (two >= 10000) add('R:mate-next', null, 'whatever he answers, I have mate on the next move', ['U060', 'U139']);
      else if (two >= 300) add(inCheck(b, o) ? 'R:check-wins' : 'R:wins-anyway', null, `whatever he answers, I win about ${Math.round(two / 100)} on the next move`, ['U023', 'U024']);
      if (gives && two >= 100) add('R:sac-pays', null, two >= 10000 ? 'he may take it, but then comes mate' : `whatever he answers, I am at least ${Math.round(two / 100)} ahead after my next capture`, ['U024', 'U060']);
    }
    M.tactics(a, b, mv, me, extra).forEach(x => add('T:' + x.id, x.name[0].toUpperCase() + x.name.slice(1), x.why, x.lessons));
    X.tactics(a, b, mv, me, extra).forEach(x => add('N:' + x.id, x.name[0].toUpperCase() + x.name.slice(1), x.why, x.lessons));
    const ch = changes(a, b, mv, me);
    ch.filter(c => c.good).forEach(c => add('C:' + c.id, null, c.text, c.lessons));
    plans(a, me).slice(0, 3).forEach(p => { if (p.fits(mv, b)) add('P:' + p.id, 'Plan: ' + p.name, p.text, p.lessons); });
    return { list: out, safe: extra.nets ? extra.nets.v > -100 : safe && !ch.some(c => c.id === 'leaves-loose'), changes: ch };
  }
  const TWO = ['R:mate-next', 'R:check-wins', 'R:wins-anyway', 'R:sac-pays'];      // counted two moves deep, so his answer is already in them
  const API = { TWO, nets, loss, after, pawns, plans, changes, board, ideas, flaws, holes, material, squares, kingHits, isEnd, TITLE };
  if (node) module.exports = API; else root.FHKIdeas = API;
})(typeof self !== 'undefined' ? self : this);
