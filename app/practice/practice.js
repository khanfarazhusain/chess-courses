'use strict';
/* Practice tab: exercises linked to the unified course.

   Every lesson's practice is open, grouped by phase: Basics, Opening, Middlegame, Endgame.
   - DAILY PRACTICE: a fresh set every day: course examples that are due again, new examples from the
     lessons you passed most recently, and puzzles on the same themes.
   - COURSE PRACTICE, per lesson, two sections:
     1. Course examples: every example of the lesson (none left out; tools/verify_practice.py checks it).
     2. More like this: unlimited puzzles of the lesson's themes from the Lichess puzzle database (CC0).
        Online: new puzzles from lichess.org/api/puzzle/batch/<theme>. Offline: the pack in practice/lichess.
        Puzzles you have done are remembered and not shown again.

   Loaded after learn.js and before app.js. Uses the Learn tab's shared code (learn.js): loadIndex, loadLesson, passed, META, ORDER, LES,
   boardHTML, fenBoard, exAnswer, md, toast, addXP. Moves of puzzles are checked with chess.js (practice/chess.js).
   Saved on the device: localStorage 'chesscourse.practice.v1'. */

const PR_KEY = 'chesscourse.practice.v1';
function freshPr() { return { v: 1, ex: {}, pz: { seen: {}, n: 0, ok: 0, r: 1000, by: {} }, day: null, last: {} }; }
function loadPr() {
  try { const p = JSON.parse(localStorage.getItem(PR_KEY)); if (p && p.v === 1) { const f = freshPr(); return Object.assign(f, p, { pz: Object.assign(f.pz, p.pz) }); } } catch (e) { /* start fresh */ }
  return freshPr();
}
let PR = loadPr();
function savePr() { try { localStorage.setItem(PR_KEY, JSON.stringify(PR)); } catch (e) { /* storage full */ } }

const prDay = () => Math.floor(Date.UTC(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()) / 864e5);
const IVL = [1, 3, 7, 14, 30, 60, 120];          // days until an example comes back, by box
const prXP = n => { if (typeof addXP === 'function') addXP(n); else { P.xp += n; save(); } };
const prToast = m => { if (typeof toast === 'function') toast(m); };
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- data: Section 1 list, themes, offline pack ---------- */
let PX = null, PT = null, PK = null, PX_ERR = false;
let TAC = [];                                        // Tactics gym: [{id, title, theme, look[]}] (practice/tactics.json)
const PACK = {};                                     // theme -> offline puzzles [id, fen, uci, rating]
function prLoad() {
  if (PX && PT && PK && IDX) return Promise.resolve();
  const j = u => fetch(u).then(r => { if (!r.ok) throw new Error(u + ' ' + r.status); return r.json(); });
  return Promise.all([j('practice/course-ex.json'), j('practice/themes.json'), j('practice/lichess/index.json').catch(() => ({ themes: {} })), loadIndex(), j('practice/tactics.json').catch(() => []), j('practice/drill/index.json').catch(() => ({}))])
    .then(([a, b, c, , d, dr]) => { DRILL = dr || {}; PX = a; PT = b; PK = c; TAC = d || []; for (const [k, g] of Object.entries(GYMS)) PT[k] = { themes: [...new Set(gymList(k).map(x => x.theme))], rating: [400, 1800] }; }).catch(e => { PX_ERR = true; throw e; });
}
const lessonEx = U => (PX && PX.lessons[U]) || [];
const doneLessons = () => ORDER.filter(U => passed(U));
/* daily practice follows the passed lessons; before the first pass it starts from the beginning */
const dailyLessons = () => { const d = doneLessons(); return d.length ? d : ORDER.slice(0, 6); };
const PHASES = [['basics', '♙ Basics', n => n === 1], ['opening', '♞ Opening', n => n >= 2 && n <= 5], ['middle', '⚔️ Middlegame', n => n >= 6 && n < 15], ['end', '♔ Endgame', n => n >= 15]];
const phaseOf = n => (PHASES.find(x => x[2](n)) || PHASES[0])[0];
let DRILL = {};                                      // lesson -> number of line-move exercises
const DL = {};                                       // lesson -> [[fen, [uci], title]]
const loadDrill = U => DL[U] ? Promise.resolve(DL[U]) : fetch(`practice/drill/${U}.json`).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(a => (DL[U] = a));
const exRec = id => PR.ex[id];
const exState = id => { const r = exRec(id); return !r ? 'new' : r[3] && !r[2] ? 'miss' : r[4] === 1 ? 'ok' : 'miss'; };
function findEx(id) { const d = LES[id.split('.')[0]]; return d && d.ex.find(e => e.id === id); }

/* ex record: [box, dueDay, timesRight, timesWrong, lastResult(1 right, 0 wrong)] */
function gradeEx(id, ok) {
  const r = PR.ex[id] || [0, 0, 0, 0, 0];
  r[0] = ok ? Math.min(IVL.length - 1, r[0] + (r[2] || r[3] ? 1 : 0)) : 0;
  r[1] = prDay() + IVL[r[0]];
  if (ok) r[2]++; else r[3]++;
  r[4] = ok ? 1 : 0;
  PR.ex[id] = r; savePr();
  if (ok) prXP(3);
}

/* ---------- daily practice ---------- */
const DAILY_EX = 10, DAILY_PZ = 5;
function lessonsByRecent() {
  const when = U => String((P.learn[U] || {}).pass || '');
  return dailyLessons().slice().sort((a, b) => when(b).localeCompare(when(a)) || ORDER.indexOf(b) - ORDER.indexOf(a));
}
function buildDaily() {
  const t = prDay(), done = dailyLessons(), seenIds = new Set();
  const items = [];
  // 1. examples that are due again (oldest due first), from passed lessons only
  const due = Object.keys(PR.ex).filter(id => !/\.d\d/.test(id) && PR.ex[id][1] <= t && done.includes(id.split('.')[0]))
    .sort((a, b) => PR.ex[a][1] - PR.ex[b][1]).slice(0, Math.ceil(DAILY_EX / 2));
  due.forEach(id => { seenIds.add(id); items.push({ t: 'ex', id, U: id.split('.')[0] }); });
  // 2. new examples, newest passed lesson first, a few per lesson so lessons mix
  const rec = lessonsByRecent();
  for (let round = 0; items.length < DAILY_EX && round < 20; round++) {
    let added = false;
    for (const U of rec) {
      if (items.length >= DAILY_EX) break;
      const nxt = lessonEx(U).map(e => e[0]).find(id => !PR.ex[id] && !seenIds.has(id));
      if (nxt) { seenIds.add(nxt); items.push({ t: 'ex', id: nxt, U: nxt.split('.')[0] }); added = true; }
    }
    if (!added) break;
  }
  // 3. when every example is practised and nothing is due, revise the weakest ones
  if (items.length < DAILY_EX) Object.keys(PR.ex).filter(id => !seenIds.has(id) && done.includes(id.split('.')[0]))
    .sort((a, b) => (PR.ex[b][3] - PR.ex[b][2]) - (PR.ex[a][3] - PR.ex[a][2]) || PR.ex[a][1] - PR.ex[b][1])
    .slice(0, DAILY_EX - items.length).forEach(id => items.push({ t: 'ex', id, U: id.split('.')[0] }));
  // 4. puzzles of the same themes, weighted towards the lessons passed most recently
  const pool = rec.slice(0, 6).concat(rec);
  for (let i = 0; i < DAILY_PZ && pool.length; i++) items.push({ t: 'pz', U: pool[Math.floor(Math.random() * Math.min(pool.length, 12))] });
  const ex = items.filter(x => x.t === 'ex'), pz = items.filter(x => x.t === 'pz');
  const mixed = []; let k = 0;                     // two examples, then a puzzle
  ex.forEach((x, i) => { mixed.push(x); if (i % 2 === 1 && k < pz.length) mixed.push(pz[k++]); });
  while (k < pz.length) mixed.push(pz[k++]);
  return { d: t, items: mixed, res: [], lessons: done.length, bonus: 0 };
}
function daily() {
  const t = prDay(), n = doneLessons().length;
  if (!PR.day || PR.day.d !== t) { PR.day = buildDaily(); savePr(); }
  else if (n > PR.day.lessons) {                   // a lesson was passed today: add its examples to today's set
    const have = new Set(PR.day.items.map(x => x.id)), fresh = lessonsByRecent().slice(0, n - PR.day.lessons);
    fresh.forEach(U => { lessonEx(U).map(e => e[0]).filter(id => !PR.ex[id] && !have.has(id)).slice(0, 5).forEach(id => PR.day.items.push({ t: 'ex', id, U })); PR.day.items.push({ t: 'pz', U }); });
    PR.day.lessons = n; savePr();
  }
  return PR.day;
}

