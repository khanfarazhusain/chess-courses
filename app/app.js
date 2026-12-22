'use strict';
/* Chess Course app: 5 tabs (Home, Learn, Practice, Play, Settings).
   Plain JavaScript, no build step. Everything is saved on the phone in localStorage. */

/* ================= progress store (saved on this device) ================= */
const KEY = 'chesscourse.progress.v1';
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const dayDiff = (a, b) => Math.round((Date.parse(b + 'T12:00:00') - Date.parse(a + 'T12:00:00')) / 864e5);

function freshProgress() {
  return { v: 1, streak: { count: 0, best: 0, last: null, days: [] }, elo: 800, xp: 0, badges: {}, learn: {} };
}
function load() {
  try {
    const p = JSON.parse(localStorage.getItem(KEY));
    if (p && p.v === 1) return Object.assign(freshProgress(), p);
  } catch (e) { /* bad or missing data: start fresh */ }
  return freshProgress();
}
let P = load();
function save() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) { /* storage full or blocked */ } }

/* Streak: a day counts when the app is used that day. Missing a whole day resets it. */
function markActive() {
  const t = today(), s = P.streak;
  if (s.last === t) return;
  s.count = s.last && dayDiff(s.last, t) === 1 ? s.count + 1 : 1;
  s.best = Math.max(s.best, s.count);
  s.last = t;
  s.days = [...s.days.filter(d => dayDiff(d, t) < 7), t];
  checkBadges(); save();
}
function liveStreak() { const s = P.streak; return s.last && dayDiff(s.last, today()) <= 1 ? s.count : 0; }

/* XP levels: level 1 -> 2 needs 50 XP, 2 -> 3 needs 100, and so on (+50 each level). */
function levelInfo(xp) {
  let lv = 1, need = 50, base = 0;
  while (xp >= base + need) { base += need; lv++; need = 50 * lv; }
  return { lv, into: xp - base, need };
}

/* ELO rank names */
const RANKS = [[0, '🌱', 'Beginner'], [1000, '♟', 'Improver'], [1200, '🥉', 'Club player'], [1400, '🥈', 'Strong club'],
  [1600, '🥇', 'Expert'], [1800, '🏅', 'Candidate Master'], [2000, '🎖', 'Master'], [2300, '👑', 'Grandmaster']];
const rankOf = elo => RANKS.filter(r => elo >= r[0]).pop();

/* Badges: each one has a test on the saved progress. Add more here later. */
const BADGES = [
  { id: 'first-day', ic: '👋', name: 'First day', how: 'Open the app for the first time.', ok: p => p.streak.best >= 1 },
  { id: 'streak-3', ic: '🔥', name: '3-day streak', how: 'Use the app 3 days in a row.', ok: p => p.streak.best >= 3 },
  { id: 'streak-7', ic: '⚡', name: '7-day streak', how: 'Use the app 7 days in a row.', ok: p => p.streak.best >= 7 },
  { id: 'streak-30', ic: '🏆', name: '30-day streak', how: 'Use the app 30 days in a row.', ok: p => p.streak.best >= 30 },
  { id: 'xp-100', ic: '⭐', name: '100 XP', how: 'Earn 100 XP.', ok: p => p.xp >= 100 },
  { id: 'xp-1000', ic: '🌟', name: '1,000 XP', how: 'Earn 1,000 XP.', ok: p => p.xp >= 1000 },
  { id: 'elo-1200', ic: '🥉', name: 'ELO 1200', how: 'Reach an ELO of 1200.', ok: p => p.elo >= 1200 },
  { id: 'elo-1600', ic: '🥇', name: 'ELO 1600', how: 'Reach an ELO of 1600.', ok: p => p.elo >= 1600 },
  ...COURSE_BADGES,
];
function checkBadges() {
  let added = false;
  BADGES.forEach(b => { if (!P.badges[b.id] && b.ok(P)) { P.badges[b.id] = today(); added = true; } });
  return added;
}

/* Hooks for features that will be added later (lessons, puzzles, games):
   Progress.addXP(20); Progress.setElo(950); Progress.award('my-badge'); */
