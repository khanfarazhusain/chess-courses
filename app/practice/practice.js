'use strict';
/* Practice tab: exercises linked to the unified course.

   Only lessons you have PASSED in the Learn tab unlock their practice, so new practice appears as you
   complete lessons.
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
const PACK = {};                                     // theme -> offline puzzles [id, fen, uci, rating]
function prLoad() {
  if (PX && PT && PK && IDX) return Promise.resolve();
  const j = u => fetch(u).then(r => { if (!r.ok) throw new Error(u + ' ' + r.status); return r.json(); });
  return Promise.all([j('practice/course-ex.json'), j('practice/themes.json'), j('practice/lichess/index.json').catch(() => ({ themes: {} })), loadIndex()])
    .then(([a, b, c]) => { PX = a; PT = b; PK = c; }).catch(e => { PX_ERR = true; throw e; });
}
const lessonEx = U => (PX && PX.lessons[U]) || [];
const doneLessons = () => ORDER.filter(U => passed(U));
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
  return doneLessons().slice().sort((a, b) => String(P.learn[b].pass).localeCompare(String(P.learn[a].pass)) || ORDER.indexOf(b) - ORDER.indexOf(a));
}
function buildDaily() {
  const t = prDay(), done = doneLessons(), seenIds = new Set();
  const items = [];
  // 1. examples that are due again (oldest due first), from passed lessons only
  const due = Object.keys(PR.ex).filter(id => PR.ex[id][1] <= t && done.includes(id.split('.')[0]))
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
function nextPuzzle(U) {
  const T = lessonThemes(U);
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
  const e = 1 / (1 + Math.pow(10, (p.r - PR.pz.r) / 400)), k = PR.pz.n < 20 ? 40 : 20;
  PR.pz.r = Math.max(400, Math.min(3000, Math.round(PR.pz.r + k * ((ok ? 1 : 0) - e))));
  PR.pz.n++; if (ok) PR.pz.ok++;
  PR.pz.seen[p.id] = ok ? 1 : 2;
  if (p.U) { const s = PR.pz.by[p.U] || (PR.pz.by[p.U] = [0, 0]); s[0]++; if (ok) s[1]++; }
  savePr(); if (ok) prXP(5);
}

/* ---------- screen state ---------- */
let PV = { v: 'home' };                // home | lesson | run
let RUN = null;                        // { items:[], i, kind:'daily'|'lesson'|'more', U, cur }
let LESSON_TAB = 1;

