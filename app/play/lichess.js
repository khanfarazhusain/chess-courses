'use strict';
/* Lichess online play on the Play page (play/lichess.js): real opponents through Lichess's Board and Challenge APIs.
 * Adapted from the player's own app (khanfarazhusain/minds-eye-chess, tools/road). The password is typed only on
 * Lichess's own page (OAuth PKCE); the app keeps the token on this device.
 * Fair play: while a game against a person is running nothing here analyses it; the coach (play/coach.js) explains it after it
 * has ended. Against the Lichess computer, where nobody is on the other side, the coach runs live. */
(function () {
  const TOK = 'chesscourse.lichess', CFK = 'chesscourse.lichess.cf', CLIENT = 'chesscourse.app', PKCE = 'chesscourse.lichess.pkce';
  const SCOPES = ['board:play', 'challenge:read', 'challenge:write'];
  const LICHESS = 'https://lichess.org';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const load = (k, d) => { try { return Object.assign(d, JSON.parse(localStorage.getItem(k)) || {}); } catch (e) { return d; } };
  const store = (k, v) => { try { v ? localStorage.setItem(k, JSON.stringify(v)) : localStorage.removeItem(k); } catch (e) { /* storage full */ } };
  let T = load(TOK, {});
  const CF = load(CFK, { tc: '10+5', rated: false, ai: 3, friend: '' });
  const token = () => (T.tok && T.exp > Date.now() ? T.tok : null);

  let active = false, me = null, msg = '', waiting = null, events = null, seek = null, game = null, challenges = [], ongoing = [], clock = null;
  const onPage = () => active && location.hash.replace('#', '').split('/')[0] === 'play';

  /* ---------- login ---------- */
  const b64u = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const redirectUri = () => location.origin + location.pathname;
  async function connect() {
    const ver = b64u(crypto.getRandomValues(new Uint8Array(32))), state = b64u(crypto.getRandomValues(new Uint8Array(12)));
    const chal = b64u(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(ver)));
    sessionStorage.setItem(PKCE, JSON.stringify({ ver, state }));
    location.href = LICHESS + '/oauth?' + new URLSearchParams({ response_type: 'code', client_id: CLIENT, redirect_uri: redirectUri(), code_challenge_method: 'S256', code_challenge: chal, scope: SCOPES.join(' '), state });
  }
  async function comeBack() {
    let pk = null; try { pk = JSON.parse(sessionStorage.getItem(PKCE)); } catch (e) { pk = null; }
    const q = new URLSearchParams(location.search);
    if (!pk || (!q.get('code') && !q.get('error'))) return;
    sessionStorage.removeItem(PKCE);
    history.replaceState(null, '', location.pathname + '#play');
    active = true;
    if (q.get('error') || pk.state !== q.get('state')) msg = 'Lichess was not connected. Press "Connect Lichess" again.';
    else {
      try {
        const r = await fetch(LICHESS + '/api/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'authorization_code', code: q.get('code'), code_verifier: pk.ver, redirect_uri: redirectUri(), client_id: CLIENT }) });
        if (!r.ok) throw new Error('token');
        const j = await r.json();
        T = { tok: j.access_token, exp: Date.now() + (j.expires_in || 31536000) * 1000 }; store(TOK, T);
      } catch (e) { msg = 'Lichess did not give a login token. Check the internet and try again.'; }
    }
    window.dispatchEvent(new HashChangeEvent('hashchange'));
    open();
  }

  /* ---------- the API ---------- */
  async function api(path, opt) {
    if (!token()) throw new Error('Connect Lichess first.');
    opt = Object.assign({}, opt); opt.headers = Object.assign({ Authorization: 'Bearer ' + token() }, opt.headers);
    const r = await fetch(LICHESS + path, opt);
    if (r.status === 401) { T = {}; store(TOK, null); throw new Error('The Lichess login has expired. Connect again.'); }
    if (!r.ok) {
      let m = ''; try { const j = await r.json(); m = typeof j.error === 'string' ? j.error : JSON.stringify(j.error || j).replace(/[{}"[\]]/g, ' ').trim(); } catch (e) { /* no body */ }
      throw Object.assign(new Error(m || 'Lichess error ' + r.status), { status: r.status });
    }
    return r;
  }
  const form = (data, signal) => ({ method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(data || {}), signal });
  const post = (path, data) => api(path, form(data));
  async function stream(path, onLine, opt) {
    const r = await api(path, opt), rd = r.body.getReader(), dec = new TextDecoder();
    let buf = '';
    for (;;) {
      const { done, value } = await rd.read(); if (done) return;
      buf += dec.decode(value, { stream: true });
      let i;
      while ((i = buf.indexOf('\n')) >= 0) {
        const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
        if (!line) continue;
        let ev = null; try { ev = JSON.parse(line); } catch (e) { ev = null; }
        if (ev) onLine(ev);
      }
    }
  }
  const fail = e => { if (e && e.name === 'AbortError') return; msg = 'Lichess: ' + ((e && e.message) || e); draw(); };

  /* Lichess wants each stream opened once and kept open. When one ends the app waits and opens it again by itself: 3 s, then longer
     every time. After "too many requests" (429, "don't poll") nothing is opened for a minute, whatever is pressed. */
  const PAUSE = [3000, 6000, 12000, 30000, 60000];
  let notBefore = 0, evTimer = null, evFails = 0;
  const tooMany = e => !!e && (e.status === 429 || /don.?t poll/i.test(e.message || ''));
  function pause(e, fails) {                                                  // how long to wait before the stream is opened again
    if (tooMany(e)) notBefore = Date.now() + 60000;
    return Math.max(PAUSE[Math.min(fails, PAUSE.length - 1)], notBefore - Date.now());
  }

  /* ---------- lobby ---------- */
  function startEvents() {
    if (events || !token()) return;
    clearTimeout(evTimer); evTimer = null;
    if (Date.now() < notBefore) { evTimer = setTimeout(startEvents, notBefore - Date.now()); return; }
    const ac = events = new AbortController(), t0 = Date.now(); let why = null;
    stream('/api/stream/event', ev => {
      if (ev.type === 'gameStart') { if (seek) { seek.abort(); seek = null; } waiting = null; const id = ev.game.gameId || ev.game.id; if (!game || (game.id !== id && (over() || (!game.state && !game.live && !game.timer)))) { active = true; join(id); } }
      else if (ev.type === 'challenge') { const c = ev.challenge; if (c.challenger && me && c.challenger.id !== me.id && !challenges.some(x => x.id === c.id)) { challenges.push(c); draw(); } }
      else if (ev.type === 'challengeCanceled' || ev.type === 'challengeDeclined') { challenges = challenges.filter(x => x.id !== ev.challenge.id); if (waiting && waiting.id === ev.challenge.id) { waiting = null; msg = ev.type === 'challengeDeclined' ? 'The challenge was declined.' : 'The challenge was cancelled.'; } draw(); }
    }, { signal: ac.signal }).catch(e => { why = e; if (!tooMany(e)) fail(e); }).then(() => {
      if (events !== ac) return;
      events = null; if (ac.signal.aborted) return;
      if (Date.now() - t0 > 30000) evFails = 0;
      evTimer = setTimeout(startEvents, pause(why, evFails++));
    });
  }
  async function refresh() {
    if (!token()) return;
    try {
      if (!me) me = await (await api('/api/account')).json();
      startEvents();
      ongoing = (await (await api('/api/account/playing')).json()).nowPlaying || [];
      challenges = (await (await api('/api/challenge')).json()).in || [];
    } catch (e) { fail(e); return; }
    draw();
  }
  const tc = () => { const [m, i] = CF.tc.split('+').map(Number); return { min: m, inc: i }; };
  const speed = () => { const t = tc().min * 60 + 40 * tc().inc; return t < 479 ? 'blitz' : t < 1499 ? 'rapid' : 'classical'; };
  async function findOpponent() {
    const { min, inc } = tc();
    if (speed() === 'blitz') { msg = 'Lichess does not allow a blitz lobby game from an app. Choose 8+0 or slower, or challenge a friend.'; return draw(); }
    startEvents();
    const ac = seek = new AbortController(); waiting = { label: `Searching for an opponent: ${CF.tc} ${CF.rated ? 'rated' : 'casual'}` }; msg = ''; draw();
    try {
      await stream('/api/board/seek', () => {}, form({ rated: CF.rated, time: min, increment: inc, variant: 'standard' }, ac.signal));
      if (seek === ac) { seek = null; setTimeout(() => { if (!game && waiting) { waiting = null; msg = 'No opponent was found. Try again.'; draw(); } }, 3000); }
    } catch (e) { if (seek === ac) { seek = null; waiting = null; fail(e); } }
  }
  /* "Add position to play from" (play/position.js): a challenge can start from a position, never rated. A random opponent
     cannot be asked for one: Lichess's lobby has no such thing. */
  const own = () => PlayFrom.fen;
  const fromParams = () => Object.assign({ color: own() ? CF.color || 'random' : 'random' }, own() ? { variant: 'fromPosition', fen: own() } : {});
  const badFen = () => { if (PlayFrom.err) { msg = PlayFrom.err; draw(); } return !!PlayFrom.err; };
  const clockParams = () => ({ 'clock.limit': tc().min * 60, 'clock.increment': tc().inc });
  async function challengeFriend() {
    const user = CF.friend.trim(); if (!user) { msg = 'Write your friend\'s Lichess username.'; return draw(); }
    if (badFen()) return;
    startEvents();
    try {
      const j = await (await post('/api/challenge/' + encodeURIComponent(user), Object.assign({ rated: CF.rated && !own() }, clockParams(), fromParams()))).json(), c = j.challenge || j;
      waiting = { id: c.id, user, label: `Challenge sent to ${user}. Waiting for an answer…`, url: c.url }; msg = ''; draw();
    } catch (e) { fail(e); }
  }
  async function playComputer() {
    if (badFen()) return;
    try { const j = await (await post('/api/challenge/ai', Object.assign({ level: CF.ai }, clockParams(), fromParams()))).json(); join(j.id); } catch (e) { fail(e); }
  }
  /* Rematch: Lichess's API has no rematch button, so it is a new challenge to the same player, same clock, colours swapped. */
  const opponent = () => { const f = game && game.full; return f ? (myColor() === 'w' ? f.black : f.white) : null; };
  const rematchFrom = () => { const o = opponent(); return o && o.id ? challenges.find(c => c.challenger && c.challenger.id === o.id) : null; };
  async function rematch() {
    const g = game, f = g.full, o = opponent(); if (!o || g.re) return;
    const color = myColor() === 'w' ? 'black' : 'white';
    const clk = f.clock ? { 'clock.limit': Math.round(f.clock.initial / 1000), 'clock.increment': Math.round(f.clock.increment / 1000) } : clockParams();
    const began = startFen(); if (began) Object.assign(clk, { variant: 'fromPosition', fen: began });
    startEvents(); msg = '';
    if (o.aiLevel) {
      try { const j = await (await post('/api/challenge/ai', Object.assign({ level: o.aiLevel, color }, clk))).json(); join(j.id); } catch (e) { fail(e); }
      return;
    }
    const re = g.re = { ac: new AbortController(), id: null, name: o.name }; draw();
    const gone = text => { if (g.re !== re) return; g.re = null; if (text) msg = text; if (game === g) draw(); };
    try {
      // the challenge stays open while this connection does
      await stream('/api/challenge/' + encodeURIComponent(o.name), ev => {
        const c = ev.challenge || ev; if (c.id) re.id = c.id;
        if (ev.done === 'declined') gone(o.name + ' declined the rematch.');
        else if (ev.done === 'canceled') gone('The rematch was cancelled.');
      }, form(Object.assign({ rated: !!f.rated && !began, color, keepAliveStream: true }, clk), re.ac.signal));
    } catch (e) { if (g.re === re) { g.re = null; fail(e); } return; }
    setTimeout(() => { if (game === g) gone(''); }, 3000);           // accepted: the new game opens by itself
  }
  function cancelRematch() {
    const re = game && game.re; if (!re) return;
    game.re = null; re.ac.abort(); if (re.id) post(`/api/challenge/${re.id}/cancel`).catch(() => {}); draw();
  }
  function rematchHTML() {
    if (!over() || !opponent() || (game.state.status === 'aborted')) return '';
    const inc = rematchFrom();
    if (inc) return `<p><b>${esc(inc.challenger.name)}</b> wants a rematch</p><div class="pbtns"><button class="btn main" data-l="accept" data-id="${esc(inc.id)}">Accept</button><button class="btn ghost" data-l="decline" data-id="${esc(inc.id)}">Decline</button></div>`;
    if (game.re) return `<p class="pst">Rematch sent to ${esc(game.re.name)}. Waiting for an answer…</p><div class="pbtns"><button class="btn ghost" data-l="norematch">Cancel rematch</button></div>`;
    return `<div class="pbtns"><button class="btn main" data-l="rematch">↻ Rematch</button></div>`;
  }
  function cancelWait() {
    if (seek) { seek.abort(); seek = null; }
    if (waiting && waiting.id) post(`/api/challenge/${waiting.id}/cancel`).catch(() => {});
    waiting = null; draw();
  }

  /* ---------- the game ---------- */
  function drop(g) { if (g) { clearTimeout(g.timer); g.timer = null; g.ac.abort(); } }
  function join(id) {
    if (game && game.id === id && (game.live || game.timer) && !over()) return draw();     // already connected, or about to be
    drop(game);
    const g = game = { id, ac: new AbortController(), full: null, state: null, at: Date.now(), sel: null, promo: null, sending: false, pos: null, live: false, timer: null, fails: 0 };
    waiting = null; msg = '';
    clearInterval(clock); clock = setInterval(drawClocks, 250);
    if (Date.now() < notBefore) later(g, notBefore - Date.now()); else listen(g);
    draw();
  }
  function later(g, ms) {
    const s = Math.ceil(ms / 1000);
    msg = Date.now() < notBefore ? `Lichess asked the app to wait. It joins the game again by itself in about ${s} seconds. The game and its clock go on: to move now, open the game on lichess.org.`
      : `The connection to Lichess was lost. The app joins again by itself in about ${s} seconds.`;
    g.timer = setTimeout(() => { g.timer = null; if (game === g) listen(g); }, ms);
  }
  function listen(g) {                                                       // the game's one stream
    const t0 = Date.now(); let why = null; g.live = true;
    stream('/api/board/game/stream/' + g.id, ev => {
      if (game !== g) return;
      if (ev.type === 'gameFull') { g.full = ev; msg = ''; onState(ev.state); }
      else if (ev.type === 'gameState') onState(ev);
    }, { signal: g.ac.signal }).catch(e => { why = e; }).then(() => {
      g.live = false;
      if (game !== g || g.ac.signal.aborted || over()) return;
      if (why && !tooMany(why) && why.status >= 400 && why.status < 500 || !token()) { fail(why || new Error('Connect Lichess first.')); return; }     // trying again would not help
      if (Date.now() - t0 > 30000) g.fails = 0;
      later(g, pause(why, g.fails++)); draw();
    });
  }
  const over = () => !!(game && game.state && game.state.status !== 'started' && game.state.status !== 'created');
  const myColor = () => (game.full && me && game.full.black && game.full.black.id === me.id ? 'b' : 'w');
  const startFen = () => { const f = game && game.full; return f && f.initialFen && f.initialFen !== 'startpos' && (!f.variant || ['standard', 'fromPosition'].includes(f.variant.key)) ? f.initialFen : undefined; };
  function replay(initialFen, list) {
    const c = !initialFen || initialFen === 'startpos' ? new Chess() : new Chess(initialFen);
    const fens = [c.fen()], moves = [], sans = [];
    for (let u of list) {
      /* castling may come as "king takes own rook" */
      const p = c.get(u.slice(0, 2)), q = c.get(u.slice(2, 4));
      if (p && q && p.type === 'k' && q.type === 'r' && p.color === q.color) u = u.slice(0, 2) + (u[2] > u[0] ? 'g' : 'c') + u[3];
      const m = c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
      if (!m) break;
      moves.push(m.from + m.to + (m.promotion || '')); sans.push(m.san); fens.push(c.fen());
    }
    return { c, fens, moves, sans };
  }
  function onState(s) {
    game.state = s; game.at = Date.now(); game.sending = false; game.sel = game.promo = null;
    game.pos = replay(game.full && game.full.initialFen, (s.moves || '').split(' ').filter(Boolean));
    if (over()) { clearInterval(clock); record(); }
    draw();
  }
  function record() {
    try {
      const f = game.full || {}, s = game.state, who = p => (p ? p.name || (p.aiLevel ? 'Lichess computer ' + p.aiLevel : 'Anonymous') : '?') + (p && p.rating ? ` (${p.rating})` : '');
      if (!window.Games || s.status === 'aborted' || (f.variant && !['standard', 'fromPosition'].includes(f.variant.key))) return;
      Games.save({ id: 'li_' + game.id, t: f.createdAt || Date.now(), src: 'lichess', white: who(f.white), black: who(f.black), result: s.winner ? (s.winner === 'white' ? '1-0' : '0-1') : '1/2-1/2', why: s.status, me: myColor(), moves: game.pos.moves.slice(), startFen: startFen() });
    } catch (e) { /* a record must never stop the game */ }
  }
  const myTurn = () => !!(game && game.pos && !over() && !game.sending && game.pos.c.turn() === myColor());
  async function send(from, to, promotion) {
    const g = game, uci = from + to + (promotion || '');
    const m = g.pos.c.move({ from, to, promotion }); if (!m) return;
    if (window.Board && Board.moveSound) Board.moveSound(m, g.pos.c.in_check());
    g.sel = g.promo = null; g.sending = true; draw();
    try { await post(`/api/board/game/${g.id}/move/${uci}`); }
    catch (e) { if (game === g) { g.pos.c.undo(); g.sending = false; fail(e); } }
  }
  function tap(sq) {
    if (!myTurn() || game.promo) return;
    const c = game.pos.c, hit = game.sel && c.moves({ square: game.sel, verbose: true }).filter(m => m.to === sq);
    if (hit && hit.length) {
      if (hit.some(m => m.promotion)) { game.promo = { from: game.sel, to: sq }; return draw(); }
      return send(game.sel, sq);
    }
    const p = c.get(sq);
    game.sel = p && p.color === myColor() && game.sel !== sq ? sq : null; draw();
  }

  /* The Lichess computer only is live for the coach: the check is on the opponent being Lichess's AI. */
  const vsComputer = () => { const f = game && game.full; return !!(f && (myColor() === 'w' ? f.black : f.white).aiLevel); };
  /* Play with coach (play/coach.js). A person or a bot account is 'lichess-other': the coach gives nothing while
     that game runs (Coach.allowed), whatever else is ticked. */
  const coachOn = () => !!(window.Coach && Coach.on);
  // the winning strip (play/strip.js) is engine help: never while a game against a person or a bot account is running
  const stripOn = () => true;
  function coachUpdate() {
    if (!coachOn() || !game || !game.full || !game.pos) { if (window.Coach && game) Coach.update(null); return; }
    Coach.controls = null;
    Coach.update({ key: 'lichess:' + game.id, fens: game.pos.fens.slice(), moves: game.pos.moves.slice(), me: myColor(),
      source: 'lichess-ai', over: over(), clock: !!game.full.clock, flip: myColor() === 'b' });
  }
  /* ---------- drawing ---------- */
  const STATUS = { mate: 'Checkmate', resign: 'Resigned', stalemate: 'Stalemate', timeout: 'Left the game', draw: 'Draw', outoftime: 'Time out', aborted: 'Aborted', noStart: 'The game did not start' };
  const fmt = ms => { if (ms == null) return ''; const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  function times() {
    const s = game.state; if (!s || !game.full.clock) return null;
    let w = s.wtime, b = s.btime;
    if (!over() && game.pos.moves.length >= 2) { const el = Date.now() - game.at; if ((s.moves.split(' ').length % 2 === 1) === (game.pos.fens[0].split(' ')[1] === 'w')) b -= el; else w -= el; }
    return { w, b };
  }
  function drawClocks() {
    if (!game || !game.full || !onPage()) return;
    const t = times(); if (!t) return;
    for (const c of ['w', 'b']) { const el = document.getElementById('lclk-' + c); if (el) el.textContent = fmt(t[c]); }
  }
  function boardHTML() {
    const c = game.pos.c, fl = myColor() === 'b', files = 'abcdefgh', last = game.pos.moves[game.pos.moves.length - 1] || '';
    const tg = game.sel ? c.moves({ square: game.sel, verbose: true }).map(m => m.to) : [];
    let h = '';
    for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
      const file = fl ? files[7 - f] : files[f], rank = fl ? r + 1 : 8 - r, sq = file + rank, p = c.get(sq), cls = ['sq', (f + r) % 2 ? 'dk' : 'lt'];
      if (last.slice(0, 2) === sq) cls.push('hfrom');
      if (last.slice(2, 4) === sq) cls.push('hto');
      if (game.sel === sq) cls.push('sel');
      if (tg.includes(sq)) cls.push(p ? 'tcap' : 'tdot');
      const co = (f === 0 ? `<em class="rk">${rank}</em>` : '') + (r === 7 ? `<em class="fl">${file}</em>` : '');
      h += `<button class="${cls.join(' ')}" data-lsq="${sq}" aria-label="${sq}">${co}${p ? `<span class="pc ${p.color} p-${p.type.toUpperCase()}" aria-hidden="true"></span>` : ''}</button>`;
    }
    return h;
  }
  function bar(color, first) {
    const p = color === 'w' ? game.full.white : game.full.black;
    const name = p.aiLevel ? 'Lichess AI level ' + p.aiLevel : (p.title ? p.title + ' ' : '') + (p.name || '?');
    const t = times();
    return `<div class="pbar ${!over() && game.pos.c.turn() === color ? 'on' : ''}"><i class="pdot ${color}"></i><div class="pnm"><b>${esc(name)}</b> <small>${p.rating ? '(Elo ' + p.rating + ')' : ''}</small></div><span class="pclk" id="lclk-${color}">${t ? fmt(t[color]) : ''}</span>${first ? `${msg && !game.timer ? '<button class="lback" data-l="reconnect" aria-label="Reconnect to the game">↻</button>' : ''}<button class="lback" data-l="lobby" aria-label="Back to the Lichess lobby">←</button>` : ''}</div>`;
  }
  function gameHTML() {
    if (!game.full || !game.pos) return `<div class="stack"><section class="card"><p class="muted">Opening the game…</p>${msg ? `<p class="perr">${esc(msg)}</p>${game.timer ? '' : '<button class="btn main" data-l="reconnect">↻ Reconnect</button>'} ` : ''}<button class="btn ghost" data-l="lobby">← Back</button></section></div>`;
    const mc = myColor(), s = game.state, top = mc === 'w' ? 'b' : 'w';
    const offer = (mc === 'w' ? s.bdraw : s.wdraw) && !over();
    const result = !over() ? '' : `<div class="pres"><b>${s.winner ? (s.winner[0] === mc ? '🏆 You won!' : '😔 You lost') : '🤝 ' + (STATUS[s.status] || 'Draw')}</b><span>${esc(STATUS[s.status] || s.status)}</span></div>`;
    const promo = game.promo ? `<div class="ppromo" role="dialog" aria-label="Promote to"><span>Promote to</span>${['q', 'r', 'b', 'n'].map(x => `<button class="pc ${mc} p-${x.toUpperCase()}" data-lpromo="${x}" aria-label="${x}"></button>`).join('')}</div>` : '';
    const nav = msg ? `<div class="pbtns"><button class="btn ghost" data-l="lobby">← Lobby</button>${game.timer ? '' : '<button class="btn main" data-l="reconnect">↻ Reconnect</button>'}</div>` : '';
    return `<div class="stack play"><div class="pgame">
      ${bar(top, true)}
      <div class="pbwrap">${EvalStrip.html(game.pos.c.fen())}<div id="pbover"></div><div class="board tap pboard ${myTurn() ? 'live' : ''}" role="grid" aria-label="Chess board">${boardHTML()}</div>${promo}</div>
      ${bar(mc)}
      ${result || (game.pos.c.in_check() ? '<p class="pst">⚠ Check!</p>' : '')}
      ${msg ? `<p class="perr">${esc(msg)}</p>` : ''}
      ${nav}
      ${rematchHTML()}
      <div class="pbtns">${window.Calc && (over() || vsComputer()) ? Calc.btn(game.pos.c.fen(), mc === 'b', 'btn ghost cmin') : ''}${over()
        ? `<button class="btn main" data-l="analyze">🔍 Analyze</button><a class="btn ghost" href="${LICHESS}/${esc(game.id)}" target="_blank" rel="noopener">Open on Lichess</a><button class="btn ghost" data-l="lobby">New game</button>`
        : `${offer ? '<button class="btn main" data-l="drawyes">Accept draw</button><button class="btn ghost" data-l="drawno">Decline</button>' : ''}<button class="btn ghost" data-l="${game.pos.moves.length < 2 ? 'abort">Abort' : 'resign">🏳 Resign'}</button>${offer || game.pos.moves.length < 2 ? '' : '<button class="btn ghost" data-l="drawyes">Offer draw</button>'}`}</div>
      ${over() && !coachOn() && window.Coach ? Coach.switchHTML() : ''}
      </div>
      ${coachOn() ? Coach.html() : window.Coach && !over() ? Coach.onButton() : ''}
      ${stripOn() ? `<section class="card">${EvalStrip.switchHTML()}</section>` : ''}
      <details class="card pfold" data-lfold ${movesOpen ? 'open' : ''}><summary>📝 Moves</summary><div class="pfbody"><div class="pmoves">${game.pos.sans.map((x, i) => { const [, t, , , , n] = game.pos.fens[i].split(' '); return (t === 'w' ? `<span class="mn">${n}.</span>` : i ? '' : `<span class="mn">${n}…</span>`) + `<span class="mv">${esc(x)}</span>`; }).join('') || '<span class="muted">No moves yet.</span>'}</div></div></details>
    </div>`;
  }
  let movesOpen = false;
  document.addEventListener('toggle', e => { if (e.target.matches && e.target.matches('[data-lfold]')) movesOpen = e.target.open; }, true);
  const TCS = ['3+2', '5+0', '10+0', '10+5', '15+10', '30+0', '30+20'];
  const kind = t => { const [m, i] = t.split('+').map(Number), n = m * 60 + 40 * i; return n < 479 ? 'Blitz' : n < 1499 ? 'Rapid' : 'Classical'; };
  const WHO = [['seek', '🌍', 'Random player'], ['friend', '🤝', 'A friend'], ['ai', '🤖', 'Lichess computer']];
  const seg = (items, on, attr) => `<div class="lseg">${items.map(([v, t]) => `<button class="${String(on) === String(v) ? 'on' : ''}" ${attr}="${v}">${t}</button>`).join('')}</div>`;
  const times2 = () => `<div class="ltcs">${TCS.map(t => `<button class="${CF.tc === t ? 'on' : ''}" data-ltc="${t}"><b>${t}</b><small>${kind(t)}</small></button>`).join('')}</div>`;
  function ratingsHTML() {
    const p = (me && me.perfs) || {};
    return `<div class="lrts">${['blitz', 'rapid', 'classical'].map(k => { const r = p[k]; return `<div><b>${r && r.games ? r.rating + (r.prov ? '?' : '') : '—'}</b><small>${k[0].toUpperCase() + k.slice(1)}</small></div>`; }).join('')}</div>`;
  }
  function lobbyHTML() {
    const head = `<div class="lhead"><button class="btn ghost" data-l="back">‹ Back</button><div><h2>Play online</h2><small>Real games on Lichess</small></div></div>`;
    const page = body => `<div class="stack play lich">${head}${msg ? `<p class="perr" role="alert">${esc(msg)}</p>` : ''}${body}</div>`;
    if (!token()) return page(`<section class="card lcon"><div class="lbig">🌐</div><h3>Play real people</h3>
      <ul><li>Random opponents, casual or rated</li><li>Challenge a friend by username</li><li>Your games are saved for review</li></ul>
      <button class="btn main wide" data-l="connect">Connect Lichess</button>
      <p class="muted small">A free Lichess account is needed. You type your password only on Lichess's own page; this device keeps the login.</p></section>`);
    if (waiting) return page(`<section class="card lwait"><div class="lspin" aria-hidden="true"></div><p><b>${esc(waiting.label)}</b></p>${waiting.url ? `<p class="small muted">Your friend can also open ${esc(waiting.url)}</p>` : ''}<button class="btn ghost wide" data-l="cancel">Cancel</button></section>`);
    const name = me ? me.username : '';
    const alerts = ongoing.map(g => `<div class="lich-row"><span><b>Game in progress</b><small>against ${esc(g.opponent && g.opponent.username)}</small></span><button class="btn main" data-l="resume" data-id="${esc(g.gameId)}">Continue</button></div>`).join('')
      + challenges.map(c => `<div class="lich-row"><span><b>${esc(c.challenger && c.challenger.name)}</b><small>challenges you · ${esc((c.timeControl && c.timeControl.show) || c.speed)}</small></span><button class="btn main" data-l="accept" data-id="${esc(c.id)}">Accept</button><button class="btn ghost" data-l="decline" data-id="${esc(c.id)}">Decline</button></div>`).join('');
    const who = CF.who || 'seek', blitz = kind(CF.tc) === 'Blitz';
    const rated = seg([[false, 'Casual'], [true, 'Rated']], CF.rated, 'data-lrated');
    const from = PlayFrom.html(!own() ? '' : who === 'seek' ? '<p class="perr">Lichess does not let random games start from your own position. Choose A friend or Lichess computer, or remove the position.</p>'
      : `<p class="small"><b>You play</b></p>${seg([['white', 'White'], ['random', 'Random'], ['black', 'Black']], CF.color || 'random', 'data-lcolor')}<p class="muted small">Games from your own position are casual, never rated.</p>`);
    const go = who === 'seek' ? `${rated}${blitz ? '<p class="muted small">Lichess does not let an app find random opponents for blitz. Choose 10+0 or slower.</p>' : ''}
        <button class="btn main wide lgo" data-l="seek" ${blitz || own() ? 'disabled' : ''}>Find an opponent · ${CF.tc}</button>`
      : who === 'friend' ? `${own() ? '' : rated}<input data-lfriend aria-label="Friend's Lichess username" placeholder="Friend's Lichess username" value="${esc(CF.friend)}" autocomplete="off">
        <button class="btn main wide lgo" data-l="friend">Send challenge · ${CF.tc}</button>`
      : `<p class="small"><b>Level</b></p>${seg([1, 2, 3, 4, 5, 6, 7, 8].map(n => [n, n]), CF.ai, 'data-lai')}<button class="btn main wide lgo" data-l="ai">Play level ${CF.ai} · ${CF.tc}</button>`;
    return page(`<section class="card lme"><div class="lich-row"><i class="lav">${esc(name.slice(0, 1).toUpperCase() || '…')}</i><span><b>${esc(name || 'Connecting…')}</b><small>${me ? '● Connected to Lichess' : ''}</small></span><button class="btn ghost" data-l="logout">Disconnect</button></div>${ratingsHTML()}</section>
      ${alerts ? `<section class="card">${alerts}</section>` : ''}
      <section class="card"><div class="chead"><h2>Opponent</h2></div>
        <div class="lwho">${WHO.map(([k, ic, t]) => `<button class="${who === k ? 'on' : ''}" data-lwho="${k}"><span>${ic}</span><b>${t}</b></button>`).join('')}</div></section>
      ${from}
      <section class="card"><div class="chead"><h2>Time</h2></div>${times2()}${go}</section>
      ${window.Coach ? `<section class="card">${Coach.switchHTML()}</section>` : ''}`);
  }
  function draw() {
    if (!onPage()) return;
    const main = document.getElementById('main'); if (!main) return;
    const y = scrollY;
    coachUpdate();
    main.innerHTML = game ? gameHTML() : lobbyHTML();
    if (game && coachOn()) Coach.paint();
    scrollTo(0, y);
  }
  function open() { active = true; draw(); refresh(); }
  function close() { active = false; if (window.Play) Play.redraw(); }
  function leave() { if (!waiting) active = false; }                        // Play tapped in the menu: the lobby and game wait

  /* ---------- clicks ---------- */
  document.addEventListener('click', e => {
    if (!e.target.closest) return;
    const openBtn = e.target.closest('[data-lichess]');
    if (openBtn) { e.preventDefault(); return open(); }
    if (!onPage()) return;
    let b;
    if ((b = e.target.closest('[data-lsq]'))) return tap(b.dataset.lsq);
    if ((b = e.target.closest('[data-lpromo]'))) return send(game.promo.from, game.promo.to, b.dataset.lpromo);
    if ((b = e.target.closest('[data-lwho]'))) { CF.who = b.dataset.lwho; msg = ''; store(CFK, CF); return draw(); }
    if ((b = e.target.closest('[data-ltc]'))) { CF.tc = b.dataset.ltc; store(CFK, CF); return draw(); }
    if ((b = e.target.closest('[data-lrated]'))) { CF.rated = b.dataset.lrated === 'true'; store(CFK, CF); return draw(); }
    if ((b = e.target.closest('[data-lcolor]'))) { CF.color = b.dataset.lcolor; store(CFK, CF); return draw(); }
    if ((b = e.target.closest('[data-lai]'))) { CF.ai = +b.dataset.lai; store(CFK, CF); return draw(); }
    if (!(b = e.target.closest('[data-l]'))) return;
    const a = b.dataset.l, id = b.dataset.id, act = path => post(`/api/board/game/${game.id}/${path}`).catch(fail);
    if (a === 'rematch') rematch();
    else if (a === 'norematch') cancelRematch();
    else if (a === 'back') { cancelWait(); cancelRematch(); close(); }
    else if (a === 'connect') connect();
    else if (a === 'analyze' && game && over()) Analyze.open({ moves: game.pos.moves.slice(), white: game.full.white.name || 'Lichess computer', black: game.full.black.name || 'Lichess computer', me: myColor(), startFen: startFen() });
    else if (a === 'logout') { const old = token(); if (events) events.abort(); events = null; clearTimeout(evTimer); evTimer = null; me = null; T = {}; store(TOK, null); if (old) fetch(LICHESS + '/api/token', { method: 'DELETE', headers: { Authorization: 'Bearer ' + old } }).catch(() => {}); draw(); }
    else if (a === 'seek') findOpponent();
    else if (a === 'friend') challengeFriend();
    else if (a === 'ai') playComputer();
    else if (a === 'cancel') cancelWait();
    else if (a === 'resume') join(id);
    else if (a === 'accept') post(`/api/challenge/${id}/accept`).then(() => { challenges = challenges.filter(c => c.id !== id); }).catch(fail);
    else if (a === 'decline') post(`/api/challenge/${id}/decline`).then(() => { challenges = challenges.filter(c => c.id !== id); draw(); }).catch(fail);
    else if (a === 'lobby') { cancelRematch(); drop(game); game = null; msg = ''; clearInterval(clock); draw(); refresh(); }
    else if (a === 'reconnect' && game) { const id = game.id; msg = ''; join(id); }
    else if (a === 'resign') { if (b.dataset.sure) act('resign'); else { b.dataset.sure = '1'; b.textContent = 'Sure?'; } }
    else if (a === 'abort') act('abort');
    else if (a === 'drawyes') act('draw/yes');
    else if (a === 'drawno') act('draw/no');
  });
  document.addEventListener('input', e => { if (e.target.matches && e.target.matches('[data-lfriend]')) { CF.friend = e.target.value; store(CFK, CF); } });
  window.Lichess = { leave, get active() { return active; }, open, close, draw, state: () => ({ active, game, waiting, msg }) };
  comeBack();
})();