/* ---------- puzzles: online (Lichess API) first, offline pack second ---------- */
const BUF = {};                                       // theme -> online puzzles not yet shown
let onlineBad = 0;
function diffWord() { const r = PR.pz.r; return r < 1100 ? 'easiest' : r < 1350 ? 'easier' : r < 1650 ? 'normal' : r < 1900 ? 'harder' : 'hardest'; }
function fromApi(x) {
  // Lichess gives the game moves up to the puzzle; the solution starts with the solver's move.
  const sans = (x.game.pgn || '').trim().split(/\s+/).filter(Boolean), sol = x.puzzle.solution;
  const tryN = [sans.length, x.puzzle.initialPly + 1, x.puzzle.initialPly];
  for (const n of tryN) {
    if (n < 0 || n > sans.length) continue;
    const c = new Chess(); let ok = true;
    for (let i = 0; i < n && ok; i++) ok = !!c.move(sans[i], { sloppy: true });
    if (!ok) continue;
    if (c.move({ from: sol[0].slice(0, 2), to: sol[0].slice(2, 4), promotion: sol[0][4] })) { c.undo(); return { id: x.puzzle.id, fen: c.fen(), sol, r: x.puzzle.rating, themes: x.puzzle.themes || [], src: 'lichess', url: 'https://lichess.org/training/' + x.puzzle.id }; }
  }
  return null;
}
function fetchOnline(theme) {
  if (/^cc_/.test(theme)) return Promise.reject(new Error('saved pack only'));
  if (!navigator.onLine || onlineBad >= 2) return Promise.reject(new Error('offline'));
  const ctl = typeof AbortController === 'function' ? new AbortController() : null;
  const tm = setTimeout(() => ctl && ctl.abort(), 8000);
  return fetch(`https://lichess.org/api/puzzle/batch/${encodeURIComponent(theme)}?nb=20&difficulty=${diffWord()}`, { headers: { Accept: 'application/json' }, signal: ctl ? ctl.signal : undefined })
    .then(r => { clearTimeout(tm); if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(j => { onlineBad = 0; const arr = (j.puzzles || []).map(fromApi).filter(p => p && !PR.pz.seen[p.id]); (BUF[theme] = BUF[theme] || []).push(...arr); return arr.length; })
    .catch(e => { clearTimeout(tm); onlineBad++; throw e; });
}
function loadPack(theme) {
  if (PACK[theme]) return Promise.resolve(PACK[theme]);
  if (!PK || !PK.themes[theme]) return Promise.resolve([]);
  return fetch(`practice/lichess/${theme}.json`).then(r => r.ok ? r.json() : []).then(a => (PACK[theme] = a)).catch(() => []);
}
function pickOffline(themes, rr) {
  return Promise.all(themes.map(loadPack)).then(lists => {
    const all = [].concat(...lists.map((l, i) => l.map(p => [p, themes[i]])));
    if (!all.length) return null;
    let fresh = all.filter(([p]) => !PR.pz.seen[p[0]]), recycled = false;
    if (!fresh.length) {                       // every offline puzzle of these themes is done: start the round again
      all.forEach(([p]) => { delete PR.pz.seen[p[0]]; }); fresh = all; recycled = true;
    }
    const lo = rr ? rr[0] : 0, hi = rr ? rr[1] : 4000, me = PR.pz.r;
    let best = null;
    for (const w of [150, 300, 500, 900, 9999]) {
      const c = fresh.filter(([p]) => Math.abs(p[3] - me) <= w && p[3] >= lo - (w > 500 ? 400 : 0) && p[3] <= hi + (w > 500 ? 400 : 0));
      if (c.length) { best = pick(c); break; }
    }
    if (!best) best = pick(fresh);
    const [p, th] = best;
    return { id: p[0], fen: p[1], sol: p[2].split(' '), r: p[3], themes: [th], src: 'offline', recycled, url: /^m/.test(p[0]) ? null : 'https://lichess.org/training/' + p[0] };
  });
}
function lessonThemes(U) { const t = (PT && PT[U]) || { themes: ['mix'] }; return t; }
function nextPuzzle(U, th) {
  const LT = lessonThemes(U);
  const T = th ? { themes: [th], rating: LT.rating } : LT;
  const order = shuf(T.themes);
  const theme = order[0];
  const fromBuf = th => { const b = BUF[th] || []; while (b.length) { const p = b.shift(); if (!PR.pz.seen[p.id]) return p; } return null; };
  const b = fromBuf(theme); if (b) return Promise.resolve(b);
  return fetchOnline(theme).then(() => fromBuf(theme) || Promise.reject(new Error('empty')))
    .catch(() => {
      const off = T.themes.filter(t => t !== 'mix' && PK && PK.themes[t]);
      const use = off.length ? off : (T.themes.includes('mix') ? Object.keys((PK && PK.themes) || {}).filter(t => !/Endgame$|^opening$/.test(t) || Math.random() < 0.3).slice(0, 8) : []);
      if (!use.length) {             // nothing offline for this lesson: use the closest general theme
        const gen = ['mateIn2', 'fork', 'middlegame', 'endgame'].filter(t => PK && PK.themes[t]);
        return pickOffline(gen, T.rating).then(p => p && Object.assign(p, { general: true }));
      }
      return pickOffline(use, T.rating);
    });
}
function ratePuzzle(p, ok) {
  if (p.mist) { Games.gradeMistake(p.mist, ok && !p.helped); return; }
  const e = 1 / (1 + Math.pow(10, (p.r - PR.pz.r) / 400)), k = PR.pz.n < 20 ? 40 : 20;
  PR.pz.r = Math.max(400, Math.min(3000, Math.round(PR.pz.r + k * ((ok ? 1 : 0) - e))));
  if (p.helped) { PR.pz.seen[p.id] = 1; if (p.U) { const s = PR.pz.by[p.U] || (PR.pz.by[p.U] = [0, 0]); s[0]++; if (ok) s[1]++; } savePr(); return; }   // solved with help: counted, no rating change, no XP
  PR.pz.n++; if (ok) PR.pz.ok++;
  PR.pz.seen[p.id] = ok ? 1 : 2;
  if (p.U) { const s = PR.pz.by[p.U] || (PR.pz.by[p.U] = [0, 0]); s[0]++; if (ok) s[1]++; }
  savePr(); if (ok) prXP(5);
}

/* ---------- screen state ---------- */
let PV = { v: 'home' };                // home | lesson | gym | run
let RUN = null;                        // { items:[], i, kind:'daily'|'lesson'|'more', U, cur }
let LESSON_TAB = 1;
let SEC = 'ex';                        // inside Course & Gym: 'ex' course examples | 'gym'

function vPracticeCourse() {
  let h = `<div class="stack prac">` + tabHero('t-practice', '◎', 'Course practice', 'Practice', 'Exercises from the lessons you have passed');
  if (PX_ERR) { main.innerHTML = h + emptyCard('📡', 'Could not load practice', 'Open the app once with internet so the course can be saved on this phone.') + '</div>'; return; }
  if (!PX || !PT || !IDX) { main.innerHTML = h + `<p class="muted center">Loading…</p></div>`; prLoad().then(() => { if (tab === 'practice') render(); }).catch(() => { if (tab === 'practice') render(); }); return; }
  if (PV.v === 'rush') return Rush.view();
  if (PV.v === 'run' && RUN) return runView(`<div class="stack prac">`);
  if (PV.v === 'gym') return gymView(h, PV.U);
  if (PV.v === 'sec') return secView(h);
  if (PV.v === 'lesson') {
    if (PV.err) { main.innerHTML = h + emptyCard('📡', 'Could not load the lesson', 'Check the internet once, then try again.') + `<button class="btn ghost back" data-pa="sec">‹ Course &amp; Gym</button></div>`; return; }
    if (!LES[PV.U]) {
      main.innerHTML = h + `<p class="muted center">Loading lesson…</p></div>`;
      loadLesson(PV.U).then(() => { if (tab === 'practice') render(); }).catch(() => { PV.err = 1; if (tab === 'practice') render(); });
      return;
    }
    return lessonView(h, PV.U);
  }
  h += Rush.card();
  h += mistakeCard();
  const D = daily(), nd = D.res.length, nt = D.items.length, ok = D.res.filter(Boolean).length;
  h += `<section class="card pday"><div class="chead"><h2>📅 Daily practice</h2><span>${nd}/${nt}</span></div>
    <p class="muted">${nd >= nt ? `Done for today: ${ok} of ${nt} right. Come back tomorrow for a new set, or keep going below.` :
      `Today: ${D.items.filter(x => x.t === 'ex').length} course examples and ${D.items.filter(x => x.t === 'pz').length} puzzles.`}</p>
    <div class="bar"><i style="width:${nt ? Math.round(100 * nd / nt) : 0}%"></i></div>
    ${nd < nt ? `<button class="btn main" data-pa="daily">${nd ? 'Continue' : 'Start'} daily practice</button>` : ''}</section>`;
  h += `<section class="card pent"><button class="plrow" data-pa="sec"><span class="pltx"><b>📘 Course &amp; Gym</b><small>Course examples and tactic gyms</small></span><span class="plgo">›</span></button></section>`;
  h += `<div class="pstats"><div><b>${Object.keys(PR.ex).length}</b><small>examples tried</small></div><div><b>${PR.pz.ok}</b><small>puzzles solved</small></div><div><b>${PR.pz.r}</b><small>puzzle rating</small></div></div>`;
  main.innerHTML = h + '</div>';
}

/* ---------- Course & Gym: the course examples and the gyms, each on its own side ---------- */
function secView(h) {
  h += `<div class="phead"><button class="btn ghost back" data-pa="home">‹</button><h2>Course &amp; Gym</h2></div>
    <div class="ptabs psec" role="tablist">${[['ex', '📘 Course examples'], ['gym', '🎯 Gym']].map(([k, t]) => `<button role="tab" aria-selected="${SEC === k}" class="${SEC === k ? 'on' : ''}" data-pa="sec-tab" data-n="${k}">${t}</button>`).join('')}</div>`;
  if (SEC === 'gym') {
    h += `<section class="card gsec"><div class="plist"><button class="plrow" data-pa="mix"><span class="pltx"><b>🎲 Middlegame Mix</b><small>every kind, theme hidden</small></span><span class="plgo">›</span></button></div></section>`;
    PHASES.forEach(([ph, name]) => {
      const rows = gymRows(ph);
      if (rows) h += `<section class="card gsec"><div class="chead"><h2>${name}</h2></div><div class="plist">${rows}</div></section>`;
    });
    main.innerHTML = h + '</div>'; return;
  }
  const phase = PR.phase || 'basics';
  h += `<div class="ptabs" role="tablist">${PHASES.map(x => `<button role="tab" aria-selected="${phase === x[0]}" class="${phase === x[0] ? 'on' : ''}" data-pa="phase" data-n="${x[0]}">${x[1]}</button>`).join('')}</div>`;
  if (LABPH[phase]) h += labCard(phase);
  IDX.parts.filter(part => phaseOf(part.n) === phase).forEach(part => {
    const ids = part.lessons.map(l => l.id).filter(U => META[U]);
    const total = ids.reduce((s, U) => s + lessonEx(U).length + (DRILL[U] || 0), 0);
    h += `<section class="card"><div class="chead"><h2>📘 ${esc(part.title)}</h2><span>${ids.length} lessons · ${total} exercises</span></div>
    <div class="plist">${ids.map(U => {
      const ex = lessonEx(U), own = ex.length, tried = ex.filter(e => PR.ex[e[0]]).length, s = PR.pz.by[U] || [0, 0];
      return `<button class="plrow" data-pa="lesson" data-u="${U}"><span class="pltx"><b>${esc(META[U].title)}</b><small>${own ? `${tried}/${own} examples` : 'puzzles'}${DRILL[U] ? ` · ${DRILL[U]} line moves` : ''} · ${s[1]} puzzles solved</small></span><span class="plgo">›</span></button>`;
    }).join('')}</div></section>`;
  });
  main.innerHTML = h + '</div>';
}

/* ---------- Tactics gym: every tactic, always open, unlimited puzzles, with a help ladder ---------- */
/* Many more examples of one lesson: Lichess positions picked by the lesson's own signs (practice/examples/<lesson>.json) */
const XT_LESSONS = ['M78'];
const XT = {};                                        // lesson -> {groups:[{k,title,ask,items:[[id,fen,sol,rating,square,text,piece]]}]}
let xtLoading = false;
function xtCard(U) {
  if (!XT_LESSONS.includes(U)) return '';
  if (!XT[U]) {
    if (!xtLoading) { xtLoading = true; fetch(`practice/examples/${U}.json`).then(r => r.ok ? r.json() : null).then(d => { xtLoading = false; if (d) { XT[U] = d; if (tab === 'practice') render(); } }).catch(() => { xtLoading = false; }); }
    return '';
  }
  const seen = PR.xt || {}, G = XT[U].groups, total = G.reduce((n, g) => n + g.items.length, 0);
  return `<div class="readbox"><b>📚 More examples of this lesson (${total})</b><p class="muted small">Real game positions picked for this lesson's signs, easy ones first. After you solve one, the sign is shown with arrows.</p>
    <button class="btn main" data-pa="xt" data-u="${U}">All signs mixed</button>${G.map(g => `<button class="btn ghost" data-pa="xt" data-u="${U}" data-n="${g.k}">${esc(g.title)} · ${g.items.filter(x => seen[x[0]]).length}/${g.items.length}</button>`).join('')}</div>`;
}
function xtStart(U, k) {
  const seen = PR.xt || {};
  const lists = XT[U].groups.filter(g => !k || g.k === k).map(g => g.items.filter(x => !seen[x[0]]).concat(g.items.filter(x => seen[x[0]])).map(x => ({ t: 'sign', q: x, g, U })));
  const items = [];                                   // mixed: one of each sign in turn
  for (let i = 0; lists.some(l => i < l.length); i++) lists.forEach(l => { if (l[i]) items.push(l[i]); });
  startRun('sign', items, U);
}
// arrows on a practice board: [[from, to, colour]]
function withArrows(html, arrows, flip) {
  const xy = q => { const f = q.charCodeAt(0) - 97, r = +q[1] - 1; return flip ? [7 - f + .5, r + .5] : [f + .5, 7 - r + .5]; };
  const lines = arrows.map(([a, b, col]) => {
    const [x1, y1] = xy(a), [x2, y2] = xy(b), g = Math.atan2(y2 - y1, x2 - x1), head = d => `${x2 - .38 * Math.cos(g + d)},${y2 - .38 * Math.sin(g + d)}`;
    return `<g opacity=".85"><line x1="${x1}" y1="${y1}" x2="${x2 - .22 * Math.cos(g)}" y2="${y2 - .22 * Math.sin(g)}" stroke="${col}" stroke-width=".13" stroke-linecap="round"/><polygon points="${x2},${y2} ${head(.5)} ${head(-.5)}" fill="${col}"/></g>`;
  }).join('');
  return html.replace('<div class="board ', '<div style="position:relative" class="board ')
    .replace('</div><div class="bturn">', `<svg viewBox="0 0 8 8" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none">${lines}</svg></div><div class="bturn">`);
}
// the position before the move, with the sign marked: red = my attackers, grey = their defenders, green = the move
function signBoard(p) {
  const c = new Chess(p.fen), me = c.turn(), them = me === 'w' ? 'b' : 'w', sq = p.sign.sq, arrows = [];
  const hits = col => { const f = p.fen.split(' '); f[1] = col; f[3] = '-'; const g = new Chess(f.join(' '));
    const t = g.get(sq); if (t && t.color === col) { g.remove(sq); g.put({ type: 'n', color: col === 'w' ? 'b' : 'w' }, sq); }
    return g.moves({ verbose: true }).filter(m => m.to === sq).map(m => m.from); };
  if (p.sign.group === 'loose' || p.sign.group === 'equal') { hits(me).forEach(a => arrows.push([a, sq, '#d62828'])); hits(them).forEach(a => arrows.push([a, sq, '#777777'])); }
  if (p.sign.from) arrows.push([p.sign.from, sq, '#e08a00']);
  arrows.push([p.sol[0].slice(0, 2), p.sol[0].slice(2, 4), '#1a8f3c']);
  return withArrows(boardHTML(p.fen, { flip: me === 'b', good: [sq], label: 'The sign, before the move' }), arrows, me === 'b');
}
const tacOf = themes => TAC.find(x => (themes || []).includes(x.theme));
const GYMS = {
  GYM: { part: 7, name: 'Tactics', one: 'tactic', icon: '🎯', say: 'forks, pins, skewers and more' },
  MGYM: { part: 8, name: 'Checkmates', one: 'mate pattern', icon: '♚', say: 'smothered, back rank patterns, Arabian, Anastasia and more' },
  CGYM: { part: 9, name: 'Calculation', one: 'skill', icon: '🧮', say: 'the seven-step method on real positions' },
  PGYM: { part: 10, name: 'Positional Chess', one: 'idea', icon: '🧱', say: 'outposts, files, bishops, space and plans' },
  SGYM: { part: 11, name: 'Pawn Structure', one: 'structure', icon: '🛡', say: 'weak pawns, passers, chains, breaks and structures' },
  AGYM: { part: 12, name: 'Attack', one: 'attacking idea', icon: '🗺', say: 'king attacks, sacrifices and defence' },
  LGYM: { part: 13, name: 'Planning', one: 'plan', icon: '🏁', say: 'targets, worst piece, small edges and conversion' },
  HGYM: { part: 14, name: 'Middlegame Routine', one: 'move', icon: '🎓', say: 'the six steps to run on every middlegame move' },
  EGYM: { part: 15, name: 'King and Pawn Endings', one: 'idea', icon: '♔', say: 'square, key squares, opposition, breakthroughs' },
  RGYM: { part: 16, name: 'Rook Endings', one: 'method', icon: '♜', say: 'activity, Lucena, Philidor and more' },
  NGYM: { part: 17, name: 'Minor Pieces and Queens', one: 'ending', icon: '♝', say: 'knights, bishops, queens and fortresses' },
  VGYM: { part: 18, name: 'Converting and Defending', one: 'skill', icon: '🔁', say: 'trading, converting and holding' },
  ZGYM: { part: 19, name: 'Endgame Routine', one: 'move', icon: '✅', say: 'the steps to run on every endgame move' }
};
const gymList = k => TAC.filter(x => (x.part || 7) === GYMS[k].part);
const gymKey = id => GYMS[id] ? id : (Object.keys(GYMS).find(k => gymList(k).some(x => x.id === id)) || 'GYM');
/* Lichess puzzles chosen for the Puzzle Lab (puzzle-lab/*.json), phase by phase */
let LAB = null, labLoading = false;
const LABPH = { opening: 'opening', middle: 'middlegame', end: 'endgame' };
function labLoad() {
  if (LAB || labLoading) return;
  labLoading = true;
  Promise.all(['tune', 'hidden', 'quiet'].map(n => fetch(`puzzle-lab/${n}.json`).then(r => r.ok ? r.json() : []).catch(() => [])))
    .then(l => { LAB = [].concat(...l); labLoading = false; if (PV.v === 'home') render(); });
}
// the puzzles the person added in the Puzzle Lab (only those with a solution can be practised)
function ownPuzzles() {
  try { return (JSON.parse(localStorage.getItem('lab_mine')) || []).filter(p => p.sol && p.sol.length && p.phase).map(p => ({ id: p.id, fen: p.fen, moves: [''].concat(p.sol), phase: p.phase, rating: 'your puzzle', themes: [], own: true })); } catch (e) { return []; }
}
function labCard(phase) {
  labLoad();
  const ph = LABPH[phase];
  if (!ph) return `<section class="card"><div class="chead"><h2>🧪 Lichess puzzles</h2></div>
    <p class="muted">900 puzzles for practice: open the Opening, Middlegame or Endgame tab above. Puzzle Lab shows Adam 2.0 or FHK solving them.</p>
    <a class="btn main" href="puzzle-lab/">Open Puzzle Lab</a></section>`;
  if (!LAB) return '';
  const all = ownPuzzles().concat(LAB).filter(p => p.phase === ph), own = all.filter(p => p.own).length, done = all.filter(p => (PR.lab || {})[p.id]).length;
  if (!all.length) return '';
  return `<section class="card"><div class="chead"><h2>🧪 Lichess ${ph} puzzles</h2><span>${done}/${all.length} done</span></div>
    <p class="muted">The same puzzles Adam 2.0 is tested on, quiet-move puzzles included. Quiet moves about equal? Toward the centre, or a piece nearer to their king (<a href="#learn/M34">M34</a>).${own ? ` Your own puzzles here: <b>${own}</b>.` : ''}</p>
    <button class="btn main" data-pa="lab">Practise</button> <a class="btn ghost" href="puzzle-lab/">Open Puzzle Lab (Adam's answers)</a></section>`;
}
function gymRows(phase) {
  return Object.entries(GYMS).filter(([, g]) => phaseOf(g.part) === phase).map(([k, g]) => {
    const list = gymList(k); if (!list.length) return '';
    const tot = list.reduce((s, x) => s + ((PR.pz.by[x.id] || [0, 0])[1]), 0);
    return `<button class="plrow" data-pa="gym-open" data-u="${k}"><span class="pltx"><b>${g.icon} ${g.name} gym</b><small>${list.length} ${g.one}s · ${tot} solved</small></span><span class="plgo">›</span></button>`;
  }).join('');
}
function gymView(h, id) {
  if (!id || GYMS[id]) {
    const k = id || 'GYM', g = GYMS[k];
    const rows = gymList(k).map(x => { const s = PR.pz.by[x.id] || [0, 0]; return `<button class="plrow" data-pa="gym-open" data-u="${x.id}"><span class="pltx"><b>${esc(x.title)}</b><small>${s[1]} solved · ${s[0] - s[1]} missed</small></span><span class="plgo">›</span></button>`; }).join('');
    main.innerHTML = h + `<button class="btn ghost back" data-pa="sec">‹ Course &amp; Gym</button><section class="card"><span class="eyebrow">${g.name} gym</span><h2 class="pltitle">Train a ${g.one}</h2>
      <p class="muted">Every ${g.one} you learn in Part ${g.part} is here with unlimited puzzles from the saved Lichess packs, plus online ones where Lichess has the same theme. Use the help ladder when you are stuck, or hide it to test yourself.</p>
      <button class="btn main" data-pa="gym-start" data-u="${k}">∞ Mixed ${g.name.toLowerCase()}</button><div class="plist" style="margin-top:12px">${rows}</div></section></div>`;
    return;
  }
  const x = TAC.find(y => y.id === id); if (!x) { PV = { v: 'gym' }; return gymView(h, null); }
  const s = PR.pz.by[x.id] || [0, 0];
  main.innerHTML = h + `<button class="btn ghost back" data-pa="gym-open" data-u="${gymKey(x.id)}">‹ All ${GYMS[gymKey(x.id)].name.toLowerCase()}</button><section class="card"><span class="eyebrow">${GYMS[gymKey(x.id)].name} gym</span><h2 class="pltitle">${esc(x.title)}</h2>
    <div class="pstats"><div><b>${s[1]}</b><small>solved</small></div><div><b>${s[0] - s[1]}</b><small>missed</small></div><div><b>${PR.pz.r}</b><small>puzzle rating</small></div></div>
    ${x.look.length ? `<div class="readbox"><b>How to find it</b><ul class="plook">${x.look.map(l => `<li>${esc(l)}</li>`).join('')}</ul></div>` : ''}
    <p class="muted small">Puzzles you solved are not shown again. With help on, the ladder shows the pattern, then the piece, then the move. Hide help to find the pattern yourself.</p>
    ${lessonEx(x.id).length ? `<button class="btn main" data-pa="gym-ex" data-u="${x.id}">📘 Course examples (${lessonEx(x.id).length})</button>` : ''}
    ${xtCard(x.id)}
    <button class="btn main" data-pa="gym-start" data-u="${x.id}">∞ Start ${esc(x.title)} puzzles</button>
    <button class="btn ghost" data-pa="gym-hide">${PR.nohelp ? 'Help is hidden: show it' : 'Help is on: hide it'}</button>
    <button class="btn ghost" data-pa="lesson-open" data-u="${x.id}">Open the lesson</button></section></div>`;
}

function lessonView(h, U) {
  const ex = lessonEx(U), T = lessonThemes(U), s = PR.pz.by[U] || [0, 0];
  h += `<button class="btn ghost back" data-pa="sec">‹ Course &amp; Gym</button>
    <section class="card"><span class="eyebrow">Part ${META[U].part}</span><h2 class="pltitle">${esc(META[U].title)}</h2>
    <div class="ptabs" role="tablist"><button role="tab" aria-selected="${LESSON_TAB === 1}" class="${LESSON_TAB === 1 ? 'on' : ''}" data-pa="tab" data-n="1">1 · Course examples<small>${ex.length}</small></button>
    <button role="tab" aria-selected="${LESSON_TAB === 2}" class="${LESSON_TAB === 2 ? 'on' : ''}" data-pa="tab" data-n="2">2 · More like this<small>∞</small></button>
    <button role="tab" aria-selected="${LESSON_TAB === 3}" class="${LESSON_TAB === 3 ? 'on' : ''}" data-pa="tab" data-n="3">3 · By point<small>∞</small></button></div>`;
  if (LESSON_TAB === 1) {
    if (DRILL[U]) h += `<p class="muted">Line moves: every other move of this lesson's lines as "find the move". ${DRILL[U]} positions.</p><button class="btn main" data-pa="drill">♟ Practise line moves</button>`;
    h += xtCard(U);
    if (!ex.length) h += `<p class="muted">This lesson has no examples. Try section 2 for puzzles on its theme.</p>`;
    else {
      const right = ex.filter(e => exState(e[0]) === 'ok').length;
      h += `<p class="muted">Every example of the lesson, as an exercise. ${right}/${ex.length} right last time.</p>
        <div class="prow"><button class="btn main" data-pa="ex-all">${right && right < ex.length ? 'Practise the rest' : 'Practise all'}</button>${right ? `<button class="btn ghost" data-pa="ex-again">Start again</button>` : ''}</div>
        <ol class="exlist">${ex.map((e, i) => { const st = exState(e[0]);
          return `<li><button class="exrow ${st}" data-pa="ex-one" data-i="${i}"><span class="exst">${st === 'ok' ? '✓' : st === 'miss' ? '✗' : '·'}</span><span class="exn">${esc(e[2])}<small>${esc('Example ' + e[0].split('.e')[1])}${e[3] ? ' (same position as there)' : ''} · ${e[1] === 'm' ? '♟ find the move' : e[1] === 'b' ? '▦ board' : '¶ think and check'}</small></span></button></li>`; }).join('')}</ol>`;
    }
  } else if (LESSON_TAB === 2) {
    h += `<p class="muted">Unlimited puzzles of the same idea from the Lichess puzzle database (free, CC0). With internet new ones keep coming from lichess.org; offline, the puzzles saved in the app are used. Puzzles you did are not shown again.</p>
      <p class="themes">${T.themes.map(t => `<span>${esc(themeName(t))}</span>`).join('')}</p>
      <div class="pstats"><div><b>${s[1]}</b><small>solved here</small></div><div><b>${s[0] - s[1]}</b><small>missed</small></div><div><b>${PR.pz.r}</b><small>puzzle rating</small></div></div>
      <button class="btn main" data-pa="more">Start puzzles</button>`;
  } else {
    const d = LES[U] || { secs: [] }, pts = d.secs.flatMap(sc => sc.items.filter(it => it.k === 'pt'));
    if (!pts.length) h += `<p class="muted">This lesson has no points yet.</p>`;
    else {
      h += `<p class="muted">Every point of this lesson: do its board tasks again and again, and play unlimited puzzles on its theme.</p><ol class="exlist">` +
        pts.map(it => {
          const te = ex.filter(x => { const e = findEx(x[0]); return e && e.pt === it.n; });
          const t = String(it.x || '').split('\n')[0].replace(/\*\*/g, '');
          const th = it.th && it.th !== 'mix' ? it.th : '';
          return `<li><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between"><span class="exn">${esc(t)}<small>Point ${it.n} · ${te.length} board task${te.length === 1 ? '' : 's'} · ${(it.bds || []).length} board step${(it.bds || []).length === 1 ? '' : 's'}${th ? ' · ' + esc(themeName(th)) : ''}</small></span>` +
            `<span style="display:flex;gap:6px;flex-wrap:wrap">${te.length ? `<button class="btn main" data-pa="pt-run" data-pt="${it.n}">Practice ∞</button>` : ''}${th ? `<button class="btn ghost" data-pa="pt-pz" data-pt="${it.n}">Puzzles ∞</button>` : ''}</span></div></li>`;
        }).join('') + `</ol>`;
    }
  }
  main.innerHTML = h + '</section></div>';
}
const THEME_NAMES = { mix: 'Mixed', mateIn1: 'Mate in 1', mateIn2: 'Mate in 2', mateIn3: 'Mate in 3', mateIn4: 'Mate in 4', xRayAttack: 'X-ray', attackingF2F7: 'Attacking f2/f7', intermezzo: 'Intermezzo', capturingDefender: 'Capture the defender', cc_anson: 'Long diagonal support mate', cc_bannister: 'Queen and bishop mate', cc_blackburne: 'Bishops and knight mate', cc_damiano: "Damiano's mate", cc_pawn: 'Pawn mate', cc_diag: 'Queen diagonal mate', cc_greco: 'h-file mate with bishop', cc_legal: 'Minor piece mate', cc_lolli: "Lolli's mate", cc_maxlange: 'Queen and bishop support', cc_mayet: 'Rook and bishop on the edge', cc_ladder: 'Ladder mate', cc_reti: 'Double check mate', cc_fitted: 'Tricycle mate', cc_stair: 'Staircase mate', cc_crossbow: 'Crossbow mate', cc_coffin: 'Box mate', cc_kingrook: 'King and rook mate', cc_support: 'Support mate', cc_xray: 'X-ray mate' };
const themeName = t => THEME_NAMES[t] || (t.startsWith('cc_pos') ? 'Lesson idea' : '') || t.replace(/([A-Z])/g, ' $1').replace(/^./, c => c.toUpperCase()).replace(/ Mate$/, ' mate');

/* ---------- runner: one exercise at a time ---------- */
function startRun(kind, items, U, th) {
  RUN = { kind, items, base: items.slice(), i: 0, U, th: th || null, cur: null, right: 0 };
  if (kind === 'daily') RUN.i = PR.day.res.length;
  PV = { v: 'run', U: U || PV.U };
  openItem();
}
function openItem() {
  const it = RUN.items[RUN.i];
  RUN.cur = null;
  if (!it) { render(); return; }
  if (it.t === 'drill') {
    const d = it.d, black = d[0].split(' ')[1] === 'b';
    loadLesson(it.U).catch(() => {}).then(() => {
      RUN.cur = { t: 'ex', U: it.U, e: { id: it.U + '.d' + it.n, n: it.n, t: d[2], kind: 'move', fen: d[0], ans: d[1], task: (black ? 'Black' : 'White') + ' to move. Play the move of the course line.', hint: 'Think of the plan of this line.', why: 'This is the move the lesson plays here.' } };
      render();
    });
  } else if (it.t === 'ex') {
    loadLesson(it.id.split('.')[0]).then(() => { const e = findEx(it.id); RUN.cur = e ? { t: 'ex', e, U: it.U || it.id.split('.')[0] } : { t: 'err', msg: 'Example not found: ' + it.id }; render(); })
      .catch(() => { RUN.cur = { t: 'err', msg: 'Could not load the lesson. Check the internet once and try again.' }; render(); });
  } else if (it.t === 'sign') {
    const [id, fen, sol, r, sq, text, from] = it.q;
    RUN.cur = { t: 'pz', p: { id, fen, sol: sol.split(' '), r, themes: [], url: 'https://lichess.org/training/' + id, src: 'offline', U: it.U, sign: { sq, text, from, group: it.g.k, title: it.g.title, ask: it.g.ask } }, c: new Chess(fen), step: 0, sel: null, from: null, to: null, bad: null, done: false, ok: false, wrong: false, promo: null };
    render();
  } else if (it.t === 'mist') {
    const q = it.q, c = new Chess(q.fen), m = c.move({ from: q.opp.slice(0, 2), to: q.opp.slice(2, 4), promotion: q.opp[4] });
    RUN.cur = { t: 'pz', p: { id: 'mistake', mist: q.id, fen: c.fen(), sol: [q.best], r: 'your puzzle', themes: [], url: null, src: 'offline', U: null }, c, step: 0, sel: null, from: null, to: null, lastMove: m, bad: null, done: false, ok: false, wrong: false, promo: null };
    render();
  } else if (it.t === 'lab') {
    const q = it.q, c = new Chess(q.fen), u = q.moves[0];
    const m = u ? c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }) : null, fen = c.fen();
    RUN.cur = { t: 'pz', p: { id: q.id, fen, sol: q.moves.slice(1), r: q.rating, themes: q.themes, url: q.url, src: 'offline', U: 'lab' }, c, step: 0, sel: null, from: null, to: null, lastMove: m, bad: null, done: false, ok: false, wrong: false, promo: null };
    render();
  } else {
    RUN.cur = { t: 'wait' }; render();
    nextPuzzle(it.U, it.th).then(p => {
      if (!p) { RUN.cur = { t: 'err', msg: 'No puzzles for this theme offline. Connect to the internet for new Lichess puzzles.' }; render(); return; }
      p.U = it.U; const c = new Chess(p.fen);
      RUN.cur = { t: 'pz', p, c, step: 0, sel: null, from: null, to: null, bad: null, done: false, ok: false, wrong: false, promo: null };
      render();
    });
  }
  render();
}
function finishItem(ok) {
  if (RUN.kind === 'sign') { (PR.xt = PR.xt || {})[RUN.items[RUN.i].q[0]] = 1; savePr(); }
  if (RUN.kind === 'lab') { (PR.lab = PR.lab || {})[RUN.items[RUN.i].q.id] = 1; savePr(); }
  if (RUN.kind === 'daily') { PR.day.res.push(ok ? 1 : 0); if (PR.day.res.length === PR.day.items.length && !PR.day.bonus) { PR.day.bonus = 1; prXP(20); prToast('Daily practice done! +20 XP'); } savePr(); }
  if (ok) RUN.right++;
  if (RUN.kind === 'more' || RUN.kind === 'ptpz') { RUN.items.push({ t: 'pz', U: RUN.U, th: RUN.th }); }
  if (RUN.kind === 'point' && RUN.base && RUN.base.length) { RUN.items.push(Object.assign({}, RUN.base[RUN.items.length % RUN.base.length])); }
  RUN.i++; openItem();
}
function runView(h) {
  const it = RUN.items[RUN.i], cur = RUN.cur, total = (RUN.kind === 'more' || RUN.kind === 'point' || RUN.kind === 'ptpz') ? null : RUN.items.length;
  const title = RUN.drill ? '🎯 Drill: ' + RUN.drill : RUN.mix ? '🎲 Middlegame Mix' : RUN.kind === 'sign' ? '📚 More examples' : RUN.kind === 'mist' ? '🔁 My mistakes' : RUN.kind === 'lab' ? '🧪 Lichess lab puzzles' : RUN.gym ? '🎯 ' + (GYMS[RUN.gym] ? 'Mixed ' + GYMS[RUN.gym].name.toLowerCase() : (TAC.find(x => x.id === RUN.gym) || {}).title) : RUN.kind === 'daily' ? '📅 Daily practice' : RUN.kind === 'more' ? '∞ More like this' : RUN.kind === 'point' ? '∞ Point practice' : RUN.kind === 'ptpz' ? '∞ Point puzzles' : '📘 Course examples';
  h += `<div class="prun-head"><button class="btn ghost back" data-pa="exit">‹ Back</button><span>${title}</span><b>${total ? `${Math.min(RUN.i + 1, total)}/${total}` : `${RUN.right} solved`}</b></div>`;
  if (!it) {
    h += `<section class="card center"><div class="eic">🎉</div><h3>Set finished</h3><p>${RUN.right} of ${RUN.items.length} right.</p><button class="btn main" data-pa="exit">Done</button></section>`;
    main.innerHTML = h + '</div>'; return;
  }
  if (!cur || cur.t === 'wait') { main.innerHTML = h + `<p class="muted center">Loading…</p></div>`; return; }
  if (cur.t === 'err') { main.innerHTML = h + `<section class="card"><p>${esc(cur.msg)}</p><button class="btn main" data-pa="skip">Skip</button></section></div>`; return; }
  h += `<section class="card prq">` + (cur.t === 'ex' ? exHTML(cur) : pzHTML(cur)) + `</section>` + labLink(cur);
  main.innerHTML = h + '</div>';
}