function vPracticeCourse() {
  let h = `<div class="stack prac">` + tabHero('t-practice', '◎', 'Course practice', 'Practice', 'Exercises from the lessons you have passed');
  if (PX_ERR) { main.innerHTML = h + emptyCard('📡', 'Could not load practice', 'Open the app once with internet so the course can be saved on this phone.') + '</div>'; return; }
  if (!PX || !PT || !IDX) { main.innerHTML = h + `<p class="muted center">Loading…</p></div>`; prLoad().then(() => { if (tab === 'practice') render(); }).catch(() => { if (tab === 'practice') render(); }); return; }
  if (PV.v === 'run' && RUN) return runView(`<div class="stack prac">`);
  if (PV.v === 'lesson') return lessonView(h, PV.U);
  const done = doneLessons();
  if (!done.length) {
    main.innerHTML = h + emptyCard('🔒', 'Pass your first lesson', 'Practice opens lesson by lesson: pass a lesson in the Learn tab and its examples and puzzles appear here.') +
      `<button class="btn main" data-pa="go-learn">Go to Learn</button></div>`;
    return;
  }
  const D = daily(), nd = D.res.length, nt = D.items.length, ok = D.res.filter(Boolean).length;
  h += `<section class="card pday"><div class="chead"><h2>📅 Daily practice</h2><span>${nd}/${nt}</span></div>
    <p class="muted">${nd >= nt ? `Done for today: ${ok} of ${nt} right. Come back tomorrow for a new set, or keep going below.` :
      `Today: ${D.items.filter(x => x.t === 'ex').length} course examples and ${D.items.filter(x => x.t === 'pz').length} puzzles from your ${done.length} passed lesson${done.length > 1 ? 's' : ''}.`}</p>
    <div class="bar"><i style="width:${nt ? Math.round(100 * nd / nt) : 0}%"></i></div>
    ${nd < nt ? `<button class="btn main" data-pa="daily">${nd ? 'Continue' : 'Start'} daily practice</button>` : ''}</section>`;
  const totalEx = done.reduce((s, U) => s + lessonEx(U).filter(e => e.length === 3).length, 0);
  const practised = done.reduce((s, U) => s + lessonEx(U).filter(e => e.length === 3 && PR.ex[e[0]]).length, 0);
  h += `<section class="card"><div class="chead"><h2>📘 Course practice</h2><span>${done.length}/${ORDER.length} lessons</span></div>
    <div class="pstats"><div><b>${practised}/${totalEx}</b><small>examples tried</small></div><div><b>${PR.pz.ok}</b><small>puzzles solved</small></div><div><b>${PR.pz.r}</b><small>puzzle rating</small></div></div>
    <div class="plist">${lessonsByRecent().slice().sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b)).map(U => {
      const ex = lessonEx(U), own = ex.length, tried = ex.filter(e => PR.ex[e[0]]).length, s = PR.pz.by[U] || [0, 0];
      return `<button class="plrow" data-pa="lesson" data-u="${U}"><span class="plid">${U}</span><span class="pltx"><b>${esc(META[U].title)}</b><small>${own ? `${tried}/${own} examples` : 'no examples'} · ${s[1]} puzzles solved</small></span><span class="plgo">›</span></button>`;
    }).join('')}</div>
    ${done.length < ORDER.length ? `<p class="muted small">🔒 ${ORDER.length - done.length} more lessons unlock as you pass them in Learn.</p>` : ''}</section>`;
  main.innerHTML = h + '</div>';
}

function lessonView(h, U) {
  const ex = lessonEx(U), T = lessonThemes(U), s = PR.pz.by[U] || [0, 0];
  h += `<button class="btn ghost back" data-pa="home">‹ All practice</button>
    <section class="card"><span class="eyebrow">${U} · Part ${META[U].part}</span><h2 class="pltitle">${esc(META[U].title)}</h2>
    <div class="ptabs" role="tablist"><button role="tab" aria-selected="${LESSON_TAB === 1}" class="${LESSON_TAB === 1 ? 'on' : ''}" data-pa="tab" data-n="1">1 · Course examples<small>${ex.length}</small></button>
    <button role="tab" aria-selected="${LESSON_TAB === 2}" class="${LESSON_TAB === 2 ? 'on' : ''}" data-pa="tab" data-n="2">2 · More like this<small>∞</small></button></div>`;
  if (LESSON_TAB === 1) {
    if (!ex.length) h += `<p class="muted">This lesson has no examples. Try section 2 for puzzles on its theme.</p>`;
    else {
      const right = ex.filter(e => exState(e[0]) === 'ok').length;
      h += `<p class="muted">Every example of the lesson, as an exercise. ${right}/${ex.length} right last time.</p>
        <div class="prow"><button class="btn main" data-pa="ex-all">${right && right < ex.length ? 'Practise the rest' : 'Practise all'}</button>${right ? `<button class="btn ghost" data-pa="ex-again">Start again</button>` : ''}</div>
        <ol class="exlist">${ex.map((e, i) => { const st = exState(e[0]);
          return `<li><button class="exrow ${st}" data-pa="ex-one" data-i="${i}"><span class="exst">${st === 'ok' ? '✓' : st === 'miss' ? '✗' : '·'}</span><span class="exn">${esc(e[2])}<small>${esc(e[0].replace('.e', ' · Example '))}${e[3] ? ' (same position as there)' : ''} · ${e[1] === 'm' ? '♟ find the move' : e[1] === 'b' ? '▦ board' : '¶ think and check'}</small></span></button></li>`; }).join('')}</ol>`;
    }
  } else {
    h += `<p class="muted">Unlimited puzzles of the same idea from the Lichess puzzle database (free, CC0). With internet new ones keep coming from lichess.org; offline, the puzzles saved in the app are used. Puzzles you did are not shown again.</p>
      <p class="themes">${T.themes.map(t => `<span>${esc(themeName(t))}</span>`).join('')}</p>
      <div class="pstats"><div><b>${s[1]}</b><small>solved here</small></div><div><b>${s[0] - s[1]}</b><small>missed</small></div><div><b>${PR.pz.r}</b><small>puzzle rating</small></div></div>
      <button class="btn main" data-pa="more">Start puzzles</button>`;
  }
  main.innerHTML = h + '</section></div>';
}
const THEME_NAMES = { mix: 'Mixed', mateIn1: 'Mate in 1', mateIn2: 'Mate in 2', mateIn3: 'Mate in 3', mateIn4: 'Mate in 4', xRayAttack: 'X-ray', attackingF2F7: 'Attacking f2/f7', intermezzo: 'Intermezzo', capturingDefender: 'Capture the defender' };
const themeName = t => THEME_NAMES[t] || t.replace(/([A-Z])/g, ' $1').replace(/^./, c => c.toUpperCase()).replace(/ Mate$/, ' mate');

