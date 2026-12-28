/* FHK coach, part 3: the tactics, sacrifices, mate patterns and endings of the course that Adam 2.0's list (adam-motifs.js) does not have.
 *   FHKMore.tactics(a, b, mv, me, {line, value})  one move; line = the moves that follow [{a, b, mv, who}, ...] (with this move first)
 *   FHKMore.mates(b, me)                          every course pattern that fits a mated position
 *   FHKMore.ending(a, me, value)                  rook against pawn, queen against pawn ... with the course's advice
 *   FHKMore.method(...)                           how a student finds the move, step by step (the calculation lessons)
 * A lesson is written 'M23|Interference': its code in the course and its title. No search here. */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports, C = root.AdamCore || (node ? require('../adam2/adam-core.js') : null), M = root.AdamMotifs || (node ? require('../adam2/adam-motifs.js') : null);
  const { VAL, NAME, opp, sqName: S, fileOf, rankOf, relRank, dist, attacksFrom, attackers, inCheck, see, kingSq, make, legal } = C;
  const P = (a, s) => `${NAME[a[s].t]} on ${S(s)}`, list = l => (l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1]);
  const all = (a, c, t) => { const o = []; for (let s = 0; s < 64; s++) if (a[s] && a[s].c === c && (!t || t.includes(a[s].t))) o.push(s); return o; };
  const mat = (a, c) => a.reduce((n, p) => n + (p ? (p.c === c ? 1 : -1) * VAL[p.t] : 0), 0);
  const sgn = Math.sign, slides = 'brq';
  // the squares strictly between two squares on one line, or null
  function between(x, y) {
    const df = fileOf(y) - fileOf(x), dr = rankOf(y) - rankOf(x); if (x === y || (df && dr && Math.abs(df) !== Math.abs(dr))) return null;
    const o = [], d = sgn(dr) * 8 + sgn(df); for (let s = x + d; s !== y; s += d) o.push(s); return o;
  }
  const canSlide = (t, x, y) => { const st = fileOf(x) === fileOf(y) || rankOf(x) === rankOf(y); return t === 'q' || (st ? t === 'r' : t === 'b'); };
  // every pin of side me against o: [the piece that pins, the pinned piece, what stands behind it]
  function pins(a, me) {
    const o = opp(me), out = [];
    for (const s of all(a, me, slides)) for (const z of all(a, o, 'krq')) {
      const w = between(s, z); if (!w || !w.length || !canSlide(a[s].t, s, z)) continue;
      const on = w.filter(q => a[q]); if (on.length !== 1 || a[on[0]].c !== o || a[on[0]].t === 'k') continue;
      if (a[z].t === 'k' || (VAL[a[z].t] > VAL[a[on[0]].t] && (VAL[a[z].t] > VAL[a[s].t] || !attackers(a, z, o).length))) out.push([s, on[0], z]);
    }
    return out;
  }
  const hanging = (a, s) => see(a, s, opp(a[s].c));                 // what the other side wins on s
  const mates = {
    pawn: ['Pawn mate', 'M52|Pawn Mates (David)', 'the smallest piece gives the last check'],
    reti: ["Reti's mate", "M66|Reti's Mate", 'bishop and rook give check together: only the king may move, and it cannot'],
    legal: ["Legal's mate", "M58|Legal's Mate", 'a knight mates while the bishop on f7 takes the last squares'],
    blackburne: ["Blackburne's mate", 'M46|Bishop Pair and Knight (Blackburne)', 'one bishop mates; the other bishop and the knight take the squares'],
    minor: ['Minor-piece mate', 'M46|Bishop Pair and Knight (Blackburne)', 'bishops and knights mate on their own: one checks, the other takes the escape squares'],
    crossbow: ['Crossbow mate', 'M72|Crossbow Mate', "the queen stands a knight's move away and takes four squares, the bishop gives the check"],
    bannister: ["Bannister's mate", 'M45|Queen and Bishop (Bannister)', 'the bishop gives the check and the queen takes the escape squares'],
    swine: ['Blind swine mate', 'M47|Two Rooks on the Seventh (Blind Swine)', 'two rooks on the seventh rank mate the king behind his own pawns'],
    tworooks: ['Two-rook mate', 'M47|Two Rooks on the Seventh (Blind Swine)', 'one rook gives the check, the other protects it or takes the escape squares'],
    killbox: ['Kill box mate', 'M57|Kill Box Mate', 'the rook checks next to the king; the queen protects it and closes the box'],
    vukovic: ["Vukovic's mate", 'M69|Vukovic Mate', 'the protected rook checks next to the king; the knight takes the squares it cannot reach'],
    mayet: ["Mayet's mate", "M61|Mayet's Mate (Rook and Bishop)", 'the rook lands next to the king, protected by a bishop from far away'],
    xray: ['X-ray mate', 'M76|X-ray Mate', 'a bishop on the other side of the board guards the mating square'],
    triangle: ['Triangle mate', 'M68|Triangle Mate', 'queen, rook and his king form a triangle: the rook protects the queen'],
    maxlange: ['Max Lange mate', 'M60|Max Lange Mate (Queen and Bishop)', 'the queen mates next to the king, protected by the bishop'],
    anson: ["Anson's mate", 'M44|Long Diagonal Support Mate (Anson)', 'a bishop on the long diagonal protects the mating piece next to the cornered king'],
    tricycle: ['Tricycle mate', 'M70|The Tricycle (Fitted) Mate', 'the queen checks diagonally; his own pieces fill the squares beside the king'],
    diagonal: ['Queen on the diagonal', "M54|Queen on the Diagonal (Fool's and Scholar's)", 'the queen mates along a diagonal; his own pieces take the escapes'],
  };
  function matesOf(b, me) {
    const o = opp(me), k = kingSq(b, o), out = []; if (k < 0) return out;
    const ch = attackers(b, k, me); if (!ch.length) return out;
    const has = id => out.push({ id: 'mate-' + id, name: mates[id][0], why: mates[id][2], lessons: [mates[id][1]] });
    const c0 = ch[0], t = b[c0].t, near = dist(c0, k) === 1, diag = fileOf(c0) !== fileOf(k) && rankOf(c0) !== rankOf(k), nb = attacksFrom(b, k);
    const own = nb.filter(z => b[z] && b[z].c === o), covers = (s, z) => attacksFrom(b, s).includes(z), sup = near ? attackers(b, c0, me).filter(s => s !== c0) : [];
    const free = nb.filter(z => !(b[z] && b[z].c === o) && z !== c0), helps = l => l.some(s => free.some(z => covers(s, z)));
    const mine = q => all(b, me, q), corner = [0, 7].includes(fileOf(k)) && [0, 7].includes(rankOf(k)), far = s => dist(s, c0) >= 3;
    if (ch.length > 1) { if (ch.some(s => b[s].t === 'b') && ch.some(s => 'rq'.includes(b[s].t))) has('reti'); return out; }
    if (t === 'p') has('pawn');
    if (t === 'n' && mine('b').some(s => dist(s, k) === 1 && relRank(s, me) === 6)) has('legal');
    // only bishops and knights take part
    { const help = all(b, me, 'nb').filter(s => s !== c0 && (sup.includes(s) || free.some(z => covers(s, z))));
      if ('nb'.includes(t) && help.length) has('minor'); }
    if (t === 'b') {
      if (mine('b').length > 1 && helps(mine('n')) && helps(mine('b').filter(s => s !== c0))) has('blackburne');
      const q = mine('q').filter(s => free.some(z => covers(s, z)) || !free.length);
      if (q.some(s => { const x = Math.abs(fileOf(s) - fileOf(k)), y = Math.abs(rankOf(s) - rankOf(k)); return x + y === 3 && x && y; })) has('crossbow');
      if (q.length) has('bannister');
    }
    if (t === 'r') {
      if (relRank(c0, me) === 6 && mine('r').filter(s => relRank(s, me) === 6).length > 1) has('swine');
      else if (mine('r').some(s => s !== c0 && (sup.includes(s) || free.some(z => covers(s, z))))) has('tworooks');
      if (near && !diag) {
        if (sup.some(s => b[s].t === 'q')) has('killbox');
        if (mine('n').some(s => free.some(z => covers(s, z))) && sup.length) has('vukovic');
        if (sup.some(s => b[s].t === 'b')) has('mayet');
      }
    }
    if (near && 'rq'.includes(t) && sup.some(s => b[s].t === 'b' && far(s))) has('xray');
    if (t === 'q' && near) {
      if (sup.some(s => b[s].t === 'r')) has('triangle');
      if (sup.some(s => b[s].t === 'b')) has('maxlange');
      if (corner && sup.some(s => b[s].t === 'b' && far(s))) has('anson');
      if (diag && own.length >= 2) has('tricycle');
    } else if (near && t === 'r' && corner && sup.some(s => b[s].t === 'b' && far(s))) has('anson');
    if (t === 'q' && diag && own.length >= 2) has('diagonal');
    return out;
  }

  function tactics(a, b, mv, me, x = {}) {
    const o = opp(me), out = [], p = b[mv.t], line = x.line || [], k = kingSq(a, o), check = inCheck(b, o), cap = mv.cap ? VAL[mv.cap] : 0;
    const add = (id, name, lesson, why, sq = []) => out.push({ id, name, why, lessons: [lesson], sq: [S(mv.t), ...sq.map(S)] });
    const sound = x.value == null || x.value >= -50, lost = legal(b, o).some(q => q.t === mv.t) ? hanging(b, mv.t) : 0, net = lost - cap, end = line.length ? line[line.length - 1].b : null, won = end ? mat(end, me) - mat(a, me) : 0;
    const mated = end && inCheck(end, o) && !legal(end, o).length, rel = me === 'w' ? S(mv.t) : S(mv.t)[0] + (9 - +S(mv.t)[1]);

    /* sacrifices: he can take more than I took, and the calculation says that it works (its value, or the rest of the line) */
    if (net >= 100 && (x.value == null ? mated || won > 0 : sound) && p.t !== 'k' && !mv.promo) {
      const back = mated ? 'it ends in mate' : won > 0 ? `the line wins about ${Math.round(won / 100)} back in the end` : 'I get active pieces and open lines for it';
      const kh = k >= 0 && dist(k, mv.t) <= 2;
      if (p.t === 'b' && rel === 'h7' && mv.cap === 'p' && k >= 0 && dist(k, mv.t) === 1) add('greek-gift', 'Greek gift', 'M133|The Greek Gift', `the bishop takes on ${S(mv.t)} so that the king must come out; ${back}`);
      else if (kh && ['f7', 'g7', 'h7', 'h6'].includes(rel)) add('sac-' + rel, `sacrifice on ${S(mv.t)}`, 'M132|Sacrifices on g7, h7, f7 and h6', `I give the ${NAME[p.t]} to open his king; ${back}`);
      else if ((kh || check) && p.t !== 'q') add('king-sacrifice', 'sacrifice against the king', 'M132|Sacrifices on g7, h7, f7 and h6', `I give the ${NAME[p.t]} next to his king to pull a defender away; ${back}`);
      if (p.t === 'q') add('queen-sacrifice', 'queen sacrifice', 'M140|Queen Sacrifices and Clearing Obstacles', `I give the queen; ${back}`);
      if (p.t === 'r' && 'nb'.includes(mv.cap || '-')) add('exchange-sacrifice', 'exchange sacrifice', 'M108|The Exchange Sacrifice', `my rook takes a ${NAME[mv.cap]} that matters more than the rook; ${back}`);
      else if (p.t === 'r' && attackers(b, mv.t, o).some(s => 'nb'.includes(b[s].t))) add('exchange-sacrifice', 'exchange sacrifice', 'M108|The Exchange Sacrifice', `he may take my rook on ${S(mv.t)} with a bishop or knight; ${back}`);
      if (kh && mv.cap && (mated || won > 0)) add('annihilation', 'annihilation of the defence', 'M30|Annihilation of Defence', `the ${NAME[mv.cap]} on ${S(mv.t)} guards his king, so I destroy it; ${back}`);
      if (!mated && won < 0 && line.length >= 3) add('positional-sacrifice', 'positional sacrifice', 'M109|Positional Sacrifices', 'no mate and no material back at once: I give it for open lines, squares or active pieces');
    }
    /* desperado: the piece is lost anyway, so it takes something first */
    if (mv.cap && p.t !== 'p' && p.t !== 'k' && !mv.promo && hanging(a, mv.f) >= 100 && lost > 0 && net < VAL[p.t]) add('desperado', 'desperado', 'M26|Desperado', `the ${NAME[p.t]} on ${S(mv.f)} is lost anyway, so it takes the ${NAME[mv.cap]} on ${S(mv.t)} first`);
    /* interference: my piece lands between his long-range piece and what it guards */
    for (const s of all(a, o, slides)) {
      if (s === mv.t || !b[s]) continue;
      const hit = all(b, o, 'pnbrq').filter(q => { const w = q !== s && between(s, q); return w && w.includes(mv.t) && canSlide(a[s].t, s, q) && attacksFrom(a, s).includes(q); })
        .filter(q => (see(b, q, me) >= 100 && see(a, q, me) < see(b, q, me)) || (line[2] && line[2].mv.t === q && line[2].mv.cap && line[1].mv.f !== q && see(a, q, me) < 100));
      if (hit.length && (check || lost - cap <= Math.max(100, see(b, hit[0], me)))) { add('interference', 'interference', 'M23|Interference', `on ${S(mv.t)} my ${NAME[p.t]} cuts his ${P(b, s)} off from the ${P(b, hit[0])}, which is loose now`, [s, hit[0]]); break; }
    }
    /* clearance: my move empties a square or a line that my next move uses */
    const nx = line[2];
    if (nx && nx.who === me && nx.mv.f !== mv.t && nx.mv.f !== mv.f && (nx.mv.cap || inCheck(nx.b, o)) && (check || mv.cap || net >= 100)) {
      const w = between(nx.mv.f, nx.mv.t);
      if (nx.mv.t === mv.f) add('clearance', 'square vacation', 'M24|Clearance and Square Vacation', `the ${NAME[p.t]} leaves ${S(mv.f)} so that my ${NAME[nx.b[nx.mv.t].t]} can use this square`, [mv.f]);
      else if (w && w.includes(mv.f) && slides.includes(a[nx.mv.f] ? a[nx.mv.f].t : '-')) add('clearance', 'clearance', 'M24|Clearance and Square Vacation', `the ${NAME[p.t]} leaves the line, and my ${P(a, nx.mv.f)} goes through to ${S(nx.mv.t)}`, [mv.f, nx.mv.f]);
    }
    /* windmill: one piece checks again and again, with a discovered check in between */
    { const my = line.filter((z, i) => i % 2 === 0); let n = 0, disc = 0, took = 0;
      for (const z of my) { if (!inCheck(z.b, o)) break; const kk = kingSq(z.b, o), by = attackers(z.b, kk, me); n++; if (by.some(s => s !== z.mv.t)) disc++; if (z.mv.cap) took++; }
      const same = my.slice(0, 3).every((z, i, l) => !i || z.mv.f === l[i - 1].mv.t);
      const nx = line[2], front = check && attackers(b, kingSq(b, o), me).some(s => s !== mv.t);
      if (n >= 3 && disc && same && took) { /* the full windmill, below */ }
      else if ((n >= 2 && disc) || (front && !mated && (mv.cap || (nx && nx.mv.f === mv.t && nx.mv.cap)))) add('windmill-start', 'windmill idea', 'M18|Windmill', front ? 'the check comes from the piece behind, so the piece in front is free to take something' : 'a direct and a discovered check follow each other: he has no time for anything else');
      if (n >= 3 && disc && same && took) add('windmill', 'windmill', 'M18|Windmill', 'direct and discovered checks take turns: every discovered check lets the front piece take something'); }
    /* two pins at once, or one piece pinned on two lines */
    { const A = pins(a, me), B = pins(b, me), fresh = B.filter(q => !A.some(r => r[0] === q[0] && r[1] === q[1] && r[2] === q[2])), f = fresh.find(q => VAL[b[q[1]].t] > 100 || b[q[2]].t === 'k');
      if (f) { const cross = B.find(q => q[1] === f[1] && q[0] !== f[0] && q[2] !== f[2]), two = B.find(q => q[1] !== f[1] && q[0] !== f[0] && VAL[b[q[1]].t] > 100 && VAL[b[f[1]].t] > 100);
        if (cross) add('cross-pin', 'cross pin', 'M13|Double Pin, Cross Pin, Situational Pin', `his ${P(b, f[1])} is pinned on two lines at once`, [f[1]]);
        else if (two) add('double-pin', 'double pin', 'M13|Double Pin, Cross Pin, Situational Pin', `his ${P(b, f[1])} and his ${P(b, two[1])} are both pinned: his defence is stretched`, [f[1], two[1]]); } }
    /* counter-threat: something of mine is attacked, and I answer with something bigger */
    { const sore = all(b, me, 'nbrq').filter(s => hanging(b, s) >= 200 && (s === mv.t ? false : hanging(a, s) >= 200)), moved = p.t !== 'k' && p.t !== 'p' && hanging(a, mv.f) >= 200 && lost <= 0;
      if ((sore.length || moved) && sound && !mated && (!mv.cap || (sore.length && (check || cap >= Math.max(...sore.map(s => hanging(b, s))))))) {
        const big = Math.max(0, ...all(b, o, 'nbrq').filter(q => q !== mv.t).map(q => see(b, q, me))), m1 = !check && M.mateInOne(b, me), risk = sore.length ? Math.max(...sore.map(s => hanging(b, s))) : hanging(a, mv.f);
        const why = m1 ? 'I threaten mate' : mv.cap && cap >= risk ? `I take the ${NAME[mv.cap]}` : check ? 'I give check' : big > (sore.length ? risk : 200) ? `I attack something worth about ${Math.round(big / 100)}` : '';
        if (why) add('counter-threat', 'counter-threat', 'M27|Counter-Threat', `my ${sore.length ? P(b, sore[0]) : P(a, mv.f)} is attacked, but ${why} first`, sore.slice(0, 1)); } }
    /* Noah's Ark: my pawns close the last door on his bishop */
    if (p.t === 'p') for (const q of attacksFrom(b, mv.t)) if (b[q] && b[q].c === o && b[q].t === 'b' && [0, 1, 6, 7].includes(fileOf(q))) {
      const out2 = attacksFrom(b, q).filter(z => !(b[z] && b[z].c === o)), bad = out2.every(z => { const c = make(b, { f: q, t: z, cap: b[z] ? b[z].t : null }); return hanging(c, z) >= (b[z] ? VAL[b[z].t] : 0) + 100; });
      if (bad && all(b, me, 'p').filter(s => dist(s, q) <= 3).length >= 3) add('noahs-ark', "Noah's Ark trap", "M187|The Noah's Ark Trap", `the pawns close every square of his ${P(b, q)}`, [q]);
    }
    return out;
  }

  /* endings with their own rule */
  function ending(a, me, value) {
    const o = opp(me), X = c => all(a, c).filter(s => a[s].t !== 'k').map(s => a[s].t).sort().join(''), m = X(me), h = X(o), out = [], pw = all(a, 'w', 'p').concat(all(a, 'b', 'p'))[0];
    const add = (name, lesson, text) => out.push({ name, text, lessons: [lesson] });
    if ((m === 'r' && h === 'p') || (m === 'p' && h === 'r')) add('Rook against pawn', 'M173|Saavedra and Rook against Pawn', m === 'r' ? 'Bring the king: the rook alone cannot stop the pawn from in front.' : 'Walk my king towards the checks, to the square where they stop. Before I promote: is it stalemate? Then take a rook.');
    if ((m === 'r' && 'nb'.includes(h) && h) || (h === 'r' && 'nb'.includes(m) && m)) add(`Rook against ${NAME[m === 'r' ? h : m]}`, 'M174|Rook against a Minor Piece', (m === 'r' ? h : m) === 'b' ? `${m === 'r' ? 'He holds' : 'I hold'} in the corner whose colour the bishop does not have. The other corner loses.` : 'King and knight must stay together: then it is a draw. Apart, the knight gets caught.');
    if ((m === 'q' && h === 'p') || (m === 'p' && h === 'q')) { const f = fileOf(pw), c = [2, 5].includes(f), r = [0, 7].includes(f); add('Queen against pawn', 'M175|Queen against Pawn', c ? "A bishop's pawn on the seventh rank usually draws: the king goes to the corner and it is stalemate." : r ? "A rook's pawn on the seventh rank usually draws: the king in the corner is stalemated." : 'The queen wins: check until his king stands in front of the pawn, then bring my king one step closer, and repeat.'); }
    if (value != null && value <= -100 && value > -90000) add('A worse ending', 'M183|Defending a Worse Ending', 'Stay active, stop the passed pawn early, and look for an ending that is a known draw.');
    return out;
  }

  /* how a student finds this move at the board: the calculation lessons, filled in with this position */
  function method(x) {
    const out = [], add = (step, text, l) => out.push({ step, text, lessons: [l] });
    if (x.last) add('His last move', x.last, 'M79|The Weakness of the Last Move');
    if (x.signs.length) add('Read the signs', `I see: ${list(x.signs)}.`, 'M78|Read the Signs');
    add('Forcing moves first', x.forcing.length ? `Checks, captures and threats: ${x.forcing.join(', ')}.${x.isForcing ? ` ${x.san} is one of them.` : ' None of them is best here, so I look for the best quiet move.'}` : 'There is no check, capture or threat, so I look for the best quiet move.', 'M154|Step 2 - Strike: Forcing Moves First');
    if (!x.isForcing && x.sleeping) add('My sleeping piece', x.sleeping, 'M189|Attack First, Then Your Sleeping Piece');
    if (x.reply) add('His best reply', `I do not count on a mistake: he answers ${x.reply}.`, 'M86|Do Not Panic: Their Best Reply');
    if (x.line) add('See the whole line', x.line, 'M85|See the Whole Line');
    add('Judge the end of the line', x.end, 'M87|Evaluate at the End of the Line');
    add(x.value >= 100 ? 'I am ahead' : x.value <= -100 ? 'I am behind' : 'It is about equal', x.value >= 100 ? 'Trade pieces, keep it simple and stay safe.' : x.value <= -100 ? 'Stay active, keep the pieces that can make threats.' : 'Improve a piece, fix one target, then add a second one.', 'M159|Ahead, Equal or Behind');
    return out;
  }
  const API = { tactics, mates: matesOf, ending, method, pins };
  if (node) module.exports = API; else root.FHKMore = API;
})(typeof self !== 'undefined' ? self : this);