/* "Solve with Adam 2.0": the position on the screen opens in the Puzzle Lab */
function labLink(cur) {
  const e = cur.e, p = cur.p, fen = cur.t === 'pz' ? p.fen : e.fen;
  if (!fen) return '';
  const sol = cur.t === 'pz' ? p.sol : e.mv ? [e.mv[0]] : e.kind === 'move' && e.ans && e.ans[0] ? [e.ans[0]] : [];
  const q = new URLSearchParams({ fen, sol: sol.join(' '), id: cur.t === 'pz' ? p.id : e.id });
  return `<a class="btn ghost" style="display:block;text-align:center;text-decoration:none;margin-top:10px" target="_blank" href="puzzle-lab/#${esc(q.toString())}&amp;eng=adam2">🧮 Solve with Adam 2.0</a><a class="btn ghost" style="display:block;text-align:center;text-decoration:none;margin-top:6px" target="_blank" href="puzzle-lab/#${esc(q.toString())}&amp;eng=fhk">🚀 Solve with FHK</a><p class="muted small center">Solve it yourself first. Found a good move? Take a second look for a better one (<a href="#learn/M158">M158</a>).</p>`;
}

/* course example */
function exHTML(c) {
  const e = c.e, U = e.id.split('.')[0], pos = ((e.f || []).find(f => f[0] === 'Position') || ['', ''])[1];
  const task = !!(e.fen && (e.kind === 'move' || e.kind === 'tap' || e.kind === 'tapset'));
  const oldMove = !!(e.fen && e.mv);
  const black = !!(e.fen && e.fen.split(' ')[1] === 'b');
  let h = `<div class="qctx">${esc(META[U] ? META[U].title : '')} · ${task ? 'Practice' : 'Example'} ${esc(e.n || '')}${c.U !== U ? ` <span class="muted">(also in ${esc(META[c.U] ? META[c.U].title : 'another lesson')})</span>` : ''}</div><h3 class="extitle">${esc(e.t)}</h3>`;
  if (task) {
    const a0 = (e.ans && e.ans[0]) || '';
    h += `<p class="qhint">${c.done ? (c.ok ? '✓ Right! That is the answer' : 'Here is the answer') : md(e.task || '')}</p>`;
    const good = c.done ? (e.kind === 'move' ? [a0.slice(2, 4)] : e.ans) : (c.got || []);
    h += boardHTML(e.fen, { flip: black, tap: !c.done, sel: c.done ? null : (c.sel || null), play: c.done && e.kind === 'move' ? a0 : null, good, bad: c.done ? null : c.bad, label: c.done ? e.t : (black ? 'Black to move' : 'White to move'), from: c.done && e.kind === 'move' ? a0.slice(0, 2) : null, to: c.done && e.kind === 'move' ? a0.slice(2, 4) : null, dots: [] });
    if (!c.done) {
      if (c.tries) h += `<div class="fb no">Not quite. ${md(e.hint || 'Try again.')}</div>`;
      h += `<button class="btn ghost" data-pa="giveup">I don't know, show me</button>`;
    }
  } else if (oldMove) {
    const [uci, san] = e.mv;
    h += `<p class="qhint">${c.done ? (c.ok ? '✓ Right, that is the move' : `The move was <b>${esc(san)}</b>`) : `${black ? 'Black' : 'White'} to move. Find the move: tap a piece, then its square`}</p>`;
    h += boardHTML(e.fen, { label: c.done ? 'Position before the move' : null, flip: black, tap: !c.done, sel: c.sel, from: c.done ? uci.slice(0, 2) : null, to: c.done ? uci.slice(2, 4) : null, bad: c.bad });
    h += `<details class="posd"><summary>Position in words</summary><p class="exf">${md(pos)}</p></details>`;
    if (!c.done) h += `<button class="btn ghost" data-pa="giveup">I don't know, show me</button>`;
  } else {
    h += `<p class="qhint">Think it through first: what is the move or the plan here?</p>` + (e.fen && !e.bk ? boardHTML(e.fen, { flip: black }) : '') + `<p class="exf"><b>Position:</b> ${md(pos)}</p>`;
    if (!c.done) h += `<button class="btn main" data-pa="show">Show the answer</button>`;
  }
  if (c.done) {
    if (task) {
      h += `<div class="readbox"><p>${md(e.why || '')}</p>${exAnswer(e)}</div>`;
      if (c.graded || c.ok) h += `<button class="btn main" data-pa="next">Next</button>`;
      else h += `<div class="grades two"><button class="btn g1" data-pa="grade" data-ok="0">I missed it</button><button class="btn g3" data-pa="grade" data-ok="1">I got it</button></div>`;
    } else {
      h += `<div class="readbox">${exAnswer(e)}</div>`;
      if (c.graded) h += `<button class="btn main" data-pa="next">Next</button>`;
      else if (oldMove && c.ok) h += `<button class="btn main" data-pa="grade" data-ok="1">Next</button>`;
      else if (oldMove) h += `<div class="grades two"><button class="btn g1" data-pa="grade" data-ok="0">I missed it</button><button class="btn g3" data-pa="grade" data-ok="1">My move works too</button></div>`;
      else h += `<p class="qhint center">Did you get it?</p><div class="grades two"><button class="btn g1" data-pa="grade" data-ok="0">No, I missed it</button><button class="btn g4" data-pa="grade" data-ok="1">Yes, I had it</button></div>`;
    }
  }
  return h;
}
function exTap(c, s) {
  const e = c.e;
  if (c.done) return;
  if (e.kind === 'tap' || e.kind === 'tapset') {
    if (e.ans.includes(s)) {
      if (e.kind === 'tap') { c.done = true; c.ok = true; c.bad = null; }
      else {
        c.got = c.got || [];
        if (!c.got.includes(s)) c.got.push(s);
        c.bad = null;
        if (c.got.length === e.ans.length) { c.done = true; c.ok = true; }
      }
    } else { c.bad = s; c.tries = (c.tries || 0) + 1; }
    return;
  }
  const B = fenBoard(e.fen), white = e.fen.split(' ')[1] === 'w', mine = p => p && (p === p.toUpperCase()) === white;
  if (!c.sel) { if (mine(B[s])) c.sel = s; return; }
  if (s === c.sel) { c.sel = null; return; }
  if (mine(B[s])) { c.sel = s; return; }
  if (e.kind === 'move') {
    const u = c.sel + s;
    if (e.ans.some(x => x.slice(0, 4) === u)) { c.done = true; c.ok = true; c.sel = null; c.bad = null; }
    else { c.bad = s; c.tries = (c.tries || 0) + 1; c.sel = null; }
    return;
  }
  c.done = true; c.ok = c.sel + s === e.mv[0].slice(0, 4); if (!c.ok) c.bad = s;
}

