/* How to Calculate: a course (like Adam, like FHK) and the Calculation Lab. Positions: data/p<ply>.json from the Lichess puzzle
   database, every one checked by Stockfish (tools/calc). A row is [id, rating, fen, "his last move, then the line", themes].
   The explanations are made from the position by simple rules (burger/scan.js), so that a player can copy them at the board. */
(() => {
  const S = window.BurgerScan, { NAME, VAL, ix } = S, Bu = window.Burger;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const opp = c => (c === 'w' ? 'b' : 'w'), side = c => (c === 'w' ? 'White' : 'Black'), list = L => (L.length ? L.join(', ') : 'none');
  const mv = (c, u) => c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' });
  const at = fen => { const c = new Chess(); c.load(fen); return c; };
  const turned = fen => { const p = fen.split(' '); p[1] = opp(p[1]); p[3] = '-'; return p.join(' '); };

  /* ---------- the two methods ---------- */
  const METHODS = {
    adam: { name: 'Adam', long: 'Calculate like Adam', steps: ['Guard', 'Strike', 'Read', 'Aim', 'Calculate', 'Move'],
      about: ['<b>Guard:</b> what did his move attack? Is something of mine loose?', '<b>Strike:</b> his weak pieces, then my checks, captures and threats.', '<b>Read:</b> who has more material? How are the kings?', '<b>Aim:</b> choose one target.', '<b>Calculate:</b> my move, his best reply, my move, until the position is quiet.', '<b>Move:</b> look once more at his best reply, then play.'],
      from: 'Course lessons M77 to M89B and M152 to M158.' },
    fhk: { name: 'FHK', long: 'Calculate like FHK', steps: ['Threat', 'Tactics', 'Pawns', 'Plan', 'Calculate', 'Move'],
      about: ['<b>Threat:</b> what does he want? Pretend you pass: what would he play?', '<b>Tactics:</b> loose pieces, pins, weak back rank: what is already there?', '<b>Pawns:</b> passed pawns and weak pawns.', '<b>Plan:</b> what do the pieces and pawns ask for?', '<b>Calculate:</b> every candidate gets his best answer. Then one half-move deeper at a time.', '<b>Move:</b> say the reason in one sentence, then move.'],
      from: 'The FHK method of the Puzzle Lab.' },
  };
  /* eight levels: ply = half-moves (one move by one side) */
  const LEVELS = [
    { ply: 1, file: 1, name: 'See every check and capture', who: 'Beginner', tips: ['Say them out loud: first <b>checks</b>, then <b>captures</b>, then <b>threats</b>.', 'Look at every piece of yours once: where can it give check? What can it take?', 'Before you take: can he take back?'], mem: 'CCT: Checks, Captures, Threats' },
    { ply: 2, file: 3, name: 'Find his best reply', who: 'Beginner', reply: 1, tips: ['After your move, change chairs. You are him now.', 'His <b>checks</b> first, then his <b>captures</b>, then his <b>threats</b>.', 'Ask: what did my moved piece stop protecting? Which line did it open?', 'In check he has only three ideas: <b>run, take, block</b>.'], mem: 'CCT for him too. Run, take, block.' },
    { ply: 3, file: 3, name: 'My move, his reply, my move', who: 'Improver', tips: ['Calculate one move at a time. Finish it before you start the next.', 'Choose first moves that give him the fewest replies: checks and big captures.', 'After his reply, look again for new checks and captures.'], mem: 'Me, him, me' },
    { ply: 5, file: 5, name: 'Keep the picture in your head', who: 'Club player', tips: ['After every half-move say what changed: which square is now empty, who is now loose.', 'A piece that left a square does not defend or block from there any more.', 'Stop after two moves and look at the whole picture, then go on.'], mem: 'Empty square, new line, loose piece' },
    { ply: 7, file: 7, name: 'Compare candidate moves', who: 'Strong player', tips: ['Write two or three candidate moves in your head before you calculate any.', 'Give each line one word at the end: winning, better, equal, worse.', 'Do not jump between lines. Finish one, then the next.'], mem: 'List first, then one line at a time' },
    { ply: 9, file: 9, name: 'Quiet and in-between moves', who: 'Expert', tips: ['Before you take back, look for a stronger check or threat first (in-between move).', 'At the end of the checks, look for one quiet move that makes two threats.', 'He also has in-between moves. Look for his checks at every step.'], mem: 'Stop before you recapture' },
    { ply: 11, file: 11, also: 13, name: 'Long forcing lines', who: 'Master', tips: ['Long lines are possible when he has only one or two replies. Follow checks.', 'Use stepping stones: after every four half-moves make the picture clear again.', 'If he has three good replies, stop calculating and judge.'], mem: 'Forced moves go far' },
    { ply: 15, file: 15, name: 'Think backwards, see to the end', who: 'Professional', tips: ['Picture the end first: which mate or which win do you want?', 'Ask which pieces must stand where, then find the moves that bring them there.', 'In endgames count the pawn race before you move.'], mem: 'End picture first' },
  ];
  const DB = {};
  const load = p => (DB[p] ? Promise.resolve(DB[p]) : fetch(`calc/data/p${p}.json`).then(r => { if (!r.ok) throw new Error('p' + p); return r.json(); }).then(j => (DB[p] = j)));
  const store = () => { P.calc = P.calc || {}; const c = P.calc; c.done = c.done || {}; c.seen = c.seen || []; c.lab = c.lab || { n: 0, ok: 0, run: 0, best: 0, method: 'adam', level: 0, view: 'solve' }; return c; };
  const shuffle = L => Bu.shuffle(L);
  async function puzzles(lv, n, easy) {
    const l = LEVELS[lv]; let rows = await load(l.file); if (l.also) rows = rows.concat(await load(l.also));
    const seen = new Set(store().seen), fresh = rows.filter(r => !seen.has(r[0])), from = fresh.length >= n ? fresh : rows;
    const pool = easy ? from.slice().sort((a, b) => a[1] - b[1]).slice(0, Math.max(n * 8, Math.ceil(from.length / 4))) : from;
    return shuffle(pool).slice(0, n).map(r => puzzle(r, lv));
  }
  function puzzle(r, lv) {
    const all = r[3].split(' '), c = at(r[2]), before = r[2], last = all[0]; const lm = mv(c, last);
    let line = all.slice(1); if (LEVELS[lv].reply) line = line.slice(0, 2);
    return { id: r[0], rating: r[1], before, last, lastSan: lm.san, fen: c.fen(), me: c.turn(), line, lv };
  }

  /* ---------- explanations ---------- */
  const sans = (fen, L) => { const c = at(fen); return L.map(u => mv(c, u).san); };
  const after = (fen, L) => { const c = at(fen); L.forEach(u => mv(c, u)); return c.fen(); };
  const forcing = fen => { const M = at(fen).moves({ verbose: true }); return { checks: M.filter(m => /[+#]/.test(m.san)), caps: M.filter(m => m.captured), all: M }; };
  const short = L => (L.length ? L.slice(0, 8).map(m => m.san).join(', ') + (L.length > 8 ? ` and ${L.length - 8} more` : '') : 'none');
  const mat = (fen, me) => (fen.split(' ')[1] === me ? 1 : -1) * S.scan(fen).mat.diff;
  const matWords = d => (d > 0 ? `you are ${d} point${d > 1 ? 's' : ''} ahead` : d < 0 ? `you are ${-d} point${d < -1 ? 's' : ''} behind` : 'material is equal');
  const does = (fen, u, next) => S.does(fen, u, next).map(d => d.t);
  const arrows = (L, k) => L.slice(0, 6).map(m => [m.from, m.to, k]);
  function passed(fen, c) {
    const b = S.read(fen), out = [];
    b.forEach((p, i) => { if (!p || p.t !== 'p' || p.c !== c) return; const q = S.sq(i), f = q.charCodeAt(0), r = +q[1];
      if (!b.some((x, j) => { if (!x || x.t !== 'p' || x.c === c) return false; const s = S.sq(j); return Math.abs(s.charCodeAt(0) - f) <= 1 && (c === 'w' ? +s[1] > r : +s[1] < r); })) out.push(q); });
    return out;
  }
  function weakPawns(fen, c) {
    const files = {}; S.read(fen).forEach((p, i) => { if (p && p.t === 'p' && p.c === c) { const f = S.sq(i).charCodeAt(0); files[f] = (files[f] || []).concat(S.sq(i)); } });
    return Object.keys(files).filter(f => !files[+f - 1] && !files[+f + 1]).flatMap(f => files[f]).concat(Object.values(files).filter(L => L.length > 1).flat());
  }
  const targetWords = p => { const k = S.key({ fen: p.fen, line: p.line }); return k.k === 'mate' ? ['his king', k.sq] : k.k === 'queen' ? [`the queening square ${k.sq}`, k.sq] : k.k === 'square' ? [`the square ${k.sq}`, k.sq] : [`the ${NAME[k.piece]} on ${k.sq}`, k.sq]; };

  /* the steps of the method before the calculation */
  function before(p, m) {
    const f = p.fen, me = p.me, sc = S.scan(f), F = forcing(f), mine = sc.own.filter(x => x.f === 0 && !x.pawn), his = sc.his.filter(x => !x.pawn || x.f > 0), lastAr = [[p.last.slice(0, 2), p.last.slice(2, 4), 'his']], lastSays = does(p.before, p.last);
    const frame = (h, t, o) => Object.assign({ h, t, fen: f, ar: [], sq: [] }, o);
    if (m === 'adam') {
      const [tw, tsq] = targetWords(p), d = mat(f, me);
      return [
        frame(`Guard: what did ${esc(p.lastSan)} do?`, [`His last move was <b>${esc(p.lastSan)}</b>.`, ...(at(f).in_check() ? ['<b>You are in check.</b> Answer it first.'] : []), ...lastSays.slice(0, 2).map(Bu.hisWords), mine.length ? `Your pieces to watch: ${mine.map(x => x.sq).join(', ')}.` : 'None of your pieces is loose now.'], { ar: lastAr, sq: mine.map(x => [x.sq, 'own']) }),
        frame('Strike: targets, checks, captures', [his.length ? `His weak spots: ${his.slice(0, 4).map(x => x.sq).join(', ')} (red).` : 'None of his pieces is loose.', `Your checks: <b>${short(F.checks)}</b>.`, `Your captures: <b>${short(F.caps)}</b>.`], { sq: his.slice(0, 6).map(x => [x.sq, 'hit']), ar: arrows(F.checks, 'move') }),
        frame('Read: the position', [`Material: ${matWords(d)}.`, d < 0 ? 'You are behind, so you need something strong: mate, a big gain or a draw.' : d > 0 ? 'You are ahead: the safe winning line is good enough.' : 'Equal material: one target decides.']),
        frame(`Aim: ${esc(tw)}`, [`In this position the target is <b>${esc(tw)}</b>. Calculate the moves that work against it first.`], { sq: [[tsq, 'hit']] }),
      ];
    }
    let threat = ['You are in check, so his threat is already on the board: answer the check.'], tar = lastAr;
    if (!at(f).in_check()) { const h = forcing(turned(f)), mate = h.all.find(x => /#/.test(x.san)), caps = h.caps.filter(x => x.captured !== 'p').sort((a, b) => VAL[b.captured] - VAL[a.captured]);
      threat = ['Pretend you do not move. What would he play?', mate ? `<b>Danger: ${esc(mate.san)} would be mate.</b>` : h.checks.length ? `His checks: ${short(h.checks)}.` : 'He has no check.', caps.length ? `He could take: ${short(caps)}.` : 'He could take no piece.']; tar = arrows(mate ? [mate] : caps.slice(0, 3), 'his'); }
    const pm = passed(f, me), ph = passed(f, opp(me)), wm = weakPawns(f, me), wh = weakPawns(f, opp(me)), d = mat(f, me), [tw, tsq] = targetWords(p);
    return [
      frame(`Threat: what does he want after ${esc(p.lastSan)}?`, [`His last move was <b>${esc(p.lastSan)}</b>.`, ...threat], { ar: tar }),
      frame('Tactics: what is already there?', [...sc.his.filter(x => !x.pawn).slice(0, 3).map(x => `His side: ${x.t}`), ...sc.own.filter(x => !x.pawn).slice(0, 2).map(x => `Your side: ${x.t}`), ...(sc.his.some(x => !x.pawn) || sc.own.some(x => !x.pawn) ? [] : ['No loose piece and no pin for either side.'])], { sq: [...sc.his.map(x => [x.sq, 'hit']), ...sc.own.map(x => [x.sq, 'own'])].slice(0, 8) }),
      frame('Pawns', [`Passed pawns: yours ${list(pm)}, his ${list(ph)}.`, `Lonely or doubled pawns: yours ${list(wm)}, his ${list(wh)}.`], { sq: [...pm.map(q => [q, 'ok']), ...wh.map(q => [q, 'hit'])] }),
      frame('Plan', [`Material: ${matWords(d)}. The point to work against is <b>${esc(tw)}</b>.`, pm.length ? 'You have a passed pawn: can it run?' : d > 0 ? 'You are ahead: take the safe way.' : 'Make your pieces work together against that point.'], { sq: [[tsq, 'hit']] }),
    ];
  }
  /* one frame for each half-move */
  function ply(p, i) {
    const fen = after(p.fen, p.line.slice(0, i)), u = p.line[i], c = at(fen), mine = c.turn() === p.me, F = forcing(fen), m = mv(c, u), says = does(fen, u, p.line[i + 1]).slice(0, 3).map(t => (mine ? t : Bu.hisWords(t)));
    const why = [];
    if (mine) why.push(i === 0 ? `Candidates: ${F.checks.length} check${F.checks.length === 1 ? '' : 's'}, ${F.caps.length} capture${F.caps.length === 1 ? '' : 's'}, out of ${F.all.length} moves.` : `Look again: ${F.checks.length} check${F.checks.length === 1 ? '' : 's'}, ${F.caps.length} capture${F.caps.length === 1 ? '' : 's'} now.`);
    else why.push(F.all.length === 1 ? '<b>His only move.</b>' : `<b>His best reply.</b> He has ${F.all.length} moves. ${at(fen).in_check() ? 'He is in check: run, take or block.' : `His checks: ${short(F.checks)}. His captures: ${short(F.caps)}.`}`);
    return { h: `${i + 1}. ${mine ? 'You play' : 'He replies'} ${esc(m.san)}`, t: [...why, ...says], fen: c.fen(), last: u.slice(0, 4), ar: [[u.slice(0, 2), u.slice(2, 4), mine ? 'move' : 'his']], sq: [] };
  }
  function end(p, m) {
    const fen = after(p.fen, p.line), c = at(fen), d0 = mat(p.fen, p.me), d1 = mat(fen, p.me), line = sans(p.fen, p.line);
    return { h: 'Move: the whole line', fen, ar: [], sq: [], t: [`<b>${line.map(esc).join(' &nbsp;')}</b>`, c.in_checkmate() ? 'It ends in <b>mate</b>.' : d1 > d0 ? `You win material: ${d1 - d0} point${d1 - d0 > 1 ? 's' : ''}.` : 'The position at the end is good for you.', LEVELS[p.lv].reply ? 'The second move is his best reply.' : `Say it before you move: “${esc(line[0])}, because of ${esc(targetWords(p)[0])}.”`, `🧠 ${LEVELS[p.lv].mem}`] };
  }
  const walk = (p, m) => [...before(p, m), ...p.line.map((u, i) => ply(p, i)), end(p, m)];

  /* ---------- the screen ---------- */
  let main = null, R = null, key = '', timer = 0, serial = 0;
  const G = (act, v, text, cls = 'ghost', off) => `<button class="btn ${cls}" data-calc="${act}" data-v="${v}" ${off ? 'disabled' : ''}>${text}</button>`;
  const head = (t, back) => `<div class="phead"><a class="btn back ghost" href="#${back}">‹ Back</a><h2>${t}</h2></div>`;
  const page = (t, back, body) => { main.innerHTML = `<div class="stack trn acr calc">${head(t, back)}${body}</div>`; };
  const row = (href, ic, a, b, off) => `<a class="card trow ${off ? 'disabled' : ''}" ${off ? '' : `href="#${href}"`}><span class="tpc">${ic}</span><span class="tn"><b>${a}</b><small>${b}</small></span><span class="tst">›</span></a>`;
  const open = m => (P.unlockAll ? LEVELS.length : (store().done[m] || 0) + 1);
  function home() {
    page('How to Calculate', 'learn', `<section class="card acpanel"><p><b>Calculating means:</b> see my move, find his best reply, see my next move, and judge the end. One <b>half-move (ply)</b> is one move by one side. You go from 1 half-move to 15 and more.</p><p>Long lines work when his replies are forced. Nobody sees 17 half-moves in every position.</p></section>
      ${row('learn/calc/adam', '🧠', 'Calculate like Adam', `Guard, Strike, Read, Aim, Calculate, Move. ${store().done.adam || 0} of 8 passed.`)}
      ${row('learn/calc/fhk', '⚙️', 'Calculate like FHK', `Threat, Tactics, Pawns, Plan, Calculate, Move. ${store().done.fhk || 0} of 8 passed.`)}
      ${row('learn/calc/lab', '🧮', 'Calculation Lab', 'Puzzles without end. Solve them yourself or watch them step by step.')}`);
  }
  function section(m) {
    const M = METHODS[m];
    page(M.long, 'learn/calc', `<section class="card acpanel"><p><b>The method:</b></p><ol>${M.about.map(x => `<li>${x}</li>`).join('')}</ol><p class="acnote">From: ${M.from} Each level: the rule, one solved example, 2 with help, 10 alone. 8 right opens the next level.</p></section>` +
      LEVELS.map((l, i) => { const ok = i < open(m), done = i < (store().done[m] || 0); return row(`learn/calc/level/${m}/${i}`, done ? '✅' : ok ? '▶️' : '🔒', `Level ${i + 1}: ${l.name}`, `${l.who}. ${l.ply === 15 ? '15 to 17' : l.ply === 11 ? '11 to 13' : l.ply} half-move${l.ply > 1 ? 's' : ''}.${ok ? '' : ` Pass level ${i} first.`}`, !ok) + `<div class="dlinks"><a class="btn ghost" href="#learn/calc/lab/${m}/${i}">♾ Practise level ${i + 1} without end</a></div>`; }).join(''));
  }

  /* a session: a level (intro, example, help, alone) or the lab */
  async function startLevel(m, lv) {
    const L = await puzzles(lv, 13, true), steps = [{ kind: 'intro' }, { kind: 'watch', p: L[0], title: 'A solved example' }, ...L.slice(1, 3).map((p, i) => ({ kind: 'solve', p, help: 1, title: `With help ${i + 1} of 2` })), ...L.slice(3, 13).map((p, i) => ({ kind: 'solve', p, title: `Alone ${i + 1} of 10`, score: 1 }))];
    R = { m, lv, steps, i: -1, ok: 0, back: `learn/calc/${m}` }; next();
  }
  async function startLab(m, lv) {
    const c = store().lab; if (m) { c.method = m; c.level = lv; save(); }
    R = { m: c.method, lv: c.level, lab: 1, back: 'learn/calc' }; await nextLab();
  }
  async function nextLab() {
    const c = store().lab, mine = R, [p] = await puzzles(R.lv, 1, false); if (R !== mine) return;
    set({ kind: c.view, p, title: `Puzzle rating ${p.rating}` });
  }
  function next() {
    R.i++; if (R.i >= R.steps.length) return finish(); set(R.steps[R.i]);
  }
  function set(step) {
    clearTimeout(timer); const p = step.p;
    R.s = Object.assign({ ply: 0, w: 0, sel: '', msg: '', tries: 0, hint: 0 }, step);
    if (p) { const s = store(); s.seen = [p.id, ...s.seen.filter(x => x !== p.id)].slice(0, 1500); }
    if (step.kind === 'watch') R.s.frames = walk(p, R.m);
    if (step.kind === 'solve') { R.s.fen = p.fen; R.s.last = p.last; if (LEVELS[p.lv].reply) { R.s.fen = after(p.fen, p.line.slice(0, 1)); R.s.last = p.line[0]; R.s.ply = 1; } }
    serial++; draw();
    const l = main.querySelector('.calc'); if (l && l.getBoundingClientRect().top < 0) l.scrollIntoView();
  }
  function finish() {
    const pass = R.ok >= 8, d = store().done; if (pass) d[R.m] = Math.max(d[R.m] || 0, R.lv + 1); save(); const more = pass && R.lv + 1 < LEVELS.length;
    R.s = { kind: 'over' };
    page(`Level ${R.lv + 1}`, R.back, `<section class="card tend"><span class="tbig">${pass ? '🏆' : '🔁'}</span><h3>${R.ok} of 10 alone</h3><p>${pass ? (more ? 'Level passed. The next level is open.' : 'You passed the last level.') : 'You need 8 of 10. Read the tips, practise in the lab, then try again.'}</p><div class="tnav">${more ? `<a class="btn main" href="#learn/calc/level/${R.m}/${R.lv + 1}">Level ${R.lv + 2}</a>` : G('again', '', 'Again', 'main')}<a class="btn ghost" href="#learn/calc/lab/${R.m}/${R.lv}">Practise</a></div></section>`);
  }
  const tipsHTML = (lv, open_) => `<details class="card acpart bwords" ${open_ ? 'open' : ''}><summary><span><b>💡 Tips and tricks</b><small>Remember: ${LEVELS[lv].mem}</small></span></summary><ul>${LEVELS[lv].tips.map(x => `<li>${x}</li>`).join('')}</ul></details>`;
  function labBar() {
    if (!R.lab) return '';
    const c = store().lab, opt = (v, t, on) => `<option value="${v}" ${on ? 'selected' : ''}>${t}</option>`;
    return `<div class="card buctl calcctl"><label>Method<select data-calcset="method">${Object.keys(METHODS).map(m => opt(m, METHODS[m].name, c.method === m)).join('')}</select></label>
      <label>Depth<select data-calcset="level">${LEVELS.map((l, i) => opt(i, `${i + 1}: ${l.ply === 15 ? '15 to 17' : l.ply === 11 ? '11 to 13' : l.ply} half-move${l.ply > 1 ? 's' : ''}`, c.level === i)).join('')}</select></label>
      <label>I want to<select data-calcset="view">${opt('solve', 'Solve it myself', c.view === 'solve')}${opt('watch', 'Watch step by step', c.view === 'watch')}</select></label></div>
      <p class="acnote">Solved ${c.ok} of ${c.n} at the first try · in a row ${c.run} · best ${c.best}</p>`;
  }
  const turnLine = (p, fen) => `<p class="dturn"><span><i class="${p.me}"></i>You are <b>${side(p.me)}</b></span><span><i class="${fen.split(' ')[1]}"></i><b>${side(fen.split(' ')[1])}</b> to move</span></p>`;
  function draw() {
    const s = R.s, p = s.p, M = METHODS[R.m], l = LEVELS[R.lv], title = R.lab ? 'Calculation Lab' : `${M.name} · Level ${R.lv + 1}`;
    if (s.kind === 'over') return;
    if (s.kind === 'intro') return page(title, R.back, `<section class="card acpanel"><h3>${l.name}</h3><p><b>The method:</b> ${M.steps.join(' → ')}</p><ul>${l.tips.map(x => `<li>${x}</li>`).join('')}</ul><p>🧠 <b>Remember: ${l.mem}</b></p><div class="tnav">${G('next', '', 'Show me an example ›', 'main')}</div></section>`);
    let board, panel;
    if (s.kind === 'watch') {
      const f = s.frames[s.w], n = s.frames.length;
      board = Bu.board(at(f.fen), p.me === 'b', { last: f.last, slide: f.last && s.go > 0, n: serial, ar: f.ar, sq: f.sq });
      panel = `${turnLine(p, f.fen)}<div class="tnav">${G('back', '', '‹ Back', 'ghost', !s.w)}${s.w < n - 1 ? G('fwd', '', 'Next ›', 'main') : G(R.lab ? 'more' : 'next', '', R.lab ? 'Next puzzle ›' : 'Continue ›', 'main')}</div>
        <div class="tnav">${G('auto', '', s.auto ? '⏸ Stop' : '▶ Auto play')}${G('try', '', '✋ Solve it myself')}</div>
        <section class="card acpanel"><div class="actop"><span>${s.title || ''}</span><span>${s.w + 1} / ${n}</span></div><h3>${f.h}</h3>${f.t.map(t => `<p>${t}</p>`).join('')}</section>`;
    } else {
      const c = at(s.fen), over = s.done !== undefined, left = p.line.length - s.ply;
      board = Bu.board(c, p.me === 'b', { last: s.last, slide: s.slide, n: serial, sel: s.sel, live: !over, ar: s.ar || [], sq: s.hint > 1 && !over ? [[p.line[s.ply].slice(0, 2), 'ok']] : [] });
      const done = sans(p.fen, p.line.slice(0, s.ply));
      panel = `${turnLine(p, s.fen)}<section class="card acpanel"><div class="actop"><span>${s.title || ''}</span><span>${over ? '' : `${left} half-move${left > 1 ? 's' : ''} to go`}</span></div>
        <h3>${over ? (s.done ? 'Right.' : 'This was the line.') : LEVELS[p.lv].reply ? `You played ${esc(sans(p.fen, p.line.slice(0, 1))[0])}. Play his best reply.` : 'Calculate to the end first, then play your move.'}</h3>
        <p class="acnote">His last move: ${esc(p.lastSan)}${done.length ? ` · Line so far: ${done.map(esc).join(' ')}` : ''}</p>${s.msg ? `<div class="tmsg ${s.good ? 'good' : 'bad'}" role="status">${s.msg}</div>` : ''}
        ${s.help && !over ? `<p><b>Help:</b> ${M.steps.slice(0, 4).join(', ')} first. The target is <b>${esc(targetWords(p)[0])}</b>.</p>` : ''}${s.hint && !over ? `<p><b>Hint:</b> the target is ${esc(targetWords(p)[0])}.${s.hint > 1 ? ' Move the piece marked green.' : ''}</p>` : ''}
        <div class="tnav">${over ? `${G('watch', '', '🎬 Watch step by step')}${G(R.lab ? 'more' : 'next', '', R.lab ? 'Next puzzle ›' : 'Continue ›', 'main')}` : `${G('hint', '', 'Hint')}${G('give', '', 'Show me')}`}</div></section>`;
    }
    page(title, R.back, `${labBar()}<div class="calcgrid"><div>${board}</div><div>${panel}${tipsHTML(R.lv, false)}</div></div>`);
  }

  /* ---------- solving ---------- */
  function solved(ok) {
    const s = R.s; s.done = ok && !s.tries && !s.hint; s.sel = '';
    if (R.lab) { const c = store().lab; c.n++; if (s.done) { c.ok++; c.run++; c.best = Math.max(c.best, c.run); } else c.run = 0; } else if (s.score && s.done) R.ok++;
    if (s.done && window.Progress) Progress.addXP(2); save();
  }
  function play(u) {
    const s = R.s, p = s.p, c = at(s.fen), m = mv(c, u); if (!m) return;
    const want = p.line[s.ply], right = m.from + m.to + (m.promotion || '') === want || (s.ply === p.line.length - 1 && c.in_checkmate());
    s.sel = ''; s.slide = false;
    if (!right) { s.tries++; s.good = false; const h = forcing(c.fen()); const reply = h.all.find(x => /#/.test(x.san)) || h.caps.sort((a, b) => VAL[b.captured] - VAL[a.captured])[0] || h.checks[0];
      s.msg = `<b>${esc(m.san)}</b> is not it. ${LEVELS[p.lv].reply ? 'Look at his checks and captures again.' : reply ? `He can answer ${esc(reply.san)}. Find a stronger move.` : 'Find a stronger move.'}`; serial++; return draw(); }
    s.fen = c.fen(); s.last = want.slice(0, 4); s.slide = true; s.ply++; s.good = true; serial++; s.hint = 0;
    if (s.ply >= p.line.length) { s.msg = `<b>${esc(m.san)}</b> ${does(after(p.fen, p.line.slice(0, -1)), want)[0] || ''}`; solved(true); return draw(); }
    s.msg = `<b>${esc(m.san)}</b>: correct. Now his reply…`; s.wait = true; draw();
    const mine = s; timer = setTimeout(() => { if (R.s !== mine) return; const d = at(s.fen), y = mv(d, p.line[s.ply]); s.fen = d.fen(); s.last = p.line[s.ply].slice(0, 4); s.slide = true; s.ply++; s.wait = false; serial++; s.msg = `He replies <b>${esc(y.san)}</b>. Your move.`; draw(); }, 800);
  }
  function auto() {
    const s = R.s; clearTimeout(timer); if (!s.auto) return;
    timer = setTimeout(() => { if (R.s !== s || !s.auto || !main.querySelector('.calc')) return; if (s.w >= s.frames.length - 1) { s.auto = false; return draw(); } s.w++; s.go = 1; serial++; draw(); auto(); }, 3200);
  }
  function click(e) {
    if (!R || !main || !main.querySelector('.calc')) return false;
    const el = e.target.closest('[data-calc]'), s = R.s;
    if (!el) {
      const cell = e.target.closest('.calc .board [data-sq]'); if (!cell || s.kind !== 'solve' || s.done !== undefined || s.wait) return false;
      const q = cell.dataset.sq, c = at(s.fen), pc = c.get(q);
      if (pc && pc.color === c.turn()) { s.sel = s.sel === q ? '' : q; s.slide = false; draw(); return true; }
      if (s.sel) { const m = c.moves({ verbose: true }).find(x => x.from === s.sel && x.to === q); if (m) play(s.sel + q + (m.promotion ? (s.p.line[s.ply][4] || 'q') : '')); }
      return true;
    }
    e.preventDefault(); const a = el.dataset.calc;
    if (a === 'next') next(); else if (a === 'more') nextLab(); else if (a === 'again') startLevel(R.m, R.lv);
    else if (a === 'fwd' || a === 'back') { s.auto = false; clearTimeout(timer); s.go = a === 'fwd' ? 1 : -1; s.w += s.go; serial++; draw(); }
    else if (a === 'auto') { s.auto = !s.auto; draw(); auto(); }
    else if (a === 'try') { if (s.score && s.watched) return true; set({ kind: 'solve', p: s.p, title: s.title, help: s.help }); }
    else if (a === 'watch') { const t = s.title; s.kind = 'watch'; s.frames = walk(s.p, R.m); s.w = 0; s.go = 0; s.title = t; draw(); }
    else if (a === 'hint') { s.hint++; s.slide = false; draw(); }
    else if (a === 'give') { solved(false); s.msg = ''; s.kind = 'watch'; s.frames = walk(s.p, R.m); s.w = 0; s.go = 0; draw(); }
    return true;
  }
  document.addEventListener('change', e => { const x = e.target.closest && e.target.closest('[data-calcset]'); if (!x || !R || !R.lab) return; const c = store().lab; c[x.dataset.calcset] = x.dataset.calcset === 'level' ? +x.value : x.value; save(); R.m = c.method; R.lv = c.level;
    if (x.dataset.calcset === 'level') nextLab(); else set({ kind: c.view, p: R.s.p, title: R.s.title }); });

  function view(r) {
    main = document.getElementById('main');
    const k = r.join('/');
    if (!r[0] || (r[0] === 'level' && !METHODS[r[1]])) { key = ''; R = null; return home(); }
    if (METHODS[r[0]]) { key = ''; R = null; return section(r[0]); }
    if (k === key && R && R.s) return R.s.kind === 'over' ? undefined : draw();
    key = k; R = null; page('How to Calculate', 'learn/calc', '<p class="muted center">Loading…</p>');
    const fail = e => { console.error(e); key = ''; page('How to Calculate', 'learn/calc', '<div class="card"><p>Open this once with internet so the positions can be saved on this device.</p></div>'); };
    if (r[0] === 'level') { const m = r[1], lv = Math.max(0, Math.min(LEVELS.length - 1, +r[2] || 0, open(m) - 1)); startLevel(m, lv).catch(fail); }
    else startLab(METHODS[r[1]] ? r[1] : '', Math.max(0, Math.min(LEVELS.length - 1, +r[2] || 0))).catch(fail);
  }
  const card = () => `<a class="card trow tcard" href="#learn/calc"><span class="tpc">🧮</span><span class="tn"><b>How to Calculate</b><small>Like Adam and like FHK, from 1 to 17 half-moves. With the Calculation Lab.</small></span><span class="tst">›</span></a>`;
  window.CalcCourse = { view, click, card, LEVELS, get run() { return R; } };
})();
