/* The Burger Technique on any position: counts the material, finds the targets of both sides and says what a move does to them.
   No engine: only attackers, defenders, lines and squares, the things a player can see at the board. Used by the course, the Burger Lab and tools/burger.
   BurgerScan.scan(fen) -> { me, he, mat, his: [target], own: [target], score: [his pieces I can win, my pieces he can win] }
     target: { f: finger 0-4 (Loose, Lines, Guards, King, Squares), k: kind, sq, a, d, t: sentence, ar: [[from, to, colour]], more: [squares], pawn }
   BurgerScan.does(fen, uci, next) -> [{ k, t, sq, ar }] what the move does (next: his answer, when it is known)
   BurgerScan.key(puzzle) -> { sq, now, piece, kind } the thing the line wins and where it stands at the start */
(root => {
  if (!root.Chess) { root.window = root; require('../practice/chess.js'); }                  // Node: chess.js wants a window
  const Chess = root.Chess;
  const VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 }, NAME = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
  const DIAG = [9, 7, -7, -9], STR = [8, -8, 1, -1], KN = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]];
  const sq = i => 'abcdefgh'[i & 7] + ((i >> 3) + 1), ix = s => s.charCodeAt(0) - 97 + (s.charCodeAt(1) - 49) * 8;
  const opp = c => (c === 'w' ? 'b' : 'w'), list = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);
  const step = (i, d) => { const j = i + d; return j < 0 || j > 63 || Math.abs((j & 7) - (i & 7)) > 1 ? -1 : j; };
  const on = (f, r) => (f >= 0 && f < 8 && r >= 0 && r < 8 ? r * 8 + f : -1);
  const slides = (t, d) => t === 'q' || (t === 'b' ? DIAG.includes(d) : t === 'r' && STR.includes(d));

  function read(fen) {
    const b = new Array(64).fill(null); let r = 7, f = 0;
    for (const ch of fen.split(' ')[0]) { if (ch === '/') { r--; f = 0; } else if (+ch) f += +ch; else { b[r * 8 + f] = { c: ch < 'a' ? 'w' : 'b', t: ch.toLowerCase() }; f++; } }
    return b;
  }
  /* squares from which side c hits square i */
  function hitters(b, i, c) {
    const out = [], f = i & 7, r = i >> 3, back = c === 'w' ? -1 : 1, is = (j, t) => j >= 0 && b[j] && b[j].c === c && b[j].t === t;
    for (const x of [-1, 1]) { const j = on(f + x, r + back); if (is(j, 'p')) out.push(j); }
    for (const [x, y] of KN) { const j = on(f + x, r + y); if (is(j, 'n')) out.push(j); }
    for (const d of [...DIAG, ...STR]) {
      let j = step(i, d); if (is(j, 'k')) out.push(j);
      while (j >= 0 && !b[j]) j = step(j, d);
      if (j >= 0 && b[j].c === c && slides(b[j].t, d)) out.push(j);
    }
    return out;
  }
  const kingOf = (b, c) => b.findIndex(p => p && p.c === c && p.t === 'k');
  /* the enemy slider that pins i to its king, and the line */
  function pinned(b, i) {
    const p = b[i], k = kingOf(b, p.c); if (k < 0 || k === i) return null;
    for (const d of [...DIAG, ...STR]) {
      let j = step(k, d); while (j >= 0 && !b[j]) j = step(j, d);
      if (j !== i) continue;
      j = step(j, d); while (j >= 0 && !b[j]) j = step(j, d);
      return j >= 0 && b[j].c !== p.c && slides(b[j].t, d) ? { by: j, d } : null;
    }
    return null;
  }
  const along = (a, c, d) => { for (let j = step(a, d); j >= 0; j = step(j, d)) if (j === c) return true; for (let j = step(a, -d); j >= 0; j = step(j, -d)) if (j === c) return true; return false; };
  /* hitters that may really take on i: a pinned piece only along its line */
  const real = (b, i, c) => hitters(b, i, c).filter(j => { const p = pinned(b, j); return !p || p.by === i || along(j, i, p.d); });
  /* what side c wins by starting to take on i (0 when taking is no good) */
  function wins(b, i, c) {
    if (!b[i]) return 0;
    const by = real(b, i, c).sort((x, y) => VAL[b[x].t] - VAL[b[y].t]); if (!by.length) return 0;
    const f = by[0], x = b[i], p = b[f]; if (p.t === 'k' && hitters(b, i, opp(c)).length) return 0;
    b[i] = p; b[f] = null; const v = VAL[x.t] - wins(b, i, opp(c)); b[i] = x; b[f] = p;
    return Math.max(0, v);
  }
  const all = (b, c) => b.map((p, i) => (p && p.c === c ? i : -1)).filter(i => i >= 0);
  const winnable = (b, c) => all(b, opp(c)).filter(i => b[i].t !== 'k' && wins(b, i, c) > 0);

  function material(b, me) {
    const n = { w: {}, b: {} }; for (const p of b) if (p) n[p.c][p.t] = (n[p.c][p.t] || 0) + 1;
    const he = opp(me), pts = c => 'pnbrq'.split('').reduce((s, t) => s + (n[c][t] || 0) * VAL[t], 0);
    const more = (c, t) => Math.max(0, (n[c][t] || 0) - (n[opp(c)][t] || 0));
    // a bishop left over cancels a knight left over: both count 3
    const left = c => { const L = {}; for (const t of 'qrbnp') L[t] = more(c, t); let x = Math.min(L.b + L.n, more(opp(c), 'b') + more(opp(c), 'n')); for (const t of 'nb') { const y = Math.min(x, L[t]); L[t] -= y; x -= y; } return Object.entries(L).filter(e => e[1]); };
    return { diff: pts(me) - pts(he), mine: left(me), his: left(he) };
  }

  /* the targets that side "me" has in the camp of "he" */
  function targets(b, me, fen) {
    const he = opp(me), out = [], own = fen.split(' ')[1] !== me, N = i => `${NAME[b[i].t]} on ${sq(i)}`, whose = own ? 'your' : 'his';
    const add = (f, k, i, t, x) => out.push(Object.assign({ f, k, sq: sq(i), t, ar: [], more: [], pawn: !!(b[i] && b[i].t === 'p') }, x));
    const foes = all(b, he), hits = {}, guards = {}, king = kingOf(b, he);
    for (const i of foes) { hits[i] = hitters(b, i, me); guards[i] = hitters(b, i, he); }
    // 1 Loose: count attackers and defenders
    for (const i of foes) {
      const p = b[i], a = hits[i].length, d = guards[i].length, ar = [...hits[i].map(j => [sq(j), sq(i), 'hit']), ...guards[i].map(j => [sq(j), sq(i), 'guard'])], x = { a, d, ar }; if (p.t === 'k') continue;
      const win = wins(b, i, me) > 0;
      if (!d && a && hits[i].every(j => stuck(b, j, i))) add(0, 'loose', i, `The ${N(i)} has no defender, but your attacker is pinned to your own king, so you cannot take it yet.`, x);
      else if (!d && a) add(0, 'free', i, `The ${N(i)} is attacked ${a === 1 ? 'once' : a + ' times'} and nobody protects it.`, x);
      else if (!d && p.t !== 'p') add(0, 'loose', i, `The ${N(i)} has 0 attackers and 0 defenders. It is unprotected: any new attack on it is a threat.`, x);
      else if (win) add(0, 'short', i, a > d ? `The ${N(i)} has ${a} attackers and only ${d} defender${d > 1 ? 's' : ''}.` : hits[i].some(j => VAL[b[j].t] < VAL[p.t]) ? `The ${N(i)} is protected, but a cheaper piece is attacking it.` : `The ${N(i)} looks safe, but a second attacker stands behind the first one.`, x);
      else if (a && a === d) add(0, 'equal', i, `The ${N(i)} has ${a} attacker${a > 1 ? 's' : ''} and ${d} defender${d > 1 ? 's' : ''}. Equal is only just safe: one more attacker, or one defender less, and it falls.`, x);
    }
    const loose = i => !guards[i].length;
    // 2 Lines: pins, pieces in one line, a piece in front of my own line piece
    for (const i of all(b, me)) {
      const t = b[i].t; if (!'qrb'.includes(t)) continue;
      for (const d of [...DIAG, ...STR]) {
        if (!slides(t, d)) continue;
        let j = step(i, d); while (j >= 0 && !b[j]) j = step(j, d); if (j < 0) continue;
        let k = step(j, d); while (k >= 0 && !b[k]) k = step(k, d); if (k < 0 || b[k].c !== he) continue;
        const good = b[k].t === 'k' || VAL[b[k].t] > VAL[t] || (loose(k) && b[k].t !== 'p'), ar = [[sq(i), sq(k), 'line']];
        if (!good) continue;
        if (b[j].c === he && b[j].t !== 'k') { if (b[k].t === 'k' || VAL[b[k].t] > VAL[b[j].t]) add(1, 'pin', j, `The ${N(j)} is pinned to the ${NAME[b[k].t]}. It is now a weak defender, and it cannot run away.`, { ar, more: [sq(k)] }); }
        else if (b[j].c === me && b[j].t !== 'k' && !(b[j].t === 'p' && (d === 8 || d === -8))) add(1, 'shield', k, `${own ? 'His' : 'Your'} ${N(j)} stands between ${own ? 'his' : 'your'} ${NAME[t]} and ${whose} ${N(k)}. When it moves away with a threat, the line opens.`, { ar, more: [sq(j)] });
      }
    }
    const mineGo = all(b, me).flatMap(i => goes(b, i).map(j => [b[i].t, j, i]));
    const kinds = { d: all(b, me).some(i => 'qb'.includes(b[i].t)), s: all(b, me).some(i => 'qr'.includes(b[i].t)) };
    for (const i of foes) for (const d of [9, 7, 8, 1]) {
      if (!(DIAG.includes(d) ? kinds.d : kinds.s) || !'kqr'.includes(b[i].t)) continue;
      for (const s of [d, -d]) {
        let j = step(i, s); while (j >= 0 && !b[j]) j = step(j, s);
        if (j < 0 || b[j].c !== he || b[j].t === 'p' || !('kqr'.includes(b[j].t) ? j > i : loose(j))) continue;
        if (b[i].t === 'r' && b[j].t === 'r' && STR.includes(d)) continue;                    // two rooks guard each other
        const ends = [[i, -s], [j, s]].flatMap(([e, w]) => { const o = []; let y = step(e, w); while (y >= 0) { o.push(y); if (b[y]) break; y = step(y, w); } return o; });
        if (!mineGo.some(([t, to]) => slides(t, d) && ends.includes(to))) continue;           // no line piece of mine can get there in one move
        add(1, 'aligned', b[i].t === 'k' ? j : i, `${own ? 'Your' : 'His'} ${N(i)} and ${N(j)} stand in one ${d === 8 ? 'column' : d === 1 ? 'row' : 'diagonal'} with nothing between them. One rook, bishop or queen could attack both.`, { ar: [[sq(i), sq(j), 'line']], more: [sq(i), sq(j)] });
      }
    }
    // 3 Guards: a piece with a job it cannot leave
    for (const g of foes) {
      if (b[g].t === 'k') continue;
      const jobs = foes.filter(i => b[i].t !== 'k' && guards[i].length === 1 && guards[i][0] === g && hits[i].length);
      if (!own) { const m = mateWithout(fen, g); if (m) jobs.push(-1), jobs.mate = m; }
      if (jobs.length === 1 && jobs[0] >= 0 && b[jobs[0]].t === 'p') continue;                  // one pawn to guard is no news
      if (jobs.length) add(2, jobs.length > 1 ? 'overloaded' : 'guard', g, `The ${N(g)} is the only guard of ${list(jobs.map(i => (i < 0 ? `the mating square ${jobs.mate}` : `the ${N(i)}`)))}. ${jobs.length > 1 ? 'Two jobs are too many: give it one, it drops the other.' : 'Take it, chase it or block it, and the other thing falls.'}`,
        { ar: jobs.map(i => [sq(g), i < 0 ? jobs.mate : sq(i), 'guard']), more: jobs.map(i => (i < 0 ? jobs.mate : sq(i))) });
    }
    // 4 King: holes next to him, no way out
    if (king >= 0) {
      const ring = [...DIAG, ...STR].map(d => step(king, d)).filter(j => j >= 0), save = b[king]; b[king] = null;
      const flee = ring.filter(j => !(b[j] && b[j].c === he) && !hitters(b, j, me).length); b[king] = save;
      const holes = ring.filter(j => !(b[j] && b[j].c === me) && hitters(b, j, me).length && hitters(b, j, he).length === 1), rank = king >> 3, back = rank === (he === 'w' ? 0 : 7), K = own ? 'Your' : 'His';
      const front = [-1, 0, 1].map(x => on((king & 7) + x, rank + (he === 'w' ? 1 : -1))).filter(j => j >= 0), shield = front.filter(j => b[j] && b[j].c === he && b[j].t === 'p').length, heavy = all(b, me).some(i => 'qr'.includes(b[i].t));
      const say = [];
      if (back && heavy && !flee.some(j => j >> 3 !== rank)) say.push(['backrank', `${K} king cannot get off the back rank (the last row). Every empty square there is a target.`]);
      if (holes.length) say.push(['hole', `${list(holes.map(sq))}: you hit ${holes.length > 1 ? 'these squares' : 'this square'} next to ${own ? 'your' : 'the'} king and only the king guards ${holes.length > 1 ? 'them' : 'it'}.`.replace('you hit', own ? 'he hits' : 'you hit')]);
      if (heavy && shield < 2 && !say.length) say.push(['open', `${K} king has ${shield ? 'one pawn' : 'no pawn'} in front of him. Lines to him are targets.`]);
      if (say.length) add(3, say[0][0], king, `${say.map(x => x[1]).join(' ')} He can go to ${flee.length ? list(flee.map(sq)) : 'no square at all'}.`.replace('He can go', own ? 'Your king can go' : 'He can go'), { more: holes.map(sq), flee: flee.map(sq) });
    }
    // 5 Squares: a queening square, a piece without a safe square
    for (const i of all(b, me)) if (b[i].t === 'p') {
      const up = me === 'w' ? 1 : -1, r = i >> 3, left = me === 'w' ? 7 - r : r; if (left > 3) continue;
      let free = true; for (let y = r + up; y >= 0 && y < 8; y += up) for (const x of [-1, 0, 1]) { const j = on((i & 7) + x, y); if (j >= 0 && b[j] && b[j].c === he && b[j].t === 'p') free = false; }
      const q = (me === 'w' ? 56 : 0) + (i & 7); if (free) { const a = hitters(b, q, me).length, d = hitters(b, q, he).length; add(4, 'queen', q, `${own ? 'His' : 'Your'} pawn on ${sq(i)} is ${left === 1 ? 'one step' : left + ' steps'} from ${sq(q)}. Count that empty square like a piece: ${own ? 'he hits' : 'you hit'} it ${a}, ${own ? 'you guard' : 'he guards'} it ${d}.`, { ar: [[sq(i), sq(q), 'hit']], more: [sq(i)] }); }
    }
    for (const i of foes) {
      if ('kp'.includes(b[i].t)) continue; const to = goes(b, i), safe = to.filter(j => { const x = b[j], p = b[i]; b[j] = p; b[i] = null; const bad = wins(b, j, me) > (x ? VAL[x.t] : 0); b[j] = x; b[i] = p; return !bad; });
      if (!safe.length && !pinned(b, i) && (hits[i].length || mineGo.some(([, j, from]) => { const x = b[j], p = b[from]; b[j] = p; b[from] = null; const y = hitters(b, i, me).includes(j); b[from] = p; b[j] = x; return y; }))) add(4, 'trapped', i, `The ${N(i)} has no safe square to go to. One good attack on it is enough.`, { more: to.map(sq) });
    }
    return out;
  }
  function goes(b, i) {
    const p = b[i], out = [], f = i & 7, r = i >> 3, ok = j => { if (j >= 0 && !(b[j] && b[j].c === p.c)) out.push(j); };
    if (p.t === 'n') KN.forEach(([x, y]) => ok(on(f + x, r + y)));
    else for (const d of [...DIAG, ...STR]) if (slides(p.t, d)) { let j = step(i, d); while (j >= 0 && !b[j]) { out.push(j); j = step(j, d); } ok(j); }
    return out;
  }
  /* would I have mate at once if his piece on g were gone? gives the mating square */
  function mateWithout(fen, g) {
    const c = new Chess(fen); if (c.in_check()) return ''; c.remove(sq(g)); if (c.fen().split(' ')[1] !== fen.split(' ')[1]) return '';
    if (new Chess(fen).moves().some(m => m.includes('#'))) return '';
    for (const m of c.moves({ verbose: true })) if (m.san.includes('#')) return m.to === sq(g) ? '' : m.to;
    return '';
  }

  const cache = new Map();
  function scan(fen) {
    if (cache.has(fen)) return cache.get(fen);
    const b = read(fen), me = fen.split(' ')[1], he = opp(me);
    const r = { me, he, mat: material(b, me), his: targets(b, me, fen), own: targets(b, he, fen), score: score(b, me) };
    if (cache.size > 300) cache.clear(); cache.set(fen, r); return r;
  }
  /* what the burger and the calculation have in common: learn it once. Shown in the burger course, the calculation course and the Middlegame and Endgame Lab; the labs mark these steps with a link */
  const SAME = [['Look for his threat', 'Which of my pieces can he hit? What are his checks and captures?', 'Burger 2: look from his side', 'Calculation: Guard, or Threat'], ['Find the targets', 'Five fingers: loose pieces, lines, guards, king, squares.', 'Burger 2: the targets', 'Calculation: the signs, before any move'],
    ['List two or three moves', 'First the moves that hit a target. Then checks, captures, threats.', 'Burger 3: the moves', 'Calculation: the list'], ['His best reply', 'Play the line in your head. After every move of yours ask: what is his best answer?', 'Burger 3: the threat score', 'Calculation: play it out'],
    ['Safety check', 'Can he give a check? Can he take something? Which of my pieces is left unprotected after my move?', 'Burger: the safety check', 'Calculation: safety, then judge']];
  const sameCard = () => `<section class="card" style="grid-column:1/-1"><h3>🔗 Learn once, use in both: Burger and calculation</h3><p>The burger and the calculation are one way of thinking. These five steps are the same in both.</p><dl class="lbt">${SAME.map(([a, b, c, d], i) => `<div><dt>${i + 1}. ${a}</dt><dd>${b}<br><small>${c}. ${d}.</small></dd></div>`).join('')}</dl><p><b>What is only Burger?</b> The count and the five fingers. They find the target fast.</p><p><b>What is only calculation?</b> How deep you go, and how: Adam plays one move to the end, FHK compares all moves round by round.</p></section>`;
  const score = (b, me) => [winnable(b, me).length, winnable(b, opp(me)).length];

  /* could side c give mate with its next move? A quick look without move names, so that the slow list of all moves is made only when the answer is yes */
  function mating(b, c) {
    const he = opp(c), tries = s => all(b, s).flatMap(i => { const p = b[i]; if (p.t === 'k') return [...DIAG, ...STR].map(d => step(i, d)).filter(j => j >= 0 && !(b[j] && b[j].c === s)).map(j => [i, j]); if (p.t !== 'p') return goes(b, i).map(j => [i, j]); const u = s === 'w' ? 8 : -8, o = [], r = i >> 3; if (!b[i + u]) { o.push([i, i + u]); if (r === (s === 'w' ? 1 : 6) && !b[i + 2 * u]) o.push([i, i + 2 * u]); } for (const x of [-1, 1]) { const j = on((i & 7) + x, r + (s === 'w' ? 1 : -1)); if (j >= 0 && b[j] && b[j].c !== s) o.push([i, j]); } return o; });
    const play = (x, [i, j], types) => types.map(t => { const n = x.slice(); n[j] = { c: x[i].c, t: t || x[i].t }; n[i] = null; return n; }), K = kingOf(b, he);
    return tries(c).some(m => play(b, m, b[m[0]].t === 'p' && (m[1] < 8 || m[1] > 55) ? ['q', 'n'] : ['']).some(n => { if (!hitters(n, K, c).length) return false; const k = kingOf(n, c); if (k >= 0 && hitters(n, k, he).length) return false; const was = b; b = n; const out = tries(he).some(r => { const z = play(n, r, [''])[0]; return !hitters(z, kingOf(z, he), c).length; }); b = was; return !out; }));
  }
  function does(fen, uci, next) {
    const c = new Chess(fen), me = c.turn(), he = opp(me), b0 = read(fen), from = ix(uci.slice(0, 2)), to = ix(uci.slice(2, 4)), m = c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || 'q' }); if (!m) return [];
    const b = read(c.fen()), out = [], T = uci.slice(2, 4), N = (x, i) => `${NAME[x[i].t]} on ${sq(i)}`, add = (k, t, s, ar) => out.push({ k, t, sq: s || [T], ar: ar || [] }), k = kingOf(b, he);
    if (/#/.test(m.san)) { add('mate', `${m.san} is mate.`, [sq(k)], hitters(b, k, me).map(j => [sq(j), sq(k), 'hit'])); return out; }
    if (m.captured) { const i = m.flags.includes('e') ? on(to & 7, from >> 3) : to, d = hitters(b0, i, he).length, a = hitters(b0, i, me).length;
      add('take', d ? `It takes the ${NAME[m.captured]} (${a} attacker${a === 1 ? '' : 's'}, ${d} defender${d === 1 ? '' : 's'}).` : `It takes the unprotected ${NAME[m.captured]}: nobody protects it.`); }
    if (m.flags.includes('p')) add('queen', `The pawn becomes a ${NAME[m.promotion]}.`);
    const checks = c.in_check() ? hitters(b, k, me) : [];
    if (checks.length > 1) add('double', 'Double check: two pieces give check at once, so he can only move his king.', [sq(k)], checks.map(j => [sq(j), sq(k), 'hit']));
    else if (checks.length) add(checks[0] === to ? 'check' : 'opencheck', checks[0] === to ? 'It is check, so he must answer it first.' : `It opens the line of the ${N(b, checks[0])}: this is a discovered check (the check comes from the piece behind).`, [sq(k)], [[sq(checks[0]), sq(k), 'hit']]);
    // new hits on his pieces
    const hurts = i => b[i].t !== 'k' && wins(b, i, me) > 0, mine = [], line = [];
    for (const i of all(b, he)) { const now = hitters(b, i, me); if (b[i].t === 'p' && !hurts(i)) continue;
      if (now.includes(to) && hurts(i)) mine.push(i);
      now.filter(j => j !== to && 'qrb'.includes(b[j].t) && !hitters(b0, i, me).includes(j) && b0[j]).forEach(j => { if (hurts(i)) line.push([i, j]); }); }
    if (mine.length) add(mine.length + checks.length > 1 ? 'fork' : 'hit', mine.length + (checks[0] === to ? 1 : 0) > 1 ? `It hits ${mine.length > 1 ? `${mine.length} things at once: ` : 'the king and '}${list(mine.map(i => `the ${N(b, i)}`))}.` : `It attacks the ${N(b, mine[0])}${hitters(b, mine[0], he).length ? '' : ', which nobody defends'}.`, mine.map(sq), mine.map(i => [T, sq(i), 'hit']));
    if (line.length) add('open', `It opens a line: ${list(line.map(([i, j]) => `the ${N(b, j)} now hits the ${N(b, i)}`))}.`, line.map(x => sq(x[0])), line.map(([i, j]) => [sq(j), sq(i), 'hit']));
    // pins made by this move
    const pins = all(b, he).filter(i => b[i].t !== 'k' && b[i].t !== 'p' && pinned(b, i) && !(i !== to && b0[i] && pinned(b0, i)));
    if (pins.length) add('pin', `It pins the ${N(b, pins[0])} to the king, so it cannot move.`, [sq(pins[0])], [[sq(pinned(b, pins[0]).by), sq(k), 'line']]);
    // a defender is cut off or gone
    const cut = all(b, he).filter(i => b[i].t !== 'k' && b0[i] && hitters(b, i, me).length && hitters(b0, i, he).length && !hitters(b, i, he).length);
    if (cut.length) add('guard', `The ${N(b, cut[0])} has lost its defender.`, [sq(cut[0])]);
    // my own weak pieces
    const was = winnable(b0, he).filter(i => i !== from || true), still = winnable(b, he), saved = was.filter(i => (i === from ? !still.includes(to) : !still.includes(i) && b[i] && b[i].c === me));
    if (saved.length) add('save', `It also saves your ${NAME[b0[saved[0]].t]}, which stood under attack on ${sq(saved[0])}.`, [saved[0] === from ? T : sq(saved[0])]);
    if (next && next.slice(2, 4) === T) { const g = ix(next.slice(0, 2)); if (VAL[b[to].t] > (m.captured ? VAL[m.captured] : 0) || !m.captured) {
      const left = all(b, he).filter(i => i !== g && b[i].t !== 'k' && hitters(b, i, he).includes(g)).map(i => `the ${N(b, i)}`).slice(0, 2);
      add('bait', `It is a bait. If the ${N(b, g)} takes it, that piece ${left.length ? `stops guarding ${list(left)}` : `is pulled to ${T}`}.`, [T], [[next.slice(0, 2), T, 'guard']]); } }
    // a trapped piece
    if (!checks.length) for (const i of mine.filter(i => !'p'.includes(b[i].t))) { if (!goes(b, i).some(j => { const x = b[j], p = b[i]; b[j] = p; b[i] = null; const bad = wins(b, j, me) > (x ? VAL[x.t] : 0); b[j] = x; b[i] = p; return !bad; })) { add('trap', `The ${N(b, i)} has no safe square left. It is trapped.`, [sq(i)]); break; } }
    if (!out.length) {
      const mt = checks.length || !mating(b, me) ? null : new Chess(c.fen().replace(/ [wb] /, ` ${me} `).replace(/ \S+ (\d+) (\d+)$/, ' - $1 $2')).moves({ verbose: true }).find(x => x.san.includes('#'));
      if (mt) add('threat', `A quiet move with a big threat: ${mt.san} comes next.`, [mt.to], [[mt.from, mt.to, 'hit']]);
      const ok = b[ix(T)], f0 = room(b0, he), f1 = room(b, he), k1 = kingOf(b, me), dk = Math.abs((k & 7) - (k1 & 7)), dr = Math.abs((k >> 3) - (k1 >> 3)), ends = b.every(x => !x || 'kp'.includes(x.t));
      const lost = f0.filter(j => !f1.includes(j));
      if (!mt && ok.t === 'k' && ends && ((dk === 2 && !dr) || (dr === 2 && !dk))) add('opposition', 'The kings face each other with one square between them, and it is his turn. He must step aside: this is called the opposition.', [T, sq(k)]);
      else if (!mt && ok.t === 'p') add('push', `The pawn is one step closer to becoming a queen. Count the squares in front of it.`, [T]);
      else if (!mt && lost.length) add('cage', `It takes ${list(lost.map(sq))} away from his king.`, lost.map(sq));
      else if (!mt) add('quiet', 'No check, no capture and no new attack: a waiting move or a move that improves a piece. Watch what he is forced to give up now.', [T]);
    }
    return out;
  }

  const room = (b, c) => { const k = kingOf(b, c), s = b[k]; b[k] = null; const o = [...DIAG, ...STR].map(d => step(k, d)).filter(j => j >= 0 && !(b[j] && b[j].c === c) && !hitters(b, j, opp(c)).length); b[k] = s; return o; };

  /* follow the line and find what it wins */
  function key(p) {
    const c = new Chess(p.fen), me = c.turn(), home = {}, moves = p.line; let best = null;
    for (let i = 0; i < 64; i++) home[sq(i)] = sq(i);
    let gain = 0;
    for (const u of moves) {
      const mine = c.turn() === me, m = c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' });
      const hit = m.flags.includes('e') ? m.to[0] + m.from[1] : m.to;
      if (mine && m.captured) { const v = VAL[m.captured]; if (!best || v >= best.v) best = { v, sq: home[hit], now: hit, piece: m.captured, k: 'piece' }; }
      if (m.captured) gain += (mine ? 1 : -1) * VAL[m.captured];
      if (mine && m.promotion) best = { v: 20, sq: m.to, now: m.to, piece: 'p', k: 'queen' };
      home[m.to] = home[m.from]; delete home[m.from];
    }
    if (c.in_checkmate()) { const f = read(p.fen), e = read(c.fen()); return { k: 'mate', piece: 'k', sq: sq(kingOf(f, opp(me))), now: sq(kingOf(e, opp(me))), gain }; }
    if (best) { best.gain = gain; return best; }
    return { k: 'square', piece: '', sq: moves[0].slice(2, 4), now: moves[0].slice(2, 4), gain };
  }

  /* a piece that may not leave its line because its king stands behind it (on the square `at` the pinner itself can be taken) */
  const stuck = (b, j, at) => { const p = b[j]; if (p.t === 'k') return false; const k = kingOf(b, p.c); if (k < 0) return false; const o = p.c === 'w' ? 'b' : 'w', before = hitters(b, k, o), x = b.slice(); x[j] = null; x[at] = p; return hitters(x, k, o).some(i => i !== at && !before.includes(i)); };
  /* really free: a legal capture of a piece (not a pawn) that cannot legally be taken back and does not walk into mate */
  const freeSquares = fen => { const c = new Chess(fen), out = new Set(); for (const m of c.moves({ verbose: true })) { if (!m.captured || m.captured === 'p') continue; c.move(m); const re = c.moves({ verbose: true }); if (!re.some(x => (x.to === m.to && x.captured) || /#/.test(x.san))) out.add(m.to); c.undo(); } return [...out]; };

  const api = { sameCard, stuck, freeSquares, scan, does, key, read, hitters, wins, winnable, sq, ix, NAME, VAL, list, score: fen => { const b = read(fen); return score(b, fen.split(' ')[1]); }, kingOf };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.BurgerScan = api;
})(typeof window !== 'undefined' ? window : globalThis);