/* Lichess puzzle */
function pzHTML(c) {
  const p = c.p, me = p.fen.split(' ')[1], black = me === 'b', fen = c.c.fen();
  const last = c.lastMove;
  const tac = (RUN.gym && TAC.find(x => x.id === RUN.gym)) || tacOf(p.themes), hide = !!PR.nohelp, lvl = c.help || 0, want = c.p.sol[c.step];
  const secret = (hide || (RUN.mix && !lvl)) && !c.done;
  let h = p.sign ? `<div class="qctx">Example ${RUN.i + 1} · ${hide && !c.done ? 'find the sign yourself' : esc(p.sign.title)} · rating ${p.r}</div>` : p.r === 'your puzzle' ? `<div class="qctx">Your own puzzle</div>` : `<div class="qctx">Puzzle · ${secret ? 'find the tactic yourself' : p.themes.slice(0, 3).map(t => esc(themeName(t))).join(', ')} · rating ${p.r}${p.general ? ' · general practice' : ''}</div>`;
  h += `<p class="qhint">${c.done ? (c.ok ? (c.helped ? '✓ Solved with help' : '✓ Solved!') : 'Solution shown') : c.wrong ? '✗ Not that one. Try again, or see the solution.' : `${black ? 'Black' : 'White'} to move: find the best move`}</p>`;
  if (p.sign && !hide && !c.done) h += `<p class="muted small">Sign to look for: ${esc(p.sign.ask)}</p>`;
  h += boardHTML(fen, { label: c.done ? (c.ok ? 'Solved' : 'Solution') : null, flip: black, tap: !c.done, sel: c.sel, from: lvl >= 3 && !c.done && want ? want.slice(0, 2) : (last ? last.from : null), to: lvl >= 3 && !c.done && want ? want.slice(2, 4) : (last ? last.to : null), good: lvl === 2 && !c.done && want ? [want.slice(0, 2)] : null, bad: c.bad });
  if (!c.done && !hide && lvl) h += `<div class="phelp"><b>💡 Help ${lvl}/3</b><p>${lvl === 1 && p.sign ? esc(p.sign.text) : lvl === 1 ? `Pattern: <b>${esc(tac ? tac.title : p.themes.slice(0, 2).map(themeName).join(', '))}</b>.${tac && tac.look.length ? `<ul class="plook">${tac.look.map(l => `<li>${esc(l)}</li>`).join('')}</ul>` : ''}` : lvl === 2 ? 'The glowing piece is the one that moves.' : 'The marked squares are the move: from the first square to the second.'}</p></div>`;
  if (c.promo) h += `<div class="promo">${['q', 'r', 'b', 'n'].map(x => `<button class="btn" data-pa="promo" data-p="${x}">${GLYPH[x]}</button>`).join('')}</div>`;
  if (!c.done) h += `<div class="prow">${hide || lvl >= 3 ? '' : `<button class="btn ghost" data-pa="help">💡 Help${lvl ? ' (' + lvl + '/3)' : ''}</button>`}<button class="btn ghost" data-pa="pz-show">Show the solution</button><button class="btn ghost" data-pa="gym-hide">${hide ? 'Show help' : 'Hide help'}</button>${c.wrong ? `<button class="btn ghost" data-pa="pz-retry">Try again</button>` : ''}</div>`;
  else {
    if (p.sign) h += `<div class="readbox"><p><b>${esc(p.sign.title)}.</b> ${esc(p.sign.text)}</p>${signBoard(p)}<p class="muted small">Red: my attackers. Grey: their defenders. Orange: the line that opens. Green: the move.</p></div>`;
    h += `<p class="muted small">Solution: ${esc(c.sanLine || '')}</p>`;
    if (p.r !== 'your puzzle') h += `<p class="muted small">${p.src === 'offline' ? 'Saved puzzle' : 'New puzzle'} from the Lichess puzzle database (CC0)${p.url ? ` · <a href="${p.url}" target="_blank" rel="noopener">open on lichess.org</a>` : ''}${p.recycled ? ' · every saved puzzle of this theme is done, so they repeat; connect to the internet for new ones' : ''}</p>`;
    h += `<button class="btn main" data-pa="next">Next</button>`;
  }
  return h;
}
function sanLine(p) { const c = new Chess(p.fen), out = []; p.sol.forEach(u => { const m = c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); if (m) out.push(m.san); }); return out.join(' '); }
function pzTry(c, from, to, promo) {
  const want = c.p.sol[c.step];
  const m = c.c.move({ from, to, promotion: promo || 'q' });
  if (!m) { c.sel = null; return; }
  const uci = from + to + (m.promotion || '');
  const mate = c.c.in_checkmate();
  if (uci === want || (mate && c.step === c.p.sol.length - 1) || mate) {
    c.lastMove = { from, to }; c.sel = null; c.bad = null; c.step++;
    if (c.step >= c.p.sol.length || mate) return pzDone(c, true);
    const r = c.p.sol[c.step];
    render();
    setTimeout(() => { c.c.move({ from: r.slice(0, 2), to: r.slice(2, 4), promotion: r[4] }); c.lastMove = { from: r.slice(0, 2), to: r.slice(2, 4) }; c.step++; if (c.step >= c.p.sol.length) pzDone(c, true); else render(); }, 450);
    return;
  }
  c.c.undo(); c.sel = null; c.bad = to;
  if (!c.wrong) { c.wrong = true; c.firstWrong = true; }
}
function pzDone(c, ok) {
  c.done = true; c.ok = ok && !c.wrong; c.sanLine = sanLine(c.p); c.p.helped = !!c.helped;
  if (!c.rated) { c.rated = true; ratePuzzle(c.p, c.ok); }
  render();
}
function pzShow(c) {
  c.wrong = true; c.sel = null;
  const step = () => { if (c.step >= c.p.sol.length) { pzDone(c, false); return; } const u = c.p.sol[c.step]; c.c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); c.lastMove = { from: u.slice(0, 2), to: u.slice(2, 4) }; c.step++; render(); setTimeout(step, 600); };
  step();
}
function pzTap(c, s) {
  if (c.done || c.promo) return;
  const turn = c.c.turn(), pc = c.c.get(s);
  if (!c.sel) { if (pc && pc.color === turn) c.sel = s; return; }
  if (s === c.sel) { c.sel = null; return; }
  if (pc && pc.color === turn) { c.sel = s; return; }
  const moves = c.c.moves({ square: c.sel, verbose: true }).filter(m => m.to === s);
  if (!moves.length) { c.sel = null; return; }
  if (moves.some(m => m.promotion)) { c.promo = { from: c.sel, to: s }; return; }
  pzTry(c, c.sel, s);
}

