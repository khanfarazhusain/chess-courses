/* Unlimited practice for every skill of the Burger Ladder. Fresh positions from the puzzle files without end, one tap answers,
   a clock and three speed stages: ten right in a row inside the goal time opens the next, the last one makes you a master. */
(() => {
  const Bu = window.Burger, S = window.BurgerScan, { FINGERS } = window.BurgerPatterns, { NAME, ix } = S;
  const opp = c => (c === 'w' ? 'b' : 'w'), side = c => (c === 'w' ? 'White' : 'Black'), ROW = 10;
  const tip = (t, l) => ({ t, l });
  const D = {
    count: { level: 0, name: 'Count the material', goals: [8, 3, 1.5], how: tip('See who has more in one look', [
      'Never add up everything. <b>Cross out twins</b>: queen with queen, rook with rook, bishop or knight with bishop or knight, pawn with pawn.',
      'Always in the same order: <b>queens, rooks, small pieces (bishop and knight), pawns.</b>',
      'What is left over is the answer. Queen 9, rook 5, bishop 3, knight 3, pawn 1.',
      'Learn these by heart: rook for bishop or knight = 2. Bishop for three pawns = 0. Queen for two rooks = 1 less. Two small pieces for a rook and a pawn = 0.',
      'Pawns: compare them column by column from left to right, and only remember the difference.']) },
    free: { level: 0, name: 'Spot the free piece', goals: [10, 5, 2], how: tip('Look for the lonely piece', [
      'A free piece is one <b>you can take</b> and <b>he cannot take back</b>.',
      'First look at his pieces on the edge of the board and far from his other pieces.',
      'Then look at the piece he just moved. It often left its friends.',
      'Before you take, check your taker: <b>is it pinned to your own king?</b> Then it cannot take.',
      'If there is none, press <b>None</b>.']) },
    pairs: { level: 1, name: 'Attackers and defenders', goals: [15, 7, 3], how: tip('Look out from the piece, like a star', [
      'Put your eyes on the piece and look <b>out from it</b>. Do not search the whole board.',
      'Always the same order: <b>1 pawns</b> (the two diagonal squares), <b>2 knights</b> (the L jumps), <b>3 diagonals</b> (bishop, queen), <b>4 straight lines</b> (rook, queen), <b>5 kings</b>.',
      'The first piece you meet on a line stops the line. The piece behind it does not count yet.',
      'Count yours and his in the same single look: say it as "two against one".',
      'More attackers than defenders: it is a target. Also check who is cheaper.']) },
    mate: { level: 2, name: 'Mate in one', goals: [60, 25, 10], how: tip('Look at every check', [
      'Find <b>all</b> checks first, even the silly looking ones.',
      'For each check ask three things: <b>Can he run? Can he take? Can he block?</b>',
      'Three times no means mate.',
      'Look first at the squares next to his king that nothing of his protects.']) },
    two: { level: 3, name: 'Two targets at once', goals: [90, 40, 20], how: tip('Name two targets, then join them', [
      'Say two targets out loud: the king, a lonely piece, a piece bigger than yours.',
      'Knight fork: the two targets must be on squares of the <b>same colour</b>.',
      'Queen fork: look for a square that sees both on a straight line or a diagonal, often with check.',
      'Pin and skewer: if two of his pieces stand in one line, think of a rook, bishop or queen on that line.']) },
    f0: { level: 4, finger: 0, goals: [25, 12, 5] }, f1: { level: 4, finger: 1, goals: [30, 15, 7] }, f2: { level: 4, finger: 2, goals: [30, 15, 7] }, f3: { level: 4, finger: 3, goals: [30, 15, 7] }, f4: { level: 4, finger: 4, goals: [30, 15, 7] },
    own: { level: 4, name: 'Look from his side', goals: [30, 15, 6], how: tip('Your weak pieces are his targets', [
      'Turn the board round in your head: you are him now.',
      'Which of <b>your</b> pieces has no defender, or not enough?',
      'Is one of your pieces pinned? Is your king short of squares?',
      'Do this before every move you play. It stops most blunders.']) },
    quiet: { level: 5, name: 'Quiet moves and long lines', goals: [180, 90, 45], how: tip('A move with no check and no capture', [
      'First be sure that no check and no capture wins.',
      'Ask: which move makes <b>two threats</b> for the next turn?',
      'Or which move takes away the last safe square of one of his pieces?',
      'Play his best reply in your head before you decide.']) },
  };
  const FIN = [
    ['Purpose: find pieces with too few defenders.', 'Go along his pieces one by one: rooks in the corners, knights on the edge, a bishop far from home.', 'No defender at all is the best target. Equal attackers and defenders is also worth a look.'],
    ['Purpose: find pins, skewers and hidden attacks.', 'Start at his king and his queen. Look out along the eight directions.', 'Two of his pieces in one line, or one of your pieces hiding your rook, bishop or queen: that is it.'],
    ['Purpose: find a defender with too much work.', 'For every defender ask: <b>what is it holding?</b>', 'If it holds two things, or holds a mate square, take it, chase it or block it.'],
    ['Purpose: find weak squares next to his king.', 'Count the squares he can run to.', 'Look at his back row and at squares that only the king protects.'],
    ['Purpose: find empty squares and stuck pieces.', 'A pawn close to becoming a queen: watch that square.', 'A piece with no safe square is trapped: one attack wins it.'],
  ];
  for (let i = 0; i < 5; i++) Object.assign(D['f' + i], { name: `Finger ${i + 1}: ${FINGERS[i][0]}`, how: tip(`${FINGERS[i][1]} ${FINGERS[i][3]}`, FIN[i]) });

  /* one line to remember for every skill, and the pictures that come again and again */
  const MEM = {"count": ["TQRSP: Twins, Queens, Rooks, Small, Pawns", ["Rook against knight or bishop: <b>+2</b> for the rook side.", "Two small pieces against a rook: <b>+1</b> for the two pieces.", "Three pawns equal one knight or bishop: <b>0</b>.", "Queen against two rooks: <b>−1</b> for the queen side.", "Queen against rook and bishop: <b>+1</b> for the queen side."]], "free": ["LEM: Lonely, Edge, Moved", ["A piece that just moved to attack often has no friend behind it.", "A rook or knight on the edge is often lonely.", "A piece far inside your half is often lonely."]], "pairs": ["PKBRK: Pawn, Knight, Bishop, Rook, King (the queen is checked on both lines)", ["f7 and f2 are often guarded only by the king.", "A knight on c3, f3, c6 or f6 is often guarded by two pawns: hard to win.", "One against one: add one more attacker. Two against one: take."]], "mate": ["RTB: Run, Take, Block", ["<b>Back row mate:</b> his king is behind three pawns, your rook or queen comes to the last row.", "<b>Queen kiss:</b> your queen stands next to his king and a friend protects her.", "<b>Smothered mate:</b> his own pieces surround the king, your knight gives check.", "<b>Rook and knight:</b> the knight takes the escape square, the rook checks.", "<b>Two bishops or bishop and queen:</b> aim at h7 or g7 on one diagonal."]], "two": ["CCT first: Checks, Captures, Threats", ["<b>Royal fork:</b> knight on c7 attacks king e8 and rook a8.", "<b>Pawn fork:</b> a pawn pushes between two pieces.", "<b>Queen check fork:</b> Qa4+ hits the king and a loose piece.", "<b>Pin:</b> bishop to b5 or g5 holding a knight to the king or queen.", "<b>Skewer:</b> rook checks, king steps away, take what is behind."]], "f0": ["Loose pieces drop off", ["Bishop on b4 or g4 after it gave a pin is often loose.", "A queen that went to take a pawn is often far from help."]], "f1": ["King and queen: draw lines from them", ["Rook on the e-file against the king in the centre.", "Bishop on b5 against a king on e8.", "Your own knight standing in front of your rook: move it with a threat."]], "f2": ["One guard, two jobs", ["The knight on f6 guards h7: remove it.", "A queen that guards the back row and a piece at once is overloaded."]], "f3": ["Count the king's doors", ["No pawn moved in front of the king: watch the back row.", "g6 or h6 played: watch the squares next to that pawn.", "King in the centre: open the e-file."]], "f4": ["Far pawn, stuck piece", ["A bishop on h2 or a2 that took a pawn can get trapped by b3 or g3.", "A knight on the edge has few squares.", "A pawn on the seventh row is worth a piece."]], "own": ["Before I touch: what will he do?", ["His checks first, then his captures, then his threats.", "After your move, what did that piece stop guarding?"]], "quiet": ["Trap, double threat, or block", ["A small pawn push can trap a bishop or knight.", "A queen move that threatens mate and a piece at once wins.", "In the endgame, move the king first, then the pawn."]]};
  let Q = null, main = null, id = '', turn = 0;
  const stat = k => { const T = Bu.st(); T.drill = T.drill || {}; return T.drill[k] = T.drill[k] || { n: 0, ok: 0, run: 0, best: 0, stage: 0 }; };
  const pickRows = async re => { const index = await Bu.load('index'), ids = Object.keys(index).filter(k => re.test(k)); for (;;) { const k = Bu.pick(ids), lv = Bu.pick([0, 1, 2].filter(l => index[k][l])); if (lv !== undefined) return Bu.load(`${k}-${lv}`); } };
  const mvs = (c, u) => c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' });
  const found = (fen, f) => S.scan(fen).his.filter(x => x.f === f && (!x.pawn || x.f > 0 || x.k !== 'equal'));
  const targets = (fen, f) => [...new Set(found(fen, f).map(x => x.sq))];
  /* each target needs one of its own squares tapped, and nothing may be tapped outside the targets */
  const tapped = q => { if (!q.groups) return q.tap.slice().sort().join() === q.want.slice().sort().join(); const all = q.groups.flat(); return q.tap.every(t => all.includes(t)) && q.groups.every(g => g.some(t => q.tap.includes(t))); };

  const asGood = r => { const L = Bu.at(Bu.puzzle(r), 0); if (!L.length) return []; const best = Math.max(...L.map(y => y.v)); return L.filter(y => Bu.good(best, y.v)).map(y => y.u.slice(0, 4)); };

  /* one new question, never the same position twice in a row */
  async function make(kind) {
    for (let tries = 0; tries < 300; tries++) {
      const re = kind === 'two' ? /^(fork|pin|skewer)$/ : kind === 'quiet' ? /^quiet$/ : /./, rows = await pickRows(re), r = Bu.pick(rows), fen = r[2], me = fen.split(' ')[1], line = r[3].split(' ');
      const b = S.read(fen), q = { fen, me, flip: me === 'b', tap: [] };
      if (kind === 'count') { q.want = Math.max(-9, Math.min(9, S.scan(fen).mat.diff)); if (q.want === 0 && Math.random() < .6) continue; return q; }
      if (kind === 'pairs') { const L = b.map((p, i) => i).filter(i => b[i] && b[i].t !== 'k').filter(i => { const w = S.hitters(b, i, 'w'), k = S.hitters(b, i, 'b'); return ![...w, ...k].some(j => S.stuck(b, j, i)) && !(w.some(j => b[j].t === 'k') && k.length) && !(k.some(j => b[j].t === 'k') && w.length); }).map(i => ({ i, a: S.hitters(b, i, opp(b[i].c)).length, d: S.hitters(b, i, b[i].c).length })).filter(x => x.a && x.a < 5 && x.d < 5); if (!L.length) continue; const x = Bu.pick(L); return Object.assign(q, { sq: S.sq(x.i), a: x.a, d: x.d, picked: {} }); }
      if (kind === 'free') { q.want = S.freeSquares(fen); if (!q.want.length && Math.random() < .85) continue; return q; }
      if (/^f\d$/.test(kind)) { q.want = targets(fen, D[kind].finger); q.groups = q.want.map(s => [...new Set(found(fen, D[kind].finger).filter(x => x.sq === s).flatMap(x => [s, ...(x.more || [])]))]); if (!q.want.length && Math.random() < .9) continue; return q; }
      if (kind === 'own') { q.want = [...new Set(S.scan(fen).own.filter(x => (x.f === 0 && !x.pawn) || x.k === 'pin').map(x => x.sq))]; if (!q.want.length && Math.random() < .8) continue; q.flip = !q.flip; return q; }
      if (kind === 'mate') { const c = new Chess(fen), n = line.length - 1; line.slice(0, n).forEach(u => mvs(c, u)); const at = c.fen(); if (!mvs(c, line[n]) || !c.in_checkmate()) continue; const t = at.split(' ')[1]; return { fen: at, me: t, flip: t === 'b', want: line[n], tap: [] }; }
      if (kind === 'two') { if (line.length > 3 || !S.does(fen, line[0], line[1]).some(d => /fork|pin|skewer/.test(d.k))) continue; return Object.assign(q, { want: line[0], line, also: asGood(r) }); }
      if (kind === 'quiet') { const c = new Chess(fen), m = mvs(c, line[0]); if (!m || m.captured || c.in_check()) continue; return Object.assign(q, { want: line[0], line, also: asGood(r) }); }
    }
    throw new Error('no position for ' + kind);
  }

  const isMove = () => ['mate', 'two', 'quiet'].includes(id), isTap = () => /^f\d$|^own$|^free$/.test(id);
  const ask = () => id === 'count' ? 'How many points are <b>you</b> ahead (+) or behind (−)?' : id === 'pairs' ? `The ${NAME[S.read(Q.fen)[ix(Q.sq)].t]} on ${Q.sq}: how many attack it, how many protect it?`
    : id === 'free' ? 'Tap a piece you can take for free.' : id === 'own' ? 'Tap your weak pieces, then Check. (You are looking from his side.)' : isTap() ? `${FINGERS[D[id].finger][3]} Tap every piece or square, then Check.` : id === 'mate' ? 'Give mate in one move.' : id === 'two' ? 'Play the move that uses two targets.' : 'Play the best move. It is a quiet one.';
  const bt = (act, v, text, on) => `<button class="opt ${on ? 'on' : ''}" data-drill="${act}" data-v="${v}">${text}</button>`;
  function answers() {
    if (Q.done !== undefined) return Q.done ? '' : `<div class="tnav"><button class="btn main" data-drill="next">Next ›</button></div>`;
    if (id === 'count') return `<div class="dnums">${Array.from({ length: 19 }, (_, i) => i - 9).map(n => bt('num', n, Bu.sgn(n))).join('')}</div>`;
    if (id === 'pairs') return ['a', 'd'].map(k => `<p class="acnote">${k === 'a' ? 'Attackers' : 'Defenders'}</p><div class="dnums">${[0, 1, 2, 3, 4].map(n => bt(k, n, n, Q.picked[k] === n)).join('')}</div>`).join('');
    if (isTap()) return `<div class="tnav"><button class="btn main" data-drill="check">${Q.tap.length ? 'Check' : 'None'}</button></div>`;
    return `<div class="tnav"><button class="btn ghost" data-drill="show">Show me</button></div>`;
  }
  function draw() {
    if (!main || !Q) return; const s = stat(id), d = D[id], c = new Chess(); c.load(Q.fen);
    const goal = d.goals[Math.min(s.stage, 2)], sq = id === 'pairs' ? [[Q.sq, 'line']] : Q.done === false ? (isMove() ? [] : (Array.isArray(Q.want) ? Q.want : []).map(x => [x, 'hit'])) : [];
    const ar = Q.done !== undefined && isMove() ? [[Q.want.slice(0, 2), Q.want.slice(2, 4), 'move']] : [];
    main.innerHTML = `<div class="stack trn acr bdrill"><div class="phead"><a class="btn back ghost" href="#learn/burger/ladder">‹ Back</a><h2>${d.name}</h2></div>
      <p class="acnote">${s.stage >= 3 ? '⭐ Master' : `Stage ${s.stage + 1} of 3: ${ROW} in a row, each under ${goal} seconds`} · In a row: <b>${s.run}</b>${s.stage >= 3 ? ` · best ${s.best}` : `/${ROW}`}</p>
      <p class="dturn"><span><i class="${Q.me}"></i>You are <b>${side(Q.me)}</b></span><span><i class="${Q.fen.split(' ')[1]}"></i><b>${side(Q.fen.split(' ')[1])}</b> to move</span></p>
      <p class="acnote dside">${Q.flip === (Q.me === 'b') ? 'Your pieces are at the bottom.' : 'The board is turned: his pieces are at the bottom.'}</p>
      ${Bu.board(c, Q.flip, { sel: Q.sel, on: Q.tap, sq, ar, live: isMove() })}
            <section class="card acpanel"><p><b>${ask()}</b></p>${Q.msg ? `<div class="tmsg ${Q.good ? 'good' : 'bad'}" role="status">${Q.msg}</div>` : ''}${answers()}</section>
      <details class="card acpart bwords" ${s.n < 3 ? 'open' : ''}><summary><span><b>💡 ${d.how.t}</b><small>Tips, tricks and patterns</small></span></summary><p>🧠 <b>Remember: ${MEM[id][0]}</b></p><ul>${d.how.l.map(x => `<li>${x}</li>`).join('')}</ul><p><b>Patterns that come again and again:</b></p><ul>${MEM[id][1].map(x => `<li>${x}</li>`).join('')}</ul></details></div>`;
  }
  async function next() {
    const t = ++turn, kind = id; let q; try { q = await make(kind); } catch (e) { console.error(e); if (main && t === turn) main.innerHTML = `<div class="card"><p>${Net.text}</p><button class="btn main" type="button" data-netretry>Try again</button></div>`; return; }
    if (t !== turn || kind !== id) return; Q = q; Q.t0 = Date.now(); draw();
  }
  function judge(ok, answer) {
    const s = stat(id), sec = (Date.now() - Q.t0) / 1000, goal = D[id].goals[Math.min(s.stage, 2)], fast = sec <= goal; let up = '';
    s.n++; if (ok) s.ok++; s.run = ok && (fast || s.stage >= 3) ? s.run + 1 : 0; s.best = Math.max(s.best, s.run);
    if (s.stage < 3 && s.run >= ROW) { s.stage++; s.run = 0; up = s.stage >= 3 ? ' ⭐ You are a master of this.' : ' Next stage: a shorter time.'; }
    Q.done = ok; Q.good = ok; Q.msg = ok ? `<b>Right</b> in ${sec.toFixed(1)} s.${fast || s.stage >= 3 ? '' : ` Right is good, now faster: under ${goal} s.`}${up}` : `<b>Not quite.</b> ${answer}`; Bu.keep(ok ? 1 : 0); draw();
    if (ok) { const t = turn; setTimeout(() => { if (t === turn && main && main.querySelector('.bdrill')) next(); }, up ? 1800 : 800); }
  }
  const names = L => (L.length ? L.join(', ') : 'none');
  const san = () => { const c = new Chess(Q.fen); return mvs(c, Q.want).san; };
  function click(e) {
    if (!main || !main.querySelector('.bdrill') || !Q) return false;
    const el = e.target.closest('[data-drill]'), cell = !el && e.target.closest('.bdrill .board [data-sq]'); if (!el && !cell) return false; e.preventDefault();
    if (el && el.dataset.drill === 'next') { next(); return true; } if (Q.done !== undefined) return true;
    if (el) {
      const a = el.dataset.drill, v = +el.dataset.v;
      if (a === 'num') judge(v === Q.want, `It is <b>${Bu.sgn(Q.want)}</b>. Cross out the twins and count what is left.`);
      else if (a === 'a' || a === 'd') { Q.picked[a] = v; if (Q.picked.a !== undefined && Q.picked.d !== undefined) judge(Q.picked.a === Q.a && Q.picked.d === Q.d, `It is <b>${Q.a} attacker${Q.a === 1 ? '' : 's'}, ${Q.d} defender${Q.d === 1 ? '' : 's'}</b>.`); else draw(); }
      else if (a === 'check') judge(tapped(Q), `The answer: <b>${names(Q.want)}</b> (red).`);
      else if (a === 'show') judge(false, `The move is <b>${san()}</b> (green arrow).`);
      return true;
    }
    const q = cell.dataset.sq, c = new Chess(); c.load(Q.fen); const p = c.get(q);
    if (isTap()) {
      if ((id === 'own' || id === 'free') && (!p || (p.color === Q.me) !== (id === 'own'))) return true;
      if (id === 'free') judge(Q.want.includes(q), `Free: <b>${names(Q.want)}</b> (red).`); else { Q.tap = Q.tap.includes(q) ? Q.tap.filter(x => x !== q) : [...Q.tap, q]; draw(); }
      return true;
    }
    if (!isMove()) return true;
    if (p && p.color === Q.me) { Q.sel = q; draw(); return true; }
    if (!Q.sel) return true; const m = c.move({ from: Q.sel, to: q, promotion: Q.want[4] || 'q' }); if (!m) return true; Q.sel = '';
    judge(id === 'mate' ? c.in_checkmate() : m.from + m.to === Q.want.slice(0, 4) || (Q.also || []).includes(m.from + m.to), `The move is <b>${san()}</b> (green arrow).`); return true;
  }
  const show = (root, k) => { main = root; if (!D[k]) k = 'count'; if (k === id && Q && main.querySelector('.bdrill')) return; id = k; Q = null; main.innerHTML = '<p class="muted center">Loading…</p>'; next(); };
  const links = level => `<div class="dlinks">${Object.keys(D).filter(k => D[k].level === level).map(k => { const s = (Bu.st().drill || {})[k]; return `<a class="btn ghost" href="#learn/burger/drill/${k}">♾ ${D[k].name}${s && s.stage ? ' ' + '⭐'.repeat(s.stage) : ''}</a>`; }).join('')}</div>`;
  const remember = level => Object.keys(D).filter(k => D[k].level === level).map(k => `🧠 <b>${D[k].name}:</b> ${MEM[k][0]}`);
  window.BurgerDrills = { remember, show, click, links, ids: Object.keys(D), get q() { return Q; } };
})();
