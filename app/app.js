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

/* ================= course data for the Learn tab =================
   Empty on purpose: your own course goes here later. Shape of the data:
   COURSE = { tracks: [ { id:'course', ic:'📘', title:'Chess course',
       groups: [ { ic:'🌱', title:'Beginner', sub:'Levels 1-4', cls:'', levels: [ { id:'L1', title:'Board and pieces' } ] } ] } ] }
   Level progress is saved in P.learn[levelId] = { stars: 0-3 }. */
const COURSE = { tracks: [] };

/* Placeholder data only for previewing the saved Learn design: open the app with ?demo */
const DEMO = { tracks: [
  { id: 'a', ic: '📘', title: 'Track 1', groups: [
    { ic: '🌱', title: 'Section 1', sub: 'Levels 1-3', cls: '', levels: [{ id: 'd1', title: 'Level 1' }, { id: 'd2', title: 'Level 2' }, { id: 'd3', title: 'Level 3' }] },
    { ic: '🧠', title: 'Section 2', sub: 'Levels 4-5', cls: 'c4', levels: [{ id: 'd4', title: 'Level 4' }, { id: 'd5', title: 'Level 5' }] }] },
  { id: 'b', ic: '🙈', title: 'Track 2', groups: [
    { ic: '⚔️', title: 'Section 1', sub: 'Levels 1-2', cls: 'c3', levels: [{ id: 'e1', title: 'Level 1' }, { id: 'e2', title: 'Level 2' }] }] }] };
const DEMO_MODE = new URLSearchParams(location.search).has('demo');
const DEMO_STARS = { d1: 3, d2: 1 };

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

/* ================= LEARN: design only, course added later ================= */
let learnTrack = 0;
function vLearn() {
  const C = DEMO_MODE ? DEMO : COURSE;
  let h = `<div class="stack">` + tabHero('t-learn', '♜', 'Step by step', 'Learn', 'Your chess course, level by level');
  if (!C.tracks.length) {
    h += emptyCard('📚', 'Course coming soon', 'Your lessons will appear here, level by level.');
    main.innerHTML = h + '</div>'; return;
  }
  const tr = C.tracks[Math.min(learnTrack, C.tracks.length - 1)];
  const stars = id => DEMO_MODE ? (DEMO_STARS[id] || 0) : ((P.learn[id] || {}).stars || 0);
  const pctOf = t => { const all = t.groups.flatMap(g => g.levels); return all.length ? Math.round(100 * all.filter(l => stars(l.id)).length / all.length) : 0; };
  if (C.tracks.length > 1) h += `<div class="ltrk" role="tablist">${C.tracks.map((t, i) =>
    `<button role="tab" aria-selected="${t === tr}" class="${t === tr ? 'on' : ''}" data-track="${i}">${t.ic} ${esc(t.title)}<small>${pctOf(t)}%</small></button>`).join('')}</div>`;
  const levels = tr.groups.flatMap(g => g.levels), cur = Math.max(0, levels.findIndex(l => !stars(l.id))), done = levels.filter(l => stars(l.id)).length;
  const curL = levels[cur] || levels[0], pct = pctOf(tr);
  h += `<section class="lnow"><div class="lnow-top"><span class="lnum">${cur + 1}</span><div style="min-width:0"><small class="muted">Level ${cur + 1} / ${levels.length} · ${done} passed</small><b>${esc(curL ? curL.title : '')}</b></div></div>
    <div class="pct"><div class="bar"><i style="width:${pct}%"></i></div><b>${pct}%</b></div><span class="ptext">complete · ${done}/${levels.length} levels</span></section>
    <p class="muted lhint">👇 Tap any level to open it</p>` + pathHTML(tr.groups, stars, cur);
  if (DEMO_MODE) h += `<p class="muted demo-note">Design preview with placeholder levels (opened with ?demo).</p>`;
  main.innerHTML = h + '</div>';
}
function pathHTML(groups, stars, curIdx) {
  let y = 20, k = 0, nodes = [], h = ''; const ROW = 124, BAN = 84;
  groups.forEach((g, gi) => {
    if (gi) y += 26;
    h += `<div class="pbanner ${g.cls || ''}" style="top:${y}px"><span>${g.ic}</span><div><b>${esc(g.title)}</b><small>${esc(g.sub || '')}</small></div></div>`; y += BAN;
    g.levels.forEach(l => {
      const x = 50 + 27 * Math.sin(k * 1.05), s = stars(l.id), state = s ? 'done' : k === curIdx ? 'cur' : k < curIdx ? 'open' : 'lock';
      nodes.push([x, y + 38]);
      h += `<button class="pnode ${state}" style="left:${x}%;top:${y}px" data-level="${esc(l.id)}"><span class="pcirc">${state === 'done' ? '✓' : state === 'lock' ? `${k + 1}<i class="plk">🔒</i>` : k + 1}</span>${state === 'cur' ? '<span class="pgo">You are here</span>' : ''}<span class="pstars">${[1, 2, 3].map(j => `<i class="${j <= s ? 'on' : ''}">★</i>`).join('')}</span><span class="plab">${esc(l.title)}</span></button>`;
      y += ROW; k++;
    });
  });
  const curve = pts => pts.map(([x, yy], i) => { if (!i) return `M${x} ${yy}`; const [px, py] = pts[i - 1], my = (py + yy) / 2; return ` C${px} ${my},${x} ${my},${x} ${yy}`; }).join('');
  const H = y + 6;
  return `<div class="pmap" style="height:${H}px"><svg class="ppath" viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true"><path d="${curve(nodes)}" class="pbase" vector-effect="non-scaling-stroke"/>${curIdx > 0 ? `<path d="${curve(nodes.slice(0, curIdx + 1))}" class="pdone" vector-effect="non-scaling-stroke"/>` : ''}</svg>${h}</div>`;
}

