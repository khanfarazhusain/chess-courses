/* Game Lab (route study/lab/<game id>): a grandmaster game, played from his chair. Before each of his moves: what the board says, the candidate
   moves, every candidate calculated on the board move by move, the choice, then the purpose of the move, what it attacks, the plan, what was missed
   and a rule to take home. The other side's moves are explained too. A few games are written by hand (study/labs/<id>.json, tools/study/build_lab.mjs).
   Openings (study/lab/o<ID>-<line>, lists study/lab/open and study/lab/open/<ID>): learn/lab/<ID>.gz from tools/study/gamelab/openlab.py, the same form and more:
   w the tempting wrong move, b what the other side can play instead, go how it goes on, gm grandmaster games with this opening.
   All other library games: study/labs/all/<id / 50>.gz with numbers of sentences, the sentences in study/labs/phrases.json (tools/study/gamelab). */
(() => {
  const KEY = 'chesscourse.lab.v1', COL = { hit: '#d62828', guard: '#1565c0', line: '#8a3fc2', move: '#1a8f3c', his: '#555', own: '#e07b00', ok: '#1a8f3c' };
  const WORD = { hit: 'red: attacked', guard: 'blue: guarded', line: 'purple: a way or a line', move: 'green: your move', his: 'grey: his move or idea', own: 'orange: not yet in play', ok: 'green: a good square' };
  const h = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let topic = '', ids = [], main = null, L = null, id = '', F = [], i = 0, sel = null, said = null, auto = false, timer = 0, ready = () => {};
  let S = { me: true, at: {}, ok: {}, no: {} }; try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY))); } catch (e) { /* first time */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage full */ } };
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
  function does(fen, u, next, mine) {                         // what a move of a line does, in the words and arrows of the Burger Lab
    try { const D = BurgerScan.does(fen, u, next).filter(d => !['bait', 'push', 'quiet'].includes(d.k)).slice(0, 2); if (!D.length) return { t: quiet(fen, u), ar: [] }; return { t: D.map(d => (mine ? d.t : HIS(d.t))).join(' ').replace(/^It also /, 'It '), ar: D.flatMap(d => d.ar).slice(0, 4) }; } catch (e) { return { t: '', ar: [] }; }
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
  function asleep(fen, c) { const x = new Chess(fen), out = []; for (const [t, qs] of Object.entries(START[c])) for (const q of qs.split(' ')) { const p = x.get(q); if (p && p.type === t && p.color === c && (t !== 'r' || [q[0]].every(f => { const a = x.get(f + (c === 'w' ? 2 : 7)); return a && a.type === 'p' && a.color === c; }))) out.push(q); } return out; }
  function look(fen, before, last) {
    const me = L.hero, he = other(me), mine = targets(fen, me), his = targets(fen, he), hc = checks(fen, he), yc = checks(fen, me), sl = asleep(fen, me), now = new Chess(fen).in_check();
    const w = last ? does(before, last, null, false).t : '';
    return { rows: [
      last && ['What did his last move do?', w || 'Nothing new is attacked.'],
      ['What can he take?', now ? 'First things first: you are in check.' : his.win.length ? cut(his.win.map(t => `<b>${thing(fen, t.sq)}</b> (${count(t)})`), 3) : 'Nothing for free.'],
      !now && ['Which checks does he have?', hc.length ? `<b>${cut(hc)}</b>` : 'None.'],
      ['What can you take?', mine.win.length ? cut(mine.win.map(t => `<b>${thing(fen, t.sq)}</b> (${count(t)})`), 3) : 'Nothing for free.'],
      ['Which checks do you have?', yc.length ? `<b>${cut(yc)}</b>` : 'None.'],
      ['What is weak in his camp?', mine.weak.length ? cut(mine.weak.map(t => `${thing(fen, t.sq)} (${t.k === 'loose' ? 'nobody guards it' : 'just enough guards'})`), 4) : 'Everything is well guarded.'],
      sl.length && ['Which of your pieces still sleep?', cut(sl.map(q => thing(fen, q)))],
    ].filter(Boolean), m: [...his.win.map(t => [t.sq, 'hit']), ...mine.win.map(t => [t.sq, 'ok']), ...sl.map(q => [q, 'own'])].filter((a, k, all) => all.findIndex(b => b[0] === a[0]) === k) };
  }
  const sort = (fen, u) => { const c = new Chess(fen), m = c.move(mk(u)); if (!m) return ''; if (/[+#]/.test(m.san)) return 'check'; if (m.captured) return 'capture'; if (/[kq]/.test(m.flags)) return 'castling';
    let hit = false; try { hit = BurgerScan.does(fen, u).some(d => /attack|hits/i.test(d.t) && !/^It also/.test(d.t)); } catch (e) { /* no scan */ } if (hit) return 'attack'; return m.piece === 'p' ? 'pawn move' : 'nb'.includes(m.piece) && START[m.color][m.piece].includes(m.from) ? 'development' : 'better square'; };
  const worth = (fen, c) => new Chess(fen).fen().split(' ')[0].split('').reduce((a, x) => { const v = { p: 1, n: 3, b: 3, r: 5, q: 9 }[x.toLowerCase()]; return v ? a + v * ((x < 'a') === (c === 'w') ? 1 : -1) : a; }, 0);
  const gain = (a, b) => { const d = worth(b, L.hero) - worth(a, L.hero); return !d ? 'Material: nobody has won anything.' : `Material: you ${d > 0 ? 'win' : 'lose'} ${Math.abs(d)} ${Math.abs(d) === 1 ? 'point' : 'points'} in this line.`; };
  const sign = v => (Math.abs(v) >= 9000 ? words(v) : `${v > 0 ? '+' : v < 0 ? '−' : ''}${(Math.abs(v) / 100).toFixed(1)}`);
  const cost = (a, b, white) => { const d = (a - b) * (white ? 1 : -1); return Math.abs(b) >= 9000 || Math.abs(a) >= 9000 || (a > 0 === b > 0 && Math.min(Math.abs(a), Math.abs(b)) > 350) ? '' : d < 30 ? 'nothing was lost' : d < 70 ? 'a little was lost' : d < 150 ? 'a mistake' : 'a big mistake'; };
  const safe = (fen) => { const he = other(L.hero), c = checks(fen, he), t = takes(fen, he), w = targets(fen, he).win; return `${c.length ? `Checks: ${cut(c)}.` : 'No check.'} ${t.length ? `Captures: ${cut(t)}.` : 'No capture.'} ${w.length ? `Look twice at the ${cut(w.map(x => thing(fen, x.sq)), 3)}.` : 'None of them wins anything by simple counting.'}`; };
  function line(o) {                                          // a calculation: one picture for each half-move
    const c = new Chess(o.fen), sans = [], out = []; o.u.forEach(u => sans.push(c.move(mk(u)).san)); c.load(o.fen);
    o.u.forEach((u, k) => { const mine = c.turn() === L.hero, w = does(c.fen(), u, o.u[k + 1], mine), say = `<b>${mine ? 'You play' : 'He plays'} ${h(sans[k])}.</b> ${w.t}`; c.move(mk(u)); const last = k === o.u.length - 1;
      out.push({ ply: o.ply, step: o.step, kind: o.kind, head: o.head, fen: c.fen(), last: u, ar: [arrow(u, mine ? 'move' : 'his'), ...w.ar], calc: { sans, k, start: o.ply + (o.after ? 1 : 0) }, cp: last ? o.e : null, t: [!k && o.t && `<b>The idea:</b> ${o.t}`, say, last && o.end, last && !o.quiet && gain(o.fen, c.fen())].filter(Boolean) }); });
    return out;
  }
  /* which tool now: checks and captures (CCT), a target (Burger) or a plan? The answer comes from the lines of the lab, the reasons from the board */
  function tool(fen, m, prev) {
    const me = L.hero, best = m.c[0], mv = new Chess(fen).move(mk(best.u[0])), two = m.c[1], gap = two ? Math.abs(best.e - two.e) : 300, back = prev && mv.captured && prev.slice(2, 4) === mv.to, hard = /[+#]/.test(mv.san) || (mv.captured && !back);
    const yc = checks(fen, me), yt = takes(fen, me), T2 = targets(fen, me), t = [...T2.win, ...T2.weak], k = back ? 3 : hard && gap >= 50 ? 0 : sort(fen, best.u[0]) === 'attack' && gap >= 25 ? 1 : 2, name = `<b>${h(best.s)}</b>`;
    return { k, rows: [['First: checks and captures (CCT)', `${yc.length ? `Checks: ${cut(yc)}.` : 'No check.'} ${yt.length ? `Captures: ${cut(yt)}.` : 'No capture.'}`], ['Then: is there a target? (Burger)', t.length ? `${cut(t.map(x => `<b>${thing(fen, x.sq)}</b> (${count(x)})`), 3)}.` : 'Nothing of his is loose or short of guards.'],
      ['So here', ['CCT decides. ' + name + ` is ${/[+#]/.test(mv.san) ? 'a check' : 'a capture'}, and no other move comes close. Calculate it to the end.`, 'No check or capture decides. But ' + name + ' goes at a target: this is a Burger position. Count attackers and guards, then calculate his answers.', 'Nothing forcing wins and no target falls now. It is time for a plan.', 'He has just taken something. First look if you can take back with ' + name + '.'][k]]] };
  }
  const FILES = 'abcdefgh', men = c => c.board().flat().map((p, k) => p && { ...p, sq: FILES[k & 7] + (8 - (k >> 3)) }).filter(Boolean);
  function planning(fen, m) {
    const me = L.hero, he = other(me), c = new Chess(fen), P = men(c), up = me === 'w' ? 1 : -1, pw = x => P.filter(p => p.type === 'p' && p.color === x), mine = pw(me), his = pw(he), f = p => FILES.indexOf(p.sq[0]), ra = p => +p.sq[1];
    const weak = his.filter(p => { const side = his.filter(q => Math.abs(f(q) - f(p)) === 1); return !side.length || (side.every(q => (ra(q) - ra(p)) * up < 0) && mine.some(q => Math.abs(f(q) - f(p)) === 1 && (ra(q) - ra(p)) * up === -2) && !mine.some(q => f(q) === f(p))); });
    const open = [...FILES].filter(x => !P.some(p => p.type === 'p' && p.sq[0] === x)), half = [...FILES].filter(x => his.some(p => p.sq[0] === x) && !mine.some(p => p.sq[0] === x));
    const my = moves(fen, me), ot = moves(fen, he), work = P.filter(p => p.color === me && 'nbrq'.includes(p.type)).map(p => ({ ...p, n: my.filter(x => x.from === p.sq).length })).sort((a, b) => a.n - b.n)[0];
    const brk = my.filter(x => x.piece === 'p' && !x.captured && his.some(q => Math.abs(f(q) - FILES.indexOf(x.to[0])) === 1 && (ra(q) - +x.to[1]) * up === 1));
    const wing = [['queenside', 'abc'], ['centre', 'de'], ['kingside', 'fgh']].map(([n, fs]) => { const q = (l, far) => new Set(l.filter(x => fs.includes(x.to[0]) && far(+x.to[1]) && x.piece !== 'k').map(x => x.to)).size; return [n, q(my, r => (me === 'w' ? r > 4 : r < 5)), q(ot, r => (me === 'w' ? r < 5 : r > 4))]; }).sort((a, b) => b[1] - b[2] - a[1] + a[2])[0];
    const K = x => P.find(p => p.type === 'k' && p.color === x), ring = k => P.length && [...FILES].flatMap((a, i) => Math.abs(i - f(k)) <= 1 ? [-1, 0, 1].map(d => a + (ra(k) + d)).filter(q => /[1-8]$/.test(q) && q.length === 2) : []), hk = K(he), Z = ring(hk), look = new Set(my.filter(x => Z.includes(x.to) && !'pk'.includes(x.piece)).map(x => x.from)), guard = P.filter(p => p.color === he && 'nbrq'.includes(p.type) && Math.max(Math.abs(f(p) - f(hk)), Math.abs(ra(p) - ra(hk))) <= 2), shield = his.filter(p => Math.abs(f(p) - f(hk)) <= 1 && (ra(p) - ra(hk)) * up < 0 && Math.abs(ra(p) - ra(hk)) <= 2);
    const air = [], home = me === 'w' ? '8' : '1', has = t => P.some(p => p.type === t && p.color === me), dia = P.filter(p => p.type === 'b' && p.color === me && Z.some(q => q !== hk.sq && Math.abs(FILES.indexOf(q[0]) - f(p)) === Math.abs(+q[1] - ra(p))));
    if (has('q') && look.size >= 2) { if (dia.length) air.push('queen guarded by the bishop'); if (P.some(p => p.type === 'n' && p.color === me && (my.some(x => x.from === p.sq && Z.includes(x.to)) || Math.max(Math.abs(f(p) - f(hk)), Math.abs(ra(p) - ra(hk))) <= 3))) air.push('queen guarded by the knight'); if (mine.some(p => Math.abs(f(p) - f(hk)) <= 1 && (ra(p) - 4.5) * up > 1)) air.push('queen guarded by the pawn'); }
    if ((has('q') || has('r')) && hk.sq[1] === home && Z.filter(q => q[1] !== home).every(q => P.some(p => p.sq === q && p.color === he)) && (open.length || half.length) && guard.every(p => p.type !== 'r')) air.push('mate on the back rank');
    if (look.size && has('r') && 'gh'.includes(hk.sq[0]) && !his.some(p => p.sq[0] === 'h')) air.push('mate on the h-file');
    const way = m.g || m.p, rows = [['1. His weak pawns', weak.length ? `${cut(weak.map(p => p.sq))}: no pawn can guard ${weak.length > 1 ? 'them' : 'it'}.` : 'None. His pawns hold together.'],
      ['2. His king', `On ${hk.sq}, ${shield.length} ${shield.length === 1 ? 'pawn' : 'pawns'} in front. ${look.size} of your pieces look at it, ${guard.length} of his stand near. ${look.size >= 2 && look.size > guard.length ? 'You have more there: an attack is possible.' : 'Not enough for an attack yet.'}${air.length ? ` Mates in the air: ${air.join(', ')}.` : ''}`],
      ['3. Lines', `${open.length ? `Open: ${open.join(', ')}.` : 'No open file.'}${half.length ? ` Half-open for you: ${half.join(', ')}.` : ''}`], work && ['4. Your worst piece', `The ${PN[work.type]} on ${work.sq}: ${work.n === 1 ? '1 square' : `${work.n} squares`} to go to.`],
      ['5. Pawn breaks', brk.length ? `${cut(brk.map(x => h(x.san)))}: ${brk.length > 1 ? 'each touches' : 'it touches'} an enemy pawn and can open a line.` : 'None now.'], ['Which wing?', wing[1] > wing[2] ? `The ${wing[0]}: you reach ${wing[1]} squares in his half there, he reaches ${wing[2]} in yours.` : 'Nobody is ahead on any wing. Improve your pieces first.'], ['What he chose', `<b>${h(m.now)}.</b> ${way || ''}`]].filter(Boolean);
    return { rows, m: [...weak.map(p => [p.sq, 'hit']), ...(work ? [[work.sq, 'own']] : [])], ar: brk.slice(0, 3).map(x => arrow(x.from + x.to, 'line')) };
  }
  function ending(fen, m) {
    const me = L.hero, he = other(me), c = new Chess(fen), P = men(c), up = me === 'w' ? 1 : -1, f = p => FILES.indexOf(p.sq[0]), ra = p => +p.sq[1], pw = x => P.filter(p => p.type === 'p' && p.color === x), K = x => P.find(p => p.type === 'k' && p.color === x), mid = p => Math.max(Math.abs(f(p) - 3.5), Math.abs(ra(p) - 4.5)) - .5, dir = x => (x === me ? up : -up);
    const free = x => pw(x).filter(p => !pw(other(x)).some(q => Math.abs(f(q) - f(p)) <= 1 && (ra(q) - ra(p)) * dir(x) > 0)), weak = x => pw(x).filter(p => !pw(x).some(q => Math.abs(f(q) - f(p)) === 1 && (ra(q) - ra(p)) * dir(x) <= 0)), my = moves(fen, me), rest = P.filter(p => !'pk'.includes(p.type)), a = K(me), b = K(he), tell = x => free(x).map(p => { const end = dir(x) > 0 ? 8 : 1, left = Math.abs(end - ra(p)) - (ra(p) === (dir(x) > 0 ? 2 : 7) ? 1 : 0), k = K(other(x)), d = Math.max(Math.abs(f(k) - f(p)), Math.abs(ra(k) - end)) - (x === me ? 0 : 1); return `${p.sq} (${left} ${left === 1 ? 'move' : 'moves'} to go, ${x === me ? 'his' : 'your'} king is ${d <= left ? 'in time' : 'too late'})`; });
    const d = [Math.abs(f(a) - f(b)), Math.abs(ra(a) - ra(b))], face = !rest.length && ((d[0] === 0 && d[1] === 2) || (d[1] === 0 && d[0] === 2)), rook = rest.find(p => p.type === 'r' && p.color === me), work = rest.filter(p => p.color === me).map(p => ({ ...p, n: my.filter(x => x.from === p.sq).length })).sort((x, y) => x.n - y.n)[0], w1 = weak(he), w2 = weak(me), n = pw(me).length - pw(he).length, back = rook && [...free(me), ...free(he)].find(p => f(p) === f(rook) && (ra(p) - ra(rook)) * dir(p.color) > 0);
    return { rows: [['1. Kings', `Yours on ${a.sq}, his on ${b.sq}. ${mid(a) < mid(b) ? 'Yours is nearer to the centre.' : mid(a) > mid(b) ? 'His is nearer to the centre. Bring yours when nothing else is urgent.' : 'Both are equally near to the centre.'}${face ? ' They stand face to face and it is your move: he has the opposition.' : ''}`],
      ['2. Your passed pawns', tell(me).length ? `${cut(tell(me), 3)}.` : 'None yet.'], ['3. His passed pawns', tell(he).length ? `${cut(tell(he), 3)}.` : 'None.'], ['4. Weak pawns', `${w1.length ? `His: ${cut(w1.map(p => p.sq))}.` : 'He has none.'} ${w2.length ? `Yours: ${cut(w2.map(p => p.sq))}.` : 'You have none.'}`],
      rook ? ['5. Your rook', `On ${rook.sq}, ${my.filter(x => x.from === rook.sq).length} squares to go to.${back ? ` It stands behind the passed pawn on ${back.sq}: the best place.` : ''}`] : work && ['5. Your pieces', `The ${PN[work.type]} on ${work.sq} has ${work.n} ${work.n === 1 ? 'square' : 'squares'} to go to.`],
      ['If all pieces were traded', rest.length ? `You would have ${pw(me).length} ${pw(me).length === 1 ? 'pawn' : 'pawns'} against ${pw(he).length}. ${n > 0 ? 'Think about trades: they help you, if the kings allow it.' : n < 0 ? 'Keep the pieces: trades help him.' : 'Count the kings before you trade.'}` : 'Only pawns are left: count to the end.'], ['What he chose', `<b>${h(m.now)}.</b> ${m.g || m.p || ''}`]].filter(Boolean),
      m: [...w1.map(p => [p.sq, 'hit']), ...free(me).map(p => [p.sq, 'ok'])], ar: [] };
  }
  const pawns = (fen, v) => v.map(([l, e, t, bad], k) => { const u = ucis(l), good = !bad.length; return { u: u[0], s: new Chess(fen).move(mk(u[0])).san, e, good, t: `${all(t, k)}${good ? '' : ` <b>Not now:</b> ${all(bad, k)}`}` }; });
  function build() {
    let planned = -9;
    const c = L.fen ? new Chess(L.fen) : new Chess(); F = []; L.fens = [c.fen()]; L.sans = [];
    const chapter = p => L.chapters.filter(x => x.at === p).forEach(x => F.push({ ply: p, kind: 'Plan', head: x.h, fen: c.fen(), last: L.ucis[p - 1], m: x.m, ar: x.ar, t: x.t, cp: L.ev[p] }));
    L.ucis = [];
    L.moves.forEach((m, p) => {
      chapter(p);
      const fen = c.fen(), mine = c.turn() === L.hero, prev = L.ucis[p - 1];
      if (m.c) {
        const s = look(fen, L.fens[p - 1], prev);
        F.push({ ply: p, step: 1, kind: 'Look', head: `${num(p)} Ask the board first`, fen, last: prev, rows: s.rows, m: s.m, t: [], cp: L.ev[p] });
        F.push({ ply: p, step: 1, kind: 'Your move', head: `${num(p)} You are to move`, fen, last: prev, ask: true, t: [`<b>The point of this position:</b> ${m.see}`], cp: L.ev[p] });
        const ph = L.chapters.filter(x => x.at <= p && x.f).pop();
        if (!L.op && ph && (ph.f === 'Middlegame' || ph.f === 'Endgame') && !c.in_check()) {
          const w = tool(fen, m, prev); F.push({ ply: p, step: 1, kind: 'Which tool?', head: 'CCT, Burger or a plan?', fen, last: prev, rows: w.rows, t: [], cp: L.ev[p] });
          if (w.k === 2 && p - planned >= 8) { planned = p; const q = (ph.f === 'Endgame' ? ending : planning)(fen, { ...m, now: L.names[p] }); F.push({ ply: p, step: 1, kind: 'Make a plan', head: 'Read the plan from the board', fen, last: prev, rows: q.rows, m: q.m, ar: q.ar, t: [], cp: L.ev[p] }); }
        }
        F.push({ ply: p, step: 2, kind: 'Candidates', head: 'Which moves come into question?', fen, last: prev, ar: m.c.map((x, k) => arrow(x.u[0], 'line', k + 1)), list: m.c.map(x => [x.s, x.t, sort(fen, x.u[0])]), t: ['Look for checks first, then captures, then attacks, then quiet moves.'], cp: L.ev[p] });
        m.c.forEach((x, k) => { if (x.u.length > 1) F.push(...line({ ply: p, step: 3, kind: 'Calculation', head: `Candidate ${k + 1} of ${m.c.length}: ${x.s}`, fen, u: x.u, t: x.t, e: x.e, end: `<b>End of the line.</b> ${full(x.v)}` })); });
        if (m.w) F.push(...line({ ply: p, step: 3, kind: 'Tempting, but wrong', head: `Why not ${m.w.s}?`, fen, u: m.w.u, t: m.w.t, e: m.w.e, end: `<b>The point:</b> ${m.w.v}` }));
        const pick = m.c.findIndex(x => x.s === L.names[p]);
        F.push({ ply: p, step: 4, kind: 'The choice', head: `Compare, then play ${L.names[p]}`, fen, last: prev, ar: m.c.map((x, k) => arrow(x.u[0], k === pick ? 'move' : 'his', k + 1)), list: m.c.map(x => [x.s, x.u.length > 1 ? full(x.v) : x.t, x.e == null ? '' : sign(x.e)]), pick, t: [], after: `<b>Why ${h(L.names[p])}:</b> ${m.d}`, cp: L.ev[p] });
        if (m.pp) { const q = pawns(fen, m.pp), did = q.find(x => x.s === L.names[p]), good = q.filter(x => x.good).map(x => h(x.s)); F.push({ ply: p, step: 4, kind: 'Pawn moves', head: 'Which pawn may go forward now?', fen, last: prev, ar: q.map((x, k) => arrow(x.u, x.good ? 'move' : 'hit', k + 1)), list: q.map(x => [x.s, x.t, `${x.good ? '✓' : '✗'} ${sign(x.e)}`]), t: ['Green: right now. Red: not now.', did ? `He played ${h(did.s)}, ${did.good ? 'one of the right ones' : 'although Stockfish does not like it'}.` : `He played ${h(L.names[p])} and left the pawns alone.${good.length ? ` Right ones were there: ${good.join(', ')}.` : ' That was wise: no pawn move is good here.'}`], cp: L.ev[p] }); }
      }
      const mv = c.move(L.names[p]), u = mv.from + mv.to + (mv.promotion || ''); L.ucis.push(u); L.fens.push(c.fen());
      const fell = cost(L.ev[p], L.ev[p + 1], !(p % 2));
      F.push({ ply: p, step: mine ? 5 : 0, played: true, kind: mine ? 'Played' : 'His move', head: `${num(p)} ${mv.san}`, fen: c.fen(), last: u, m: m.m, ar: m.ar, cp: L.ev[p + 1],
        t: [], rows: [['Purpose', m.p], m.a && [mine ? 'Attacks and guards' : 'What it does', m.a], m.g && [mine ? 'Your plan' : 'His plan', m.g], mine && !c.game_over() && ['Safety check: his answers', safe(c.fen())], m.x && [mine ? 'What was missed' : 'His mistake', m.x],
          ['Stockfish', `${sign(L.ev[p])} before, ${sign(L.ev[p + 1])} after${fell ? `: ${fell}` : ''}`]].filter(Boolean), rule: m.r });
      (m.b || []).forEach((x, k) => F.push(...line({ ply: p, step: 6, after: true, kind: x.gift ? 'His mistake' : 'He plays something else', head: `What if he plays ${x.s}?`, fen: c.fen(), u: x.u, t: `${x.pc ? `${x.pc}% of club players choose this. ` : ''}${x.gift ? `It is a mistake, and ${h(x.a)} uses it.` : `Your answer is ${h(x.a)}.`}`, e: x.e, end: `<b>Why ${h(x.a)}:</b> ${h(x.v)}` })));
      if (m.t) F.push(...line({ ply: p, quiet: true, after: !m.t.back, kind: 'Calculation', head: m.t.h, fen: m.t.fen, u: m.t.u, e: m.t.e, end: m.t.n }));
    });
    chapter(L.moves.length);
    if (L.pp && L.pp[1].length) {
      const x = new Chess(c.fen()); let was = ''; if (L.pp[0]) { const m = x.move(mk(L.go.u[0])); was = m ? m.san : ''; }
      const rows = pawns(x.fen(), L.pp[1]);
      F.push({ ply: L.moves.length, kind: 'Pawn moves', head: `${was ? `After ${was}: which` : 'Which'} pawn may go forward now?`, fen: x.fen(), last: was ? L.go.u[0] : L.ucis[L.ucis.length - 1], ar: rows.map((q, k) => arrow(q.u, q.good ? 'move' : 'hit', k + 1)), list: rows.map(q => [q.s, q.t, `${q.good ? '✓' : '✗'} ${sign(q.e)}`]),
        t: ['A pawn cannot go back, so check every pawn move twice. Green: good now. Red: not now.'], cp: L.ev[L.moves.length] });
    }
    if (L.go && L.go.u.length) { const n = L.moves.length; F.push(...line({ ply: n, kind: 'How it goes on', head: 'Both sides play on with good moves', fen: c.fen(), u: L.go.u, e: L.go.e, t: 'Look for the plans you have just read.', end: 'This is one good way, not the only one. Now you have a middlegame that you understand.' })); }
    if (L.gm && L.gm.length) F.push({ ply: L.moves.length, kind: 'Take home', head: 'See it in a real game', fen: c.fen(), last: L.ucis[L.ucis.length - 1], t: ['Grandmasters have played this position. Open a game in the Game Lab and look how the plan works.'], gm: L.gm, cp: L.ev[L.moves.length] });
  }
  const full = v => { const t = v[0].toUpperCase() + v.slice(1); return /[.!]$/.test(t) ? t : t + '.'; };

  /* ---------- page ---------- */
  function overlay(ar = [], m = [], flip) {
    const xy = q => { const f = q.charCodeAt(0) - 97, r = +q[1]; return flip ? [7.5 - f, r - .5] : [f + .5, 8.5 - r]; };
    return `<svg class="lbov" viewBox="0 0 8 8" aria-hidden="true">${m.map(([q, k]) => { const [x, y] = xy(q); return `<rect x="${x - .46}" y="${y - .46}" width=".92" height=".92" rx=".12" fill="${COL[k]}" fill-opacity=".16" stroke="${COL[k]}" stroke-width=".08"/>`; }).join('')}${ar.map(([a, b, k, n]) => {
      const [x1, y1] = xy(a), [x2, y2] = xy(b), t = Math.atan2(y2 - y1, x2 - x1), p = d => `${x2 - .42 * Math.cos(t + d)},${y2 - .42 * Math.sin(t + d)}`, q = Math.min(.85, .45 * Math.hypot(x2 - x1, y2 - y1)), mx = x2 - q * Math.cos(t), my = y2 - q * Math.sin(t);   // near the end: two arrows can share a line
      return `<g opacity=".86"><line x1="${x1}" y1="${y1}" x2="${x2 - .25 * Math.cos(t)}" y2="${y2 - .25 * Math.sin(t)}" stroke="${COL[k]}" stroke-width=".12" stroke-linecap="round"/><polygon points="${x2},${y2} ${p(.5)} ${p(-.5)}" fill="${COL[k]}"/>${n ? `<circle cx="${mx}" cy="${my}" r=".22" fill="${COL[k]}" stroke="#fff" stroke-width=".04"/><text x="${mx}" y="${my + .1}" font-size=".28" font-weight="700" text-anchor="middle" fill="#fff">${n}</text>` : ''}</g>`; }).join('')}</svg>`;
  }
  const asks = f => f.ask && S.me && !auto && !said;
  function panel(f) {
    const calc = f.calc && `<p class="lbln">${f.calc.sans.map((s, k) => { const p = f.calc.start + k; return `${k === 0 || p % 2 === 0 ? num(p) : ''}<b class="${k === f.calc.k ? 'on' : ''}">${h(s)}</b>`; }).join(' ')}</p>`;
    const keys = [...new Set([...(f.ar || []).map(a => a[2]), ...(f.m || []).map(a => a[1])])];
    const ph = L.chapters.filter(x => x.at <= f.ply && x.f).pop();
    const steps = f.step ? `<div class="lbst${L.moves[f.ply] && L.moves[f.ply].b ? ' six' : ''}" role="group" aria-label="Steps of this move">${['Look', 'Candidates', 'Calculate', 'Compare', 'Play'].concat(L.moves[f.ply] && L.moves[f.ply].b ? ['What if?'] : []).map((t, k) => `<button data-lab="step" data-k="${k + 1}" class="${f.step === k + 1 ? 'on' : f.step > k + 1 ? 'done' : ''}" ${f.step === k + 1 ? 'aria-current="step"' : ''}><i>${k + 1}</i>${t}</button>`).join('')}</div>` : '';
    return `<div class="lbh"><span class="lbk">${f.kind}</span><span>${ph ? `${ph.f} · ` : ''}${Math.round(100 * i / (F.length - 1))}%</span></div>${steps}<h3>${f.head}</h3>${calc || ''}${f.t.map(t => `<p>${t}</p>`).join('')}${f.rows ? `<dl class="lbt">${f.rows.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>` : ''}
      ${f.list ? `<div class="lbl">${f.list.map(([s, t, g], k) => `<div class="${f.pick === k ? 'on' : ''}"><b>${k + 1}. ${h(s)}</b>${g ? `<em>${g}</em>` : ''}<small>${t}</small></div>`).join('')}</div>` : ''}${f.gm ? f.gm.map(([n, t, y]) => `<button class="stbtn" data-go="study/lab/${n}">🧪 ${h(t)}, ${y}</button>`).join('') : ''}${f.after ? `<p>${f.after}</p>` : ''}${f.pick != null ? '<p class="lbkey">The numbers are Stockfish after each line (plus: White is better).</p>' : ''}
      ${f.calc && f.cp != null ? `<p><b>Stockfish:</b> ${Math.abs(f.cp) >= 9000 ? words(f.cp) : `${f.cp > 0 ? '+' : f.cp < 0 ? '−' : ''}${(Math.abs(f.cp) / 100).toFixed(1)}`} <span class="lbkey">(plus: White is better)</span></p>` : ''}${f.rule ? `<p class="lbrule"><b>Rule for your games:</b> ${f.rule}</p>` : ''}
      ${asks(f) ? '<p><b>What would you play?</b> Make your move on the board, or look at the candidates.</p>' : ''}${f.ask && said ? `<p class="lbrule" role="status">${said}</p>` : ''}
      ${keys.length ? `<p class="lbkey">${keys.map(k => WORD[k]).join(' · ')}</p>` : ''}`;
  }
  function html() {
    const f = F[i], flip = L.hero === 'b', live = asks(f), done = S.ok[id] || [], miss = S.no[id] || [], n = new Set(done.concat(miss)).size;
    const b = (v, t, x = '') => `<button class="btn ghost" data-lab="${v}" ${x}>${t}</button>`;
    return `<div class="stack an"><div class="phead"><button class="btn ghost" data-go="${topic ? `study/lab/${window.MidLab ? MidLab.home(topic) : 'mid'}/${topic}` : L.home ? L.home : L.deep ? `learn/repertoire/${L.op}/deep` : L.op ? `study/lab/open/${L.op}` : `study/game/${id}`}" aria-label="Back">←</button><h2>🧪 ${h(L.title)}</h2></div>
      <div class="anleft"><div>${boardHTML(f.fen, { above: window.EvalStrip ? EvalStrip.bar('lab' + id, f.cp) : '', inside: overlay(f.ar, f.m, flip), flip, noswitch: true, tap: live, sel: live ? sel : null, from: f.last && f.last.slice(0, 2), to: f.last && f.last.slice(2, 4), label: f.calc ? 'Calculation, not played' : '' })}</div>
        <div class="annav lbnav">${b('pm', '⏮', `aria-label="Previous move" ${i ? '' : 'disabled'}`)}${b('back', '◀', `aria-label="Back" ${i ? '' : 'disabled'}`)}<button class="btn main" data-lab="next" ${i < F.length - 1 ? '' : 'disabled'}>${live ? 'Show me ▶' : 'Next ▶'}</button>${b('nm', '⏭', `aria-label="Next move" ${i < F.length - 1 ? '' : 'disabled'}`)}</div></div>
      <div class="anright"><section class="card lbp" aria-live="polite">${panel(f)}</section>
        <section class="card"><div class="stchips"><button data-lab="auto" class="${auto ? 'on' : ''}">${auto ? '⏸ Stop' : '▶ Auto play'}</button><button data-lab="me" class="${S.me ? 'on' : ''}">🎯 I choose first: ${S.me ? 'on' : 'off'}</button></div>${n ? `<p class="muted">You found ${L.op ? 'the move' : 'his move'} ${done.length} of ${n} times.</p>` : ''}
        <div class="stmoves">${L.names.map((s, p) => `${p % 2 ? '' : `<i>${p / 2 + 1}.</i>`}<button data-lab="ply" data-p="${p}" class="${f.ply === p ? 'on' : ''}">${h(s)}</button>`).join('')}</div>
        <small class="muted">${L.note}</small></section></div></div>`;
  }
  function paint() {
    if (!on() || !main || !L) return;
    main.innerHTML = html(); const cur = main.querySelector('.stmoves .on'); if (cur) cur.parentNode.scrollTop = cur.offsetTop - cur.parentNode.offsetTop - 30;
    clearTimeout(timer);
    if (auto) { const f = F[i], n = [f.head, ...f.t, f.rule || '', f.after || '', ...(f.list || []).flat(), ...(f.rows || []).flat()].join(' ').replace(/<[^>]+>/g, '').length, was = i;
      timer = setTimeout(() => { if (!auto || i !== was || !on()) return; if (i < F.length - 1) go2(i + 1); else { auto = false; paint(); } }, Math.min(18000, 1800 + n * 50)); }
  }
  function go2(k) { i = Math.max(0, Math.min(F.length - 1, k)); sel = null; said = null; S.at[id] = i; save(); paint(); }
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
    el.innerHTML = '<p class="muted">Opening the lab…</p>'; let all; try { all = await openList(); } catch (e) { el.innerHTML = '<p class="muted">The Opening Lab needs the internet once. Try again later.</p>'; return; }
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
    if (want === 'mid' || want === 'end') { L = null; id = ''; auto = false; return MidLab.view(el, r[1], want); }
    if (want === 'open') { L = null; id = ''; auto = false; return listView(el, r[1]); }
    if (L && id === want) return paint();
    const from = +r[1] || 0; topic = r[2] || '';
    L = null; id = want; auto = false; el.innerHTML = '<p class="muted">Opening the lab…</p>';
    index.then(() => fetchLab(want)).then(j => { if (id !== want) return; L = j; build(); if (from) { i = Math.max(0, F.findIndex(f => f.ply >= from)); return paint(); } i = Math.min(S.at[id] == null && L.start ? Math.max(0, F.findIndex(f => f.ply === L.start)) : S.at[id] || 0, F.length - 1); paint(); })
      .catch(() => { if (on()) el.innerHTML = '<div class="stack"><button class="stback" data-go="study">‹ Study</button><p class="muted">The Game Lab of this game is not ready yet, or there is no internet. Try again later.</p></div>'; });
  }
  function click(e) {
    const t = e.target.closest('button'); if (!t) return; const d = t.dataset;
    if (d.go) { auto = false; go(d.go); return; }
    if (window.MidLab && MidLab.click(e)) return;
    if (!L) return;
    if (d.sq) { const f = F[i]; if (!asks(f)) return; if (sel && sel !== d.sq && Board.legalTargets(f.fen, sel).includes(d.sq)) { mine(sel, d.sq); return; } const p = new Chess(f.fen).get(d.sq); sel = p && p.color === L.hero && sel !== d.sq ? d.sq : null; paint(); }
    else if (d.lab === 'next') go2(i + 1); else if (d.lab === 'back') go2(i - 1);
    else if (d.lab === 'nm') go2(first(F[i].ply + 1)); else if (d.lab === 'pm') go2(first(i > first(F[i].ply) ? F[i].ply : F[i].ply - 1 < 0 ? 0 : F[i].ply - 1));
    else if (d.lab === 'step') { const k = F.findIndex(f => f.ply === F[i].ply && f.step === +d.k); if (k >= 0) go2(k); }
    else if (d.lab === 'ply') { go2(first(+d.p)); if (innerWidth < 900) scrollTo(0, 0); } else if (d.lab === 'auto') { auto = !auto; paint(); } else if (d.lab === 'me') { S.me = !S.me; save(); paint(); }
  }
  document.addEventListener('keydown', e => { if (!on() || !L || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return; if (e.key === 'ArrowRight') go2(i + 1); else if (e.key === 'ArrowLeft') go2(i - 1); });
  window.addEventListener('hashchange', () => { if (!on()) { auto = false; clearTimeout(timer); } });
  window.GameLab = { view, click, heroOf: async n => { const u = `study/labs/all/${Math.floor(n / 50)}.gz`; packs[u] = packs[u] || pack(u).catch(e => { delete packs[u]; throw e; }); return (await packs[u])[n].h; }, treeLink: (op, d, n) => { const e = OL && OL.find(y => y[0] === op), k = e && e[4] ? nodes(d).findIndex(x => x.k === n) : -1; return k < 0 ? '' : `study/lab/o${op}~${k}`; }, openings: () => openList().catch(() => {}), hasOpening: x => { const [o, l] = x.split('-'), e = OL && OL.find(y => y[0] === o); return !!e && (!l || e[3].some(y => y[0] === l)); }, has: x => /^\d+$/.test(x) || !!(window.Recent && Recent.lab(x)), row: () => (ids.length ? `<button class="strow big" data-go="study/lab/${ids[0]}"><span><b>🧪 Game Lab</b><small>Sit in the grandmaster\'s chair. Start with this sample, or open any library game and tap Game Lab</small></span><em>›</em></button><button class="strow big" data-go="study/lab/open"><span><b>🧪 Opening Lab</b><small>Openings, systems and gambits, every move explained</small></span><em>›</em></button><button class="strow big" data-go="study/lab/mid"><span><b>🧪 Middlegame Lab</b><small>Pawn structures, attacks, plans, mating patterns: lessons and games by topic</small></span><em>›</em></button><button class="strow big" data-go="study/lab/end"><span><b>🧪 Endgame Lab</b><small>Positions to know by heart, every type of ending, numbers and games</small></span><em>›</em></button>` : ''), onReady: f => { ready = f; if (ids.length) f(); } };
})();