/* ---------- runner: one exercise at a time ---------- */
function startRun(kind, items, U) {
  RUN = { kind, items, i: 0, U, cur: null, right: 0 };
  if (kind === 'daily') RUN.i = PR.day.res.length;
  PV = { v: 'run', U: U || PV.U };
  openItem();
}
function openItem() {
  const it = RUN.items[RUN.i];
  RUN.cur = null;
  if (!it) { render(); return; }
  if (it.t === 'ex') {
    loadLesson(it.id.split('.')[0]).then(() => { const e = findEx(it.id); RUN.cur = e ? { t: 'ex', e, U: it.U || it.id.split('.')[0] } : { t: 'err', msg: 'Example not found: ' + it.id }; render(); })
      .catch(() => { RUN.cur = { t: 'err', msg: 'Could not load the lesson. Check the internet once and try again.' }; render(); });
  } else {
    RUN.cur = { t: 'wait' }; render();
    nextPuzzle(it.U).then(p => {
      if (!p) { RUN.cur = { t: 'err', msg: 'No puzzles for this theme offline. Connect to the internet for new Lichess puzzles.' }; render(); return; }
      p.U = it.U; const c = new Chess(p.fen);
      RUN.cur = { t: 'pz', p, c, step: 0, sel: null, from: null, to: null, bad: null, done: false, ok: false, wrong: false, promo: null };
      render();
    });
  }
  render();
}
function finishItem(ok) {
  if (RUN.kind === 'daily') { PR.day.res.push(ok ? 1 : 0); if (PR.day.res.length === PR.day.items.length && !PR.day.bonus) { PR.day.bonus = 1; prXP(20); prToast('Daily practice done! +20 XP'); } savePr(); }
  if (ok) RUN.right++;
  if (RUN.kind === 'more') { RUN.items.push({ t: 'pz', U: RUN.U }); }
  RUN.i++; openItem();
}
function runView(h) {
  const it = RUN.items[RUN.i], cur = RUN.cur, total = RUN.kind === 'more' ? null : RUN.items.length;
  const title = RUN.kind === 'daily' ? '📅 Daily practice' : RUN.kind === 'more' ? `∞ More like this · ${RUN.U}` : `📘 Course examples · ${RUN.U}`;
  h += `<div class="prun-head"><button class="btn ghost back" data-pa="exit">‹ Back</button><span>${title}</span><b>${total ? `${Math.min(RUN.i + 1, total)}/${total}` : `${RUN.right} solved`}</b></div>`;
  if (!it) {
    h += `<section class="card center"><div class="eic">🎉</div><h3>Set finished</h3><p>${RUN.right} of ${RUN.items.length} right.</p><button class="btn main" data-pa="exit">Done</button></section>`;
    main.innerHTML = h + '</div>'; return;
  }
  if (!cur || cur.t === 'wait') { main.innerHTML = h + `<p class="muted center">Loading…</p></div>`; return; }
  if (cur.t === 'err') { main.innerHTML = h + `<section class="card"><p>${esc(cur.msg)}</p><button class="btn main" data-pa="skip">Skip</button></section></div>`; return; }
  h += `<section class="card prq">` + (cur.t === 'ex' ? exHTML(cur) : pzHTML(cur)) + `</section>`;
  main.innerHTML = h + '</div>';
}