/* ================= PRACTICE / PLAY / SETTINGS: empty pages for now ================= */
function vPractice() {
  main.innerHTML = `<div class="stack">` + tabHero('t-practice', '◎', 'Free training', 'Practice', 'Puzzles, drills and revision') +
    emptyCard('🧩', 'Coming soon', 'Practice features will be added here.') + `</div>`;
}
function vPlay() {
  main.innerHTML = `<div class="stack">` + tabHero('t-play', '♚', 'Play a game', 'Play', 'Games against the computer and friends') +
    emptyCard('♟', 'Coming soon', 'Game modes will be added here.') + `</div>`;
}
function vSettings() {
  main.innerHTML = `<div class="stack">` + tabHero('t-settings', '⚙', 'Your app', 'Settings', 'Look, sound and your data') +
    emptyCard('🛠', 'Coming soon', 'Settings will be added here.') + `</div>`;
}

/* ================= header chips, tabs and routing ================= */
const VIEWS = { home: vHome, learn: vLearn, practice: vPractice, play: vPlay, settings: vSettings };
let tab = 'home';
function render() {
  document.getElementById('chips').innerHTML = `<span class="chip" title="Day streak">🔥 ${liveStreak()}d</span><span class="chip" title="XP">⭐ ${fmt(P.xp)}</span>`;
  document.querySelectorAll('#tabs button').forEach(b => { const on = b.dataset.tab === tab; b.classList.toggle('on', on); if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
  VIEWS[tab]();
}
function go(t, push = true) {
  if (!VIEWS[t]) t = 'home';
  const changed = t !== tab; tab = t;
  if (push && location.hash !== '#' + t) history.pushState(null, '', '#' + t);
  render();
  if (changed) { scrollTo(0, 0); main.focus({ preventScroll: true }); }
}
document.getElementById('tabs').addEventListener('click', e => { const b = e.target.closest('button[data-tab]'); if (b) go(b.dataset.tab); });
main.addEventListener('click', e => {
  const b = e.target.closest('[data-badge]'); if (b) { openBadge = openBadge === b.dataset.badge ? null : b.dataset.badge; render(); return; }
  const t = e.target.closest('[data-track]'); if (t) { learnTrack = +t.dataset.track; render(); }
});
addEventListener('popstate', () => go(location.hash.slice(1), false));
document.addEventListener('visibilitychange', () => { if (!document.hidden) { markActive(); render(); } });

markActive();
tab = VIEWS[location.hash.slice(1)] ? location.hash.slice(1) : 'home';
render();

if ('serviceWorker' in navigator && location.protocol !== 'file:') addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
