/* Game Lab (route study/lab/<game id>): a grandmaster game, played from his chair. Before each of his moves: what the board says, the candidate
   moves, every candidate calculated on the board move by move, the choice, then the purpose of the move, what it attacks, the plan, what was missed
   and a rule to take home. The other side's moves are explained too. A few games are written by hand (study/labs/<id>.json, tools/study/build_lab.mjs).
   Openings (study/lab/o<ID>-<line>, lists study/lab/open and study/lab/open/<ID>): learn/lab/<ID>.gz from tools/study/gamelab/openlab.py, the same form and more:
   w the tempting wrong move, b what the other side can play instead, go how it goes on, gm grandmaster games with this opening.
   All other library games: study/labs/all/<id / 50>.gz with numbers of sentences, the sentences in study/labs/phrases.json (tools/study/gamelab). */
(() => {
  const KEY = 'chesscourse.lab.v1', COL = { hit: '#d62828', guard: '#1565c0', line: '#8a3fc2', move: '#1a8f3c', his: '#555', own: '#e07b00', ok: '#1a8f3c' };
  const h = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let topic = '', ids = [], main = null, L = null, id = '', F = [], i = 0, sel = null, said = null, auto = false, timer = 0, ready = () => {};
  let S = { me: true, at: {}, ok: {}, no: {} }; try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY))); } catch (e) { /* first time */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage full */ } };
  let MIDX = null;                                             // numbers of the pawn structures (Walk.masters)
  const index = fetch('study/labs/index.json').then(r => r.json()).then(j => { ids = j; ready(); }).catch(() => {});
  const on = () => /^#?\/?study\/lab\//.test(location.hash);
  const mk = u => ({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }), arrow = (u, k, n) => [u.slice(0, 2), u.slice(2, 4), k, n];
  const num = p => `${(p >> 1) + 1}${p % 2 ? '…' : '.'}`;
  const words = v => { const a = Math.abs(v), who = v > 0 === (L.hero === 'w') ? 'You are' : 'He is'; return a >= 9000 ? (who === 'You are' ? 'You mate' : 'He mates') : a < 30 ? 'Equal' : `${who} ${a < 70 ? 'a little better' : a < 200 ? 'clearly better' : 'winning'} (${v > 0 ? '+' : '−'}${(a / 100).toFixed(1)})`; };

  /* ---------- the game as one row of pictures ---------- */
  const HIS = t => (window.Burger ? Burger.hisWords(t) : t);
  const PN = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
  function quiet(fen, u) {                                   // a move that takes and attacks nothing new: say what it is for, only from what is on the board
    const c = new Chess(fen), m = c.move(mk(u)); if (!m) return '';
    const file = m.to[0], rank = +m.to[1], up = m.color === 'w' ? 1 : -1, home = m.color === 'w' ? '1' : '8', at = (f, r) => (f >= 'a' && f <= 'h' && r > 0 && r < 9 ? c.get(f + r) : null), side = d => String.fromCharCode(file.charCodeAt(0) + d);
    if (/[kq]/.test(m.flags)) return 'The king goes to safety and the rook joins the game.';
    if (m.piece === 'p') {
      const hit = [side(-1), side(1)].filter(f => f >= 'a' && f <= 'h').map(f => f + (rank + up)), face = hit.filter(q => { const x = c.get(q); return x && x.type === 'p' && x.color !== m.color; });
      if (face.length) return `The pawn meets the pawn on ${face.join(' and ')}: now they can take each other.`;
      return 'de'.includes(file) && (rank === 4 || rank === 5) ? `The pawn takes space in the centre and controls ${hit.join(' and ')}.` : `The pawn controls ${hit.join(' and ')}: an enemy piece there can be taken.`;
    }
    const pawns = [1, 2, 3, 4, 5, 6, 7, 8].map(r => at(file, r)).filter(x => x && x.type === 'p');
    if (m.piece === 'r' && m.from[0] !== file && !pawns.length) return `The rook takes the open ${file}-file.`;
    if (m.piece === 'r' && m.from[0] !== file && !pawns.some(p => p.color === m.color)) return `The rook looks down the ${file}-file: no pawn of its own stands in the way.`;
    if (m.piece === 'k') return 'The king steps to a different square.';
    const t = c.fen().split(' '); t[1] = m.color; t[3] = '-';
    let to = []; try { to = new Chess(t.join(' ')).moves({ square: m.to, verbose: true }).map(x => x.to); } catch (e) { }
    const mid = to.filter(q => ['d4', 'e4', 'd5', 'e5'].includes(q)), fwd = to.filter(q => (+q[1] - rank) * up > 0);
    const dev = 'nb'.includes(m.piece) && m.from[1] === home ? `The ${PN[m.piece]} comes off the back rank` : `The ${PN[m.piece]} moves to ${m.to}`, q = (mid.length ? mid : fwd).slice(0, 3);
    return q.length ? `${dev}. From there it can go to ${q.join(', ')}.` : `${dev}.`;
  }
  function does(fen, u, next, mine, prev) {                         // what a move of a line does, in the words and arrows of the Burger Lab
    try { const M = Teach.move(fen, u, next, mine, prev); if (M) return M; const D = BurgerScan.does(fen, u, next).filter(d => !['bait', 'push', 'quiet'].includes(d.k)).slice(0, 2); if (!D.length) return { t: quiet(fen, u), ar: [] }; return { t: D.map(d => (mine ? d.t : HIS(d.t))).join(' ').replace(/^It also /, 'It '), ar: D.flatMap(d => d.ar).slice(0, 4) }; } catch (e) { return { t: '', ar: [] }; }
  }
  /* the fixed questions before each move, answered from the board alone */
  const START = { w: { n: 'b1 g1', b: 'c1 f1', r: 'a1 h1' }, b: { n: 'b8 g8', b: 'c8 f8', r: 'a8 h8' } };
  const turn = (fen, c) => { const t = fen.split(' '); if (t[1] !== c) { t[1] = c; t[3] = '-'; } return t.join(' '); };
  const other = c => (c === 'w' ? 'b' : 'w'), cut = (a, n = 5) => (a.length > n ? `${a.slice(0, n).join(', ')} and ${a.length - n} more` : a.join(', '));
  const moves = (fen, c) => { try { const x = new Chess(turn(fen, c)); return x.moves({ verbose: true }); } catch (e) { return []; } };
  const checks = (fen, c) => moves(fen, c).filter(x => /[+#]/.test(x.san)).map(x => h(x.san));
  const takes = (fen, c) => moves(fen, c).filter(x => x.captured).map(x => h(x.san));
  const thing = (fen, q) => { const p = new Chess(fen).get(q); return `${p ? PN[p.type] : 'piece'} ${q}`; };
  function targets(fen, c) {                                  // what side c can win now, and what is only weak
    try { const S = BurgerScan.scan(turn(fen, c)).his.filter(t => t.f === 0), home = Object.values(START[other(c)]).join(' ');
      const win = S.filter(t => !['loose', 'equal'].includes(t.k));
      return { win, weak: S.filter(t => ['loose', 'equal'].includes(t.k) && !(t.k === 'loose' && home.includes(t.sq))) }; } catch (e) { return { win: [], weak: [] }; }
  }
  const count = t => `attacked ${t.a} ${t.a === 1 ? 'time' : 'times'}, guarded ${t.d} ${t.d === 1 ? 'time' : 'times'}`;
  const sort = (fen, u) => { const c = new Chess(fen), m = c.move(mk(u)); if (!m) return ''; if (/[+#]/.test(m.san)) return 'check'; if (m.captured) return 'capture'; if (/[kq]/.test(m.flags)) return 'castling';
    let hit = false; try { hit = BurgerScan.does(fen, u).some(d => /attack|hits/i.test(d.t) && !/^It also/.test(d.t)); } catch (e) { /* no scan */ } if (hit) return 'attack'; return m.piece === 'p' ? 'pawn move' : 'nb'.includes(m.piece) && START[m.color][m.piece].includes(m.from) ? 'development' : 'better square'; };
  const worth = (fen, c) => new Chess(fen).fen().split(' ')[0].split('').reduce((a, x) => { const v = { p: 1, n: 3, b: 3, r: 5, q: 9 }[x.toLowerCase()]; return v ? a + v * ((x < 'a') === (c === 'w') ? 1 : -1) : a; }, 0);
  const gain = (a, b) => { const d = worth(b, L.hero) - worth(a, L.hero); return !d ? 'Material: nobody has won anything.' : `Material: you ${d > 0 ? 'win' : 'lose'} ${Math.abs(d)} ${Math.abs(d) === 1 ? 'point' : 'points'} in this line.`; };
  const sign = v => (Math.abs(v) >= 9000 ? words(v) : `${v > 0 ? '+' : v < 0 ? '−' : ''}${(Math.abs(v) / 100).toFixed(1)}`);
  const cost = (a, b, white) => { const d = (a - b) * (white ? 1 : -1); return Math.abs(b) >= 9000 || Math.abs(a) >= 9000 || (a > 0 === b > 0 && Math.min(Math.abs(a), Math.abs(b)) > 350) ? '' : d < 30 ? 'nothing was lost' : d < 70 ? 'a little was lost' : d < 150 ? 'a mistake' : 'a big mistake'; };
  const safe = (fen) => { const he = other(L.hero), c = checks(fen, he), t = takes(fen, he), w = targets(fen, he).win; return `${c.length ? `Checks: ${cut(c)}.` : 'No check.'} ${t.length ? `Captures: ${cut(t)}.` : 'No capture.'} ${w.length ? `Look twice at the ${cut(w.map(x => thing(fen, x.sq)), 3)}.` : 'None of them wins anything by simple counting.'}`; };
  function line(o) {                                          // a calculation: one picture for each half-move
    const c = new Chess(o.fen), sans = [], out = []; o.u.forEach(u => sans.push(c.move(mk(u)).san)); c.load(o.fen);
    o.u.forEach((u, k) => { const mine = c.turn() === L.hero, w = does(c.fen(), u, o.u[k + 1], mine, k ? /x/.test(sans[k - 1]) && o.u[k - 1] : o.after || o.step === 7 ? '' : /x/.test(L.names[o.ply - 1] || '') && L.ucis[o.ply - 1]), from = c.fen(), say = `${o.quiet || o.kind[0] !== '6' || (mine && !k) ? '' : `${again(c.fen(), mine, !k)} `}<b>${mine ? 'You play' : 'He plays'} ${h(sans[k])}.</b> ${w.t}`; c.move(mk(u)); const last = k === o.u.length - 1;
      out.push({ ply: o.ply, step: o.step, from, kind: o.kind, both: o.both, head: o.head, fen: c.fen(), last: u, ar: [arrow(u, mine ? 'move' : 'his'), ...w.ar], calc: { sans, k, start: o.ply + (o.after ? 1 : 0) }, cp: last ? o.e : null, t: [!k && o.t && `<b>The idea:</b> ${Teach.full(o.t, sans[0])}`, say, last && o.end, last && !o.quiet && gain(o.fen, c.fen())].filter(Boolean) }); });
    return out;
  }
  /* which tool now: 1 a move that hits a target (Burger, comes first), 0 checks and captures (CCT), 2 a plan, 3 take back. The answer comes from the lines of the lab, the steps on the board from study/walk.js */
  function tool(fen, m, prev) {
    const best = m.c[0], mv = new Chess(fen).move(mk(best.u[0])), two = m.c[1], gap = two && best.e != null && two.e != null ? Math.abs(best.e - two.e) : 300, back = !!prev && mv.captured && prev.slice(2, 4) === mv.to, hard = /[+#]/.test(mv.san) || (mv.captured && !back);
    return back ? 3 : (w => w >= 3 || (w >= 2 && gap >= 25))(Walk.power(fen, best.u[0]).n) ? 1 : hard && gap >= 50 ? 0 : 2;
  }
  const FILES = 'abcdefgh', men = c => c.board().flat().map((p, k) => p && { ...p, sq: FILES[k & 7] + (8 - (k >> 3)) }).filter(Boolean);
  function mates(fen) {                                       // mating patterns that the pieces near his king could give
    const me = L.hero, he = other(me), P = men(new Chess(fen)), up = me === 'w' ? 1 : -1, f = p => FILES.indexOf(p.sq[0]), ra = p => +p.sq[1], my = moves(fen, me), hk = P.find(p => p.type === 'k' && p.color === he), his = P.filter(p => p.type === 'p' && p.color === he), mine = P.filter(p => p.type === 'p' && p.color === me);
    const Z = [...FILES].flatMap((a, i) => (Math.abs(i - f(hk)) <= 1 ? [-1, 0, 1].map(d => a + (ra(hk) + d)).filter(q => /^.[1-8]$/.test(q)) : [])), look = new Set(my.filter(x => Z.includes(x.to) && !'pk'.includes(x.piece)).map(x => x.from)), air = [], home = me === 'w' ? '8' : '1', has = t => P.some(p => p.type === t && p.color === me);
    if (has('q') && look.size >= 2) { if (P.some(p => p.type === 'b' && p.color === me && Z.some(q => q !== hk.sq && Math.abs(FILES.indexOf(q[0]) - f(p)) === Math.abs(+q[1] - ra(p))))) air.push('queen guarded by the bishop'); if (P.some(p => p.type === 'n' && p.color === me && (my.some(x => x.from === p.sq && Z.includes(x.to)) || Math.max(Math.abs(f(p) - f(hk)), Math.abs(ra(p) - ra(hk))) <= 3))) air.push('queen guarded by the knight'); if (mine.some(p => Math.abs(f(p) - f(hk)) <= 1 && (ra(p) - 4.5) * up > 1)) air.push('queen guarded by the pawn'); }
    if ((has('q') || has('r')) && hk.sq[1] === home && Z.filter(q => q[1] !== home).every(q => P.some(p => p.sq === q && p.color === he)) && !P.some(p => p.color === he && p.type === 'r' && p.sq[1] === home)) air.push('mate on the back rank');
    if (look.size && has('r') && 'gh'.includes(hk.sq[0]) && !his.some(p => p.sq[0] === 'h')) air.push('mate on the h-file');
    return air;
  }
  const PAWNS = { 'a.move': 'right now', 'a.hit': 'wrong now' };
  /* every pawn move by itself: the four questions, then his answer on the board */
  function pawnSteps(fen, m, p, prev, later) {
    const q = pawns(fen, m.pp), bst = Math.max(...q.map(x => x.e * (L.hero === 'w' ? 1 : -1))), out = [{ ply: p, step: 5, kind: '5 Pawn moves', head: later ? 'For your eye: the pawn moves here' : 'Which pawn may go forward now?', fen, last: prev, ar: q.map((x, k) => arrow(x.u, x.good ? 'move' : 'hit', k + 1)), key: PAWNS, list: q.map(x => [x.s, x.good ? 'Right now. See why in the next steps.' : 'Wrong now. See why in the next steps.', x.good ? '✓' : '✗']),
      t: ['<b>A pawn can never go back.</b> So ask four questions before each pawn move: what does it do, what does it leave behind, is it safe there, and is my king still safe?'], cp: L.ev[p] }];
    q.forEach((x, k) => { const w = Walk.pawn(fen, x.u), v = m.pp[k], other6 = [...m.c.filter(y => y.u.length > 1), m.w].some(y => y && y.u[0] === x.u), u = other6 ? [] : ucis(v[0]);
      out.push({ ply: p, step: 5, kind: `5 Pawn move ${k + 1} of ${q.length}`, head: `${x.s}: ${x.good ? 'right now' : 'not now'}`, fen, last: prev, ar: [arrow(x.u, x.good ? 'move' : 'hit')], m: w.m, key: w.key, rows: [...w.rows, ...w.when, ['The idea', all(v[2], k)], ['So', x.good ? `<b>✓ Right.</b> Stockfish gives ${sign(x.e)} after it. Nothing is lost.` : `<b>✗ Wrong now.</b> ${all(v[3], k)} Stockfish gives ${sign(x.e)} after it.`]], t: [], cp: L.ev[p] });
      if (u.length > 1) out.push(...line({ ply: p, step: 5, kind: `5 Pawn move ${k + 1}: his answer`, head: `${x.s}, and then?`, fen, u: u.slice(0, 5), t: '', e: x.e, end: x.good ? 'So the pawn move holds.' : `<b>That is why it is wrong now.</b> ${all(v[3], k)} The same move can be right later, when this answer is gone.` })); });
    return out;
  }
  const pawns = (fen, v) => v.map(([l, e, t, bad], k) => { const u = ucis(l), good = !bad.length; return { u: u[0], s: new Chess(fen).move(mk(u[0])).san, e, good, t: `${all(t, k)}${good ? '' : ` <b>Not now:</b> ${all(bad, k)}`}` }; });
  /* the two methods of the Calc Lab (calc/calc.js). Adam is the routine of the course: one line to the end, then the next line.
     FHK: Threat, Tactics, Pawns, Plan, Calculate, Move: every candidate gets his best answer first, then the good ones one step deeper */
  const FHK = ['Threat', 'Tactics', 'Pawns', 'Plan', 'Calculate', 'Move'], fhk = () => S.way === 'fhk';
  const again = (fen, mine, first) => { const c = new Chess(fen), M = c.moves({ verbose: true }), k = M.filter(x => /[+#]/.test(x.san)).length, t = M.filter(x => x.captured).length; return mine ? (first ? '' : `Look again: you have ${k || 'no'} ${k === 1 ? 'check' : 'checks'} and ${t || 'no'} ${t === 1 ? 'capture' : 'captures'} now.`) : M.length === 1 ? 'His only move.' : `His best reply. ${c.in_check() ? 'He is in check: run, take or block.' : k || t ? `Look at his ${[k && `${k} ${k === 1 ? 'check' : 'checks'}`, t && `${t} ${t === 1 ? 'capture' : 'captures'}`].filter(Boolean).join(' and ')} first.` : 'He has no check and no capture, so he plays what his position needs.'}`; };
  function rounds(o, C) {                                     // the lines of all candidates, one round deeper at a time
    const sg = L.hero === 'w' ? 1 : -1, all = C.filter(x => x.u.length > 1).map(x => ({ x, f: line({ ...o, head: '', fen: o.fen, u: x.u, t: x.t, e: x.e, end: `<b>End of the line.</b> ${full(x.v)}` }) })), best = C[0].e, out = [];
    for (let n = 0, live = all; live.length && n < 3; n++) {
      const a = n * 2, z = n === 2 ? 99 : a + 2; live.forEach(({ x, f }, j) => out.push(...f.slice(a, z).map(y => ({ ...y, kind: `6 Move: round ${n + 1}, ${n ? 'deeper' : 'his best answer'}`, head: `Round ${n + 1}: ${x.s}` }))));
      const next = live.filter(({ x, f }) => f.length > z && (x === C[0] || x.e == null || best == null || (best - x.e) * sg < 60)), off = live.filter(y => !next.includes(y) && y.f.length > z); if (off.length && out.length) out[out.length - 1].t.push(`<b>Stop here with ${off.map(y => h(y.x.s)).join(' and ')}:</b> clearly weaker. Go deeper only with the others.`); live = next;
    }
    return out;
  }
  const OF = { mid: [1, 2, 3, 4, 4, 6], end: [1, 4, 3, 4, 4, 6] };
  function asFHK() {                                          // the same pictures in the order and with the names of FHK
    const out = []; for (let a = 0; a < F.length;) { let z = a; while (z < F.length && F[z].ply === F[a].ply) z++; const g = F.slice(a, z), kind = (L.moves[g[0].ply] || {}).seven, from = g.findIndex(f => f.step); a = z; if (!kind) { out.push(...g); continue; }
      const to = g.map(f => { if (!f.step || f.step > 6 || f.played) return f; const k = f.kind, tail = k.replace(/^\d ?(Guard|Strike|Read|Aim|Improve|Move|Tactics|Count|Passers|King|Pieces|Pawn moves?)?[:,]? */, ''); let n = OF[kind][f.step - 1]; if (/Tactics, yours/.test(k)) n = 2; if (/^3 Read|Pawn move|pawn or piece/.test(k)) n = 3; if (f.step === 6 && !/judge/.test(k)) n = 5; const t2 = tail.replace(/^(his|yours)(: )?/, '').replace(/^(\d): his/, 'pawn move $1, his').replace(/^\d of \d$/, x => (n === 3 ? `pawn move ${x}` : x)); return { ...f, step: n, kind: `${n} ${FHK[n - 1]}${t2 ? `: ${t2}` : ''}` }; });
      const stay = from < 0 ? to.length : from, body = to.slice(stay), cut = body.findIndex(f => f.played), head = cut < 0 ? body : body.slice(0, cut); out.push(...to.slice(0, stay), ...head.map((f, i) => [f, i]).sort((x, y) => x[0].step - y[0].step || x[1] - y[1]).map(x => x[0]), ...(cut < 0 ? [] : body.slice(cut))); }
    F = out;
  }
  /* where the student has learned each step: [what the name of the step looks like, page, name of the lesson]. Checked by tools/study/gamelab/taught.mjs */
  const C = (id, t) => [`learn/${id}`, t], TAUGHT = [[/Burger/, 'learn/burger', 'Burger Technique'], [/CCT, checks/, ...C('M80', 'Checks: the First List')], [/CCT, captures/, ...C('M81', 'Captures: the Second List')], [/CCT, threats/, ...C('M82', 'Threats and Quiet Moves')], [/CCT|^2 Strike|^2 Tactics/, ...C('M154', 'Step 2, Strike')],
    [/his answer|[Pp]awn move|pawn or piece/, ...C('M112', 'Pushing Pawns: the Power and the Price')], [/^3 Passers|^3 Pawns/, ...C('M116', 'Passed Pawns: Push Them')], [/^5 Calculate|^His|^He plays/, ...C('M86', 'Their Best Reply')], [/^1 (Guard|Threat|Tactics, his)/, ...C('M153', 'Step 1, Guard')], [/^3 Read/, ...C('M155', 'Step 3, Read')], [/^4 (Aim|Strategy|Plan)|^Plan/, ...C('M156', 'Step 4, Aim')], [/^5 Improve/, ...C('M157', 'Step 5, Improve')],
    [/^2 Count/, ...C('M184', 'The Routine for Every Endgame Move')], [/^4 King/, ...C('M162', 'The Endgame and the Active King')], [/^5 Pieces/, ...C('M184', 'The Routine for Every Endgame Move')], [/list$/i, ...C('M77', 'The Master Method')], [/play it out|tempting|^Calculation|^How it goes/i, ...C('M85', 'See the Whole Line')], [/judge/i, ...C('M87', 'Evaluate at the End of the Line')], [/^6 Move|^Played|^Take home/, ...C('M158', 'Step 6, Move')]];
  const lesson = f => { const x = TAUGHT.find(y => y[0].test(f.kind)); return x ? [x[1], x[2]] : null; };
  /* nothing twice: a general rule is said when it comes for the first time in the game (a sentence with a square in it is not a rule, it stays). After that a picture shows only what is new on this board */
  function once() {
    const said = new Set(), key = x => x.replace(/<[^>]+>/g, '').trim(); let was = '', ply = -1;
    F = F.filter(f => { if (f.rule1 && said.has(f.rule1)) return false; if (f.rule1) said.add(f.rule1); if (f.calc) { const l = `${f.ply} ${f.calc.k} ${f.calc.sans.join(' ')}`; if (said.has(l)) return false; said.add(l); } return true; });
    F.forEach(f => {
      const keep = x => { const k = key(x); if ((f.facts || []).includes(x) || k.length < 45 || /^(You play|He plays|His best|Look again|The idea|End of the line|The point|On this board)/.test(k)) return true; if (/\b[a-h][1-8]\b/.test(k) && !/“/.test(k)) return true; if (said.has(k)) return false; said.add(k); return true; };
      const t0 = f.t || [], r0 = f.rows; f.t = t0.filter(keep); if (f.rows) f.rows = f.rows.filter(r => !r[2] || keep(r[1])); if (!f.t.length && !(f.rows || []).length && !(f.list || []).length) { f.t = t0; f.rows = r0; }   /* a picture never stays without words */ if (f.both) { if (said.has(`both ${f.both}`)) f.both = ''; else said.add(`both ${f.both}`); }
      const l = lesson(f); if (l && (l[0] !== was || f.ply !== ply)) f.learn = l; if (l) was = l[0]; ply = f.ply;
    });
  }
  /* one click, one move: when a new line starts on another position than the one on the board, first show that position */
  function back() {
    const same = (a, b) => a.split(' ')[0] === b.split(' ')[0], out = [];
    F.forEach((f, n) => { const w = F[n - 1];
      if (w && f.from && !same(w.fen, f.from)) { const c = f.calc, s = c ? c.sans[c.k] : f.head.split(' ').pop();
        out.push({ key: { 'a.line': 'the move you look at next' }, ply: f.ply, step: f.played ? 0 : f.step, kind: f.played ? 'Back to the game' : f.kind, head: f.played ? 'The position of the game again' : f.head, fen: f.from, ar: c ? [[f.last.slice(0, 2), f.last.slice(2, 4), 'line']] : [], m: [], cp: null,
          t: [f.played ? 'The calculation is over. Everything goes back.' : c.k ? `<b>Go on from here.</b> These moves are already in your head: ${c.sans.slice(0, c.k).map(h).join(' ')}. The next move is ${h(s)}.` : `<b>Everything goes back.</b> This is the position before the line. Now look at <b>${h(s)}</b>.`] }); }
      out.push(f); });
    F = out;
  }
  function build() { build0(); F.forEach(f => { if (f.calc || (f.kind === 'Plan' && !f.step)) f.show = true; }); { const t = /^t/.test(id) && L.chapters[0] ? L.chapters[0].t : null, ru = t && t.find(x => /^(<b>)?Rule/.test(x)); Teach.add(F, L.hero, ru ? { rule: { goal: t.filter(x => x !== ru), short: ru.replace(/<[^>]+>/g, '').replace(/^Rule:? */, '') } } : {}); } if (fhk()) asFHK(); once(); back(); }
  function build0() {
    const mem = {};                                          // Read and Aim stay fixed from move to move (Walk.routine)
    const c = L.fen ? new Chess(L.fen) : new Chess(); F = []; L.fens = [c.fen()]; L.sans = [];
    const chapter = p => L.chapters.filter(x => x.at === p).forEach(x => F.push({ ply: p, kind: 'Plan', head: x.h, fen: c.fen(), last: L.ucis[p - 1], m: x.m, ar: x.ar, key: { 'm.hit': 'a point to attack or to stop', 'm.ok': 'a strong point or a good square', 'm.own': 'a weak point, or a piece with little to do', 'a.line': 'a good way for a piece', 'a.move': 'a good way for a piece' }, t: x.t.map(y => (y === 'Even.' ? 'Even. When the pieces are gone, nobody is better. So trade a piece only when his piece is better than yours.' : y)), cp: L.ev[p] }));
    L.ucis = [];
    L.moves.forEach((m, p) => {
      chapter(p);
      const fen = c.fen(), mine = c.turn() === L.hero, prev = L.ucis[p - 1];
      if (m.c) {
        if (L.op) { const q = m.c.findIndex(x => x.s === L.names[p]); if (q > 0) m.c.unshift(...m.c.splice(q, 1)); }   /* the move of the opening leads the steps, not the first choice of Stockfish */
        const ph = L.chapters.filter(x => x.at <= p && x.f).pop(), chk = c.in_check(), op = L.op || !ph || ph.f === 'Opening', deep = !chk, ask = { ply: p, step: 6, kind: '6 Move', head: `${num(p)} You are to move`, fen, last: prev, ask: true, t: [`<b>The point of this position:</b> ${m.see}`], cp: L.ev[p] }; let k = 0;
        /* the six steps of the course on every move: in the opening, the middlegame and the endgame. Burger as in the Burger Lab, CCT as in the Calculation Lab (study/walk.js) */
        const end = !op && ph.f === 'Endgame', put = l => F.push(...l.map(x => ({ ply: p, fen, last: prev, t: [], cp: x.calc ? null : L.ev[p], ...x }))), put0 = l => put(l.map(x => (end ? { ...x, step: x.step === 5 ? 5 : 1, kind: x.step === 5 ? x.kind.replace('Improve', 'Pieces') : x.kind.replace(/^\d (Guard|Strike)/, (_, n) => `1 Tactics, ${n === 'Guard' ? 'his' : 'yours'}`) } : x))); m.seven = end ? 'end' : 'mid';
        if (chk) { put0(Walk.inCheck(fen, L.hero)); put(Walk.brief(fen, L.hero, { why: 'check', end, op, mem })); F.push(ask); } else {
          k = tool(fen, m, prev); const w = prev ? does(L.fens[p - 1], prev, null, false, /x/.test(L.names[p - 2] || '') && L.ucis[p - 2]).t : '', skip = [...m.c.filter(x => x.u.length > 1), m.w].filter(Boolean).map(x => x.u[0]);
          const good = m.c.filter(x => x.e == null || (m.c[0].e - x.e) * (L.hero === 'w' ? 1 : -1) < 35).map(x => x.u[0].slice(0, 4)); put0(Walk.safety(fen, L.hero, { what: w })); put0(Walk.burger(fen, L.hero, { k, mem, best: m.c[0].u[0], hand: op && k !== 1 })); put0(Walk.cct(fen, L.hero, k === 0 || k === 2 ? { k, play: !op || k === 0, skip, good, best: m.c[0].u[0], ply: p } : { k, good, best: m.c[0].u[0], look: k === 1 ? 'Burger has already found the move.' : 'You take back first.' }));
          if (k === 2) put(op ? Walk.start(fen, L.hero, {}) : Walk.routine(fen, L.hero, { end, mem, ply: p, air: end ? [] : mates(fen), good })); else put(Walk.brief(fen, L.hero, { why: { 0: 'cct', 1: 'burger', 3: 'back' }[k], end, op, mem, good }));
          put0(Walk.choose(fen, L.hero, k, good));
          if (!end) put(Walk.masters(fen, L.hero, { mem, wait: k !== 2, no: [...(m.pp ? pawns(fen, m.pp).filter(x => !x.good).map(x => x.u) : []), ...(m.w ? [m.w.u[0]] : [])] }));   /* the numbers of the pawn structure: after Read and Aim, before the move is chosen */
          if (m.pp && k === 2) F.push(...pawnSteps(fen, m, p, prev)); F.push(ask);
        }
        /* an opening lab teaches ONE opening: its own move comes first. Another good move is another opening, so it is named but never played on the board; only a move that is clearly worse is played out, to see why */
        const bk = L.op && m.c[0].s === L.names[p] ? 0 : -1, C = m.c, sgn = L.hero === 'w' ? 1 : -1, other = bk < 0 ? [] : C.slice(1).filter(x => x.e == null || C[0].e == null || (C[0].e - x.e) * sgn < 60), run = C.filter(x => !other.includes(x));
        if (bk >= 0) { const nm = L.names[p], pw = /^[a-h]/.test(nm), book = { s: nm, name: L.deep ? L.title.split(':')[0] : L.title.replace(/: Main line$/, ''), n: p >> 1, first: p < 2, pawn: pw, hint: pw ? 'a pawn move' : /^O-O/.test(nm) ? 'castling' : (t => (/x/.test(nm) ? `a capture with the ${t}` : `a ${t} move`))({ N: 'knight', B: 'bishop', R: 'rook', Q: 'queen', K: 'king' }[nm[0]]), why: C[0].t, other: other.map(x => x.s), worse: C.slice(1).filter(x => !other.includes(x)).map(x => x.s) }; F.forEach(f => { if (f.ply === p && !f.played) f.book = book; }); m.book = book; }
        const st = () => 6, say = x => `6 Move: ${x[0].toLowerCase()}${x.slice(1)}`;
        F.push({ book: m.book, ply: p, step: st(2), kind: say('List'), both: 'List two or three moves', head: 'Which moves come into question?', fen, last: prev, ar: C.map((x, k) => arrow(x.u[0], 'line', k + 1)), key: { 'a.line': 'the moves of the list, with their numbers' }, list: C.map(x => [x.s, x.t, sort(fen, x.u[0])]), t: ['Take the moves that hit a target first, then checks and captures, then quiet moves.'], cp: L.ev[p] });
        if (fhk()) F.push(...rounds({ ply: p, step: 6, kind: '6 Move', fen }, run)); else
        run.forEach((x, k) => { if (x.u.length > 1) F.push(...line({ ply: p, step: st(3), kind: say('Play it out'), both: 'His best reply', head: bk < 0 ? `Candidate ${k + 1} of ${C.length}: ${x.s}` : k ? `Why not ${x.s}?` : `The move of this opening: ${x.s}`, fen, u: x.u, t: x.t, e: x.e, end: `<b>End of the line.</b> ${full(x.v)}` })); });
        if (m.w) F.push(...line({ ply: p, step: st(3), kind: say('Tempting, but wrong'), head: `Why not ${m.w.s}?`, fen, u: m.w.u, t: m.w.t, e: m.w.e, end: `<b>The point:</b> ${m.w.v}` }));
        const pick = C.findIndex(x => x.s === L.names[p]);
        F.push({ book: m.book, ply: p, step: st(4), kind: say('Judge'), head: `Compare, then play ${L.names[p]}`, fen, last: prev, ar: C.map((x, k) => arrow(x.u[0], k === pick ? 'move' : 'his', k + 1)), key: { 'a.move': 'the move to play', 'a.his': 'the other moves of the list' }, list: C.map(x => [x.s, x.u.length > 1 ? full(x.v) : x.t, x.e == null ? '' : sign(x.e)]), pick, ev: C.map(x => x.e), reason: m.d, both: 'Safety check', t: [fhk() ? '<b>Say the reason in one sentence, then move.</b>' : '<b>Judge each line in one word:</b> winning, better, equal, worse or losing.', '<b>Safety check before you touch the piece:</b> can he give a check, can he take something, which of your pieces is left unprotected?'], after: `<b>Why ${h(L.names[p])}:</b> ${m.d}${deep ? `</p><p><b>Pawn or piece?</b> ${/^[a-h]/.test(L.names[p]) ? 'Here it was the turn of a pawn.' : 'Here a piece was first, the pawns could wait.'}` : ''}`, cp: L.ev[p] });
        if (m.pp && deep && k !== 2) F.push(...pawnSteps(fen, m, p, prev, true).map(f => (fhk() ? f : { ...f, kind: f.kind.replace('5 Pawn', 'Extra: pawn') })));
      }
      const mv = c.move(L.names[p]), u = mv.from + mv.to + (mv.promotion || ''); L.ucis.push(u); L.fens.push(c.fen());
      const fell = cost(L.ev[p], L.ev[p + 1], !(p % 2));
      F.push({ ply: p, step: mine ? 6 : 0, from: fen, played: true, kind: mine ? 'Played' : 'His move', head: `${num(p)} ${mv.san}`, fen: c.fen(), last: u, m: m.m, ar: m.ar, cp: L.ev[p + 1],
        t: [], rows: [['Purpose', m.p], m.a && [mine ? 'Attacks and guards' : 'What it does', m.a], m.g && [mine ? 'Your plan' : 'His plan', m.g], mine && !c.game_over() && ['Safety check: his answers', safe(c.fen())], m.x && [mine ? 'What was missed' : 'His mistake', m.x],
          ['Stockfish', `${sign(L.ev[p])} before, ${sign(L.ev[p + 1])} after${fell ? `: ${fell}` : ''}`]].filter(Boolean), rule: m.r });
      (m.b || []).forEach((x, k) => F.push(...line({ ply: p, step: 7, after: true, kind: x.gift ? 'His mistake' : 'He plays something else', head: `What if he plays ${x.s}?`, fen: c.fen(), u: x.u, t: `${x.pc ? `${x.pc}% of club players choose this. ` : ''}${x.gift ? `It is a mistake, and ${h(x.a)} uses it.` : `Your answer is ${h(x.a)}.`}`, e: x.e, end: `<b>Why ${h(x.a)}:</b> ${h(x.v)}` })));
      if (m.t) F.push(...line({ ply: p, quiet: true, after: !m.t.back, kind: 'Calculation', head: m.t.h, fen: m.t.fen, u: m.t.u, e: m.t.e, end: m.t.n }));
    });
    chapter(L.moves.length);
    if (L.pp && L.pp[1].length) {
      const x = new Chess(c.fen()); let was = ''; if (L.pp[0]) { const m = x.move(mk(L.go.u[0])); was = m ? m.san : ''; }
      const rows = pawns(x.fen(), L.pp[1]);
      F.push({ ply: L.moves.length, kind: 'Pawn moves', head: `${was ? `After ${was}: which` : 'Which'} pawn may go forward now?`, fen: x.fen(), last: was ? L.go.u[0] : L.ucis[L.ucis.length - 1], ar: rows.map((q, k) => arrow(q.u, q.good ? 'move' : 'hit', k + 1)), key: PAWNS, list: rows.map(q => [q.s, q.t, `${q.good ? '✓' : '✗'} ${sign(q.e)}`]),
        t: ['A pawn cannot go back, so check every pawn move twice.'], cp: L.ev[L.moves.length] });
    }
    if (L.go && L.go.u.length) { const n = L.moves.length; F.push(...line({ ply: n, kind: 'How it goes on', head: 'Both sides play on with good moves', fen: c.fen(), u: L.go.u, e: L.go.e, t: 'Look for the plans you have just read.', end: 'This is one good way, not the only one. Now you have a middlegame that you understand.' })); }
    if (L.gm && L.gm.length) F.push({ ply: L.moves.length, kind: 'Take home', head: 'See it in a real game', fen: c.fen(), last: L.ucis[L.ucis.length - 1], t: ['Grandmasters have played this position. Open a game in the Game Lab and look how the plan works.'], gm: L.gm, cp: L.ev[L.moves.length] });
  }
  const full = v => { const t = v[0].toUpperCase() + v.slice(1); return /[.!]$/.test(t) ? t : t + '.'; };

  /* ---------- page ---------- */
  function overlay(ar = [], m = [], flip) {
    const xy = q => { const f = q.charCodeAt(0) - 97, r = +q[1]; return flip ? [7.5 - f, r - .5] : [f + .5, 8.5 - r]; };
    const used = [];
    return `<svg class="lbov" viewBox="0 0 8 8" aria-hidden="true">${m.map(([q, k]) => { const [x, y] = xy(q); return `<rect x="${x - .46}" y="${y - .46}" width=".92" height=".92" rx=".12" fill="${COL[k]}" fill-opacity=".16" stroke="${COL[k]}" stroke-width=".08"/>`; }).join('')}${numbersOnTop(ar.map(([a, b, k, n]) => {
      const [x1, y1] = xy(a), [x2, y2] = xy(b), t = Math.atan2(y2 - y1, x2 - x1), p = d => `${x2 - .42 * Math.cos(t + d)},${y2 - .42 * Math.sin(t + d)}`, long = Math.hypot(x2 - x1, y2 - y1), at = d => [x2 - d * Math.cos(t), y2 - d * Math.sin(t)], [mx, my] = [.64, 1.12, 1.6].filter(d => d < long).map(at).find(z => used.every(u => Math.hypot(u[0] - z[0], u[1] - z[1]) > .44)) || at(.64); if (n) used.push([mx, my]);   // the number always sits right behind the head; only when two arrows share a line it moves one step back
      return `<g opacity=".86"><line x1="${x1}" y1="${y1}" x2="${x2 - .25 * Math.cos(t)}" y2="${y2 - .25 * Math.sin(t)}" stroke="${COL[k]}" stroke-width=".12" stroke-linecap="round"/><polygon points="${x2},${y2} ${p(.5)} ${p(-.5)}" fill="${COL[k]}"/>${n ? `<circle cx="${mx}" cy="${my}" r=".22" fill="${COL[k]}" stroke="#fff" stroke-width=".04"/><text x="${mx}" y="${my + .1}" font-size=".28" font-weight="700" text-anchor="middle" fill="#fff">${n}</text>` : ''}</g>`; }).join(''))}</svg>`;
  }
  /* The text of a step. A short one is shown whole. Of a long one the first two paragraphs are shown, the rest opens with one tap and then stays open for every step. */
  const MORE = 'chesscourse.labmore', plain = x => String(x).replace(/<[^>]+>/g, '');
  let more = false; try { more = localStorage.getItem(MORE) === '1'; } catch (e) { /* closed */ }
  const legend = f => { const l = Walk.legend(f); return l.length ? `<ul class="lbkeys" aria-label="What the colours mean">${l.map(x => `<li><i class="${x.arrow ? 'ar' : ''}" style="--c:${COL[x.c]}"></i><span><b>${x.tone[0].toUpperCase()}${x.tone.slice(1)}${x.arrow ? ' arrow' : ''}:</b> ${x.t}</span></li>`).join('')}</ul>` : ''; };
  /* a step that is explained (study/teach.js): the explanation first, everything that was counted stays one tap away */
  const asList = f => (f.list && f.list.length ? `<div class="lbl">${f.list.map(([s, t, g], k) => `<div class="${f.pick === k ? 'on' : ''}"><b>${k + 1}. ${h(s)}</b>${g ? `<em>${g}</em>` : ''}<small>${t}</small></div>`).join('')}</div>` : ''), chips = f => (f.list && f.list.length ? (f.say ? `<div class="lbchips">${f.list.map(([s, , g], k) => `<span class="${f.pick === k ? 'on' : ''}"><i>${k + 1}</i>${h(s)}${g && f.pick != null ? ` <em>${g}</em>` : ''}</span>`).join('')}</div>` : asList(f)) : '');
  function words2(f) {
    if (f.say) { const rest = `${(f.t || []).map(t => `<p>${t}</p>`).join('')}${f.rows && f.rows.length ? `<dl class="lbt">${f.rows.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>` : ''}${asList(f)}`; return Teach.html(f.say) + (rest ? `<details class="lbmore" ${more ? 'open' : ''}><summary><b>Details</b><small>the counting and the numbers</small></summary>${rest}</details>` : ''); }
    const P = f.t.map(t => `<p>${t}</p>`), rows = f.rows && f.rows.length ? `<dl class="lbt">${f.rows.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>` : '';
    if (f.show || plain(f.t.join('') + (f.rows || []).flat().join('')).length < 320) return P.join('') + rows;
    let k = 1; while (k < 2 && k < P.length && plain(P.slice(0, k + 1).join('')).length < 260) k++; if (!P.length || (k >= P.length && !rows)) return P.join('') + rows;
    const what = (f.rows || []).map(r => plain(r[0]).replace(/^\d+\. /, '')).join(' · ');
    return `${P.slice(0, k).join('')}<details class="lbmore" ${more ? 'open' : ''}><summary><b>Details</b>${what ? `<small>${what}</small>` : ''}</summary>${P.slice(k).join('')}${rows}</details>`;
  }
  document.addEventListener('toggle', e => { if (!e.target.matches || !e.target.matches('.lbmore') || e.target.open === more) return; more = e.target.open; try { localStorage.setItem(MORE, more ? '1' : ''); } catch (x) { /* this visit only */ } }, true);
  /* the board stays under the bar of the app (study.css), and a new step starts at its first line */
  function pin() { const t = document.querySelector('.top'), b = t && t.getBoundingClientRect(); document.documentElement.style.setProperty('--labtop', `${b && b.width > innerWidth / 2 ? Math.round(b.height) : 0}px`); }
  window.addEventListener('resize', pin); window.addEventListener('scroll', pin, { passive: true });
  const up = () => { if (scrollY > 0) scrollTo(0, 0); };
  const asks = f => f.ask && S.me && !auto && !said;
  function panel(f) {
    const calc = f.calc && `<p class="lbln">${f.calc.sans.map((s, k) => { const p = f.calc.start + k; return `${k === 0 || p % 2 === 0 ? num(p) : ''}<b class="${k === f.calc.k ? 'on' : ''}">${h(s)}</b>`; }).join(' ')}</p>`;
    const ph = L.chapters.filter(x => x.at <= f.ply && x.f).pop();
    const M = L.moves[f.ply] || {}, nm = (fhk() ? FHK : Walk.ROUTINE[M.seven || 'mid']).concat(M.b ? ['What if?'] : []), have = new Set(F.filter(x => x.ply === f.ply).map(x => x.step));
    const steps = f.step ? `<div class="lbst${nm.length > 6 ? ' eight' : nm.length > 5 ? ' six' : ''}" role="group" aria-label="Steps of this move">${nm.map((t, k) => `<button data-lab="step" data-k="${k + 1}" ${have.has(k + 1) ? '' : 'hidden'} class="${f.step === k + 1 ? 'on' : f.step > k + 1 && have.has(k + 1) ? 'done' : ''}" ${f.step === k + 1 ? 'aria-current="step"' : ''}><i>${k + 1}</i>${t}</button>`).join('')}</div>` : '';
    /* Burger and CCT have a button of their own: both live in step 2 (in the endgame in step 1) */
    const now = F.filter(x => x.ply === f.ply), tools = f.step && now.some(x => x.ask) ? `<div class="lbtools" role="group" aria-label="Tools of this move">${[['🍔 Burger', /Burger/], ['⚡ CCT', /CCT/], ['🧮 Calculate', /play it out|^5 Calculate/i]].map(([t, re]) => { const n = F.findIndex(x => x.ply === f.ply && x.step && !x.played && re.test(x.kind)); return n < 0 ? '' : `<button data-lab="jump" data-n="${n}" class="${re.test(f.kind) ? 'on' : ''}" ${re.test(f.kind) ? 'aria-current="step"' : ''}>${t}</button>`; }).join('')}</div>` : '';
    return `<div class="lbh"><span class="lbk">${f.kind}</span><span>${ph ? `${ph.f} · ` : ''}${Math.round(100 * i / (F.length - 1))}%</span></div>${steps}${tools}<h3>${f.head}</h3>${f.learn ? `<a class="lblearn" href="#${f.learn[0]}">📘 Lesson: ${f.learn[1]}</a>` : ''}${f.both ? `<p class="lbboth">🔗 ${f.both}: the same step in Burger and in calculation</p>` : ''}${calc || ''}${words2(f)}
      ${chips(f)}${f.gm ? f.gm.map(([n, t, y]) => `<button class="stbtn" data-go="study/lab/${n}">🧪 ${h(t)}, ${y}</button>`).join('') : ''}${f.after && !f.say ? `<p>${f.after}</p>` : ''}${f.go ? `<p class="lbrule lbgo">${f.go}</p>` : ''}${f.pick != null ? '<p class="lbkey">The numbers are Stockfish after each line (plus: White is better).</p>' : ''}
      ${f.calc && f.cp != null ? `<p><b>Stockfish:</b> ${Math.abs(f.cp) >= 9000 ? words(f.cp) : `${f.cp > 0 ? '+' : f.cp < 0 ? '−' : ''}${(Math.abs(f.cp) / 100).toFixed(1)}`} <span class="lbkey">(plus: White is better)</span></p>` : ''}${f.rule ? `<p class="lbrule"><b>Rule for your games:</b> ${f.rule}</p>` : ''}
      ${asks(f) ? '<p><b>What would you play?</b> Make your move on the board, or look at the candidates.</p>' : ''}${f.ask && said ? `<p class="lbrule" role="status">${said}</p>` : ''}
      ${legend(f)}`;
  }
  function html() {
    const f = F[i], flip = L.hero === 'b', live = asks(f), done = S.ok[id] || [], miss = S.no[id] || [], n = new Set(done.concat(miss)).size;
    const b = (v, t, x = '') => `<button class="btn ghost" data-lab="${v}" ${x}>${t}</button>`;
    return `<div class="stack an"><div class="phead"><button class="btn ghost" data-go="${topic ? `study/lab/${window.MidLab ? MidLab.home(topic) : 'mid'}/${topic}${window.AllGames ? AllGames.back(topic) : ''}` : L.home ? L.home : L.deep ? `learn/repertoire/${L.op}/deep` : L.op ? `study/lab/open/${L.op}` : window.labFrom === `study/lab/${id}` ? 'study/games' : `study/game/${id}`}" aria-label="Back">←</button><h2>🧪 ${h(L.title)}</h2></div>
      <div class="anleft"><div>${boardHTML(f.fen, { above: window.EvalStrip ? EvalStrip.bar('lab' + id, f.cp) : '', inside: overlay(f.ar, f.m, flip), flip, noswitch: true, tap: live, sel: live ? sel : null, from: f.last && f.last.slice(0, 2), to: f.last && f.last.slice(2, 4), label: f.calc ? 'Calculation, not played' : '' })}</div>
        <div class="annav lbnav">${b('pm', '⏮', `aria-label="Previous move" ${i ? '' : 'disabled'}`)}${b('back', '◀', `aria-label="Back" ${i ? '' : 'disabled'}`)}<button class="btn main" data-lab="next" ${i < F.length - 1 ? '' : 'disabled'}>${live ? 'Show me ▶' : 'Next ▶'}</button>${b('nm', '⏭', `aria-label="Next move" ${i < F.length - 1 ? '' : 'disabled'}`)}</div></div>
      <div class="anright"><section class="card lbp" aria-live="polite">${panel(f)}</section>
        <section class="card"><div class="stchips"><button data-lab="auto" class="${auto ? 'on' : ''}">${auto ? '⏸ Stop' : '▶ Auto play'}</button><button data-lab="me" class="${S.me ? 'on' : ''}">🎯 I choose first: ${S.me ? 'on' : 'off'}</button></div><p class="muted">Method, the same two as in the Calc Lab:</p><div class="stchips" role="group" aria-label="Method">${[['', 'Adam: the course routine'], ['fhk', 'FHK']].map(([v, t]) => `<button data-lab="way" data-v="${v}" class="${(S.way || '') === v ? 'on' : ''}" aria-pressed="${(S.way || '') === v}">${t}</button>`).join('')}</div><p class="muted">${fhk() ? 'FHK: every move gets his best answer first. Then only the good ones go deeper, one round at a time.' : 'Adam: one move at a time. Calculate it to a quiet position, then take the next one.'}</p>${n ? `<p class="muted">You found ${L.op ? 'the move' : 'his move'} ${done.length} of ${n} times.</p>` : ''}
        <div class="stmoves">${L.names.map((s, p) => `${p % 2 ? '' : `<i>${p / 2 + 1}.</i>`}<button data-lab="ply" data-p="${p}" class="${f.ply === p ? 'on' : ''}">${h(s)}</button>`).join('')}</div>
        <small class="muted">${L.note}</small></section></div></div>`;
  }
  function paint() {
    if (!on() || !main || !L) return;
    pin(); main.innerHTML = html(); const cur = main.querySelector('.stmoves .on'); if (cur) cur.parentNode.scrollTop = cur.offsetTop - cur.parentNode.offsetTop - 30;
    clearTimeout(timer);
    if (auto) { const f = F[i], n = [f.head, ...(f.say ? [f.say.see, ...f.say.here, ...f.say.so] : f.t), f.rule || '', f.after || '', ...(f.list || []).flat(), ...(f.rows || []).flat()].join(' ').replace(/<[^>]+>/g, '').length, was = i;
      timer = setTimeout(() => { if (!auto || i !== was || !on()) return; if (i < F.length - 1) go2(i + 1); else { auto = false; paint(); } }, Math.min(18000, 1800 + n * 50)); }
  }
  function go2(k) { i = Math.max(0, Math.min(F.length - 1, k)); sel = null; said = null; S.at[id] = i; save(); paint(); up(); }
  const first = p => { const k = F.findIndex(f => f.ply === p); return k < 0 ? F.length - 1 : k; };
  async function mine(from, to) {                             // the player's own choice, compared with the game
    const f = F[i], p = f.ply, m = L.moves[p], c = new Chess(f.fen), mv = c.move({ from, to, promotion: 'q' }); if (!mv) return false;
    const good = mv.san === L.names[p], x = m.c.find(y => y.s === mv.san), key = good ? 'ok' : 'no', other = good ? 'no' : 'ok'; sel = null;
    if (!(S.ok[id] || []).concat(S.no[id] || []).includes(p)) S[key][id] = (S[key][id] || []).concat(p); save();
    if (good) said = `<b>${h(mv.san)}: ${L.op ? 'right, the move of this opening' : 'his move too'}.</b> Now see if your reasons were the same.`;
    else if (x) said = `<b>${h(mv.san)}</b> is one of the candidates. ${x.t} ${L.op ? 'This opening plays another move.' : 'He played something else.'} Go on and compare the calculations.`;
    else {
      said = `<b>${h(mv.san)}</b>: Stockfish is looking…`; paint(); const at = i;
      let t; try { const v = await Study.value(c.fen()), lost = (L.ev[p] - v) * (L.hero === 'w' ? 1 : -1); t = `${words(v)} after it; before it: ${words(L.ev[p])}. ${lost < 40 ? 'A good move as well.' : lost < 120 ? 'It gives away a part of the advantage.' : 'It is a mistake. Look for his best answer.'}`; } catch (e) { t = 'It is not one of the main candidates.'; }
      if (i !== at) return true; said = `<b>${h(mv.san)}</b>: ${t} Go on and compare it with the candidates.`;
    }
    paint(); return true;
  }
  /* ---------- the games explained by tools/study/gamelab: numbers of sentences become text ---------- */
  const PC = { P: 'pawn', N: 'knight', B: 'bishop', R: 'rook', Q: 'queen', K: 'king' }, S64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', KIND = { h: 'hit', g: 'guard', l: 'line', m: 'move', x: 'his', o: 'own', k: 'ok' };
  let T = null, say2 = () => ''; const packs = {}, all = (v, k) => say2(v, k);
  const and = a => (a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1] : a[0]);
  const one = s => (/^[PNBRQK]@/.test(s) ? `${PC[s[0]]} on ${s.slice(2)}` : PC[s] || h(s));
  const sqs = s => { const i = S64.indexOf(s); return 'abcdefgh'[i & 7] + ((i >> 3) + 1); };
  const ucis = s => (s.match(/[\w-]{2}[!#$%]?/g) || []).map(x => sqs(x[0]) + sqs(x[1]) + ({ '!': 'q', '#': 'r', $: 'b', '%': 'n' }[x[2]] || ''));
  function unpack(j, g) {
    const hero = j.h, other = hero === 'w' ? 'Black' : 'White', n3 = s => (s || '').match(/.{3}/g) || [], n5 = s => (s || '').match(/.{5}/g) || [];
    const word = (a, i) => {
      if (typeof a === 'number') return T.t[a];
      if (Array.isArray(a)) { if (a.length > 1 && a.every(x => typeof x === 'number')) return and(a.map(x => T.t[x])); if (typeof a[0] === 'number') return say(a, i); const l = a.map(x => say(x, i)); return l.every(x => !/[.!?]$/.test(x)) ? and(l) : l.join(' '); }
      if (a[0] === '#') { const k = /[12]/.test(a[1]) ? +a[1] : 0; return (T.plans[a.slice(k ? 2 : 1)] || T.plans[''])[k]; }
      if (a.includes('>')) { const l = a.split('>').map(h); return l.every(x => /^[a-h][1-8]$/.test(x)) ? l.join('–') : l.join(', '); }
      return and(a.split('|').map(one));
    };
    const say = (s, i) => { let t = T.t[s[0]]; if (Array.isArray(t)) t = t[i % t.length]; return t.replace(/\{(\d)\}/g, (x, k) => word(s[+k + 1] == null ? '' : s[+k + 1], i)).replace(/\{O\}/g, other); };
    const all = (v, i) => (v ? v.map((x, k) => say(x, i + k)).join(' ') : ''), marks = s => n3(s).map(x => [x.slice(0, 2), KIND[x[2]]]), ars = s => n5(s).map(x => [x.slice(0, 2), x.slice(2, 4), KIND[x[4]]]);
    const line = s => s.replace('as the game shows it', 'as the line shows it').replace('In the game this comes next', 'These moves come next'); say2 = (v, k) => all(v, k); const c = g.fen ? new Chess(g.fen) : new Chess(), moves = g.sans.map((san, p) => {
      const i = p >> 1, fen = c.fen(), m = { p: all(j.p[p], i), a: all(j.a[p], i), g: all(j.g[p], i), x: all(j.x[p], i), m: marks(j.m[p]), ar: ars(j.ar[p]) };
      if (j.r[p]) m.r = say([j.r[p]], i);
      if (j.cl[p]) { m.see = say(j.see[p], i); m.d = all(j.d[p], i); m.c = j.cl[p].split(' ').map((l, k) => { const u = ucis(l), x = new Chess(fen).move(mk(u[0])); return { s: x.san, t: all(j.ci[p][k], i + k), u, v: all(j.cv[p][k], i), e: j.ce[p][k] }; }); }
      c.move(san);
      if (j.w && j.w[p]) { const [t, l, e, v] = j.w[p], u = ucis(l); m.w = { s: new Chess(fen).move(mk(u[0])).san, t: all(t, i), u, e, v: all(v, i) }; }
      if (j.b && j.b[p]) m.b = j.b[p].map(([l, e, pc, v, gift]) => { const u = ucis(l), x = new Chess(c.fen()), s = x.move(mk(u[0])).san; return { s, a: x.move(mk(u[1])).san, u, e, pc, v, gift }; });
      if (j.t[p]) { const [k, pass, l, b] = j.t[p]; m.t = { h: say([k, b], i), fen: pass ? turn(c.fen(), fen.split(' ')[1]) : fen, u: ucis(l), e: null, n: '', back: !pass }; }
      return m;
    });
    const nm = s => (/,/.test(s) ? s.split(',')[0] : s);
    return { hero, fen: g.fen, title: `${nm(g.white)} – ${nm(g.black)}${g.year ? ', ' + g.year : ''}`, names: g.sans, ev: j.ev, moves, note: 'Nobody can read a grandmaster\'s head. A program worked out these plans and reasons from the board, and every line comes from Stockfish.',
      chapters: j.ch.map(([at, f, hd, t, m, a]) => ({ at, f: ['Opening', 'Middlegame', 'Endgame'][f], h: hd, t: t.map((x, k) => (typeof x === 'string' ? x : (j.go || j.op ? line(say(x, k)) : say(x, k)))), m: marks(m), ar: ars(a) })), ...(j.go ? { go: { u: ucis(j.go[0]), e: j.go[1] }, gm: j.gm, pp: j.pp } : {}) };
  }
  const OPEN = /^o([OSG]\d\d)([-~])(\w+)$/; let OL = null;
  const openList = () => OL || fetch('learn/lab/index.json').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(j => { OL = j; return j; });
  async function openLab(want) {
    const [, op, tree, l] = OPEN.exec(want); if (tree === '~') return treeLab(op, +l);
    const url = `learn/lab/${op}.gz`; packs[url] = packs[url] || pack(url).catch(e => { delete packs[url]; throw e; });
    const [d] = await Promise.all([packs[url], T || fetch('study/labs/phrases.json').then(x => x.json()).then(x => { T = x; })]), x = d.lines.find(y => y[0] === l); if (!x) throw new Error('no line');
    return { ...unpack(d.labs[l], { sans: x[3].split(' '), white: '', black: '' }), op, title: `${d.t}: ${x[1]}`, note: 'The moves are those of the course. A program worked out the reasons from the board, the lines come from Stockfish, and the answers are the same as in your Opening Repertoire.' };
  }
  /* the deep repertoire: nodes in the order of the tree, those that only repeat a position left out */
  function nodes(d) { const out = []; (function walk(kids, ms) { for (const k of kids) if (k.length > 3) { const me = [...ms, k[0], k[2]]; out.push({ k, ms: me, up: kids }); walk(k[5], me); } })(d.kids, d.root); return out; }
  let HERO = '';
  const json = u => fetch(u).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
  async function treeLab(op, at) {
    const url = `learn/lab/tree/${op}.gz`; packs[url] = packs[url] || pack(url).catch(e => { delete packs[url]; throw e; });
    const [z, d, o] = await Promise.all([packs[url], json(`learn/repertoire/tree/${op}.json`), json(`learn/repertoire/${op}.json`), T || json('study/labs/phrases.json').then(x => { T = x; })]);
    const N = nodes(d), key = ms => ms.join(' '), by = new Map(N.map((n, k) => [key(n.ms), k])), n0 = N[at]; if (!n0) throw new Error('no line');
    let k = at; for (let on = true; on;) { const next = N[k].k[5].find(x => x.length > 3); on = !!next; if (next) k = by.get(key([...N[k].ms, next[0], next[2]])); }
    const sans = N[k].ms, n = sans.length, half = sans.map((s, p) => { if (p < d.root.length) return z.root[p]; const own = (p - d.root.length) % 2, x = z.n[by.get(key(sans.slice(0, p + 2 - own)))]; return x && x[own]; }); if (half.some(x => !x)) throw new Error('no lab');
    const real = x => (x.length > 3 ? x : (N[by.get(key(x[2]))] || {}).k || (() => { let q = { 5: d.kids }; for (let p = d.root.length; q && p < x[2].length; p += 2) { q = q[5].find(y => y[0] === x[2][p]); if (q && q.length === 3) q = null; } return q; })());
    const col = f => half.map(x => x[f] || (f === 'm' || f === 'ar' || f === 'cl' ? '' : 0)), L0 = z.leaf[k], j = { op: 1, h: o.side, ev: [z.ev0, ...half.map(x => x.e)], ch: [[0, 0, `${o.t}: your repertoire`, [`You have ${o.side === 'w' ? 'White' : 'Black'}. This is the line you chose, played on with the moves people choose most.`, `<b>Your plan:</b> ${h(o.plan)}`, `<b>The plan of the other side:</b> ${h(o.their)}`], '', '']] };
    if (L0 && L0[0]) j.ch.push(L0[0]); for (const f of ['p', 'a', 'g', 'x', 'd', 'see', 'r', 'm', 'ar', 't', 'cl', 'ce', 'ci', 'cv', 'w']) j[f] = col(f);
    const sides = (kids, real1) => kids.filter(x => x[0] !== real1).map(x => [x, real(x)]).filter(x => x[1]).sort((a, b) => (b[0][1] || 0) - (a[0][1] || 0)).slice(0, 3);
    const white = o.side === 'w' ? 1 : -1, c = new Chess(), go1 = []; sans.forEach(s => c.move(s)); const fen = c.fen(); for (const [s] of N[k].k[6] || []) { const m = c.move(s); if (!m) break; go1.push(m.from + m.to + (m.promotion || '')); }
    if (!go1.length && L0 && L0[2]) go1.push(...L0[2].split(' '));
    const R = unpack(j, { sans, white: '', black: '' }), b = new Chess();
    sans.forEach((s, p) => { b.move(s); if (p < d.root.length - 1 || (p - d.root.length + 1) % 2) return; const kids = p < d.root.length ? d.kids : N[by.get(key(sans.slice(0, p + 1)))].k[5], m = sides(kids, sans[p + 1]).map(([x, y]) => {
      const q = new Chess(b.fen()), u = []; for (const t of [x[0], y[2], ...(y[6].length ? y[6].slice(0, 2).map(w => w[0]) : y[5][0] && y[5][0].length > 3 ? [y[5][0][0], y[5][0][2]] : [])]) { const v = q.move(t); if (!v) break; u.push(v.from + v.to + (v.promotion || '')); }
      return u.length > 1 && { s: x[0], a: y[2], u, e: y[4] * white, pc: Math.round(x[1] || 0), v: d.why[y[3]], gift: y[8] ? 1 : 0 }; }).filter(Boolean); if (m.length) R.moves[p].b = m; });
    return { ...R, op, deep: true, start: n0.ms.length - 1, go: { u: go1, e: N[k].k[4] * white }, gm: [], pp: L0 && L0[1] && (!L0[1][0] || go1.length) ? L0[1] : null, title: `${o.t}: ${num(n0.ms.length - 2)}${n0.ms[n0.ms.length - 2]} ${n0.ms[n0.ms.length - 1]}`,
      note: 'The moves are those of your Opening Repertoire. A program worked out the reasons from the board, and the lines come from Stockfish.' };
  }
  const KINDS = [['main', 'The main line'], ['var', 'Variations'], ['reply', 'If somebody leaves the line']], GROUPS = [['O', 'Openings'], ['S', 'Systems'], ['G', 'Gambits']];
  async function listView(el, op) {
    el.innerHTML = '<p class="muted">Opening the lab…</p>'; let all; try { all = await openList(); } catch (e) { el.innerHTML = `<p class="muted">The Opening Lab could not be loaded. ${Net.text}</p><button class="btn main" type="button" data-netretry>Try again</button>`; return; }
    if (!on()) return; const head = (t, back) => `<div class="phead"><button class="btn ghost" data-go="${back}" aria-label="Back">←</button><h2>🧪 ${h(t)}</h2></div>`, one = all.find(x => x[0] === op);
    const mark = k => (S.at[k] ? '<em>▶</em>' : '<em>›</em>');
    el.innerHTML = one ? `<div class="stack">${head(one[1], 'study/lab/open')}<p class="muted">You have ${one[2] === 'w' ? 'White' : 'Black'}. Start with the main line, then take one variation at a time.</p>${KINDS.map(([k, t]) => { const L2 = one[3].filter(l => l[2] === k); return L2.length ? `<section class="card"><h3>${t}</h3>${L2.map(l => `<button class="strow" data-go="study/lab/o${op}-${l[0]}"><span><b>${h(l[1])}</b></span>${mark(`o${op}-${l[0]}`)}</button>`).join('')}</section>` : ''; }).join('')}<button class="stbtn" data-go="learn/repertoire/${op}">Opening Repertoire: train the answers</button></div>`
      : `<div class="stack">${head('Opening Lab', 'study')}<p class="muted">Play an opening from the chair of the player: look, choose, calculate, compare. See what punishes the tempting moves and what to do when the other side plays something else.</p>${GROUPS.map(([g, t]) => { const L2 = all.filter(x => x[0][0] === g); return L2.length ? `<section class="card"><h3>${t}</h3>${L2.map(x => `<button class="strow" data-go="study/lab/open/${x[0]}"><span><b>${h(x[1])}</b><small>${x[2] === 'w' ? 'White' : 'Black'} · ${x[3].length} ${x[3].length === 1 ? 'line' : 'lines'}</small></span><em>›</em></button>`).join('')}</section>` : ''; }).join('')}</div>`;
  }
  async function pack(url) {
    const site = 'https://khanfarazhusain.github.io/chess-courses/app/';         // the PC app and a fresh copy: what is not here comes from the site
    let r = await fetch(url).catch(e => { if (/^https:/.test(url)) throw e; return { ok: false }; });
    if ((!r.ok || /html/.test(r.headers.get('content-type') || '')) && !/^https:/.test(url) && !location.hostname.endsWith('github.io')) r = await fetch(site + url);
    if (!r.ok) throw new Error(r.status);
    const b = await r.arrayBuffer(), z = new Uint8Array(b);                       // some servers unpack .gz by themselves
    return JSON.parse(z[0] === 0x1f && z[1] === 0x8b ? await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).text() : new TextDecoder().decode(b));
  }
  async function fetchLab(want) {
    if (OPEN.test(want)) return openLab(want);
    if (/^t[a-z]+\d?$/.test(want)) {
      const u = 'study/end/theory.gz'; packs[u] = packs[u] || pack(u).catch(e => { delete packs[u]; throw e; });
      const [d, t] = await Promise.all([packs[u], MidLab.theory(want.slice(1)), T || json('study/labs/phrases.json').then(x => { T = x; })]), x = d[want.slice(1)]; if (!x) throw new Error('no lab');
      return { ...unpack(x, { sans: x.sn.split(' '), white: 'You', black: 'Black', fen: x.fen }), title: t.t, sf: true, home: 'study/lab/end', note: 'You have White. Both sides are played by Stockfish. A program worked out the reasons from the board.' };
    }
    if (/^s[a-z0-9]+-\d+$/.test(want)) {
      const tp = want.slice(1).split('-')[0], u = `study/${await MidLab.kindOf(tp)}/sf/${tp}.gz`; packs[u] = packs[u] || pack(u).catch(e => { delete packs[u]; throw e; });
      const [d] = await Promise.all([packs[u], T || json('study/labs/phrases.json').then(x => { T = x; })]), x = d[want]; if (!x) throw new Error('no lab');
      return { ...unpack(x, { sans: x.sn.split(' '), white: 'Stockfish', black: 'Stockfish' }), title: 'Stockfish shows the plan', sf: true, note: `The first ${x.st} half-moves are from a grandmaster game. Then Stockfish plays the side of the topic against a much weaker Stockfish. A program worked out the reasons from the board.` };
    }
    if (ids.includes(+want)) { const x = await fetch(`study/labs/${want}.json`); if (!x.ok) throw new Error(x.status); return x.json(); }
    const n = /^r/.test(want) ? window.Recent && Recent.lab(want) : /^\d+$/.test(want) && `study/labs/all/${Math.floor(want / 50)}.gz`; if (!n) throw new Error('no lab');
    packs[n] = packs[n] || pack(n).catch(e => { delete packs[n]; throw e; });
    const [j, g] = await Promise.all([packs[n], Study.game(want), T || fetch('study/labs/phrases.json').then(x => x.json()).then(x => { T = x; })]);
    if (!j[want]) throw new Error('no lab'); let x = null;
    if (/^\d+$/.test(want) && window.MidLab) for (const k of await MidLab.has(want)) { const u = `study/${k}/x/${want % 64}.gz`; packs[u] = packs[u] || pack(u).catch(() => ({})); const y = (await packs[u])[want]; if (y) x = { w: { ...(x || {}).w, ...y.w }, pp: { ...(x || {}).pp, ...y.pp } }; }      // the games of the Middlegame Lab know more
    const R = unpack(x ? { ...j[want], w: x.w } : j[want], g); if (x) Object.entries(x.pp).forEach(([p, v]) => { if (R.moves[p] && R.moves[p].c) R.moves[p].pp = v; }); return R;
  }
  function view(el, r) {
    main = el; const want = r[0];
    if (want === 'mid' || want === 'end') { L = null; id = ''; auto = false; return MidLab.view(el, r[1], want, r[2]); }
    if (want === 'open') { L = null; id = ''; auto = false; return listView(el, r[1]); }
    if (L && id === want) return paint();
    const from = +r[1] || 0; topic = r[2] || '';
    if (/^r?\d/.test(want) && !topic) try { localStorage.setItem('chess.gamelab.last', want); } catch (e) { /* this visit only */ }
    L = null; id = want; auto = false; el.innerHTML = '<p class="muted">Opening the lab…</p>';
    Promise.all([index, MIDX = MIDX || fetch('study/mid/index.json').then(r => r.json()).then(Walk.use).catch(() => { MIDX = null; })]).then(() => fetchLab(want)).then(j => { if (id !== want) return; L = j; build(); if (from) { i = Math.max(0, F.findIndex(f => f.ply >= from)); return paint(); } i = Math.min(S.at[id] == null && L.start ? Math.max(0, F.findIndex(f => f.ply === L.start)) : S.at[id] || 0, F.length - 1); paint(); })
      .catch(() => { if (on()) el.innerHTML = '<div class="stack"><button class="stback" data-go="study">‹ Study</button><p class="muted">The Game Lab of this game could not be loaded. The labs of library games come from the internet the first time.</p><button class="btn main" type="button" data-netretry>Try again</button></div>'; });
  }
  function click(e) {
    const t = e.target.closest('button'); if (!t) return; const d = t.dataset;
    if (d.go) { auto = false; go(d.go); return; }
    if (window.MidLab && MidLab.click(e)) return;
    if (!L) return;
    if (d.sq) { const f = F[i]; if (!asks(f)) return; if (sel && sel !== d.sq && Board.legalTargets(f.fen, sel).includes(d.sq)) { mine(sel, d.sq); return; } const p = new Chess(f.fen).get(d.sq); sel = p && p.color === L.hero && sel !== d.sq ? d.sq : null; paint(); }
    else if (d.lab === 'next') go2(i + 1); else if (d.lab === 'back') go2(i - 1);
    else if (d.lab === 'nm') { const k = F.findIndex((f, n) => n > i && f.played); go2(k < 0 ? F.length - 1 : k); }      // one move of the game further: the picture where it is played
    else if (d.lab === 'pm') { const P = F.map((f, n) => (f.played && n <= i ? n : -1)).filter(n => n >= 0); go2(P.length > 1 ? P[P.length - 2] : 0); }
    else if (d.lab === 'jump') go2(+d.n);
    else if (d.lab === 'step') { const k = F.findIndex(f => f.ply === F[i].ply && f.step === +d.k); if (k >= 0) go2(k); }
    else if (d.lab === 'ply') { go2(first(+d.p)); } else if (d.lab === 'auto') { auto = !auto; paint(); } else if (d.lab === 'way') { const p = F[i].ply, st = F[i].step; S.way = d.v; build(); const k = F.findIndex(f => f.ply === p && f.step === st); go2(k < 0 ? first(p) : k); } else if (d.lab === 'me') { S.me = !S.me; save(); paint(); }
  }
  document.addEventListener('keydown', e => { if (!on() || !L || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return; if (e.key === 'ArrowRight') go2(i + 1); else if (e.key === 'ArrowLeft') go2(i - 1); });
  window.addEventListener('hashchange', () => { if (!on()) { auto = false; clearTimeout(timer); } });
  window.GameLab = { text: words2, chips, legend, pin, up, frames: () => F, lesson, overlay, does, view, click, heroOf: async n => { HERO = HERO || await fetch('study/labs/heroes.txt').then(r => (r.ok ? r.text() : '')).catch(() => ''); if (HERO[n]) return HERO[n]; const u = `study/labs/all/${Math.floor(n / 50)}.gz`; packs[u] = packs[u] || pack(u).catch(e => { delete packs[u]; throw e; }); return (await packs[u])[n].h; }, treeLink: (op, d, n) => { const e = OL && OL.find(y => y[0] === op), k = e && e[4] ? nodes(d).findIndex(x => x.k === n) : -1; return k < 0 ? '' : `study/lab/o${op}~${k}`; }, openings: () => openList().catch(() => {}), hasOpening: x => { const [o, l] = x.split('-'), e = OL && OL.find(y => y[0] === o); return !!e && (!l || e[3].some(y => y[0] === l)); }, has: x => /^\d+$/.test(x) || !!(window.Recent && Recent.lab(x)), row: () => (ids.length ? `<button class="strow big" data-go="study/games"><span><b>🧪 Game Lab</b><small>Sit in the grandmaster\'s chair. Choose any library game</small></span><em>›</em></button><button class="strow big" data-go="study/lab/open"><span><b>🧪 Opening Lab</b><small>Openings, systems and gambits, every move explained</small></span><em>›</em></button><button class="strow big" data-go="study/lab/mid"><span><b>🧪 Middlegame Lab</b><small>Pawn structures, attacks, plans, mating patterns: lessons and games by topic</small></span><em>›</em></button><button class="strow big" data-go="study/lab/end"><span><b>🧪 Endgame Lab</b><small>Positions to know by heart, every type of ending, numbers and games</small></span><em>›</em></button>` : ''), onReady: f => { ready = f; if (ids.length) f(); } };
})();