window.Progress = {
  get: () => JSON.parse(JSON.stringify(P)),
  addXP(n) { P.xp = Math.max(0, P.xp + (+n || 0)); markActive(); checkBadges(); save(); render(); },
  setElo(n) { P.elo = Math.max(100, Math.round(+n || P.elo)); checkBadges(); save(); render(); },
  award(id) { if (!P.badges[id]) { P.badges[id] = today(); save(); render(); } },
  markActive() { markActive(); render(); },
  reset() { P = freshProgress(); save(); markActive(); render(); },
};

/* ================= helpers ================= */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const main = document.getElementById('main');
const fmt = n => n.toLocaleString('en-US');

function tabHero(cls, ic, eyebrow, title, sub) {
  return `<section class="thero ${cls}"><span class="tic" aria-hidden="true">${ic}</span><div><span class="eyebrow">${esc(eyebrow)}</span><h1>${esc(title)}</h1><p>${esc(sub)}</p></div></section>`;
}
function emptyCard(ic, title, text) {
  return `<section class="empty"><div class="eic" aria-hidden="true">${ic}</div><h3>${esc(title)}</h3><p>${esc(text)}</p></section>`;
}
function greeting() { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'; }

/* ================= HOME: streak, ELO, XP, badges ================= */
let openBadge = null;
function vHome() {
  const st = liveStreak(), L = levelInfo(P.xp), rk = rankOf(P.elo), got = BADGES.filter(b => P.badges[b.id]).length;
  const date = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
  const t = today(), wk = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i);
    const k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    return P.streak.days.includes(k); });
  let h = `<div class="stack">
  <section class="hero"><div class="deco" aria-hidden="true"></div>
    <div class="htop"><span class="ava" aria-hidden="true">♞</span><div>
      <span class="eyebrow date">${esc(date)}</span><h1>${greeting()} 👋</h1>
      <span class="rank">${rk[1]} ${esc(rk[2])} · ${fmt(P.elo)}</span></div></div>
    <p class="sub">Let's sharpen your chess mind today.</p>
    <div class="stats">
      <div class="stat"><b>🔥 ${st}</b><small>day streak</small></div>
      <div class="stat"><b>${fmt(P.elo)}</b><small>ELO</small></div>
      <div class="stat"><b>${fmt(P.xp)}</b><small>XP</small></div>
      <div class="stat"><b>${got}/${BADGES.length}</b><small>badges</small></div>
    </div>
    <div class="xpbox"><div class="row">Lv ${L.lv}<span>${L.into} / ${L.need} XP</span></div>
      <div class="bar" role="progressbar" aria-label="XP to next level" aria-valuemin="0" aria-valuemax="${L.need}" aria-valuenow="${L.into}"><i style="width:${Math.round(100 * L.into / L.need)}%"></i></div>
      <small>${L.need - L.into} XP to reach level ${L.lv + 1}</small></div>
  </section>

  ${homeLearnCard()}

  <div class="duo">
    <section class="mini m-streak"><span class="eyebrow">🔥 Streak</span><b>${st}</b><small>${st === 1 ? 'day' : 'days'} in a row · best ${P.streak.best}</small>
      <div class="week" aria-label="Last 7 days">${wk.map(x => `<i class="${x ? 'on' : ''}"></i>`).join('')}</div></section>
    <section class="mini m-elo"><span class="eyebrow">📈 ELO</span><b>${fmt(P.elo)}</b><small>${rk[1]} ${esc(rk[2])}</small></section>
  </div>

  <section class="card"><div class="chead"><h2>🏅 Badges</h2><span>${got} of ${BADGES.length}</span></div>
    <div class="badges">${BADGES.map(b => { const on = !!P.badges[b.id];
      return `<button class="badge ${on ? '' : 'lock'}" data-badge="${b.id}" aria-label="${esc(b.name)}${on ? ', earned' : ', locked'}"><span class="bic">${on ? b.ic : '🔒'}</span><small>${esc(b.name)}</small></button>`; }).join('')}</div>`;
  const ob = BADGES.find(b => b.id === openBadge);
  if (ob) h += `<div class="bdetail"><b>${ob.ic} ${esc(ob.name)}</b>${P.badges[ob.id] ? `Earned on ${esc(P.badges[ob.id])}.` : esc(ob.how)}</div>`;
  h += `</section></div>`;
  main.innerHTML = h;
}