/* course example */
function exHTML(c) {
  const e = c.e, U = e.id.split('.')[0], pos = (e.f.find(f => f[0] === 'Position') || ['', ''])[1];
  let h = `<div class="qctx">${U} · ${esc(META[U] ? META[U].title : '')} · Example ${esc(e.n)}${c.U !== U ? ` <span class="muted">(also in ${c.U})</span>` : ''}</div><h3 class="extitle">${esc(e.t)}</h3>`;
  if (e.fen && e.mv) {
    const black = e.fen.split(' ')[1] === 'b', [uci, san] = e.mv;
    h += `<p class="qhint">${c.done ? (c.ok ? '✓ Right, that is the move' : `The move was <b>${esc(san)}</b>`) : `${black ? 'Black' : 'White'} to move. Find the move: tap a piece, then its square`}</p>`;
    h += boardHTML(e.fen, { label: c.done ? 'Position before the move' : null, flip: black, tap: !c.done, sel: c.sel, from: c.done ? uci.slice(0, 2) : null, to: c.done ? uci.slice(2, 4) : null, bad: c.bad });
    h += `<details class="posd"><summary>Position in words</summary><p class="exf">${md(pos)}</p></details>`;
    if (!c.done) h += `<button class="btn ghost" data-pa="giveup">I don't know, show me</button>`;
  } else {
    h += `<p class="qhint">Think it through first: what is the move or the plan here?</p>` + (e.fen && !e.bk ? boardHTML(e.fen, { flip: e.fen.split(' ')[1] === 'b' }) : '') + `<p class="exf"><b>Position:</b> ${md(pos)}</p>`;
    if (!c.done) h += `<button class="btn main" data-pa="show">Show the answer</button>`;
  }
  if (c.done) {
    h += `<div class="readbox">${exAnswer(e)}</div>`;
    if (c.graded) h += `<button class="btn main" data-pa="next">Next</button>`;
    else if (e.fen && e.mv && c.ok) h += `<button class="btn main" data-pa="grade" data-ok="1">Next</button>`;
    else if (e.fen && e.mv) h += `<div class="grades two"><button class="btn g1" data-pa="grade" data-ok="0">I missed it</button><button class="btn g3" data-pa="grade" data-ok="1">My move works too</button></div>`;
    else h += `<p class="qhint center">Did you get it?</p><div class="grades two"><button class="btn g1" data-pa="grade" data-ok="0">No, I missed it</button><button class="btn g4" data-pa="grade" data-ok="1">Yes, I had it</button></div>`;
  }
  return h;
}
function exTap(c, s) {
  const B = fenBoard(c.e.fen), white = c.e.fen.split(' ')[1] === 'w', mine = p => p && (p === p.toUpperCase()) === white;
  if (!c.sel) { if (mine(B[s])) c.sel = s; return; }
  if (s === c.sel) { c.sel = null; return; }
  if (mine(B[s])) { c.sel = s; return; }
  c.done = true; c.ok = c.sel + s === c.e.mv[0].slice(0, 4); if (!c.ok) c.bad = s;
}

