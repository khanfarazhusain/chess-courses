/* Recent games of big tournaments, for the Library. They come by themselves from the broadcasts of lichess.org (public, no sign-in,
   https://lichess.org/api#tag/broadcasts): only official broadcasts of the highest tier, classical or rapid, finished games, and
   both players a grandmaster (title GM, or 2500+). Looked for when the app starts and when the Library is open, at most every
   20 minutes, one request at a time. The newest games are kept on this device, so they also open offline. */
(() => {
  const API = 'https://lichess.org/api/broadcast', KEY = 'chesscourse.recent.v1', SEEN = 'chesscourse.recent.seen';
  const EVERY = 20 * 60e3, WAIT = 10 * 60e3, DAYS = 60, TOURS = 6, ROUNDS = 4, PER_ROUND = 20, KEEP = 300, PAGE = 40, BEST = 5;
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
    return pgn.split(/\n(?=\[Event )/).map(p => {
      const tag = n => (p.match(new RegExp('^\\[' + n + ' "((?:[^"\\\\]|\\\\.)*)"\\]', 'm')) || [])[1] || '';
      const res = { '1-0': 0, '1/2-1/2': 1, '0-1': 2 }[tag('Result')], id = (tag('GameURL') || tag('Site')).match(/\/(\w{8})$/);
      if (res === undefined || !id || tag('FEN') || !/^(Standard)?$/.test(tag('Variant'))) return null;
      const gm = c => tag(c + 'Title') === 'GM' || +tag(c + 'Elo') >= 2500;
      if (!gm('White') || !gm('Black')) return null;
      let m = p.replace(/^\[.*\]$/gm, '').replace(/\{[^}]*\}/g, ' '), was;
      do { was = m; m = m.replace(/\([^()]*\)/g, ' '); } while (m !== was);
      m = m.split(/\s+/).map(x => x.replace(/^\d+\.+/, '').replace(/[!?]+$/, '')).filter(x => /^[KQRBNa-hO]/.test(x));
      if (m.length < 20) return null;                        // forfeits and agreed draws after a few moves
      return { id: 'r' + id[1], tid: t.id, t: t.name, r: r.name, at, d: (tag('Date') || tag('UTCDate')).replace(/\./g, '-').replace(/-\?\?/g, ''),
        w: tag('White'), b: tag('Black'), we: tag('WhiteElo'), be: tag('BlackElo'), res, eco: tag('ECO'), op: tag('Opening'), m: m.join(' ') };
    }).filter(Boolean).sort((a, b) => (+b.we + +b.be) - (+a.we + +a.be)).slice(0, PER_ROUND);
  }
  async function get(path, text) {
    const r = await fetch(API + path);
    if (r.status === 429) notBefore = Date.now() + WAIT;
    if (!r.ok) throw new Error(r.status === 429 ? 'Lichess asked the app to wait a little.' : `Lichess answered ${r.status}.`);
    return text ? r.text() : r.json();
  }
  const fast = s => /blitz|bullet|armageddon/i.test(s || '');
  const big = t => t && t.tier === BEST && !(t.info && (t.info.fideTC ? fast(t.info.fideTC) : fast(t.info.tc) && !/classical|standard|rapid/i.test(t.info.tc)))
    && (!t.dates || !t.dates.length || Date.now() - t.dates[t.dates.length - 1] < DAYS * 864e5);
  const over = r => !!(r.finishedAt || r.finished);
  // the rounds that have begun, newest first
  const begun = x => (x.rounds || []).filter(r => !fast(r.name) && (over(r) || r.ongoing || r.startsAt < Date.now())).map(r => ({ ...r, startsAt: r.startsAt || r.finishedAt || r.createdAt || 0 })).sort((a, b) => b.startsAt - a.startsAt);
  async function look() {
    // one line of JSON per tournament, with its rounds: first those being played (highest tier first), then the latest finished ones
    const all = (await get('?nb=100', true)).split('\n').filter(l => l.trim()).map(l => JSON.parse(l));
    const tours = all.filter(x => big(x.tour) && begun(x).length).sort((x, y) => begun(y)[0].startsAt - begun(x)[0].startsAt).slice(0, TOURS);
    let failed = null;
    for (const x of tours) {
      const t = x.tour;
      try {
        for (const r of begun(x).slice(0, ROUNDS)) {
          if (S.done[r.id]) continue;                        // over, and its games are here
          const list = games(await get(`/round/${r.id}.pgn?clocks=false&comments=false`, true), t, r, r.startsAt), ids = new Set(list.map(g => g.id)), had = new Map(S.games.map(g => [g.id, g.got]));
          list.forEach(g => { g.got = had.get(g.id) || Date.now(); });
          S.games = S.games.filter(g => !ids.has(g.id)).concat(list).sort((a, b) => b.at - a.at).slice(0, KEEP);
          if (over(r)) S.done[r.id] = Date.now();
          save(); tell();
        }
      } catch (e) { failed = e; if (Date.now() < notBefore) break; }   // one broken tournament must not hide the others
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
      rows += `<button class="strow" data-go="study/game/${h(g.id)}"><span><b>${h(g.w)}</b> – <b>${h(g.b)}</b>${fresh(g) ? ' <i class="stnew">NEW</i>' : ''}<small>${h(g.op)} · ${h(g.d)}</small></span><em>${RES[g.res]}</em></button>`;
    }
    return `<h2>Recent big tournaments</h2><div class="stchips"><button data-recent="now" ${busy ? 'disabled' : ''}>↻ Check now</button>${S.games.some(fresh) ? '<button data-recent="seen">✓ Mark all as seen</button>' : ''}</div>
      ${tours.length > 1 ? `<div class="stchips">${[['', 'All']].concat(tours).map(([v, t]) => `<button class="${tour === v ? 'on' : ''}" data-rtour="${h(v)}">${h(t)}</button>`).join('')}</div>` : ''}
      <small class="muted">${note}${note ? ' · ' : ''}Finished classical and rapid games of grandmasters, from the broadcasts of lichess.org</small>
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
  window.Recent = { get: id => S.games.find(g => g.id === id), summary, html, click, refresh, onChange: f => { tell = f; } };
})();