/* ================= LEARN: see learn.js (course, study, examples, revision). The level path is drawn here. ================= */
function pathHTML(groups, stars, curIdx, allOpen) {
  let y = 20, k = 0, nodes = [], h = ''; const ROW = 124, BAN = 84;
  groups.forEach((g, gi) => {
    if (gi) y += 26;
    h += `<div class="pbanner ${g.cls || ''}" style="top:${y}px"><span>${g.ic}</span><div><b>${esc(g.title)}</b><small>${esc(g.sub || '')}</small></div></div>`; y += BAN;
    g.levels.forEach(l => {
      const x = 50 + 27 * Math.sin(k * 1.05), s = stars(l.id), state = s ? 'done' : k === curIdx ? 'cur' : (k < curIdx || allOpen) ? 'open' : 'lock';
      nodes.push([x, y + 38]);
      h += `<button class="pnode ${state}" style="left:${x}%;top:${y}px" data-level="${esc(l.id)}"><span class="pcirc">${state === 'done' ? '✓' : state === 'lock' ? `${k + 1}<i class="plk">🔒</i>` : k + 1}</span>${state === 'cur' ? '<span class="pgo">You are here</span>' : ''}<span class="pstars">${[1, 2, 3].map(j => `<i class="${j <= s ? 'on' : ''}">★</i>`).join('')}</span><span class="plab">${esc(l.title)}</span></button>`;
      y += ROW; k++;
    });
  });
  const curve = pts => pts.map(([x, yy], i) => { if (!i) return `M${x} ${yy}`; const [px, py] = pts[i - 1], my = (py + yy) / 2; return ` C${px} ${my},${x} ${my},${x} ${yy}`; }).join('');
  const H = y + 6;
  return `<div class="pmap" style="height:${H}px"><svg class="ppath" viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true"><path d="${curve(nodes)}" class="pbase" vector-effect="non-scaling-stroke"/>${curIdx > 0 ? `<path d="${curve(nodes.slice(0, curIdx + 1))}" class="pdone" vector-effect="non-scaling-stroke"/>` : ''}</svg>${h}</div>`;
}

