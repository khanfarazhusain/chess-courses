/* Every game played in the app, kept for review with Adam 2.0: against an engine, computer v computer and finished
 * Lichess games. Play page shows them; a tap opens the game in Adam's analysis (#study/analyze/<id>). */
(function () {
  const KEY = 'played_games', START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', MAX = 600;
  const E = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const list = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
  function write(L) {
    L.sort((a, b) => b.t - a.t); L = L.slice(0, MAX);
    while (L.length) { try { localStorage.setItem(KEY, JSON.stringify(L)); return; } catch (e) { L = L.slice(0, Math.floor(L.length * 0.8)); } }   // storage full: the oldest go
  }
  function save(g) {
    if (!g || !g.id || !g.moves || g.moves.length < 2) return;
    const L = list(), i = L.findIndex(x => x.id === g.id);
    if (i >= 0) { if (L[i].moves.join() === g.moves.join() && L[i].result === g.result) return; g.t = L[i].t; L[i] = g; } else L.push(g);
    write(L);
  }
  // games the app had recorded before (their moves are in the stored PGN)
  function importOld(hist) {
    try {
      if (localStorage.getItem(KEY + '_old') || !window.Chess) return;
      const L = list();
      (hist || []).forEach((r, n) => {
        const c = new Chess(), moves = [];
        for (const t of String(r.pgn || '').split(/\s+/)) { if (!t || /^\d+\.+$/.test(t)) continue; const m = c.move(t, { sloppy: true }); if (!m) break; moves.push(m.from + m.to + (m.promotion || '')); }
        if (moves.length < 2) return;
        const cvc = r.mode === 'cvc', opp = `${r.engName} (${r.level})`;
        L.push({ id: `old${n}_${r.date}`, t: Date.parse(r.date) - n || n, src: cvc ? 'cvc' : 'engine', white: cvc ? r.white : r.color === 'w' ? 'You' : opp, black: cvc ? r.black : r.color === 'b' ? 'You' : opp, result: r.result, why: r.why, me: cvc ? null : r.color, moves });
      });
      write(L); localStorage.setItem(KEY + '_old', '1');
    } catch (e) { /* old records stay where they are */ }
  }

  /* ---------- Lichess: fetch finished games ---------- */
  let note = '', busy = false, making = false;
  async function fetchLichess(name) {
    if (busy) return; busy = true; note = 'Getting your games from Lichess…'; redraw();
    try {
      let tok = ''; try { tok = (JSON.parse(localStorage.getItem('chesscourse.lichess')) || {}).tok || ''; } catch (e) { /* not connected */ }
      if (!/^[\w-]{2,30}$/.test(name)) throw new Error('Type your Lichess username first.');
      const r = await fetch(`https://lichess.org/api/games/user/${encodeURIComponent(name)}?max=200&moves=true&clocks=false&evals=false`, { headers: { Accept: 'application/x-ndjson' } });
      if (!r.ok) throw new Error(r.status === 404 ? 'Lichess has no player with that name.' : r.status === 429 ? 'Lichess is busy. Try again in a minute.' : 'Lichess did not answer (' + r.status + ').');
      let n = 0;
      const L = list();
      for (const line of (await r.text()).split('\n')) {
        if (!line.trim()) continue; const g = JSON.parse(line);
        if (g.variant !== 'standard' || g.status === 'started' || g.status === 'created' || g.initialFen) continue;   // finished standard games only
        const c = new Chess(), moves = [];
        for (const san of String(g.moves || '').split(' ')) { const m = san && c.move(san, { sloppy: true }); if (!m) break; moves.push(m.from + m.to + (m.promotion || '')); }
        if (moves.length < 2 || L.some(x => x.id === 'li_' + g.id)) continue;
        const who = p => (p.user ? p.user.name : p.aiLevel ? 'Lichess computer ' + p.aiLevel : 'Anonymous') + (p.rating ? ` (${p.rating})` : '');
        const mine = ['white', 'black'].find(s => g.players[s].user && g.players[s].user.name.toLowerCase() === name.toLowerCase());
        L.push({ id: 'li_' + g.id, t: g.createdAt, src: 'lichess', white: who(g.players.white), black: who(g.players.black), result: g.winner ? (g.winner === 'white' ? '1-0' : '0-1') : '1/2-1/2', why: g.status, me: mine ? mine[0] : null, moves });
        n++;
      }
      write(L); localStorage.setItem('lichess_name', name);
      note = n ? `${n} new game${n > 1 ? 's' : ''} saved.` : 'No new games.';
    } catch (e) { note = e instanceof TypeError ? 'No internet, or Lichess could not be reached.' : e.message; }
    busy = false; redraw();
  }

  /* ---------- download the saved games as one PGN file ---------- */
  const inTab = () => list().filter(g => tabName === 'all' || g.src === tabName);
  function pgnOf(g) {
    const c = new Chess(g.startFen || START), out = [], two = n => String(n).padStart(2, '0');
    for (const u of g.moves) { const m = move(c, u); if (!m) break; const n = m.color === 'w' ? c.fen().split(' ')[5] : c.fen().split(' ')[5] - 1; if (m.color === 'w') out.push(n + '.'); else if (!out.length) out.push(n + '...'); out.push(m.san); }
    const d = new Date(g.t), dated = g.t > 864e5 && !isNaN(d), li = g.src === 'lichess', tags = [];
    const tag = (k, v) => tags.push(`[${k} "${String(v).replace(/\s+/g, ' ').replace(/[\\"]/g, '\\$&')}"]`);
    // a Lichess name is stored as "name (rating)": the rating gets its own tag
    const side = n => { const m = li && /^(.*) \((\d+)\)$/.exec(n || ''); return m ? [m[1], m[2]] : [n || '?', '']; };
    const [w, we] = side(g.white), [b, be] = side(g.black), res = g.result || '*';
    tag('Event', li ? 'Lichess game' : g.src === 'cvc' ? 'Computer v computer' : 'Game against the computer');
    tag('Site', li ? 'https://lichess.org/' + g.id.replace(/^li_/, '') : 'fhk chess trainer');
    tag('Date', dated ? `${d.getFullYear()}.${two(d.getMonth() + 1)}.${two(d.getDate())}` : '????.??.??');
    tag('Round', '-'); tag('White', w); tag('Black', b); tag('Result', res);
    if (we) tag('WhiteElo', we); if (be) tag('BlackElo', be); if (g.why) tag('Termination', g.why);
    if (g.startFen && g.startFen !== START) { tag('SetUp', '1'); tag('FEN', g.startFen); }
    const lines = ['']; out.concat(res).forEach(t => { const i = lines.length - 1; if (lines[i] && lines[i].length + t.length > 78) lines.push(t); else lines[i] += (lines[i] ? ' ' : '') + t; });
    return tags.join('\n') + '\n\n' + lines.join('\n') + '\n';
  }
  async function downloadPgn() {
    if (making) return; const L = inTab(), k = tabName; if (!L.length) return;
    making = true; redraw();
    try {
      const out = [];
      for (let i = 0; i < L.length; i++) { out.push(pgnOf(L[i])); if (i % 10 === 9) await new Promise(r => setTimeout(r)); }   // the screen stays alive with many games
      const d = new Date(), day = new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10), a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([out.join('\n')], { type: 'application/x-chess-pgn' }));
      a.download = `my-games-${k}-${day}.pgn`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    } finally { making = false; redraw(); }
  }

  /* ---------- the two sections on the Play page ---------- */
  let tabName = 'all', shown = 20;
  const redraw = () => { if (window.Play) Play.redraw(); };
  const day = t => { const d = new Date(t); return isNaN(d) ? '' : d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' }); };
  const short = n => String(n || '').replace(/ \(.*/, '');
  // one row per game; a tap opens it in Adam's analysis
  const row = g => `<a class="grow" href="#study/analyze/${encodeURIComponent(g.id)}"><b>${E(g.result === '*' ? '…' : g.result === '1/2-1/2' ? '½-½' : g.result)}</b><span>${E(short(g.white))} – ${E(short(g.black))}<small>${Math.ceil(g.moves.length / 2)} moves · ${day(g.t)}</small></span><em>🔍</em></a>`;
  function html() {
    const A = inTab();
    let name = ''; try { name = localStorage.getItem('lichess_name') || ''; } catch (e) { /* none */ }
    const get = tabName !== 'lichess' ? '' : `<div class="prow"><input data-gname aria-label="Lichess username" placeholder="Lichess username" value="${E(name)}" autocomplete="off"><button class="btn main" data-games="fetch" ${busy ? 'disabled' : ''}>⬇ Get games</button></div>${note ? `<p class="small">${E(note)}</p>` : ''}`;
    return `<div class="seg gtabs">${[['all', 'All'], ['engine', 'vs Comp'], ['cvc', 'Comp v Comp'], ['lichess', 'Lichess']].map(([k, t]) => `<button class="${tabName === k ? 'on' : ''}" data-games="tab" data-k="${k}">${t}</button>`).join('')}</div>
      ${get}${A.length ? `<div class="prow"><button class="btn ghost" data-games="pgn" ${making ? 'disabled' : ''}>${making ? 'Making the file…' : `⬇ Download ${A.length === 1 ? '1 game' : `all ${A.length} games`} (PGN)`}</button></div>` : ''}<section class="card glist">${A.length ? A.slice(0, shown).map(row).join('') : `<p class="muted small">${tabName === 'lichess' ? 'Type your Lichess username and press Get games.' : 'No games here yet. Every game you play is saved.'}</p>`}${A.length > shown ? `<button class="btn ghost wide" data-games="more">Show more (${A.length - shown})</button>` : ''}</section>`;
  }
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-games]'); if (!b) return;
    const a = b.dataset.games, k = b.dataset.k;
    if (a === 'tab') { tabName = k; shown = 20; }
    else if (a === 'more') shown += 30;
    else if (a === 'pgn') return void downloadPgn();
    else if (a === 'fetch') return void fetchLichess(document.querySelector('[data-gname]').value.trim());
    redraw();
  });
  /* ---------- my mistakes: positions from Adam's review come back the next day, then later and later ---------- */
  const MK = 'chesscourse.mistakes', GAP = [1, 3, 7, 14, 30];
  const KINDS = { mate: ['Missed mates', 'mateIn2'], loose: ['Pieces left loose', 'hangingPiece'], missed: ['Missed captures and attacks', 'fork'], threat: ['Missed threats', 'defensiveMove'], other: ['Other mistakes', 'middlegame'] };
  const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
  const mistakes = () => { try { return JSON.parse(localStorage.getItem(MK)) || []; } catch (e) { return []; } };
  const keep = L => { try { localStorage.setItem(MK, JSON.stringify(L.slice(-200))); } catch (e) { /* storage full */ } };
  const uci = m => m.from + m.to + (m.promotion || '');
  const move = (c, u) => c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
  function kindOf(c, played, best, step) {                 // c: the position before my move
    if (best.san.includes('#')) return 'mate';
    const t = new Chess(c.fen()), m = move(t, played);
    if (m && t.moves().some(x => x.includes('#'))) return 'threat';
    if (m && t.moves({ verbose: true }).some(r => r.to === m.to && r.captured && (() => { const u = new Chess(t.fen()); u.move(r); return !u.moves({ verbose: true }).some(x => x.to === m.to); })())) return 'loose';
    if (best.captured || best.san.includes('+')) return 'missed';
    return step === 1 ? 'threat' : 'other';
  }
  function addMistakes(moves, moments, startFen) {
    const L = mistakes();
    (moments || []).forEach(x => {
      if (x.lost < 150 || x.ply < 1) return;
      const c = new Chess(startFen || START);
      for (let i = 0; i < x.ply - 1; i++) move(c, moves[i]);
      const fen = c.fen(), opp = moves[x.ply - 1]; move(c, opp);
      const best = c.moves({ verbose: true }).find(m => m.san === x.best);
      if (!best || uci(best) === moves[x.ply]) return;
      const id = c.fen().split(' ').slice(0, 4).join(' ');
      if (!L.some(m => m.id === id)) L.push({ id, fen, opp, best: uci(best), kind: kindOf(c, moves[x.ply], best, x.step), box: 0, due: today() + 1 });
    });
    keep(L);
  }
  function gradeMistake(id, ok) {
    const L = mistakes(), i = L.findIndex(m => m.id === id); if (i < 0) return;
    const m = L[i]; m.box = ok ? m.box + 1 : 0;
    if (m.box >= GAP.length) L.splice(i, 1); else m.due = today() + GAP[m.box];
    keep(L);
  }
  const dueMistakes = () => mistakes().filter(m => m.due <= today());
  function commonMistake() {
    const n = {}; mistakes().forEach(m => { n[m.kind] = (n[m.kind] || 0) + 1; });
    const k = Object.keys(n).sort((a, b) => n[b] - n[a])[0];
    return k ? { title: KINDS[k][0], theme: KINDS[k][1], n: n[k] } : null;
  }

  window.Games = { START, list, save, pull: name => fetchLichess(name).then(() => note), importOld, html, addMistakes, gradeMistake, dueMistakes, mistakes, commonMistake };
})();
