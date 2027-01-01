/* The Burger Technique player: every question and every explanation of the course (burger/course.js) and the Burger Lab (burger-lab/).
   A run is a list of tasks { k, ... }. Whatever is asked is then explained on the board, one frame after the other:
     frame { h, t: [html], fen, flip, last, sq: [[square, colour]], ar: [[from, to, colour, number]], dim: [squares], items: [{ t, sq, ar }] }
   Tasks: walk (frames to read), pairs (take equal pieces off the board), mat (the count), count (attackers and defenders of one piece), tap (targets of a side),
     finger, name, sweep, sign, recall, safe (is this move safe), blind (see the position after some moves), move (find the move, with the whole line).
   Saved in the course progress as P.burger, see fresh(). The host gives Burger.host = { root(), draw(), xp(n) }. */
(() => {
  const S = window.BurgerScan, B = window.BurgerPatterns, { FINGERS, PATTERNS, byId, LEVELS, levelOf } = B, { NAME, VAL, ix, sq: SQ, list } = S;
  const COL = { hit: '#d62828', guard: '#1565c0', line: '#8a3fc2', move: '#1a8f3c', his: '#555', own: '#e07b00', ok: '#1a8f3c' };
  const KEYNAME = { hit: 'red: attacks', guard: 'blue: guards', line: 'purple: one line', move: 'green: your move', his: 'grey: his move' };
  const KEY = 'chesscourse.progress.v1', GAPS = [0, 1, 2, 4, 8, 16, 32], TOP = 5;
  const e = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pl = (n, w) => `${n} ${w}${Math.abs(n) === 1 ? '' : 's'}`, pick = L => L[Math.floor(Math.random() * L.length)], shuffle = L => { const a = L.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sgn = n => (n > 0 ? '+' + n : n < 0 ? '−' + -n : '0'), day = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
  const opp = c => (c === 'w' ? 'b' : 'w'), side = c => (c === 'w' ? 'White' : 'Black');

  /* ---------- saved progress ---------- */
  const fresh = () => ({ les: {}, pat: {}, miss: {}, mat: { n: 0, ok: 0, run: 0, best: 0, fast: 0 }, seen: [], lab: { lv: 0, mode: 'full', pat: 'all' }, depth: { lv: 1, by: {}, up: 0, down: 0 }, dream: { n: 0, ok: 0, run: 0, best: 0, by: {} }, exam: null, n: 0, ok: 0 });
  const inApp = () => typeof P !== 'undefined' && typeof save === 'function';
  let own = null;
  const st = () => { if (inApp()) { const B0 = P.burger = P.burger || {}, f = fresh(); for (const k in f) if (B0[k] === undefined) B0[k] = f[k]; return B0; } if (!own) { let p = null; try { p = JSON.parse(localStorage.getItem(KEY)); } catch (x) { /* first run */ } own = Object.assign(fresh(), p && p.burger); } return own; };
  function keep(xp = 0) {
    if (inApp()) { save(); if (xp) Burger.host.xp(xp); return; }
    try { const p = JSON.parse(localStorage.getItem(KEY)) || { v: 1 }; p.burger = st(); if (xp) p.xp = (p.xp || 0) + xp; localStorage.setItem(KEY, JSON.stringify(p)); } catch (x) { /* storage full */ }
  }
  /* pattern memory: [stage, due day, right, wrong]. A right answer on or after the due day moves it up; a miss brings it back tomorrow */
  const pat = id => st().pat[id], due = () => Object.keys(st().pat).filter(id => byId[id] && pat(id)[1] <= day()), mastered = id => !!pat(id) && pat(id)[0] >= TOP;
  function learnPat(id) { const T = st(); if (!T.pat[id]) T.pat[id] = [1, day() + 1, 0, 0]; }
  function grade(id, ok) {
    const x = pat(id); if (!x) return; x[ok ? 2 : 3]++;
    if (!ok) { x[0] = Math.max(1, x[0] - 2); x[1] = day() + 1; } else if (x[1] <= day()) { x[0] = Math.min(GAPS.length - 1, x[0] + 1); x[1] = day() + GAPS[x[0]]; }
  }

  /* ---------- puzzles ---------- */
  const DB = {}, load = f => (DB[f] ? Promise.resolve(DB[f]) : fetch(`${Burger.base}data/${f}.json`).then(r => { if (!r.ok) throw new Error(f); return r.json(); }).then(j => (DB[f] = j)));
  const mv = s => SQ(s.charCodeAt(0) - 63) + SQ(s.charCodeAt(1) - 63) + (s[2] ? 'qrbn'['!#$%'.indexOf(s[2])] : '');
  const decode = t => (t ? t.split(',').map(x => { const m = x.match(/^([?-~]{2}[!#$%]?)(-?\d+)(.*)$/); return { u: mv(m[1]), v: +m[2], r: (m[3].match(/[?-~]{2}[!#$%]?/g) || []).map(mv) }; }) : []);
  const puzzle = r => ({ id: r[0], rating: r[1], fen: r[2], line: r[3].split(' '), pats: r[4], raw: r[5], me: r[2].split(' ')[1] });
  const at = (p, i) => decode(p.raw[i]);
  const good = (best, v) => (best >= 900 ? v >= 500 : v >= best - 6 || (v >= 40 && v >= best * .6));        // as in tools/burger/engine.py
  const play = (c, u) => c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' });
  const after = (fen, L) => { const c = new Chess(fen); L.forEach(u => play(c, u)); return c; };
  const san = (fen, u) => { const m = play(new Chess(fen), u); return m ? m.san : u; };
  /* one new puzzle of a pattern and level, not seen lately; the nearest level when there is none */
  async function fetchOne(id, lv, not = []) {
    const ix0 = await load('index'), L = ix0[id] || [], order = [0, 1, -1, 2, -2, 3, -3, 4, -4].map(d => lv + d).filter(l => L[l]);
    for (const l of order) { const rows = (await load(`${id}-${l}`)).filter(r => !st().seen.includes(r[0]) && !not.includes(r[0])); if (rows.length) return puzzle(pick(rows)); }
    return puzzle(pick(await load(`${id}-${order[0]}`)));
  }
  const seen = id => { const T = st(); T.seen = [id, ...T.seen.filter(x => x !== id)].slice(0, 600); };
  const words = v => (v >= 900 ? `you mate in ${1000 - v}` : v >= 60 ? 'you are winning' : v >= 25 ? 'you are clearly better' : v >= 8 ? 'you are a little better' : v > -8 ? 'it is about equal' : v > -25 ? 'he is a little better' : v > -60 ? 'he is clearly better' : v > -900 ? 'he is winning' : `he mates in ${1000 + v}`);

  /* ---------- explanations: frames ---------- */
  const GROUPS = [['Queens', ['q'], 9], ['Rooks', ['r'], 5], ['Bishops and knights', ['b', 'n'], 3], ['Pawns', ['p'], 1]];
  function leftOver(fen) {                                       // squares of the pieces that find no partner
    const b = S.read(fen), dim = [], keepSq = [], steps = [];
    for (const [n, ts, v] of GROUPS) {
      const of = c => b.map((x, i) => (x && x.c === c && ts.includes(x.t) ? i : -1)).filter(i => i >= 0), w = of('w'), k = of('b'), m = Math.min(w.length, k.length);
      // same piece first (bishop with bishop), so that the pairs look natural
      const pair = (A, C) => { const a = A.slice(), c = C.slice(), out = []; for (const same of [true, false]) for (const i of a.slice()) { const j = c.find(y => !same || b[y].t === b[i].t); if (j === undefined) continue; out.push(i, j); a.splice(a.indexOf(i), 1); c.splice(c.indexOf(j), 1); } return [out, a, c]; };
      const [out, a, c] = pair(w, k); dim.push(...out.map(SQ)); keepSq.push(...a.map(i => [SQ(i), 'w', v]), ...c.map(i => [SQ(i), 'b', v])); steps.push({ n, m, w: w.length, b: k.length, v, dim: dim.slice(), rest: [...a, ...c].map(SQ) });
    }
    return { dim, keepSq, steps };
  }
  const GOAL = d => (d <= -2 ? 'You have less material. Winning a little is not enough: look to win a lot, to give mate, or to draw by repeated checks.' : d >= 2 ? 'You have more material. Choose the safe way: win more only if it is risk free. Every fair exchange helps you.' : 'Material is about equal. One clear target is enough to decide the game.');
  function matFrames(fen) {
    const me = fen.split(' ')[1], L = leftOver(fen), d = S.scan(fen).mat.diff, F = [{ h: 'Step 1: count the material', fen, t: ['Do not add up all the pieces. Cross out equal pairs (his knight with your knight), and count only what is left.', 'Points: queen 9, rook 5, bishop 3, knight 3, pawn 1.'] }];
    for (const s of L.steps) if (s.w || s.b) F.push({ h: s.n, fen, dim: s.dim, sq: s.rest.map(q => [q, 'own']), t: [`White ${s.w}, Black ${s.b}. ${s.m ? `Take away ${pl(s.m, 'pair')}.` : 'No pair to take away.'} ${s.w === s.b ? 'Nothing is left.' : `${s.w > s.b ? 'White' : 'Black'} keeps ${Math.abs(s.w - s.b)} extra: ${Math.abs(s.w - s.b) * s.v} point${Math.abs(s.w - s.b) * s.v === 1 ? '' : 's'}.`}`] });
    const sum = c => L.keepSq.filter(x => x[1] === c).map(x => x[2]), T = c => (sum(c).length ? `${sum(c).join(' + ')}${sum(c).length > 1 ? ' = ' + sum(c).reduce((a, x) => a + x, 0) : ''}` : '0');
    F.push({ h: `The count: ${sgn(d)} for ${side(me)}`, fen, dim: L.dim, sq: L.keepSq.map(x => [x[0], x[1] === me ? 'ok' : 'hit']), t: [`What is left for you: ${T(me)}. What is left for him: ${T(opp(me))}. So ${d ? `you are ${d > 0 ? 'ahead' : 'behind'} by ${Math.abs(d)}` : 'it is level'}.`, `<b>Your goal:</b> ${GOAL(d)}`] });
    return F;
  }
  const strong = x => !x.pawn || x.f > 0;
  const order = L => L.slice().sort((a, b) => (strong(b) - strong(a)) || (['free', 'short', 'equal', 'loose'].indexOf(a.k) - ['free', 'short', 'equal', 'loose'].indexOf(b.k)));
  function fingerFrame(fen, f, key) {
    const L = order(S.scan(fen).his.filter(x => x.f === f && (strong(x) || x.k !== 'equal'))), items = L.slice(0, 6).map(x => ({ t: x.t, sq: [[x.sq, 'hit'], ...(x.more || []).filter(q => q !== x.sq).map(q => [q, 'line'])], ar: x.ar, key: key && (x.sq === key || (x.more || []).includes(key)) }));
    return { h: `${FINGERS[f][1]} ${FINGERS[f][0]}: ${FINGERS[f][3]}`, fen, items, sq: items.map(x => x.sq[0]), ar: f === 0 ? [] : items.flatMap(x => x.ar), t: [items.length ? 'Tap a line to see only that one on the board.' : 'Nothing here. Go to the next finger.'] };
  }
  /* every target on the board, once each: how many were found and which one is fixed for the move */
  function foundList(fen) {
    const seen = {};
    for (const x of order(S.scan(fen).his.filter(y => strong(y) || y.k !== 'equal'))) if (!seen[x.sq]) seen[x.sq] = x;
    return Object.values(seen);
  }
  function fixedName(p) {
    if (p.quiet) return p.quiet.name;
    const k = S.key(p), b = S.read(p.fen), o = b[ix(k.sq)];
    if (k.k === 'mate') return `his king on ${k.sq}`;
    if (k.k === 'queen') return `the square ${k.sq}, where a pawn becomes a queen`;
    if (k.k === 'square' || !o) return `the square ${k.sq}`;
    return `the ${NAME[o.t]} on ${k.sq}`;
  }
  function foundFrame(fen, p) {
    const L = foundList(fen), k = p && !p.quiet ? S.key(p) : null, isKey = x => !!k && (x.sq === k.sq || (x.more || []).includes(k.sq));
    const items = L.map(x => ({ t: `${FINGERS[x.f][1]} ${x.t}`, sq: [[x.sq, 'hit']], ar: x.ar, key: isKey(x) }));
    const sq = items.map(x => x.sq[0]); if (k && !L.some(isKey)) sq.push([k.sq, 'line']);
    const t = [L.length ? `<b>Total targets found: ${L.length}.</b> Tap a line to see only that one.` : '<b>Total targets found: 0.</b> Nothing is weak yet.'];
    if (p) t.push(`<b>🎯 Target fixed: ${fixedName(p)}.</b>${k && !L.some(isKey) ? ' It does not look weak yet: the moves make it a target.' : ''}`);
    return { h: `Targets found: ${L.length}`, fen, items, sq, t };
  }
  const targetFrames = (fen, key, p) => [...FINGERS.map((x, f) => fingerFrame(fen, f, key)), foundFrame(fen, p)];
  function ownFrame(fen) {
    const L = order(S.scan(fen).own.filter(x => (x.f === 0 && (!x.pawn || x.k !== 'equal')) || x.f === 3 || x.k === 'pin' || x.k === 'shield')).slice(0, 6), items = L.map(x => ({ t: x.t, sq: [[x.sq, 'own']], ar: x.ar }));
    return { h: 'Now look from his side: which of your pieces are targets for him?', fen, flip: true, items, sq: items.map(x => x.sq[0]), t: [items.length ? 'Imagine you are in his chair. These are your weak points.' : 'You have no weak point. You can look for your own chance without worry.'] };
  }
  const keyText = (p, k) => { if (p.quiet) return p.quiet.t; const x = S.scan(p.fen).his.filter(y => y.sq === k.sq || (y.more || []).includes(k.sq)); return k.k === 'mate' ? 'The target is his king.' : k.k === 'queen' ? `The target is the square ${k.sq}, where a pawn can become a queen.` : k.k === 'square' ? `The target is the square ${k.sq}.` : `The line wins the ${NAME[k.piece]}${k.sq === k.now ? ` on ${k.sq}` : `. It stands on ${k.sq} now and falls on ${k.now}`}.${x.length ? '' : ' It does not look weak yet: the moves make it a target.'}`; };
  /* what each move of the line does, one frame per move */
  function lineFrames(p, from = 0) {
    const F = [], me = p.me;
    p.line.forEach((u, i) => {
      if (i < from) return; const c = after(p.fen, p.line.slice(0, i)), f0 = c.fen(), mine = c.turn() === me, D = S.does(f0, u, p.line[i + 1]), m = play(c, u), all = at(p, i), v = (all.find(x => x.u === u) || {}).v;
      const t = D.slice(0, 5).map(d => mine ? d.t : hisWords(d.t)); if (!mine) { const o = all.filter(x => x.u !== u).slice(0, 2); if (o.length) t.push(`Other answers: ${o.map(x => `${e(san(f0, x.u))}${x.r[0] ? `, then ${e(san(after(f0, [x.u]).fen(), x.r[0]))}` : ''} (${words(x.v)})`).join('; ')}.`); }
      F.push({ h: `${mine ? 'You play' : 'He answers'} ${e(m.san)}`, fen: c.fen(), last: u.slice(0, 4), slide: true, ar: D.flatMap(d => d.ar).slice(0, 6), sq: [...new Set(D.flatMap(d => d.sq))].filter(q => q !== u.slice(2, 4)).map(q => [q, mine ? 'hit' : 'own']), t: [...t, ...(mine && v !== undefined && i === p.line.length - 1 ? [`<b>Now ${words(v)}.</b>`] : [])] });
    });
    return F;
  }
  const hisWords = t => t.replace(/\byour\b/g, '§').replace(/\bhis king\b/g, 'your king').replace(/\bso he must\b/g, 'so you must').replace(/§/g, 'his').replace(/it is his move. He must/, 'it is your move. You must').replace(/helps him/, 'helps you').replace(/what he has/, 'what you have');
  function scoreFrame(p) {
    if (p.quiet) return null;
    const a = S.score(p.fen), c = after(p.fen, p.line), k = S.key(p); if (k.k === 'mate') return null;
    const swap = c.fen().replace(/ [wb] /, ` ${p.me} `), z = S.score(swap);
    return { h: 'The threat score', fen: c.fen(), t: [`Before: you could win ${a[0]}, he could win ${a[1]}. That is ${a[0]}–${a[1]}.`, `After the line: ${z[0]}–${z[1]}.${k.gain ? ` Material changed by ${sgn(k.gain)}.` : ''}`, 'A good move does not only raise your score. The best move also lowers his.'] };
  }
  /* tempting moves that fail, each with his answer */
  function wrongFrames(p, n = 2) {
    if (p.book) return [];
    const all = at(p, 0), best = Math.max(...all.map(x => x.v)), F = [];
    const L = all.filter(x => !good(best, x.v) && x.r[0]).map(x => { const D = S.does(p.fen, x.u), y = D.map(d => d.k); return { x, D, w: (y.includes('take') ? 3 : 0) + (y.includes('fork') ? 4 : 0) + (y.some(k => /check/.test(k)) ? 3 : 0) + (y.includes('hit') ? 2 : 0) + (y.includes('threat') ? 3 : 0) }; }).filter(o => o.w > 1).sort((a, b) => b.w - a.w || b.x.v - a.x.v).slice(0, n);
    for (const { x, D } of L) { const c = after(p.fen, [x.u]), f1 = c.fen(), name = san(p.fen, x.u), s2 = san(f1, x.r[0]), R = S.does(f1, x.r[0], x.r[1]); play(c, x.r[0]);
      F.push({ h: `Why not ${e(name)}?`, fen: p.fen, ar: [[x.u.slice(0, 2), x.u.slice(2, 4), 'line']], t: ['<b>Everything goes back.</b> This is the position before your move.', `Now look at the tempting move <b>${e(name)}</b>.`] },
        { h: `You play ${e(name)}`, fen: f1, last: x.u.slice(0, 4), slide: true, ar: [[x.r[0].slice(0, 2), x.r[0].slice(2, 4), 'his']], t: [`It looks good. ${D[0].t}`, `But he plays ${e(s2)} (grey arrow).`] },
        { h: `${e(name)} fails to ${e(s2)}`, fen: c.fen(), last: x.r[0].slice(0, 4), slide: true, ar: R.flatMap(d => d.ar).slice(0, 4), t: [...R.slice(0, 3).map(d => hisWords(d.t)), `<b>Now ${words(x.v)}.</b> The right move: ${words(best)}.`] }); }
    return F;
  }
  function ruleFrame(p) { const q = byId[p.pats[0]]; if (!q) return null; return { h: `📒 Remember: ${q.name}`, fen: p.fen, last: '', ar: [[p.line[0].slice(0, 2), p.line[0].slice(2, 4), 'move', 1]], t: [`<b>Sign:</b> ${q.see}`, `<b>Rule:</b> ${q.rule}`, `<b>Ask yourself:</b> ${q.ask}`, `<b>Common mistake:</b> ${q.trap}`], card: 1 }; }
  function keyFrame(p) { if (p.quiet) return { h: p.quiet.name, fen: p.fen, sq: p.quiet.sq, ar: [[p.line[0].slice(0, 2), p.line[0].slice(2, 4), 'move', 1]], t: [p.quiet.t, p.quiet.plan, `The move is <b>${e(san(p.fen, p.line[0]))}</b>.`] }; const k = S.key(p), q = byId[p.pats[0]], D = S.does(p.fen, p.line[0], p.line[1]); return { h: 'Step 3: the move that attacks the target', fen: p.fen, sq: [[k.sq, 'hit']], ar: [[p.line[0].slice(0, 2), p.line[0].slice(2, 4), 'move', 1]], t: [keyText(p, k), ...(q ? [`Finger: ${FINGERS[q.f][1]} ${FINGERS[q.f][0]}. Pattern: <b>${q.name}</b>. ${q.rule}`] : []), `So the move is <b>${e(san(p.fen, p.line[0]))}</b>. ${D[0] ? D[0].t : ''}`] }; }
  /* the whole burger on one position */
  const fullFrames = p => [...matFrames(p.fen), ...targetFrames(p.fen, S.key(p).sq, p), ownFrame(p.fen), keyFrame(p), ...lineFrames(p), scoreFrame(p), ...wrongFrames(p), ruleFrame(p)].filter(Boolean);
  const reviewFrames = p => [foundFrame(p.fen, p), keyFrame(p), ...lineFrames(p), scoreFrame(p), ...wrongFrames(p), ruleFrame(p)].filter(Boolean);

  /* ---------- the layout ---------- */
  /* Board, its buttons right under it, then the words. All of it fits the window: only the words scroll, and only when they are long (burger.css, .bufit). */
  let seenHead = '', seenY = 0;
  document.addEventListener('scroll', e => { if (e.target.matches && e.target.matches('.bufit .acpanel')) seenY = e.target.scrollTop; }, true);
  function fit(root) {
    const left = root.querySelector('.acleft'), panel = root.querySelector('.acpanel'), box = root.querySelector('.bufit'); if (!left || !panel || !box) return;
    if (!left.querySelector('.bwrap')) return size(box);                  // no board (the five fingers): long answers stay with their question
    const bar = document.createElement('div'); bar.className = 'labbtn';
    const ask = panel.querySelector('.bustep, .topts'), h = panel.querySelector('h3'); if (ask && h) bar.append(h);      // the question stays with its answers
    panel.querySelectorAll('.bustep, .topts, .tnav, .acsee').forEach(x => bar.append(x)); if (bar.querySelectorAll('.bustep').length === 1) bar.classList.add('one');      // plus, minus and Check in one row
    left.append(bar);
    size(box); const head = panel.textContent.slice(0, 80); if (head === seenHead) panel.scrollTop = seenY; else seenY = 0; seenHead = head;
  }
  /* inside the app, the room left between its header and its menu is measured (the lab page does this in CSS) */
  function size(box) {
    if (document.documentElement.classList.contains('burgerlab')) return;
    box.style.removeProperty('--bw');
    let h = Math.round(innerHeight - box.getBoundingClientRect().top - scrollY - 8); box.style.setProperty('--h', h + 'px');
    const left = box.querySelector('.acleft'), grid = box.querySelector('.acgrid');      // long answers under the board: the board gives up the room
    if (innerHeight >= 560 && left.querySelector('.bwrap')) {
      const extra = left.offsetHeight + (innerWidth >= 760 ? 0 : 100) - grid.clientHeight;
      if (extra > 0) box.style.setProperty('--bw', Math.max(230, left.offsetWidth - extra) + 'px');
    }
    const over = document.scrollingElement.scrollHeight - innerHeight; if (over > 0) box.style.setProperty('--h', Math.max(420, h - over) + 'px');
  }
  addEventListener('resize', () => { const b = document.querySelector('.bufit'); if (b) size(b); });

  /* ---------- the run ---------- */
  let R = null, T = null, drag = null, serial = 0;
  function start(o) { R = Object.assign({ i: -1, log: [], misses: {} }, o); next(); }
  function next() {
    R.i++; T = null; if (R.i >= R.items.length) { if (R.more) { const run = R; run.wait = true; Burger.host.draw(); run.more().then(L => { if (R !== run) return; run.wait = false; if (!L) return finish(); run.items.push(...L); run.i--; next(); }, () => { if (R === run) { run.wait = false; run.fail = true; run.i--; Burger.host.draw(); } }); return; } return finish(); }
    open(R.items[R.i]); Burger.host.draw(); toTop();
  }
  function finish() { R.end = true; const x = R.done ? R.done(R) : 0; keep(x || 0); Burger.host.draw(); }
  const toTop = () => { const b = Burger.host.root(), l = b && b.querySelector('.acleft'); if (l && l.getBoundingClientRect().top < 0) l.scrollIntoView({ block: 'start' }); };
  function open(x) {
    T = { x, fen: x.fen || (x.p && x.p.fen) || '', tap: [], n: 0, a: 0, d: 0, tries: 0, t0: Date.now(), k: x.k, ply: 0 };
    if (x.k === 'walk') T.walk = x.frames.filter(Boolean);
    if (x.k === 'move') { T.c = new Chess(T.fen); T.last = ''; }
    if (x.k === 'pairs') T.off = [];
    if (T.walk) T.w = 0;
  }
  /* the first answer counts. ok: right at once */
  function mark(ok, note, frames, kind) {
    T.over = true; T.ok = ok; T.note = note; T.walk = frames && frames.length ? frames.filter(Boolean) : null; T.w = 0; T.ms = Date.now() - T.t0;
    if (!T.logged) { T.logged = true; R.log.push({ k: T.k, ok, p: T.x.p && T.x.p.id, ms: T.ms }); const M = st(); M.n++; if (ok) M.ok++; if (!ok && kind) { M.miss[kind] = (M.miss[kind] || 0) + 1; R.misses[kind] = (R.misses[kind] || 0) + 1; } if (T.x.on) T.x.on(ok, T); }
    keep(); Burger.host.draw();
  }

  /* questions with buttons: { q, t, opts: [[label, right, reason]] } */
  function choice(x) {
    if (T.ch) return T.ch;
    if (x.k === 'ask') return (T.ch = x);
    if (x.k === 'finger') { const f = [...new Set(x.p.pats.map(id => byId[id].f))]; T.ch = { q: 'Which finger is used here?', opts: FINGERS.map((y, i) => [`${y[1]} ${y[0]}`, f.includes(i)]), frames: () => f.map(i => fingerFrame(x.p.fen, i, S.key(x.p).sq)).concat(keyFrame(x.p)), kind: FINGERS[f[0]][0] }; }
    if (x.k === 'name') { const q = byId[x.p.pats[0]], no = PATTERNS.filter(y => !x.p.pats.includes(y.id)), same = shuffle(no.filter(y => y.f === q.f)).slice(0, 1); T.ch = { q: 'Which pattern is on the board?', opts: shuffle([q, ...same, ...shuffle(no.filter(y => !same.includes(y))).slice(0, 3 - same.length)]).map(y => [y.name, y.id === q.id]), frames: () => [keyFrame(x.p), ruleFrame(x.p)], kind: FINGERS[q.f][0] }; }
    if (x.k === 'sign') { const q = byId[x.id], no = shuffle(PATTERNS.filter(y => y.id !== q.id && y.id !== 'sacrifice')).slice(0, 3); const how = Math.floor(Math.random() * 2); T.ch = how ? { q: 'You see this sign on the board. Which pattern is it?', t: q.see, opts: shuffle([q, ...no]).map(y => [y.name, y === q]) } : { q: `${q.name}: what is the rule?`, opts: shuffle([q, ...no]).map(y => [y.rule, y === q]) }; T.ch.note = `<b>${q.name}.</b> ${q.rule}`; }
    if (x.k === 'safe') { T.ch = { q: `Is ${e(san(x.p.fen, x.u))} a good move here?`, t: 'Before you say yes, think of his best reply. Look at his checks and captures, then at your unprotected pieces.', opts: [['Yes, it is good', x.good], ['No, he has a good reply', !x.good]], kind: 'Safety', frames: () => {
      const y = at(x.p, 0).find(m => m.u === x.u), best = Math.max(...at(x.p, 0).map(m => m.v)), c = after(x.p.fen, [x.u]), f1 = c.fen(), F = [{ h: `After ${e(san(x.p.fen, x.u))}`, fen: f1, last: x.u.slice(0, 4), slide: true, t: S.does(x.p.fen, x.u, y.r[0]).slice(0, 3).map(d => d.t), ar: y.r[0] ? [[y.r[0].slice(0, 2), y.r[0].slice(2, 4), 'his']] : [] }];
      if (y.r[0]) { const D = S.does(f1, y.r[0], y.r[1]), s = san(f1, y.r[0]); play(c, y.r[0]); F.push({ h: `His best answer: ${e(s)}`, fen: c.fen(), last: y.r[0].slice(0, 4), slide: true, ar: D.flatMap(d => d.ar).slice(0, 4), t: [...D.slice(0, 3).map(d => hisWords(d.t)), `<b>Now ${words(y.v)}.</b>${x.good ? '' : ` The right move was ${e(san(x.p.fen, x.p.line[0]))}: ${words(best)}.`}`] }); }
      return x.good ? F : F.concat(reviewFrames(x.p)); } }; }
    return T.ch;
  }

  /* ---------- drawing ---------- */
  const xy = (q, flip) => { const f = q.charCodeAt(0) - 97, r = +q[1]; return flip ? [7.5 - f, r - .5] : [f + .5, 8.5 - r]; };
  function overlay(ar, sq, flip) {
    const rings = sq.map(([q, k]) => { const [x, y] = xy(q, flip); return `<circle cx="${x}" cy="${y}" r=".44" fill="none" stroke="${COL[k] || k}" stroke-width=".09"/>`; }).join('');
    return `<svg viewBox="0 0 8 8" aria-hidden="true">${rings}${numbersOnTop(ar.map(([a, b, k, n]) => { const [x1, y1] = xy(a, flip), [x2, y2] = xy(b, flip), c = COL[k] || k, t = Math.atan2(y2 - y1, x2 - x1), h = d => `${x2 - .42 * Math.cos(t + d)},${y2 - .42 * Math.sin(t + d)}`, mx = x1 + (x2 - x1) * .42, my = y1 + (y2 - y1) * .42;
      return `<g opacity=".86"><line x1="${x1}" y1="${y1}" x2="${x2 - .25 * Math.cos(t)}" y2="${y2 - .25 * Math.sin(t)}" stroke="${c}" stroke-width=".12" stroke-linecap="round"/><polygon points="${x2},${y2} ${h(.5)} ${h(-.5)}" fill="${c}"/>${n ? `<circle cx="${mx}" cy="${my}" r=".2" fill="${c}" stroke="#fff" stroke-width=".04"/><text x="${mx}" y="${my + .09}" font-size=".26" font-weight="700" text-anchor="middle" fill="#fff">${n}</text>` : ''}</g>`; }).join(''))}</svg>`;
  }
  function board(c, flip, o = {}) {
    const tg = o.sel ? Board.legalTargets(c.fen(), o.sel) : [], chk = c.in_check() ? c.turn() : ''; let out = '';
    for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
      const file = 'abcdefgh'[flip ? 7 - f : f], rank = flip ? r + 1 : 8 - r, q = file + rank, p = c.get(q), cls = ['sq', (f + r) % 2 ? 'dk' : 'lt'];
      if (o.last && o.last.slice(0, 2) === q) cls.push('hfrom'); if (o.last && o.last.slice(2, 4) === q) cls.push('hto'); if (o.sel === q) cls.push('sel'); if ((o.bad || []).includes(q)) cls.push('bad'); if ((o.on || []).includes(q)) cls.push('thint');
      if ((o.dim || []).includes(q)) cls.push('budim'); if (p && p.type === 'k' && p.color === chk) cls.push('chk'); if (tg.includes(q)) cls.push(p ? 'tcap' : 'tdot');
      out += `<button class="${cls.join(' ')}" data-sq="${q}" aria-label="${q}${p ? ' ' + Board.pieceName(p.color, p.type) : ''}">${f === 0 ? `<em class="rk">${rank}</em>` : ''}${r === 7 ? `<em class="fl">${file}</em>` : ''}${p ? Board.piece(p.color, p.type) : ''}</button>`;
    }
    return `<div class="bwrap"><div class="board tap ${o.live ? 'acboard' : ''}" role="grid" aria-label="Chess board" ${o.slide && o.last ? `data-mv="${o.last}" data-pos="bu${o.n}"` : ''}>${out}</div>${(o.ar || []).length || (o.sq || []).length ? overlay(o.ar || [], o.sq || [], flip) : ''}${o.promo ? `<div class="ppromo" role="dialog" aria-label="Promote to">${['q', 'r', 'b', 'n'].map(x => `<button class="pc ${c.turn()} p-${x.toUpperCase()}" data-bu="promo" data-v="${x}" aria-label="${NAME[x]}"></button>`).join('')}</div>` : ''}</div>${window.Calc && !o.cover ? `<div class="cmrow">${Calc.btn(c.fen(), flip)}</div>` : ''}`;
  }
  const btn = (v, t, cls = 'main', x = '') => `<button class="btn ${cls}" data-bu="${v}" ${x}>${t}</button>`;
  const stepper = (id, v, label) => `<div class="bustep"><span>${label}</span><button class="btn ghost" data-bu="less" data-v="${id}" aria-label="${label} less">−</button><output>${id === 'n' ? sgn(v) : v}</output><button class="btn ghost" data-bu="plus" data-v="${id}" aria-label="${label} more">+</button></div>`;
  const RAIL = [['mat', '1 Count'], ['tap', '2 Targets'], ['own', '2 Turn round'], ['move', '3 Move']];
  const railOf = x => (['mat', 'pairs'].includes(x.k) ? 'mat' : x.k === 'tap' && x.side === 'own' ? 'own' : ['tap', 'count', 'finger', 'name'].includes(x.k) ? 'tap' : ['move', 'safe'].includes(x.k) ? 'move' : '');
  function html() {
    if (!R) return ''; if (R.fail) return `<div class="card"><p>This part is not saved on this device yet. Open it once with internet.</p>${btn('retry', 'Try again')}</div>`;
    if (R.wait || (!T && !R.end)) return '<p class="muted center">Loading…</p>'; if (R.end) return R.over ? R.over(R) : overHTML();
    const x = T.x, me = x.flipW || (T.walk && T.walk[T.w] && T.walk[T.w].me) || T.fen.split(' ')[1] || (T.walk ? T.walk[T.w].fen.split(' ')[1] : 'w'), on = railOf(x), rail = x.p && x.set ? `<div class="acrail burail">${RAIL.filter(r => R.items.some(y => y.p === x.p && railOf(y) === r[0])).map(r => `<span class="${r[0] === on ? 'on' : ''}">${r[1]}</span>`).join('')}</div>` : '';
    return `${rail}<div class="tbar" role="progressbar" aria-label="Progress"><i style="width:${Math.round(100 * (R.more ? (R.log.length % 10) / 10 : R.i / R.items.length))}%"></i></div><div class="acgrid"><div class="acleft">${boardHTML(x, me)}</div><section class="card acpanel" aria-live="polite">${panel(x, me)}</section></div>`;
  }
  function boardHTML(x, me) {
    const f = T.walk && T.walk[T.w];
    if (f) { const it = f.items && f.items[T.item], c = new Chess(), flip = (me === 'b') !== !!f.flip; c.load(f.fen); const ar = it ? it.ar : f.ar || [], keys = [...new Set(ar.map(a => a[2]))];
      return board(c, flip, { last: f.last, slide: f.slide && T.go > 0, n: serial, sq: it ? it.sq : f.sq || [], ar, dim: f.dim }) + turnHTML(f.fen, me) + (keys.length ? `<p class="acnote">${keys.map(k => KEYNAME[k]).filter(Boolean).join(', ')}</p>` : ''); }
    if (x.k === 'recall' || x.k === 'sign' || x.k === 'sweep') return `<div class="buhand">${FINGERS.map((y, i) => `<div class="${x.id && byId[x.id].f === i && (T.over || T.show) ? 'on' : ''}"><i>${y[1]}</i><b>${x.k === 'sweep' && !T.over ? (T.tap.length > i ? FINGERS[T.tap[i]][0] : '?') : y[0]}</b><small>${y[2]}</small></div>`).join('')}</div>`;
    const c = T.c || new Chess(x.show || T.fen), flip = (me === 'b') !== (x.k === 'tap' && x.side === 'own');
    if (x.cover) { const z = new Chess(x.show || T.fen); z.clear(); return `<div class="bucover">${board(z, flip, { on: T.tap, cover: 1 })}</div><p class="acnote">The board is hidden. Keep the picture in your head.</p>`; }
    if (x.k === 'blind') return board(c, flip, { on: T.tap }) + turnHTML(T.fen, me);
    return board(c, flip, { last: T.last, slide: T.slide, n: serial, sel: T.sel, on: x.k === 'tap' ? T.tap : [], sq: x.k === 'count' ? [[x.sq, 'line']] : [], ar: T.ar || (x.k === 'safe' ? [[x.u.slice(0, 2), x.u.slice(2, 4), 'move']] : []), dim: T.off, live: x.k === 'move' || x.k === 'hunt', promo: T.promo }) + turnHTML(T.fen, me);
  }
  const turnHTML = (fen, me) => `<p class="acturn"><span>You are ${side(me)}</span><span>${side(fen.split(' ')[1])} to move</span></p>`;
  /* auto play: the walkthrough turns its own pages, slower where there is more to read */
  let timer = 0;
  const PACE = [['Slow', 1.6], ['Normal', 1], ['Fast', .55]];
  function autoNext(f) {
    clearTimeout(timer); if (!st().play) return; const me = T, w = T.w, chars = [f.h, ...(f.t || [])].join(' ').replace(/<[^>]+>/g, '').length;
    const go = () => { if (T !== me || T.w !== w || !st().play) return; const b = document.querySelector('[data-bu="auto"]'); if (!b) return; if (document.querySelector('.cmov') || document.hidden) return void (timer = setTimeout(go, 1000)); const n = document.querySelector(`[data-bu="${w === T.walk.length - 1 ? 'next' : 'fwd'}"]`); if (n) n.click(); };
    timer = setTimeout(go, Math.min(16000, Math.max(3000, 1500 + chars * 55)) * PACE[st().pace ?? 1][1]);
  }
  const autoBar = () => `<div class="tnav buauto">${btn('auto', st().play ? '⏸ Stop' : '▶ Auto play', 'ghost')}${st().play ? btn('pace', `Speed: ${PACE[st().pace ?? 1][0]}`, 'ghost') : ''}</div>`;
  function framePanel() {
    const f = T.walk[T.w], n = T.walk.length, last = T.w === n - 1;
    autoNext(f);
    return `<div class="actop"><span>${T.x.title || (T.over ? 'On the board, step by step' : '')}</span><span>${T.w + 1} / ${n}</span></div><h3>${f.h}</h3>${(f.t || []).map(t => `<p>${t}</p>`).join('')}
      ${f.items && f.items.length ? `<div class="buitems">${f.items.map((x, i) => `<button class="${T.item === i ? 'on' : ''}" data-bu="item" data-v="${i}">${x.t}${x.key ? ' <b>⭐ This one decides.</b>' : ''}</button>`).join('')}</div>` : ''}
      <div class="tnav">${btn('back', '‹ Back', 'ghost', T.w ? '' : 'disabled')}${last ? btn('next', 'Continue ›') : btn('fwd', 'Next ›')}</div>${!last && T.over ? '<button class="acsee" data-bu="next">Skip to the next question</button>' : ''}${autoBar()}`;
  }
  const verdict = () => `<div class="tmsg ${T.ok ? 'good' : 'bad'}" role="status"><b>${T.ok ? 'Right.' : 'Not quite.'}</b> ${T.note || ''}</div>`;
  function panel(x, me) {
    if (x.k === 'walk') return framePanel();
    if (T.over) return verdict() + (T.walk ? framePanel() : `<div class="tnav">${btn('next', 'Continue ›')}</div>`);
    const top = `<div class="actop"><span>${x.title || (x.p && R.lab ? `${LEVELS[levelOf(x.p.rating)][0]} · ${x.p.rating}` : '')}</span><span>${R.more ? '' : `${R.i + 1} / ${R.items.length}`}</span></div>`;
    if (x.k === 'pairs') { const L = leftOver(T.fen), left = L.dim.length - T.off.length; return `${top}<h3>Cross out the equal pieces</h3><p>Tap one of your pieces, then a piece of his with the same value. Both are removed from the count. Bishop and knight count as equal.</p>${T.msg ? `<div class="tmsg bad">${T.msg}</div>` : ''}<p class="acnote">${left ? `${pl(left / 2, 'pair')} still on the board.` : 'No equal pair is left. Now count what you see.'}</p>${left ? '' : matAsk()}${left ? `<div class="tnav">${btn('give', 'Show me', 'ghost')}</div>` : ''}`; }
    if (x.k === 'mat') return `${top}<h3>How many points are you ahead or behind?</h3><p>Cross out equal pairs in your head. Count only what is left: queen 9, rook 5, bishop and knight 3, pawn 1.</p>${x.sans ? `<p>Play these moves in your head first, then count:</p><p class="bumoves">${x.sans.map(e).join(' &nbsp; ')}</p>` : ''}${matAsk()}`;
    if (x.k === 'count') { const p = S.read(T.fen)[ix(x.sq)], w = p.c === me ? 'his' : 'your'; return `${top}<h3>Count the ${NAME[p.t]} on ${x.sq}</h3><p>How many of ${w} pieces attack it, and how many of ${w === 'his' ? 'your' : 'his'} own pieces protect it? Count the king too.</p>${stepper('a', T.a, 'Attackers')}${stepper('d', T.d, 'Defenders')}<div class="tnav">${btn('count', 'Check')}</div>`; }
    if (x.k === 'tap') return `${top}<h3>${x.side === 'own' ? 'Turned round: tap your own weak pieces' : 'Tap his targets'}</h3><p>${x.side === 'own' ? 'Tap your pieces (not pawns) that have no defender, or as many attackers as defenders, or more.' : 'Tap every piece of his (not pawns) that has no defender, or as many attackers as defenders, or more. Also tap the king if he is in danger.'}</p><p class="acnote">${T.tap.length ? `Tapped: ${T.tap.join(', ')}` : 'Tap again to remove one.'}</p><div class="tnav">${btn('tap', T.tap.length ? 'Check my targets' : 'There is none')}</div>`;
    if (x.k === 'blind') return `${top}<h3>See it in your head</h3><p>The board will not move. Play these moves only in your mind:</p><p class="bumoves">${x.sans.map(e).join(' &nbsp; ')}</p><p>${x.q}</p><p class="acnote">${T.tap.length ? `Tapped: ${T.tap.join(', ')}` : 'Tap the square where it will be after these moves.'}</p>${x.sub ? `<p class="acnote">${x.sub}</p>` : ''}<div class="tnav">${btn('blind', 'Check', 'main', T.tap.length ? '' : 'disabled')}</div>`;
    if (x.k === 'slow') { const n = x.sans.length, i = T.n; return i < n ? `${top}<h3>Move ${i + 1} of ${n}: ${e(x.sans[i])}</h3><p>Do not touch the board. Make this move slowly in your head. Then notice:</p><ul class="acul">${x.notes[i].map(t => `<li>${t}</li>`).join('')}</ul><p class="acnote">So far: ${x.sans.slice(0, i + 1).map(e).join(' ')}</p><div class="tnav">${btn('slow', i === n - 1 ? 'I see it' : 'I see it, next move')}</div>`
      : `${top}<h3>How clear is the picture in your head?</h3><p>Be honest. The questions after this will check it.</p><div class="topts acw">${[100, 80, 60, 40, 20].map(v => `<button class="opt" data-bu="clear" data-v="${v}">${v}%</button>`).join('')}</div>`; }
    if (x.k === 'sweep') return `${top}<h3>The five fingers of step 2</h3><p>Tap them in order, from the thumb to the little finger.</p><div class="topts">${(T.opts = T.opts || shuffle([0, 1, 2, 3, 4])).filter(i => !T.tap.includes(i)).map(i => `<button class="opt" data-bu="sweep" data-v="${i}">${FINGERS[i][0]}</button>`).join('')}</div>`;
    if (x.k === 'recall') { const q = byId[x.id]; return `${top}<h3>${q.name}</h3><p>Say it aloud: what is the sign, and what is the rule? Then look.</p>${T.show ? `<div class="tmsg"><p><b>Sign:</b> ${q.see}</p><p><b>Rule:</b> ${q.rule}</p><p><b>Ask yourself:</b> ${q.ask}</p></div><div class="tnav">${btn('knew', 'Not yet', 'ghost', 'data-v="0"')}${btn('knew', 'I knew it', 'main', 'data-v="1"')}</div>` : `<div class="tnav">${btn('show', 'Show the rule')}</div>`}`; }
    if (x.k === 'move') return movePanel(x, me, top);
    if (x.k === 'hunt') { const found = x.L.filter((y, i) => (T.found || []).includes(i)), left = x.L.length - found.length;
      return `${top}<h3>Play every ${x.kind} you have, one by one</h3><p>Make each ${x.kind} on the board: tap your piece, then the square.</p>${T.msg ? `<div class="tmsg ${T.bad ? 'bad' : 'good'}" role="status">${T.msg}</div>` : ''}<p><b>Found: ${found.length}</b>${found.length ? ` · ${found.map(y => e(y.san)).join(', ')}` : ''}${left ? '' : ' (all of them)'}</p><div class="tnav">${btn('huntdone', found.length ? 'That is all' : 'There is none')}${btn('huntshow', 'Show the rest', 'ghost')}</div>`; }
    if (x.k === 'cands') { const row = (n, L) => `<p><b>${n} (${L.length}):</b> ${L.length ? L.map(y => e(y.san)).join(', ') : 'none'}</p>`;
      return `${top}<h3>Your candidate list</h3>${row('Checks', x.sets.check)}${row('Captures', x.sets.capture)}${row('Threats', x.sets.threat)}${[...x.sets.check, ...x.sets.capture, ...x.sets.threat].some(y => x.p.line[0].startsWith(y.from + y.to)) ? '' : '<p><b>Careful:</b> the best move here is not in these lists. Add the quiet moves that work against your target.</p>'}<p>Calculate checks first, then captures, then threats.</p><div class="tnav">${btn('next', 'Continue ›')}</div>`; }
    if (x.k === 'cm') return `${top}<h3>Calculate on the calculation board</h3><p>Play <b>every half-move yourself</b>: your move, then <b>his best reply</b>, until the end of the line. A weak move for either side is not accepted.</p><p>${x.p.line.length} half-move${x.p.line.length > 1 ? 's' : ''} to find.</p><div class="tnav">${btn('cm', '🧮 Open the calculation board')}${btn('cmskip', 'Skip', 'ghost')}</div>`;
    const ch = choice(x); return `${top}<h3>${ch.q}</h3>${ch.t ? `<p>${ch.t}</p>` : ''}<div class="topts">${ch.opts.map((o, i) => `<button class="opt" data-bu="opt" data-v="${i}">${o[0]}</button>`).join('')}</div>`;
  }
  const matAsk = () => `${stepper('n', T.n, 'Points')}<div class="tnav">${btn('mat', 'Check')}</div>`;
  function movePanel(x, me, top) {
    const q = byId[x.p.pats[0]];
    return `${top}<h3>${T.ply ? 'Go on. Find the next move' : 'Find the move'}</h3>${T.msg ? `<div class="tmsg ${T.bad ? 'bad' : 'good'}" role="status">${T.msg}</div>` : `<p>${x.hint ? `${x.hint}` : 'First say what the target is. Then attack two targets at once, or trap one, or save your piece while making a threat.'}</p>`}
      ${T.bad ? `<div class="tnav">${btn('again', 'Try again')}</div>` : ''}<div class="tnav">${q && !T.h ? btn('hint', 'Hint', 'ghost') : ''}${btn('give', 'Show me', 'ghost')}</div>${T.h ? `<p class="acnote">${T.h}</p>` : ''}`;
  }
  function overHTML() {
    const g = R.log.filter(x => x.ok).length, m = Object.entries(R.misses).sort((a, b) => b[1] - a[1]);
    return `<section class="card tend"><span class="tbig">🍔</span><h3>${e(R.title)}</h3><p>${g} of ${R.log.length} right at the first try.</p>${m.length ? `<p>Targets you missed most: <b>${m.slice(0, 2).map(x => e(x[0])).join(', ')}</b>. Look there first next time.</p>` : ''}${R.foot ? R.foot(R) : ''}<div class="tnav">${btn('restart', 'Again', 'ghost')}<a class="btn main" href="${R.back}">Done</a></div></section>`;
  }

  /* ---------- answers ---------- */
  function judgeTap() {
    const x = T.x, own = x.side === 'own', scan = S.scan(T.fen), L = own ? scan.own : scan.his, b = S.read(T.fen), must = [...new Set(L.filter(t => t.f === 0 && !t.pawn).map(t => t.sq))], k = x.p && !own ? S.key(x.p) : null;
    const fine = new Set([...L.flatMap(t => [t.sq]), ...(k ? [k.sq] : []), b.findIndex(p => p && p.t === 'k' && p.c === (own ? scan.me : scan.he))].map(q => (typeof q === 'number' ? SQ(q) : q)));
    const miss = must.filter(q => !T.tap.includes(q)), extra = T.tap.filter(q => !fine.has(q)), nm = q => `${NAME[(b[ix(q)] || { t: 'p' }).t]} ${q}`;
    const note = `${must.length ? `${must.length - miss.length} of ${pl(must.length, 'target')} found.` : 'There was no unprotected piece.'}${miss.length ? ` You missed: <b>${list(miss.map(nm))}</b>.` : ''}${extra.length ? ` Not a target: ${list(extra.map(nm))}, well guarded.` : ''}`;
    mark(!miss.length && !extra.length, note, own ? [ownFrame(T.fen)] : x.loose ? [fingerFrame(T.fen, 0)] : targetFrames(T.fen, k && k.sq, x.p), own ? 'Own weak pieces' : 'Loose');
  }
  function judgeMove(u) {
    const p = T.x.p; if (p.book) return judgeBook(u); const L = at(p, T.ply), best = Math.max(...L.map(y => y.v)), y = L.find(z => z.u === u) || L.find(z => z.u.slice(0, 4) === u.slice(0, 4)), f0 = T.c.fen(), name = san(f0, u), right = p.line[T.ply]; T.sel = '';
    if (u === right || (y && good(best, y.v))) {
      const other = u !== right; play(T.c, u); T.last = u.slice(0, 4); T.slide = !drag; serial++; T.ar = null; if (window.Board && Board.sound) try { Board.moveSound(T.c.history({ verbose: true }).pop(), T.c.in_check()); } catch (z) { /* no sound */ }
      if (other || T.ply + 1 >= p.line.length) return solved(other ? `${e(name)} is just as good. The main line is ${e(san(f0, right))}.` : `${e(name)}.`);
      const his = p.line[T.ply + 1], hs = san(T.c.fen(), his), D = S.does(f0, u, his); T.msg = `<b>${e(name)}.</b> ${D[0] ? D[0].t : ''} He answers ${e(hs)}.`; T.bad = false; T.h = ''; T.ply += 2; T.wait = true; Burger.host.draw();
      const me = T; setTimeout(() => { if (T !== me) return; T.wait = false; play(T.c, his); T.last = his.slice(0, 4); T.slide = true; serial++; Burger.host.draw(); }, 650); return;
    }
    // wrong: his answer on the board
    T.tries++; T.wrong = true; const k = S.key(p), q = byId[p.pats[0]], c = after(f0, [u]), r = y && y.r[0]; let t = `<b>${e(name)}</b> does not work.`;
    T.back = { fen: f0, last: T.last }; T.last = u.slice(0, 4); T.slide = true; serial++;
    if (r) { const rs = san(c.fen(), r), D = S.does(c.fen(), r, y.r[1]); T.ar = [[r.slice(0, 2), r.slice(2, 4), 'his']]; t += ` He plays ${e(rs)}. ${D[0] ? hisWords(D[0].t) : ''} Then ${words(y.v)}; with the right move ${words(best)}.`; } else if (c.in_stalemate()) t += ' It is stalemate: a draw.';
    if (T.tries > 1 || !q) t += `<b>The target you missed:</b> ${keyText(p, k)}`; else t += ` Look again with your ${FINGERS[q.f][2].toLowerCase()} ${FINGERS[q.f][1]}: ${FINGERS[q.f][3]}`;
    T.c = c; T.msg = t; T.bad = true; Burger.host.draw();
  }
  /* a position of the app's own book: the course moves are right */
  function judgeBook(u) {
    const p = T.x.p, f0 = T.c.fen(), name = san(f0, u); T.sel = '';
    if (p.book.includes(u)) { play(T.c, u); T.last = u.slice(0, 4); T.slide = !drag; serial++; return solved(u === p.line[0] ? `${e(name)}.` : `${e(name)} ${p.also || 'is also in your lessons'}. The first choice is ${e(san(f0, p.line[0]))}.`); }
    T.tries++; T.wrong = true; T.back = { fen: f0, last: T.last }; play(T.c, u); T.last = u.slice(0, 4); T.slide = true; serial++; T.msg = `<b>${e(name)}</b> ${p.no || 'is not the move of your lesson'}.${T.tries > 1 ? ` Look at ${p.line[0].slice(0, 2)}.` : ''}`; T.bad = true; Burger.host.draw();
  }
  function unwrong() { if (!T.bad) return; T.c = new Chess(T.back.fen); T.last = T.back.last; T.ar = null; T.bad = false; T.msg = ''; T.slide = false; }
  function solved(t) {
    const p = T.x.p, ok = !T.wrong && !T.gave, q = byId[p.pats[0]]; seen(p.id); T.c = after(p.fen, p.line);
    const ks = S.key(p), note = `${t} ${ok ? '' : `<b>The missed target:</b> ${keyText(p, ks)} Add it to your repertoire: ${q ? q.name : p.quiet ? p.quiet.name : 'the first unprotected piece'}.`}`;
    mark(ok, `${note} <br><b>Targets found: ${foundList(p.fen).length}. 🎯 Target fixed: ${fixedName(p)}.</b>`, reviewFrames(p), q ? FINGERS[q.f][0] : p.quiet ? p.quiet.name : 'Loose');
    if (!ok && R.again && q && !T.x.again) R.again(p, R);
  }
  function answerOpt(v) { const c = choice(T.x), o = c.opts[v]; mark(!!o[1], o[1] ? c.note || '' : `The answer: <b>${c.opts.filter(y => y[1]).map(y => y[0]).join(' or ')}</b>. ${c.note || ''}`, c.frames ? c.frames() : null, c.kind); }
  function judgeMat() {
    const d = S.scan(T.fen).mat.diff, ok = T.n === d && !T.gave, s = Math.round((Date.now() - T.t0) / 1000), M = st().mat; M.n++; if (ok) { M.ok++; M.run++; M.best = Math.max(M.best, M.run); if (T.k === 'mat' && (!M.fast || s < M.fast)) M.fast = s; } else M.run = 0;
    mark(ok, `The count is <b>${sgn(d)}</b>${ok ? `, in ${s} seconds.` : `. You said ${sgn(T.n)}.`} ${GOAL(d)}`, [...(T.x.frames || []), ...matFrames(T.fen)], 'Material count');
  }
  function squareTap(q) {
    if (!T || T.over || T.wait || T.walk) return; const x = T.x, me = T.fen.split(' ')[1];
    if (x.k === 'tap' || x.k === 'blind') { if (x.k === 'tap') { const p = S.read(T.fen)[ix(q)]; if (!p || (p.c === me) !== (x.side === 'own')) return; } T.tap = T.tap.includes(q) ? T.tap.filter(y => y !== q) : [...T.tap, q]; return Burger.host.draw(); }
    if (x.k === 'pairs') { const b = S.read(T.fen), p = b[ix(q)]; if (!p || p.t === 'k' || T.off.includes(q)) return; T.msg = ''; if (!T.sel) { T.sel = q; return Burger.host.draw(); } const o = b[ix(T.sel)];
      if (o.c === p.c) T.sel = q === T.sel ? '' : q; else { if (VAL[o.t] === VAL[p.t]) T.off.push(q, T.sel); else T.msg = `A ${NAME[o.t]} is ${VAL[o.t]}, a ${NAME[p.t]} is ${VAL[p.t]}. They are not equal.`; T.sel = ''; } return Burger.host.draw(); }
    if (x.k === 'hunt') { const c = new Chess(T.fen), p = c.get(q);
      if (p && p.color === c.turn()) { T.sel = T.sel === q ? '' : q; return Burger.host.draw(); }
      const m = T.sel && c.moves({ verbose: true }).find(y => y.from === T.sel && y.to === q); if (!m) return; T.sel = '';
      const i = x.L.findIndex(y => y.from === m.from && y.to === m.to); T.found = T.found || [];
      T.bad = i < 0; if (i < 0) { T.wrong = true; T.msg = `<b>${e(m.san)}</b> is not a ${x.kind}.`; } else { T.msg = `<b>${e(m.san)}</b>: ${T.found.includes(i) ? 'you already have it' : `yes, a ${x.kind}`}.`; if (!T.found.includes(i)) T.found.push(i); }
      T.ar = T.found.map(j => [x.L[j].from, x.L[j].to, INK[x.kind]]); return Burger.host.draw(); }
    if (x.k === 'move') { if (T.bad) return; const p = T.c.get(q);
      if (T.sel && T.sel !== q) { const L = T.c.moves({ verbose: true }).filter(m => m.from === T.sel && m.to === q); if (L.length > 1) { T.promo = T.sel + q; return Burger.host.draw(); } if (L.length) return judgeMove(L[0].from + L[0].to + (L[0].promotion || '')); }
      T.sel = p && p.color === T.c.turn() && T.sel !== q ? q : ''; Burger.host.draw(); }
  }
  /* clicks inside the page; true when it was ours */
  function click(ev) {
    const el = ev.target.closest('[data-bu]'); if (!el) { const s = ev.target.closest('.board [data-sq]'); if (!s || !R || !T) return false; if (drag && drag.done) { drag = null; return true; } squareTap(s.dataset.sq); return true; }
    const a = el.dataset.bu, v = el.dataset.v; if (!R) return false;
    if (a === 'huntdone' || a === 'huntshow') { const x = T.x, left = x.L.length - (T.found || []).length;
      if (a === 'huntdone' && left) { T.wrong = true; T.bad = true; T.msg = 'There is still at least one. Look at every piece of yours again.'; Burger.host.draw(); }
      else { T.ar = x.L.map(y => [y.from, y.to, INK[x.kind]]); mark(!T.wrong && a === 'huntdone', x.L.length ? `All the ${x.kind}s: <b>${x.L.map(y => e(y.san)).join(', ')}</b>.` : `There is no ${x.kind}.`); } }
    else if (a === 'cm') { const me = T, p = T.x.p; if (window.Calc) Calc.train(p.fen, p.me === 'b', p.line, () => { if (T === me && !T.over) mark(true, `The whole line is right: <b>${lineSans(p)}</b>.`); }); }
    else if (a === 'cmskip') { const p = T.x.p; mark(false, `The line was <b>${lineSans(p)}</b>.`); }
    else if (a === 'next') next(); else if (a === 'fwd' || a === 'back') { T.go = a === 'fwd' ? 1 : -1; T.w += T.go; T.item = undefined; serial++; Burger.host.draw(); toTop(); }
    else if (a === 'auto') { st().play = !st().play; keep(); Burger.host.draw(); } else if (a === 'pace') { st().pace = ((st().pace ?? 1) + 1) % PACE.length; keep(); Burger.host.draw(); }
    else if (a === 'item') { T.item = T.item === +v ? undefined : +v; T.go = 0; Burger.host.draw(); } else if (a === 'plus' || a === 'less') { T[v] += a === 'plus' ? 1 : -1; if (v !== 'n') T[v] = Math.max(0, T[v]); Burger.host.draw(); }
    else if (a === 'mat') judgeMat(); else if (a === 'tap') judgeTap(); else if (a === 'opt') answerOpt(+v);
    else if (a === 'count') { const w = countOf(T.fen, T.x.sq), ok = (T.a === w.a || T.a === w.a - w.pa) && (T.d === w.d || T.d === w.d - w.pd); mark(ok, `Attackers ${w.a}, defenders ${w.d}.${w.pa + w.pd ? ` ${w.pa + w.pd} of them ${w.pa + w.pd === 1 ? 'is' : 'are'} pinned to the king and cannot really take.` : ''}`, [{ h: w.h, fen: T.fen, sq: [[T.x.sq, 'line']], ar: w.ar, t: w.t }], 'Loose'); }
    else if (a === 'blind') { const ok = T.tap.slice().sort().join() === T.x.want.slice().sort().join(); mark(ok, `The answer: <b>${T.x.want.join(', ')}</b>.`, [{ h: 'The start', fen: T.fen, t: ['Now let us play the moves on the board.'] }, ...T.x.frames], 'Seeing ahead'); }
    else if (a === 'slow') { T.n++; Burger.host.draw(); } else if (a === 'clear') { R.clear = +v; next(); }
    else if (a === 'sweep') { T.tap.push(+v); if (T.tap.length < 5) Burger.host.draw(); else { const ok = T.tap.join() === '0,1,2,3,4'; mark(ok, FINGERS.map(f => `${f[1]} ${f[0]}`).join(', ') + '.'); } }
    else if (a === 'show') { T.show = true; Burger.host.draw(); } else if (a === 'knew') mark(v === '1', v === '1' ? '' : 'It will come again soon. Say the rule once more now.');
    else if (a === 'hint') { const q = byId[T.x.p.pats[0]], k = S.key(T.x.p); T.h = T.ply ? `Look at ${T.x.p.line[T.ply].slice(0, 2)}.` : `${FINGERS[q.f][1]} ${FINGERS[q.f][3]} ${keyText(T.x.p, k)}`; T.hinted = true; Burger.host.draw(); }
    else if (a === 'give') { if (T.k === 'pairs') { T.gave = true; T.off = leftOver(T.fen).dim; Burger.host.draw(); } else { unwrong(); T.gave = true; solved(`The move was ${e(san(T.x.p.fen, T.x.p.line[0]))}.`); } }
    else if (a === 'again') { unwrong(); Burger.host.draw(); } else if (a === 'promo') { const u = T.promo + v; T.promo = ''; judgeMove(u); }
    else if (a === 'retry') { R.fail = false; next(); } else if (a === 'restart') { if (R.restart) R.restart(); else start(Object.assign({}, R, { end: false })); } else return false;
    return true;
  }
  const INK = { check: '#d62828', capture: '#1a8f3c', threat: '#f08c00' };
  const lineSans = p => { const c = new Chess(p.fen); return p.line.map(u => e(play(c, u).san)).join(' '); };

  /* pieces can be dragged too */
  function pointer(ev) {
    if (ev.type === 'pointerdown') { drag = null; const s = ev.target.closest('.acboard [data-sq]'); if (!s || !T || T.k !== 'move' || T.over || T.bad || T.wait) return; const p = T.c.get(s.dataset.sq); if (!p || p.color !== T.c.turn()) return; drag = { from: s.dataset.sq, x: ev.clientX, y: ev.clientY, pc: s.querySelector('.pc') }; return; }
    if (!drag || drag.done) return; const dx = ev.clientX - drag.x, dy = ev.clientY - drag.y;
    if (ev.type === 'pointermove') { if (drag.on || Math.hypot(dx, dy) > 6) { drag.on = true; drag.pc.style.zIndex = 9; drag.pc.style.translate = `${dx}px ${dy}px`; } return; }
    if (!drag.on) { drag = null; return; } drag.done = true; drag.pc.style.translate = ''; const t = ev.type === 'pointerup' && document.elementFromPoint(ev.clientX, ev.clientY), q = t && t.closest('.board [data-sq]'); if (q && q.dataset.sq !== drag.from) { T.sel = drag.from; squareTap(q.dataset.sq); } else Burger.host.draw();
    const d = drag; setTimeout(() => { if (drag === d) drag = null; }, 50);
  }
  for (const t of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel']) document.addEventListener(t, pointer);

  function countOf(fen, q) {
    const b = S.read(fen), i = ix(q), p = b[i], A = S.hitters(b, i, opp(p.c)), D = S.hitters(b, i, p.c), a = A.length, d = D.length, nm = j => `${NAME[b[j].t]} ${SQ(j)}`;
    return { pa: A.filter(j => S.stuck(b, j, i)).length, pd: D.filter(j => S.stuck(b, j, i)).length, a, d, h: `${a} against ${d}`, ar: [...A.map(j => [SQ(j), q, 'hit']), ...D.map(j => [SQ(j), q, 'guard'])], t: [`Attackers: ${A.length ? list(A.map(nm)) : 'none'}.`, `Defenders: ${D.length ? list(D.map(nm)) : 'none'}.`, !d ? (a ? 'It is attacked and nobody protects it: you can take it for free.' : 'Nobody attacks it and nobody protects it. It is <b>unprotected</b>: attack it and it has to move.') : a === d ? '<b>Equal</b>: only just safe. Add one attacker or remove one defender and it falls.' : a > d ? 'There are more attackers than defenders: count the exchange. It can probably be taken.' : 'There are more defenders than attackers: it is not a target now.'] };
  }

  /* ---------- making questions ---------- */
  /* make me solve it: asked at every step, and every check, capture and threat is played by hand */
  const STEPS = ['<b>1 Count</b> the material: cross out equal pairs and see who is ahead.', '<b>2 Find the targets, his:</b> pieces with no defender or too few, and his king.', '<b>2 Find the targets, yours:</b> turn round and find your own pieces that he can hit.', '<b>3 Find the move, list:</b> every forcing move that hits a target: checks, then captures, then threats.', '<b>3 Find the move, calculate:</b> the line to the end, with his best reply every time.', '<b>3 Find the move, play:</b> the one that works against the target.'];
  function quiz(p) {
    const s = { p, set: 1 }, sets = window.CalcCourse.sets(p.fen);
    const step = i => ({ k: 'ask', ...s, title: `The burger: step ${[1, 2, 2, 3, 3, 3][i]} of 3`, q: 'Which step comes now?', opts: shuffle([i, ...shuffle(STEPS.map((y, j) => j).filter(j => j !== i)).slice(0, 2)]).map(j => [STEPS[j], j === i]) });
    const hunt = kind => ({ k: 'hunt', kind, L: sets[kind], ...s });
    return [step(0), { k: 'pairs', ...s }, step(1), { k: 'tap', side: 'his', ...s }, ...(p.pats.length ? [{ k: 'finger', ...s }] : []), step(2), { k: 'tap', side: 'own', ...s }, step(3), hunt('check'), hunt('capture'), hunt('threat'), { k: 'cands', sets, ...s }, step(4), { k: 'cm', ...s }, step(5), { k: 'move', ...s }];
  }
  const make = {
    quiz,
    mat: (fen, x) => Object.assign({ k: 'mat', fen }, x),
    count(p) { const b = S.read(p.fen), he = opp(p.me), L = b.map((x, i) => i).filter(i => b[i] && b[i].c === he && b[i].t !== 'k'), good = L.filter(i => S.hitters(b, i, p.me).length + S.hitters(b, i, he).length > 1); return { k: 'count', p, sq: SQ(pick(good.length ? good : L)) }; },
    /* the whole method on one puzzle. mode: full, short (targets and move), move */
    burger(p, mode = 'full') { const f = mode === 'full', s = { p, set: 1 }; return [...(f ? [{ k: 'mat', ...s }] : []), ...(mode !== 'move' ? [{ k: 'tap', side: 'his', ...s }] : []), ...(f ? [{ k: 'tap', side: 'own', ...s }] : []), ...(f && p.pats.length ? [{ k: 'finger', ...s }] : []), { k: 'move', ...s }]; },
    safe(p) { const L = at(p, 0), best = Math.max(...L.map(x => x.v)), bad = L.filter(x => x.r[0] && !good(best, x.v) && x.v < 8 && S.does(p.fen, x.u).some(d => ['take', 'check', 'hit', 'fork', 'threat'].includes(d.k))).sort((a, b) => b.v - a.v).slice(0, 4); if (!bad.length || Math.random() < .4) return { k: 'safe', p, u: p.line[0], good: true }; return { k: 'safe', p, u: pick(bad).u, good: false }; },
    /* n half-moves in the head, then: where does a piece stand, or what is loose */
    blind(p, n) {
      const L = p.line.slice(0, Math.min(n, p.line.length)), c = new Chess(p.fen), sans = L.map(u => play(c, u).san), f = c.fen(), b = S.read(f), he = opp(p.me), loose = b.map((x, i) => i).filter(i => b[i] && b[i].c === he && !'kp'.includes(b[i].t) && !S.hitters(b, i, he).length).map(SQ), k = SQ(S.kingOf(b, he));
      const pc = b.map((x, i) => i).filter(i => b[i] && b[i].c === he && !'kp'.includes(b[i].t)); const q = loose.length ? ['Now tap every one of his pieces (not pawns) that nobody protects.', loose] : pc.length ? ['Which of his pieces is best to attack? First find his king: tap the square where it stands now.', [k]] : ['Tap the square where his king stands now.', [k]];
      return { k: 'blind', p, sans, q: q[0], want: q[1], frames: L.map((u, i) => { const z = after(p.fen, L.slice(0, i + 1)); return { h: e(sans[i]), fen: z.fen(), last: u.slice(0, 4), slide: true, sq: i === L.length - 1 ? q[1].map(y => [y, 'hit']) : [], t: [i === L.length - 1 ? 'Compare this board with the picture in your head.' : 'Hold this picture.'] }; }) };
    },
    /* a board for the counting trainer: a real position, some pieces taken off by chance, so it never ends */
    async position(hard = 1) {
      const row = pick(await load('positions')).split(' '), b = S.read(row[0]), n = b.filter(Boolean).length, keepN = Math.max(6, Math.min(n, [10, 18, 32][hard]) - Math.floor(Math.random() * 3)); let L = shuffle(b.map((x, i) => i).filter(i => b[i] && b[i].t !== 'k')); L = L.slice(0, Math.max(Math.min(2, L.length), n - keepN)); L.forEach(i => { b[i] = null; });
      let f = ''; for (let r = 7; r >= 0; r--) { let z = 0; for (let x = 0; x < 8; x++) { const p = b[r * 8 + x]; if (!p) z++; else { f += (z || '') + (p.c === 'w' ? p.t.toUpperCase() : p.t); z = 0; } } f += (z || '') + (r ? '/' : ''); } return `${f} ${row[1]} - - 0 1`;
    },
  };

  window.Burger = { fit, hisWords, words, at, good, after, san, play, e, pl, base: 'burger/', host: null, st, keep, load, puzzle, fetchOne, start, html, click, make, learnPat, grade, pat, due, mastered, day, pick, shuffle, sgn, TOP, seen, board, leftOver,
    frames: { mat: matFrames, finger: fingerFrame, targets: targetFrames, own: ownFrame, key: keyFrame, line: lineFrames, score: scoreFrame, wrong: wrongFrames, rule: ruleFrame, full: fullFrames, review: reviewFrames }, get run() { return R; }, get task() { return T; }, stop() { R = null; T = null; } };
  // coming back from the other page: what was saved there must not be written over
  window.addEventListener('pageshow', ev => { if (ev.persisted) location.reload(); });
})();
/* plain-language help, shown on the course page and in the lab */
window.Burger.help = "<details class=\"card acpart bwords\"><summary><span><b>📖 How it works, in simple words</b><small>Read this if something is not clear</small></span></summary><p><b>Do this before every move:</b></p><ol><li><b>Count.</b> Who has more material? Queen 9, rook 5, bishop 3, knight 3, pawn 1.</li><li><b>Find the targets.</b> Which of his pieces or squares is weak? Then check which of yours is weak.</li><li><b>Find the move.</b> Which move attacks two targets, traps a piece, or saves yours with a threat? Think of his best reply, then play.</li></ol><p><b>Words used here:</b></p><ul><li><b>Target:</b> Something weak that you can attack: a piece, a square or the king.</li><li><b>Attacker / defender:</b> An attacker can take a piece. A defender can take back.</li><li><b>Unprotected:</b> A piece with no defender.</li><li><b>Threat:</b> Something you can win on your next move.</li><li><b>Quiet move:</b> A move that is not a check and does not take anything.</li><li><b>Fork:</b> One piece attacks two things at once.</li><li><b>Pin:</b> A piece cannot move, because something more important is behind it.</li><li><b>Skewer:</b> You attack a big piece. It moves, and you take the piece behind it.</li><li><b>Back rank:</b> The first row of a king: row 8 for Black, row 1 for White.</li><li><b>Passed pawn:</b> No enemy pawn can stop it on the way to becoming a queen.</li><li><b>Exchange:</b> You take a piece and he takes back.</li><li><b>Half-move:</b> One move by one side only.</li><li><b>Dream state:</b> A position whose result you already know, for example “this is won”.</li></ul></details>";