function homeLearnCard() {
  if (!IDX) { loadIndex().then(() => { if (tab === 'home') render(); }).catch(() => {}); return ''; }
  const due = dueIds().length, cur = curLesson(), cs = courseStats();
  return `<section class="card hlearn"><div class="chead"><h2>📘 Your course</h2><span>${cs.pass}/${cs.total} lessons</span></div>
    <div class="hl-row"><div><b>${due}</b><small>cards to revise today</small></div><div><b>${fmt(cs.solid)}</b><small>cards solid</small></div><div><b>${S.n.rev ? Math.round(100 * S.n.ok / S.n.rev) : 0}%</b><small>recall rate</small></div></div>
    ${due ? `<button class="btn main wide" data-review="due">🔁 Start today's revision</button>` : ''}
    ${cur ? `<button class="btn ${due ? 'ghost' : 'main'} wide" data-study="${cur}">▶ ${passed(cur) ? '' : (P.learn[cur] || {}).pos ? 'Continue' : 'Next'}: ${esc(META[cur].title)}</button>` : ''}${cur && !passed(cur) && (P.learn[cur] || {}).pos ? `<button class="btn ghost wide" data-restart="${cur}">Restart lesson</button>` : ''}</section>`;
}

/* ================= SETTINGS (Practice is in practice/practice.js, Play is in play/play.js) ================= */
function vSettings() {
  const r = S.opt.round || 20, rk = rankOf(P.elo);
  const head = (ic, t, sub, id, c) => `<div class="sgh" id="${id}"><span class="sgi" style="background:${c}">${ic}</span><div><b>${t}</b><small>${sub}</small></div></div>`;
  const jumps = [['sg-look', '🎨', 'Look'], ['sg-sound', '🔊', 'Sound'], ['sg-learn', '🎓', 'Learning'], ['sg-off', '📶', 'Offline'], ['sg-data', '💾', 'Backup'], ['sg-eng', '♟', 'Engines']];
  main.innerHTML = `<div class="stack settings">
  <section class="sprof"><div class="sptop"><span class="spav">♞</span><div class="spnm">
      <input id="pname" maxlength="24" placeholder="Your name" value="${esc(P.name || '')}" aria-label="Your name" autocomplete="off">
      <span class="rank">${rk[1]} ${esc(rk[2])} · ~${fmt(P.elo)}</span></div></div>
    <div class="spbtn"><button data-go="home">📊 My progress</button><button data-go="play">♟ Play a game</button></div></section>
  <div class="sjump">${jumps.map(([id, ic, t]) => `<button data-jump="${id}">${ic} ${t}</button>`).join('')}</div>
  ${window.Board ? Board.settingsHTML() : ''}
  <section class="sgrp sg-peach">${head('🎓', 'Learning', 'Revision and how lessons unlock', 'sg-learn', '#7E57C2')}
    <div class="srow"><span>🔁 Cards per revision round<small>Smaller rounds fit a busy day; the schedule stays the same.</small></span></div>
    <div class="sseg wide4">${[10, 20, 30, 50].map(n => `<button class="${n === r ? 'on' : ''}" data-round="${n}">${n}</button>`).join('')}</div>
    <label class="srow stog"><span>Unlock all lessons<small>Open any lesson without passing the one before it. Stars and revision work the same.</small></span>
      <input type="checkbox" id="unlockall" ${P.unlockAll ? 'checked' : ''}><i aria-hidden="true"></i></label></section>
  <section class="sgrp sg-mint">${head('📶', 'Offline', 'Study without internet', 'sg-off', '#2A7A51')}
    <p class="sp">Lessons are saved on the phone when you open them. Save the whole course now to study and revise without internet.</p>
    <button class="btn ghost wide" data-set="offline">Save the whole course offline</button><p class="sp" id="offmsg"></p></section>
  <section class="sgrp sg-sand">${head('💾', 'Backup your progress', 'Progress lives only on this device', 'sg-data', '#D9A21B')}
    <p class="sp">Save a backup file now and then, and load it on a new phone.</p>
    <div class="s2btn"><button class="btn main" data-set="export">Save backup file</button>
    <label class="btn ghost filebtn">Load backup<input type="file" accept=".json,application/json" id="impfile" hidden></label></div></section>
  <section class="sgrp sg-blue">${head('♟', 'Chess engines', 'Computer opponents on this phone', 'sg-eng', '#3B5BA9')}
    <p class="sp">Adam 2.0 is built in: it plays by the course's own rules and explains every move. Stockfish is very strong; Patricia is strong and aggressive; Lc0 is very strong but plays like an engine, not a human; Maia-3 plays like a human of the rating you choose; DSC plays like a strong club or master player; chess-autocomplete guesses the next move a human would play from the whole game so far. Each one downloads once, when you first need it.</p>
    <div id="engines"></div>
    <a class="btn ghost wide" href="engines/test.html">Test the engines</a></section>
  <section class="sgrp sg-lilac">${head('📜', 'Licences and source code', 'Engines, pieces and sounds', 'sg-lic', '#6B7280')}
    <p class="sp">${window.EngineUI ? EngineUI.licenceHtml('') : ''} Board pieces and move sounds come from the 64 Squares app.</p></section>
  <section class="sgrp sg-danger">${head('⚠️', 'Danger zone', 'This cannot be undone. Save a backup first.', 'sg-reset', '#C0492F')}
    <button class="btn ghost wide" data-set="reset">Reset all progress</button></section>
  <div class="sfoot"><span class="sflogo">♞</span><b>fhk chess trainer</b><small>Progress is saved on this device.</small></div></div>`;
  if (window.EngineUI) EngineUI.mount(document.getElementById('engines'));
  document.getElementById('pname').addEventListener('change', e => { P.name = e.target.value.trim().slice(0, 24); save(); });
  document.getElementById('unlockall').addEventListener('change', e => { P.unlockAll = e.target.checked; save(); toast(P.unlockAll ? 'All lessons are open' : 'Lessons open in order again'); });
  const f = document.getElementById('impfile');
  f.addEventListener('change', () => { const file = f.files[0]; if (!file) return; file.text().then(t => {
    const j = JSON.parse(t); if (!j || !j.progress || !j.srs) throw new Error('bad');
    localStorage.setItem(KEY, JSON.stringify(j.progress)); localStorage.setItem(SRS_KEY, JSON.stringify(j.srs));
    P = load(); S = loadSrs(); toast('Backup loaded'); render(); }).catch(() => toast('That file is not a Chess Course backup')); });
}
function settingsClick(e) {
  const j = e.target.closest('[data-jump]'); if (j) { const el = document.getElementById(j.dataset.jump); if (el) scrollTo({ top: el.getBoundingClientRect().top + scrollY - 70, behavior: 'smooth' }); return true; }
  const g = e.target.closest('[data-go]'); if (g) { go(g.dataset.go); return true; }
  const r = e.target.closest('[data-round]'); if (r) { S.opt.round = +r.dataset.round; saveSrs(); render(); return true; }
  const s = e.target.closest('[data-set]'); if (!s) return false;
  const what = s.dataset.set;
  if (what === 'export') {
    const blob = new Blob([JSON.stringify({ app: 'chess-course', date: today(), progress: P, srs: S })], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `chess-course-backup-${today()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  } else if (what === 'offline') {
    const msg = document.getElementById('offmsg'); s.disabled = true;
    loadIndex().then(() => { let done = 0; const all = ORDER.slice();
      const next = () => { if (!all.length) { msg.textContent = `✓ All ${done} lessons saved.`; s.disabled = false; return; }
        const U = all.shift(); return fetch(`course/${U}.json`).then(() => window.CalcWalk && CalcWalk.hasLesson(U) ? fetch(`course/calc/${U}.json`) : null).then(() => { done++; msg.textContent = `Saving… ${done}/${ORDER.length}`; }).catch(() => {}).then(next); };
      return next(); }).catch(() => { msg.textContent = 'No internet right now.'; s.disabled = false; });
  } else if (what === 'reset') {
    if (s.dataset.sure) { localStorage.removeItem(SRS_KEY); S = loadSrs(); Progress.reset(); toast('Progress cleared'); }
    else { s.dataset.sure = '1'; s.textContent = 'Tap again to erase everything'; }
  }
  return true;
}