/* Lichess puzzle */
function pzHTML(c) {
  const p = c.p, me = p.fen.split(' ')[1], black = me === 'b', fen = c.c.fen();
  const last = c.lastMove;
  let h = `<div class="qctx">Puzzle · ${p.themes.slice(0, 3).map(t => esc(themeName(t))).join(', ')} · rating ${p.r}${p.general ? ' · general practice' : ''}</div>`;
  h += `<p class="qhint">${c.done ? (c.ok ? '✓ Solved!' : 'Solution shown') : c.wrong ? '✗ Not that one. Try again, or see the solution.' : `${black ? 'Black' : 'White'} to move: find the best move`}</p>`;
  h += boardHTML(fen, { label: c.done ? (c.ok ? 'Solved' : 'Solution') : null, flip: black, tap: !c.done, sel: c.sel, from: last ? last.from : null, to: last ? last.to : null, bad: c.bad });
  if (c.promo) h += `<div class="promo">${['q', 'r', 'b', 'n'].map(x => `<button class="btn" data-pa="promo" data-p="${x}">${GLYPH[x]}</button>`).join('')}</div>`;
  if (!c.done) h += `<div class="prow"><button class="btn ghost" data-pa="pz-show">Show the solution</button>${c.wrong ? `<button class="btn ghost" data-pa="pz-retry">Try again</button>` : ''}</div>`;
  else {
    h += `<p class="muted small">Solution: ${esc(c.sanLine || '')}</p>`;
    h += `<p class="muted small">${p.src === 'offline' ? 'Saved puzzle' : 'New puzzle'} from the Lichess puzzle database (CC0)${p.url ? ` · <a href="${p.url}" target="_blank" rel="noopener">open on lichess.org</a>` : ''}${p.recycled ? ' · every saved puzzle of this theme is done, so they repeat; connect to the internet for new ones' : ''}</p>`;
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
  c.done = true; c.ok = ok && !c.wrong; c.sanLine = sanLine(c.p);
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
  if (sq && PV.v === 'run' && cur && !a) {
    if (cur.t === 'ex' && cur.e.fen && cur.e.mv && !cur.done) exTap(cur, sq.dataset.sq);
    else if (cur.t === 'pz' && !cur.done) pzTap(cur, sq.dataset.sq);
    render(); return true;
  }
  if (!a) return false;
  const act = a.dataset.pa;
  if (act === 'go-learn') { go('learn'); return; }
  if (act === 'home') { PV = { v: 'home' }; render(); scrollTo(0, 0); return; }
  if (act === 'lesson') { PV = { v: 'lesson', U: a.dataset.u }; LESSON_TAB = 1; render(); scrollTo(0, 0); return; }
  if (act === 'tab') { LESSON_TAB = +a.dataset.n; render(); return; }
  if (act === 'daily') { startRun('daily', PR.day.items); return; }
  if (act === 'ex-all' || act === 'ex-again') {
    const ex = lessonEx(PV.U), items = ex.filter(x => act === 'ex-again' || exState(x[0]) !== 'ok').map(x => ({ t: 'ex', id: x[0], U: PV.U }));
    startRun('lesson', items.length ? items : ex.map(x => ({ t: 'ex', id: x[0], U: PV.U })), PV.U); return;
  }
  if (act === 'ex-one') { const ex = lessonEx(PV.U); startRun('lesson', ex.slice(+a.dataset.i).map(x => ({ t: 'ex', id: x[0], U: PV.U })), PV.U); return; }
  if (act === 'more') { startRun('more', [{ t: 'pz', U: PV.U }], PV.U); return; }
  if (act === 'exit') { PV = RUN && RUN.kind !== 'daily' ? { v: 'lesson', U: RUN.U } : { v: 'home' }; RUN = null; render(); scrollTo(0, 0); return; }
  if (act === 'skip') { RUN.i++; openItem(); return; }
  if (!cur) return;
  if (act === 'giveup' || act === 'show') { cur.done = true; cur.ok = false; render(); return; }
  if (act === 'grade') { cur.graded = true; gradeEx(cur.e.id, a.dataset.ok === '1'); finishItem(a.dataset.ok === '1'); scrollTo(0, 0); return; }
  if (act === 'next') { finishItem(cur.ok); scrollTo(0, 0); return; }
  if (act === 'promo') { const pr = cur.promo; cur.promo = null; pzTry(cur, pr.from, pr.to, a.dataset.p); render(); return; }
  if (act === 'pz-show') { pzShow(cur); return; }
  if (act === 'pz-retry') { cur.bad = null; render(); return true; }
  return true;
}

window.Practice = { get: () => JSON.parse(JSON.stringify(PR)), reset() { PR = freshPr(); savePr(); render(); } };
