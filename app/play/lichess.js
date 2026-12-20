'use strict';
/* Lichess online play on the Play page (play/lichess.js): real opponents through Lichess's Board and Challenge APIs.
 * Adapted from the player's own app (khanfarazhusain/minds-eye-chess, tools/road). The password is typed only on
 * Lichess's own page (OAuth PKCE); the app keeps the token on this device.
 * Fair play: while a game against a person is running nothing here analyses it; Learn while playing explains it after it
 * has ended. Against the Lichess computer, where nobody is on the other side, it runs live and shows Adam's move. */
(function () {
  const TOK = 'chesscourse.lichess', CFK = 'chesscourse.lichess.cf', CLIENT = 'chesscourse.app', PKCE = 'chesscourse.lichess.pkce';
  const SCOPES = ['board:play', 'challenge:read', 'challenge:write'];
  const LICHESS = 'https://lichess.org';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const load = (k, d) => { try { return Object.assign(d, JSON.parse(localStorage.getItem(k)) || {}); } catch (e) { return d; } };
  const store = (k, v) => { try { v ? localStorage.setItem(k, JSON.stringify(v)) : localStorage.removeItem(k); } catch (e) { /* storage full */ } };
  let T = load(TOK, {});
  const CF = load(CFK, { tc: '10+5', rated: false, ai: 3, friend: '', learn: true, friendOK: false });
  const token = () => (T.tok && T.exp > Date.now() ? T.tok : null);

  let pendingFriend = false, active = false, me = null, msg = '', waiting = null, events = null, seek = null, game = null, challenges = [], ongoing = [], clock = null;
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
      throw new Error(m || 'Lichess error ' + r.status);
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

  /* ---------- lobby ---------- */
  function startEvents() {
    if (events || !token()) return;
    const ac = events = new AbortController();
    stream('/api/stream/event', ev => {
      if (ev.type === 'gameStart') { if (seek) { seek.abort(); seek = null; } pendingFriend = !!(waiting && waiting.user && waiting.agreed); waiting = null; const id = ev.game.gameId || ev.game.id; if (!game || (game.id !== id && (!game.state || over()))) { active = true; join(id); } }
      else if (ev.type === 'challenge') { const c = ev.challenge; if (c.challenger && me && c.challenger.id !== me.id && !challenges.some(x => x.id === c.id)) { challenges.push(c); draw(); } }
      else if (ev.type === 'challengeCanceled' || ev.type === 'challengeDeclined') { challenges = challenges.filter(x => x.id !== ev.challenge.id); if (waiting && waiting.id === ev.challenge.id) { waiting = null; msg = ev.type === 'challengeDeclined' ? 'The challenge was declined.' : 'The challenge was cancelled.'; } draw(); }
    }, { signal: ac.signal }).catch(fail).then(() => { if (events === ac) { events = null; if (!ac.signal.aborted) setTimeout(startEvents, 5000); } });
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
  const clockParams = () => ({ 'clock.limit': tc().min * 60, 'clock.increment': tc().inc });
  async function challengeFriend() {
    const user = CF.friend.trim(); if (!user) { msg = 'Write your friend\'s Lichess username.'; return draw(); }
    startEvents();
    try {
      const j = await (await post('/api/challenge/' + encodeURIComponent(user), Object.assign({ rated: CF.rated }, clockParams()))).json(), c = j.challenge || j;
      waiting = { id: c.id, user, agreed: CF.friendOK, label: `Challenge sent to ${user}. Waiting for an answer…`, url: c.url }; msg = ''; draw();
    } catch (e) { fail(e); }
  }
  async function playComputer() {
    try { const j = await (await post('/api/challenge/ai', Object.assign({ level: CF.ai }, clockParams()))).json(); join(j.id); } catch (e) { fail(e); }
  }
  function cancelWait() {
    if (seek) { seek.abort(); seek = null; }
    if (waiting && waiting.id) post(`/api/challenge/${waiting.id}/cancel`).catch(() => {});
    waiting = null; draw();
  }

  /* ---------- the game ---------- */
  function join(id) {
    if (game && game.ac) game.ac.abort();
    const g = game = { friend: pendingFriend, id, ac: new AbortController(), full: null, state: null, at: Date.now(), sel: null, promo: null, sending: false, learning: false, pos: null };
    pendingFriend = false; waiting = null; msg = '';
    if (window.LearnPlay) LearnPlay.game(null);
    draw();
    stream('/api/board/game/stream/' + id, ev => {
      if (game !== g) return;
      if (ev.type === 'gameFull') { g.full = ev; onState(ev.state); }
      else if (ev.type === 'gameState') onState(ev);
    }, { signal: g.ac.signal }).catch(fail).then(() => { if (game === g && !g.ac.signal.aborted && !over()) { msg = 'The connection to Lichess was lost. Press Reconnect, or go back to the lobby.'; draw(); } });
    clearInterval(clock); clock = setInterval(drawClocks, 250);
  }
  const over = () => !!(game && game.state && game.state.status !== 'started' && game.state.status !== 'created');
  const myColor = () => (game.full && me && game.full.black && game.full.black.id === me.id ? 'b' : 'w');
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
    const ended = over();
    game.state = s; game.at = Date.now(); game.sending = false; game.sel = game.promo = null;
    game.pos = replay(game.full && game.full.initialFen, (s.moves || '').split(' ').filter(Boolean));
    if (over()) { clearInterval(clock); game.hint = null; }
    coach();
    draw();
    if (!ended && over() && CF.learn) learn();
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

  /* ---------- the Lichess computer only: explanation of each move as it is played, and Adam's move on your turn ----------
     The check is on the opponent being Lichess's AI; a game against a person never reaches the engine while it runs. */
  const vsComputer = () => { const f = game && game.full; return !!(f && (myColor() === 'w' ? f.black : f.white).aiLevel); };
  /* a friend challenged from this screen, with the box ticked that the friend knows and agrees (the player's own risk with Lichess) */
  const assisted = () => vsComputer() || !!(game && game.friend);
  const record = mode => ({ start: 'lichess:' + game.id, fens: game.pos.fens.slice(), moves: game.pos.moves.slice(), mode, hold: mode === 'human', color: myColor(), persp: myColor(), flip: false, result: over() ? game.state.status : null });
  const who = p => { const f = game.full, x = p % 2 ? f.black : f.white; return { name: x.aiLevel ? 'Lichess AI level ' + x.aiLevel : x.name || '?', adamLevel: null }; };
  function coach() {
    if (!window.LearnPlay || !game.pos || over() || !assisted()) return;
    if (!CF.learn) { game.learning = false; game.hint = null; return; }
    game.learning = true;
    LearnPlay.game(record('human'), who);
    LearnPlay.on = true;
    suggest();
  }
  async function suggest() {
    const g = game, n = g.pos.moves.length;
    if (!myTurn()) { g.hint = null; return; }
    if (g.hint && g.hint.n === n) return;
    g.hint = { n };
    const o = LearnPlay.settings();
    try {
      const r = await Engines.bestMove('adam', g.pos.fens[n], { level: o.level, method: o.method || 'course', moves: g.pos.moves.slice(), fens: g.pos.fens.slice(0, n) });
      if (game !== g || !g.hint || g.hint.n !== n) return;
      g.hint = { n, uci: r.bestmove, san: r.san, why: (r.reasons || []).slice(0, 3) };
    } catch (e) { if (game !== g) return; g.hint = { n, error: true }; }
    draw();
  }
  function hintHTML() {
    const h = game.hint;
    if (!h || over()) return '';
    const why = (h.why || []).map(x => `<li>${esc(window.CourseExplain ? String(CourseExplain.ref(x)).replace(/<[^>]+>/g, '') : x)}</li>`).join('');
    return `<div class="lhint">${h.san ? `<b>💡 Play: ${esc(h.san)}</b> <small>(${esc(h.uci.slice(0, 2))} → ${esc(h.uci.slice(2, 4))})</small>${why ? `<ul>${why}</ul>` : ''}` : h.error ? 'Adam could not find a move here.' : '💡 Adam is thinking about your move…'}</div>`;
  }

  /* ---------- after the game: Learn while playing, move by move from the start ---------- */
  function learn() {
    if (!window.LearnPlay || !over() || !game.pos.moves.length) return;
    game.learning = true; game.hint = null;
    LearnPlay.game(record('cvc'), who);
    LearnPlay.on = true;
    draw();
    LearnPlay.go(0, 0); LearnPlay.act('play');
  }

  /* ---------- drawing ---------- */
  const STATUS = { mate: 'Checkmate', resign: 'Resigned', stalemate: 'Stalemate', timeout: 'Left the game', draw: 'Draw', outoftime: 'Time out', aborted: 'Aborted', noStart: 'The game did not start' };
  const fmt = ms => { if (ms == null) return ''; const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  function times() {
    const s = game.state; if (!s || !game.full.clock) return null;
    let w = s.wtime, b = s.btime;
    if (!over() && game.pos.moves.length >= 2) { const el = Date.now() - game.at; if (s.moves.split(' ').length % 2) b -= el; else w -= el; }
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
      const hint = game.hint && game.hint.uci;
      if (hint && !game.sel && (hint.slice(0, 2) === sq || hint.slice(2, 4) === sq)) cls.push('lsqhint');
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
    return `<div class="pbar ${!over() && game.pos.c.turn() === color ? 'on' : ''}"><i class="pdot ${color}"></i><div class="pnm"><b>${esc(name)}</b><small>${p.rating ? 'Elo ' + p.rating : ''}</small></div><span class="pclk" id="lclk-${color}">${t ? fmt(t[color]) : ''}</span>${first ? `${msg ? '<button class="pback" data-l="reconnect" aria-label="Reconnect to the game">↻</button>' : ''}<button class="pback" data-l="lobby" aria-label="Back to the Lichess lobby">←</button>` : ''}</div>`;
  }
  const learnToggle = () => `<label class="tgl ptgl plt"><span><b>🎓 Learn while playing</b><small>Against the Lichess computer: live, with Adam's move on your turn. Against a friend: live only if you tick the box under "Play a friend". Against anyone else: after the game.</small></span>
    <input type="checkbox" data-llearn ${CF.learn ? 'checked' : ''}><i aria-hidden="true"></i></label>`;
  function gameHTML() {
    if (!game.full || !game.pos) return `<div class="stack"><section class="card"><p class="muted">Opening the game…</p>${msg ? `<p class="perr">${esc(msg)}</p><button class="btn main" data-l="reconnect">↻ Reconnect</button> ` : ''}<button class="btn ghost" data-l="lobby">← Back</button></section></div>`;
    const mc = myColor(), s = game.state, top = mc === 'w' ? 'b' : 'w';
    const offer = (mc === 'w' ? s.bdraw : s.wdraw) && !over();
    const result = !over() ? '' : `<div class="pres"><b>${s.winner ? (s.winner[0] === mc ? '🏆 You won!' : '😔 You lost') : '🤝 ' + (STATUS[s.status] || 'Draw')}</b><span>${esc(STATUS[s.status] || s.status)}</span></div>`;
    const promo = game.promo ? `<div class="ppromo" role="dialog" aria-label="Promote to"><span>Promote to</span>${['q', 'r', 'b', 'n'].map(x => `<button class="pc ${mc} p-${x.toUpperCase()}" data-lpromo="${x}" aria-label="${x}"></button>`).join('')}</div>` : '';
    const nav = msg ? `<div class="pbtns"><button class="btn ghost" data-l="lobby">← Lobby</button><button class="btn main" data-l="reconnect">↻ Reconnect</button></div>` : '';
    return `<div class="stack play"><div class="pgame">
      ${bar(top, true)}
      <div class="pbwrap"><div id="pbover"></div><div class="board tap pboard ${myTurn() ? 'live' : ''}" role="grid" aria-label="Chess board">${boardHTML()}</div>${promo}</div>
      ${bar(mc)}
      ${result || `<p class="pst">${game.pos.c.in_check() ? '⚠ Check! ' : ''}${myTurn() ? 'Your move' : 'Waiting for your opponent…'}</p>`}
      ${msg ? `<p class="perr">${esc(msg)}</p>` : ''}
      ${nav}
      <div class="pbtns">${over()
        ? `${game.pos.moves.length ? '<button class="btn main" data-l="learn">🎓 Explain this game</button>' : ''}<a class="btn ghost" href="${LICHESS}/${esc(game.id)}" target="_blank" rel="noopener">Open on Lichess</a><button class="btn ghost" data-l="lobby">New game</button>`
        : `${offer ? '<button class="btn main" data-l="drawyes">Accept draw</button><button class="btn ghost" data-l="drawno">Decline</button>' : ''}<button class="btn ghost" data-l="${game.pos.moves.length < 2 ? 'abort">Abort' : 'resign">🏳 Resign'}</button>${offer || game.pos.moves.length < 2 ? '' : '<button class="btn ghost" data-l="drawyes">Offer draw</button>'}`}</div>
      ${over() ? '' : learnToggle()}
      </div>
      ${game.learning && window.LearnPlay && (over() || assisted()) ? (over() ? LearnPlay.html() : LearnPlay.html().replace('</div>', '</div>' + hintHTML())) : ''}
      <section class="card"><div class="chead"><h2>📝 Moves</h2></div><div class="pmoves">${game.pos.sans.map((x, i) => (i % 2 ? '' : `<span class="mn">${i / 2 + 1}.</span>`) + `<span class="mv">${esc(x)}</span>`).join('') || '<span class="muted">No moves yet.</span>'}</div></section>
    </div>`;
  }
  const TCS = ['3+2', '5+0', '10+0', '10+5', '15+10', '30+0', '30+20'];
  function lobbyHTML() {
    const head = `<div class="chead"><h2>🌐 Lichess online</h2><button class="btn ghost" data-l="back">← Back</button></div>`;
    if (!token()) return `<div class="stack play"><section class="card">${head}<p>Play real people on Lichess from here.</p><p class="muted small">You type your password only on Lichess's own page. The app keeps the login on this device.</p>
      <button class="btn main wide" data-l="connect">Connect Lichess</button>${msg ? `<p class="perr">${esc(msg)}</p>` : ''}</section></div>`;
    if (waiting) return `<div class="stack play"><section class="card">${head}<p><b>${esc(waiting.label)}</b></p>${waiting.url ? `<p class="small">${esc(waiting.url)}</p>` : ''}<button class="btn ghost wide" data-l="cancel">Cancel</button></section></div>`;
    return `<div class="stack play"><section class="card">${head}
      <p class="muted small">${me ? 'Connected as <b>' + esc(me.username) + '</b>' : 'Connecting…'} · <button class="btn ghost" data-l="logout">Disconnect</button></p>
      ${msg ? `<p class="perr">${esc(msg)}</p>` : ''}
      ${ongoing.map(g => `<button class="btn main wide" data-l="resume" data-id="${esc(g.gameId)}">Continue your game against ${esc(g.opponent && g.opponent.username)}</button>`).join('')}
      ${challenges.map(c => `<p><b>${esc(c.challenger && c.challenger.name)}</b> challenges you (${esc((c.timeControl && c.timeControl.show) || c.speed)}) <button class="btn main" data-l="accept" data-id="${esc(c.id)}">Accept</button> <button class="btn ghost" data-l="decline" data-id="${esc(c.id)}">Decline</button></p>`).join('')}
      <p class="small"><b>Time</b></p><div class="seg four">${TCS.map(t => `<button class="${CF.tc === t ? 'on' : ''}" data-ltc="${t}">${t}</button>`).join('')}</div>
      <div class="seg two">${[[false, 'Casual'], [true, 'Rated']].map(([v, t]) => `<button class="${CF.rated === v ? 'on' : ''}" data-lrated="${v}">${t}</button>`).join('')}</div>
      ${learnToggle()}
      <button class="btn main wide" data-l="seek">Find an opponent</button>
      <p class="small"><b>Play a friend</b></p><input data-lfriend placeholder="Friend's Lichess username" value="${esc(CF.friend)}" autocomplete="off"><label class="tgl ptgl"><span><b>My friend knows and agrees</b><small>Adam then helps me live in this game. Lichess's fair play rules can close an account for this: it is my own risk. Never tick it for someone who does not know.</small></span><input type="checkbox" data-lfok ${CF.friendOK ? 'checked' : ''}><i aria-hidden="true"></i></label><button class="btn ghost wide" data-l="friend">Send challenge</button>
      <p class="small"><b>Or the Lichess computer</b></p><div class="seg four">${[1, 2, 3, 4, 5, 6, 7, 8].map(n => `<button class="${CF.ai === n ? 'on' : ''}" data-lai="${n}">${n}</button>`).join('')}</div><button class="btn ghost wide" data-l="ai">Play computer level ${CF.ai}</button>
    </section></div>`;
  }
  document.addEventListener('learnplay:render', () => {
    if (!onPage() || !game || !game.hint || over() || !assisted()) return;
    const head = document.querySelector('#lp .chead');
    if (head && !document.querySelector('#lp .lhint')) head.insertAdjacentHTML('afterend', hintHTML());
  });
  function draw() {
    if (!onPage()) return;
    const main = document.getElementById('main'); if (!main) return;
    const y = scrollY;
    main.innerHTML = game ? gameHTML() : lobbyHTML();
    scrollTo(0, y);
    if (game && game.learning && window.LearnPlay) LearnPlay.paint();
  }
  function open() { active = true; draw(); refresh(); }
  function close() { active = false; if (window.Play) Play.redraw(); }

  /* ---------- clicks ---------- */
  document.addEventListener('click', e => {
    if (!e.target.closest) return;
    const openBtn = e.target.closest('[data-lichess]');
    if (openBtn) { e.preventDefault(); return open(); }
    if (!onPage()) return;
    if (game && game.learning && e.target.closest('.pboard')) LearnPlay.touch();
    if (game && e.target.closest('#lp [data-lp="off"]')) { CF.learn = false; store(CFK, CF); game.learning = false; game.hint = null; return draw(); }
    let b;
    if ((b = e.target.closest('[data-lsq]'))) return tap(b.dataset.lsq);
    if ((b = e.target.closest('[data-lpromo]'))) return send(game.promo.from, game.promo.to, b.dataset.lpromo);
    if ((b = e.target.closest('[data-ltc]'))) { CF.tc = b.dataset.ltc; store(CFK, CF); return draw(); }
    if ((b = e.target.closest('[data-lrated]'))) { CF.rated = b.dataset.lrated === 'true'; store(CFK, CF); return draw(); }
    if ((b = e.target.closest('[data-lai]'))) { CF.ai = +b.dataset.lai; store(CFK, CF); return draw(); }
    if (!(b = e.target.closest('[data-l]'))) return;
    const a = b.dataset.l, id = b.dataset.id, act = path => post(`/api/board/game/${game.id}/${path}`).catch(fail);
    if (a === 'back') { cancelWait(); close(); }
    else if (a === 'connect') connect();
    else if (a === 'logout') { const old = token(); if (events) events.abort(); events = null; me = null; T = {}; store(TOK, null); if (old) fetch(LICHESS + '/api/token', { method: 'DELETE', headers: { Authorization: 'Bearer ' + old } }).catch(() => {}); draw(); }
    else if (a === 'seek') findOpponent();
    else if (a === 'friend') challengeFriend();
    else if (a === 'ai') playComputer();
    else if (a === 'cancel') cancelWait();
    else if (a === 'resume') join(id);
    else if (a === 'accept') post(`/api/challenge/${id}/accept`).then(() => { challenges = challenges.filter(c => c.id !== id); }).catch(fail);
    else if (a === 'decline') post(`/api/challenge/${id}/decline`).then(() => { challenges = challenges.filter(c => c.id !== id); draw(); }).catch(fail);
    else if (a === 'lobby') { if (game && game.ac) game.ac.abort(); game = null; msg = ''; clearInterval(clock); draw(); refresh(); }
    else if (a === 'reconnect' && game) { const id = game.id; msg = ''; join(id); }
    else if (a === 'learn') learn();
    else if (a === 'resign') { if (b.dataset.sure) act('resign'); else { b.dataset.sure = '1'; b.textContent = 'Sure?'; } }
    else if (a === 'abort') act('abort');
    else if (a === 'drawyes') act('draw/yes');
    else if (a === 'drawno') act('draw/no');
  });
  document.addEventListener('input', e => { if (e.target.matches && e.target.matches('[data-lfriend]')) { CF.friend = e.target.value; store(CFK, CF); } });
  document.addEventListener('change', e => {
    if (e.target.matches && e.target.matches('[data-lfok]')) { CF.friendOK = e.target.checked; store(CFK, CF); } if (e.target.matches && e.target.matches('[data-llearn]')) { CF.learn = e.target.checked; store(CFK, CF); if (game && game.full) { coach(); draw(); } } });

  window.Lichess = { get active() { return active; }, open, close, draw, state: () => ({ active, game, waiting, msg }) };
  comeBack();
})();