/* ================= header chips, tabs and routing ================= */
const VIEWS = { home: vHome, learn: vLearn, practice: vPracticeCourse, play: vPlay, settings: vSettings, study: () => Study.view(main, learnRoute) };
let tab = 'home';
function render() {
  document.getElementById('chips').innerHTML = `<span class="chip" title="Day streak">🔥 ${liveStreak()}d</span><span class="chip" title="XP">⭐ ${fmt(P.xp)}</span>`;
  document.querySelectorAll('#tabs button').forEach(b => { const on = b.dataset.tab === tab; b.classList.toggle('on', on); if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
  VIEWS[tab]();
}
let lastKey = '';
function go(h, push = true) {
  const parts = String(h || '').split('/'); let t = parts[0];
  if (!VIEWS[t]) t = 'home';
  learnRoute = t === 'learn' || t === 'study' ? parts.slice(1) : [];
  const key = [t, ...learnRoute].join('/'), changed = key !== lastKey; lastKey = key; tab = t;
  if (push && location.hash !== '#' + h) history.pushState(null, '', '#' + (VIEWS[parts[0]] ? h : t));
  render();
  if (window.Board) Board.apply();                 // 3D only in Play; courses stay 2D
  if (changed) { scrollTo(0, 0); main.focus({ preventScroll: true }); }
}
document.getElementById('tabs').addEventListener('click', e => { const b = e.target.closest('button[data-tab]'); if (b) go(b.dataset.tab); });
main.addEventListener('click', e => {
  const b = e.target.closest('[data-badge]'); if (b) { openBadge = openBadge === b.dataset.badge ? null : b.dataset.badge; render(); return; }
  if ((tab === 'learn' || tab === 'home') && learnClick(e)) return;
  if (tab === 'study') Study.click(e);
  if (tab === 'settings') settingsClick(e);
  if (tab === 'practice') practiceClick(e);
});
addEventListener('popstate', () => go(location.hash.slice(1), false));
addEventListener('hashchange', () => { if (location.hash.slice(1) !== [tab, ...learnRoute].join('/')) go(location.hash.slice(1), false); });
document.addEventListener('visibilitychange', () => { if (!document.hidden) { markActive(); render(); } });

markActive();
go(location.hash.slice(1) || 'home', false);

if ('serviceWorker' in navigator && location.protocol !== 'file:') addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
