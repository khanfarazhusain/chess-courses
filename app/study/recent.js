/* Recent games of big tournaments, for the Library. They come by themselves from the public broadcasts of lichess.org (no sign-in,
   https://lichess.org/api#tag/broadcasts). Kept: finished classical and rapid games, and blitz only
   from the highest tier over the board (World Blitz), never online events. Lichess gives its broadcasts a tier: in the
   highest one (5) both players must be grandmasters (title or 2500+), in the next (4: strong opens, leagues) both 2600+.
   Looked for when the app starts and when the Library is open, at most every 20 minutes, one request at a time.
   The newest games are kept on this device, so they also open offline. GitHub looks too (tools/study/gamelab/recent.py, every few hours): its list
   (study/recent/games.json) is read first, and for those games study/recent/<id>.gz explains every move in the Game Lab. */
(() => {
  const API = 'https://lichess.org/api/broadcast', KEY = 'chesscourse.recent.v3', SEEN = 'chesscourse.recent.seen';
  const EVERY = 20 * 60e3, WAIT = 90e3, GAP = window.RECENT_GAP || 4000, DAYS = 60, VISITS = 30, ROUNDS = 4, PER_ROUND = 20, KEEP = 300, PAGE = 40, HIGH = 4, BEST = 5;
  const h = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const RES = ['1-0', '½-½', '0-1'];
  let S = { at: 0, done: {}, games: [] }, busy = false, err = '', tour = '', shown = PAGE, tell = () => {}, notBefore = 0, again = 0;   // notBefore: Lichess said wait; again: the next try by itself
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && Array.isArray(s.games)) S = s; } catch (e) { /* no storage */ }
  let seen = 0; try { seen = +localStorage.getItem(SEEN) || 0; } catch (e) { /* no storage */ }
  function save() {
    for (const n of [KEEP, 100, 30]) try { localStorage.setItem(KEY, JSON.stringify({ ...S, games: S.games.slice(0, n) })); return; } catch (e) { /* storage full: keep fewer */ }
  }

  /* ---------- reading ---------- */
  function games(pgn, t, r, at) {
    const least = t.tier >= BEST ? 2500 : 2600, slow = quick(t) || fast(r.name) ? 3 : 10;   // minutes a player must have at least
    return pgn.split(/\n(?=\[Event )/).map(p => {
      const tag = n => (p.match(new RegExp('^\\[' + n + ' "((?:[^"\\\\]|\\\\.)*)"\\]', 'm')) || [])[1] || '';
      const res = { '1-0': 0, '1/2-1/2': 1, '0-1': 2 }[tag('Result')], id = (tag('GameURL') || tag('Site')).match(/\/(\w{8})$/);
      if (res === undefined || !id || tag('FEN') || !/^(Standard)?$/.test(tag('Variant'))) return null;
      const gm = c => { const e = +tag(c + 'Elo'); return tag(c + 'Title') !== 'BOT' && e < 2950 && (e >= least || t.tier >= BEST && tag(c + 'Title') === 'GM'); };   // above 2950: an engine
      const tc = tag('TimeControl').match(/^(?:\d+\/)?(\d+)/), base = tc ? +tc[1] : 0;   // "15+10" in minutes, "40/5400+30" in seconds
      if (!gm('White') || !gm('Black') || base && (base < 180 ? base : base / 60) < slow) return null;
      let m = p.replace(/^\[.*\]$/gm, '').replace(/\{[^}]*\}/g, ' '), was;
      do { was = m; m = m.replace(/\([^()]*\)/g, ' '); } while (m !== was);
      m = m.split(/\s+/).map(x => x.replace(/^\d+\.+/, '').replace(/[!?]+$/, '')).filter(x => /^[KQRBNa-hO]/.test(x));
      if (m.length < 20) return null;                        // forfeits and agreed draws after a few moves
      return { id: 'r' + id[1], tid: t.id, t: t.name, r: r.name, at, d: new Date(at).toISOString().slice(0, 10),
        w: tag('White'), b: tag('Black'), we: tag('WhiteElo'), be: tag('BlackElo'), res, eco: tag('ECO'), op: tag('Opening'), m: m.join(' ') };
    }).filter(Boolean).sort((a, b) => (+b.we + +b.be) - (+a.we + +a.be)).slice(0, PER_ROUND);
  }
  async function get(path, text) {
    await new Promise(f => setTimeout(f, GAP));
    const r = await fetch(API + path);
    if (r.status === 429) notBefore = Date.now() + WAIT;
    if (!r.ok) throw new Error(r.status === 429 ? 'Lichess asks for a short wait. The app goes on by itself.' : `Lichess answered ${r.status}.`);
    return text ? r.text() : r.json();
  }
  const fast = s => /blitz|bullet|armageddon/i.test(s || ''), quick = t => (t.info && t.info.fideTC ? fast(t.info.fideTC) : fast(t.name)), over = r => !!(r.finishedAt || r.finished);
  const wanted = t => t.tier >= (quick(t) ? BEST : HIGH) && !/freestyle|960|boards \d+\+|bullet|titled|online|speed chess/i.test(t.name);
  const skip = n => /boards \d+\+|bullet/i.test(n);   // by its name inside a group: no need to ask for it
  const recent = t => !t.dates || !t.dates.length || Date.now() - t.dates[t.dates.length - 1] < DAYS * 864e5;
  let visits = 0;
  /* one tournament: its newest rounds, and its group (the World Rapid stands under the World Blitz). true: over, and all is here */
  async function visit(id, inGroup) {
    if (S.done['t' + id]) return true;
    if (visits++ >= VISITS) return false;                    // the rest at the next look
    const x = await get('/' + id), t = x.tour, all = x.rounds || [];
    let whole = true;
    if (!inGroup) for (const o of (x.group && x.group.tours) || []) if (o.id !== id && !skip(o.name) && !(await visit(o.id, true))) whole = false;
    if (wanted(t)) {
      const at = r => r.startsAt || r.finishedAt || r.createdAt || Date.now();
      const begun = all.filter(r => (t.tier >= BEST && !/bullet|armageddon/i.test(r.name) || !fast(r.name)) && (over(r) || r.ongoing || r.startsAt < Date.now())).sort((a, b) => at(b) - at(a)).slice(0, ROUNDS);
      for (const r of begun) {
        if (S.done[r.id]) continue;
        const list = games(await get(`/round/${r.id}.pgn?clocks=false&comments=false`, true), t, r, at(r)), ids = new Set(list.map(g => g.id)), had = new Map(S.games.map(g => [g.id, g.got]));
        list.forEach(g => { g.got = had.get(g.id) || Date.now(); });
        S.games = S.games.filter(g => !ids.has(g.id)).concat(list).sort((a, b) => b.at - a.at).slice(0, KEEP);
        if (over(r)) S.done[r.id] = Date.now();
        save(); tell();
      }
    }
    whole = whole && all.length > 0 && all.every(over);
    if (whole) S.done['t' + id] = Date.now();
    return whole;
  }
  /* GitHub's list: the PC app reads it from the site */
  const SITE = (/github\.io$/.test(location.hostname) ? '' : 'https://khanfarazhusain.github.io/chess-courses/app/') + 'study/recent/';
  const labs = () => S.labs || [];
  async function fromSite() {
    try {
      const r = await fetch(SITE + 'games.json'); if (!r.ok) return; const j = await r.json(), ids = new Set(S.games.map(g => g.id));
      for (const g of j.games || []) if (!ids.has(g.id)) S.games.push({ ...g, got: Date.now() });
      for (const k in j.done || {}) if (!S.done[k]) S.done[k] = j.done[k];
      S.labs = j.labs || []; S.games = S.games.sort((a, b) => b.at - a.at).slice(0, KEEP); save(); tell();
    } catch (e) { /* not there or no internet: Lichess alone */ }
  }
  async function look() {
    if (!window.RECENT_MAKER) await fromSite();
    const ids = new Set(); let failed = null;
    for (let page = 1; page <= (S.at ? 1 : 3); page++) {     // the first time also a few weeks back
      const j = await get('/top?page=' + page);
      for (const x of (j.active || []).concat((j.past && j.past.currentPageResults) || [])) if (x.tour.tier >= HIGH && recent(x.tour) && (x.group || wanted(x.tour))) ids.add(x.tour.id);
    }
    visits = 0;
    for (const id of ids) {
      try { await visit(id); }
      catch (e) { failed = e; if (Date.now() < notBefore) break; }   // one broken tournament must not hide the others
    }
    for (const k of Object.keys(S.done)) if (Date.now() - S.done[k] > 2 * DAYS * 864e5) delete S.done[k];
    if (failed) throw failed;
  }
  async function refresh(now) {
    if (busy || Date.now() < notBefore || !now && (Date.now() < again || Date.now() - S.at < EVERY) || navigator.onLine === false) return;
    busy = true; err = ''; if (now) tell();
    try { await look(); S.at = Date.now(); }
    catch (e) { err = e instanceof TypeError ? 'Lichess could not be reached. The app tries again by itself.' : e.message; again = Date.now() + 2 * 60e3; }
    busy = false; save(); tell();
  }

  /* ---------- page ---------- */
  const fresh = g => g.got > seen;
  const summary = () => { const n = S.games.filter(fresh).length; return !S.games.length ? (busy ? 'Looking for new games…' : 'New grandmaster games come here by themselves') : `${S.games.length} grandmaster games${n ? ` · <b>${n} new</b>` : ''}`; };
  function html() {
    const tours = [...new Map(S.games.map(g => [g.tid, g.t]))]; if (tour && !tours.some(t => t[0] === tour)) tour = '';
    const list = S.games.filter(g => !tour || g.tid === tour);
    const note = busy ? 'Looking for new games…' : err ? h(err) : navigator.onLine === false ? 'No internet: these are the saved games.' : S.at ? `Checked ${new Date(S.at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : '';
    let last = '', rows = '';
    for (const g of list.slice(0, shown)) {
      const k = g.t + (g.r ? ' · ' + g.r : ''); if (k !== last) { rows += `<h3 class="strnd">${h(k)}</h3>`; last = k; }
      rows += `<button class="strow" data-go="study/game/${h(g.id)}"><span><b>${h(g.w)}</b> – <b>${h(g.b)}</b>${fresh(g) ? ' <i class="stnew">NEW</i>' : ''}${labs().includes(g.id) ? ' 🧪' : ''}<small>${h(g.op)} · ${h(g.d)}</small></span><em>${RES[g.res]}</em></button>`;
    }
    return `<h2>Recent big tournaments</h2><div class="stchips"><button data-recent="now" ${busy ? 'disabled' : ''}>↻ Check now</button>${S.games.some(fresh) ? '<button data-recent="seen">✓ Mark all as seen</button>' : ''}</div>
      ${tours.length > 1 ? `<div class="stchips">${[['', 'All']].concat(tours).map(([v, t]) => `<button class="${tour === v ? 'on' : ''}" data-rtour="${h(v)}">${h(t)}</button>`).join('')}</div>` : ''}
      <small class="muted">${note}${note ? ' · ' : ''}Finished games of grandmasters (classical, rapid and the biggest blitz events), from the broadcasts of lichess.org</small>
      <div class="stlist">${rows || `<p class="muted">${busy ? 'One moment…' : 'No games yet. They appear here when a big tournament is played.'}</p>`}</div>${list.length > shown ? '<button class="stbtn" data-recent="more">Show more</button>' : ''}`;
  }
  function click(d) {
    if (d.recent === 'now') refresh(true);
    else if (d.recent === 'more') { shown += PAGE; tell(); }
    else if (d.recent === 'seen') { seen = Date.now(); try { localStorage.setItem(SEEN, seen); } catch (e) { /* storage full */ } tell(); }
    else if (d.rtour !== undefined) { tour = d.rtour; shown = PAGE; tell(); }
    else return false;
    return true;
  }
  // by itself: after the start and while the app stays open, but never beside a game on the Play page (it may be on Lichess)
  const own = () => { if (!document.hidden && !/^#?\/?play/.test(location.hash)) refresh(); };
  setTimeout(own, 8000); setInterval(own, 60e3);
  window.Recent = { lab: id => (labs().includes(id) ? `${SITE}${id}.gz` : ''), get: id => S.games.find(g => g.id === id), summary, html, click, refresh, onChange: f => { tell = f; } };
})();