/* ---------- clicks ---------- */
/* called by app.js for clicks on the Practice tab; returns true when handled */
function practiceClick(e) {
  const a = e.target.closest('[data-pa]'), sq = e.target.closest('[data-sq]');
  const cur = RUN && RUN.cur;
  if (Rush.click(e)) return true;
  if (sq && PV.v === 'run' && cur && !a) {
    if (cur.t === 'ex' && cur.e.fen && (cur.e.mv || cur.e.kind) && !cur.done) exTap(cur, sq.dataset.sq);
    else if (cur.t === 'pz' && !cur.done) pzTap(cur, sq.dataset.sq);
    render(); return true;
  }
  if (!a) return false;
  const act = a.dataset.pa;
  if (act === 'go-learn') { go('learn'); return; }
  if (act === 'home') { PV = { v: 'home' }; render(); scrollTo(0, 0); return; }
  if (act === 'sec') { SEC = PV.v === 'gym' ? 'gym' : PV.v === 'lesson' ? 'ex' : SEC; PV = { v: 'sec' }; render(); scrollTo(0, 0); return; }
  if (act === 'sec-tab') { SEC = a.dataset.n; render(); return; }
  if (act === 'gym-open') { PV = { v: 'gym', U: a.dataset.u || null }; render(); scrollTo(0, 0); return; }
  if (act === 'gym-ex') { const U = a.dataset.u; startRun('lesson', lessonEx(U).map(x => ({ t: 'ex', id: x[0], U })), U); RUN.gym = U; render(); return; }
  if (act === 'xt') { const gym = PV.v === 'gym' ? a.dataset.u : null; xtStart(a.dataset.u, a.dataset.n); RUN.gym = gym; render(); return; }
  if (act === 'mix') { startRun('more', [{ t: 'pz', U: 'MIX', th: 'middlegame' }], 'MIX', 'middlegame'); RUN.mix = true; render(); return; }
  if (act === 'mist') { startRun('mist', Games.dueMistakes().slice(0, 10).map(q => ({ t: 'mist', q })), 'mist'); return; }
  if (act === 'mist-drill') { const x = Games.commonMistake(); if (x) { startRun('more', [{ t: 'pz', U: 'MIX', th: x.theme }], 'MIX', x.theme); RUN.mix = true; RUN.drill = x.title; render(); } return; }
  if (act === 'gym-hide') { PR.nohelp = !PR.nohelp; savePr(); render(); return; }
  if (act === 'gym-start') { const id = a.dataset.u, x = TAC.find(y => y.id === id); startRun('more', [{ t: 'pz', U: id, th: x ? x.theme : null }], id, x ? x.theme : null); RUN.gym = id; render(); return; }
  if (act === 'lesson-open') { go('learn'); return; }
  if (act === 'help') { if (cur && cur.t === 'pz') { cur.help = Math.min(3, (cur.help || 0) + 1); cur.helped = true; render(); } return; }
  if (act === 'lesson') { PV = { v: 'lesson', U: a.dataset.u }; LESSON_TAB = 1; render(); scrollTo(0, 0); return; }
  if (act === 'phase') { PR.phase = a.dataset.n; savePr(); render(); return; }
  if (act === 'drill') {
    const U = PV.U;
    loadDrill(U).then(list => startRun('lesson', shuf(list.map((d, i) => ({ t: 'drill', d, U, n: i + 1 }))), U)).catch(() => prToast('Could not load. Check the internet once.'));
    return;
  }
  if (act === 'tab') { LESSON_TAB = +a.dataset.n; render(); return; }
  if (act === 'lab') {
    const ph = LABPH[PR.phase], all = ownPuzzles().concat(LAB || []).filter(p => p.phase === ph), left = all.filter(p => !(PR.lab || {})[p.id]);
    const pool = left.length ? left : all, order = shuf(pool.filter(p => p.own)).concat(shuf(pool.filter(p => !p.own)));   // your own puzzles come first
    RUN = null; startRun('lab', order.map(q => ({ t: 'lab', q })), 'lab'); return;
  }
  if (act === 'daily') { startRun('daily', PR.day.items); return; }
  if (act === 'ex-all' || act === 'ex-again') {
    const ex = lessonEx(PV.U), items = ex.filter(x => act === 'ex-again' || exState(x[0]) !== 'ok').map(x => ({ t: 'ex', id: x[0], U: PV.U }));
    startRun('lesson', items.length ? items : ex.map(x => ({ t: 'ex', id: x[0], U: PV.U })), PV.U); return;
  }
  if (act === 'ex-one') { const ex = lessonEx(PV.U); startRun('lesson', ex.slice(+a.dataset.i).map(x => ({ t: 'ex', id: x[0], U: PV.U })), PV.U); return; }
  if (act === 'more') { startRun('more', [{ t: 'pz', U: PV.U }], PV.U); return; }
  if (act === 'pt-run') {
    const n = +a.dataset.pt;
    const items = lessonEx(PV.U).filter(x => { const e = findEx(x[0]); return e && e.pt === n; }).map(x => ({ t: 'ex', id: x[0], U: PV.U }));
    if (items.length) startRun('point', items, PV.U);
    return;
  }
  if (act === 'pt-pz') {
    const n = +a.dataset.pt, d = LES[PV.U];
    const p = d ? d.secs.flatMap(s => s.items).find(x => x.k === 'pt' && x.n === n) : null;
    const th = p && p.th && p.th !== 'mix' ? p.th : ((lessonThemes(PV.U).themes || [])[0] || 'mix');
    startRun('ptpz', [{ t: 'pz', U: PV.U, th }], PV.U, th);
    return;
  }
  if (act === 'exit') { PV = RUN && RUN.mix && !RUN.drill ? { v: 'sec' } : RUN && RUN.mix ? { v: 'home' } : RUN && RUN.gym ? { v: 'gym', U: RUN.gym } : RUN && RUN.kind !== 'daily' && RUN.kind !== 'mist' ? { v: 'lesson', U: RUN.U } : { v: 'home' }; RUN = null; render(); scrollTo(0, 0); return; }
  if (act === 'skip') { RUN.i++; openItem(); return; }
  if (!cur) return;
  if (act === 'giveup' || act === 'show') { cur.done = true; cur.ok = false; render(); return; }
  if (act === 'retry') { cur.bad = null; cur.sel = null; cur.got = []; cur.tries = 0; render(); return; }
  if (act === 'grade') { cur.graded = true; if (!/\.d\d/.test(cur.e.id)) gradeEx(cur.e.id, a.dataset.ok === '1'); finishItem(a.dataset.ok === '1'); scrollTo(0, 0); return; }
  if (act === 'next') { if (cur.t === 'ex' && !cur.graded) { cur.graded = true; if (cur.e.kind && !/\.d\d/.test(cur.e.id)) gradeEx(cur.e.id, !!cur.ok); } finishItem(cur.ok); scrollTo(0, 0); return; }
  if (act === 'promo') { const pr = cur.promo; cur.promo = null; pzTry(cur, pr.from, pr.to, a.dataset.p); render(); return; }
  if (act === 'pz-show') { pzShow(cur); return; }
  if (act === 'pz-retry') { cur.bad = null; render(); return true; }
  return true;
}

/* "Practise this idea" at the end of a lesson */
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('[data-practise]'); if (!b) return;
  PV = { v: 'lesson', U: b.dataset.practise }; RUN = null; LESSON_TAB = 2; go('practice'); scrollTo(0, 0);
});
function mistakeCard() {
  if (!window.Games) return '';
  const all = Games.mistakes().length, due = Games.dueMistakes().length, x = Games.commonMistake();
  return `<section class="card"><div class="chead"><h2>🔁 My mistakes</h2><span>${all}</span></div>
    <p class="muted small">${all ? 'Positions you got wrong in your games. They come back the next day, then later and later.' : 'Finish a game on the Play page. The big mistakes Adam finds come back here the next day.'}</p>
    ${due ? `<button class="btn main" data-pa="mist">Practise ${Math.min(10, due)} due today</button>` : ''}
    ${x ? `<p class="small">Your most common mistake: <b>${esc(x.title)}</b> (${x.n})</p><button class="btn ghost" data-pa="mist-drill">🎯 Drill this</button>` : ''}</section>`;
}

window.Practice = { get: () => JSON.parse(JSON.stringify(PR)), reset() { PR = freshPr(); savePr(); render(); } };
