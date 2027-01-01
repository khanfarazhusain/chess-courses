/* Study & Analyze: GM games by opening or player, a board with Previous/Next, live analysis and revision.
   Games: study/data (built by tools/study/build_games.py). Analysis: Stockfish in the app plus Adam's
   pattern names (engines/adam/adam-core.js, adam-motifs.js). Nothing is analysed until a game is opened.
   Routes: study, study/openings, study/opening/<i>, study/players, study/player/<i>, study/game/<i>, study/revise,
   study/recent (new games of big tournaments, study/recent.js; their id in study/game/<id> starts with r) */
(() => {
  const CARDS = 'chesscourse.study.cards.v1', DAYS = [1, 3, 7, 16, 35], PAGE = 50;
  const h = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const RES = ['1-0', '½-½', '0-1'];
  let main = null, route = [], meta = null, loading = null, lessons = [];
  const F = { res: -1, color: -1, variation: -1, shown: PAGE, q: '' };
  const chunks = {}, evals = new Map(), asked = new Map();
  let G = null;                                   // the open game: {i, moves, fens, ply, flip, line, lineAt, info}
  let quiz = null;

  const counts = (list) => list.reduce((m, k) => m.set(k, (m.get(k) || 0) + 1), new Map());
  const on = () => /^study(\/|$)/.test(location.hash.replace(/^#\/?/, ''));
  const redraw = () => { if (on()) view(main, route); };

  function load() {
    return loading || (loading = Promise.all([
      fetch('study/data/meta.json').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }),
      fetch('course/index.json').then(r => r.json()).catch(() => ({ parts: [] })),
    ]).then(([m, c]) => { meta = m; lessons = c.parts.flatMap(p => p.lessons); redraw(); })
      .catch(() => { loading = null; main.innerHTML = `<p class="muted">The game library could not be loaded. ${Net.text}</p><button class="btn main" type="button" data-netretry>Try again</button>`; }));
  }

  // one game's header, from the library (a number) or from the recent games (r...)
  function head(i) {
    if (/^r/.test(i)) {
      const x = window.Recent && Recent.get(i); if (!x) return null;
      const [opening, ...v] = (x.op || 'Unknown opening').split(': ');
      return { white: x.w, black: x.b, res: x.res, year: x.d.slice(0, 4), date: x.d, eco: x.eco, opening, variation: v.join(': '), back: ['study/recent', 'Recent games'] };
    }
    const g = meta.games[i]; if (!g) return null;
    return { white: meta.players[g[2]], black: meta.players[g[3]], res: g[4], year: g[5] || '', date: g[5] || '', eco: g[6], opening: meta.openings[g[0]], variation: meta.variations[g[1]], back: ['study/opening/' + g[0], meta.openings[g[0]]] };
  }

  /* ---------- lists ---------- */
  const back = (to, label) => `<button class="stback" data-go="${to}">‹ ${label}</button>`;
  const chips = (name, opts) => `<div class="stchips">${opts.map(([v, t]) => `<button class="${F[name] === v ? 'on' : ''}" data-f="${name}" data-v="${v}">${t}</button>`).join('')}</div>`;
  const gameRow = i => { const g = meta.games[i];
    return `<button class="strow" data-go="study/game/${i}"><span><b>${h(meta.players[g[2]])}</b> – <b>${h(meta.players[g[3]])}</b><small>${h(meta.openings[g[0]])}${meta.variations[g[1]] ? ': ' + h(meta.variations[g[1]]) : ''} · ${g[5] || '?'}</small></span><em>${RES[g[4]]}</em></button>`; };
  const listOf = ids => `<div class="stlist">${ids.slice(0, F.shown).map(gameRow).join('') || '<p class="muted">No games with these filters.</p>'}</div>` +
    (ids.length > F.shown ? '<button class="stbtn" data-more>Show more</button>' : '');

  function vHome() {
    const due = dueCards().length;
    return `<div class="stack"><h2>Study &amp; Analyze</h2>
      <button class="strow big" data-go="study/analyze"><span><b>🔍 Analyze with a coach</b><small>Adam or FHK: a game, a PGN or a position</small></span><em>›</em></button>
      <button class="strow big" data-go="study/board"><span><b>♟ Free board</b><small>Play both sides, with Adam or FHK as coach</small></span><em>›</em></button>
      ${window.Recent ? `<button class="strow big" data-go="study/recent"><span><b>🆕 Recent big tournaments</b><small>${Recent.summary()}</small></span><em>›</em></button>` : ''}
      ${window.GameLab ? GameLab.row() : ''}
      <button class="strow big" data-go="study/openings"><span><b>Opening based games</b><small>${meta.games.length.toLocaleString()} grandmaster games by opening</small></span><em>›</em></button>
      <button class="strow big" data-go="study/players"><span><b>Grandmasters</b><small>Pick a player, see their games</small></span><em>›</em></button>
      <button class="strow big" data-go="study/revise"><span><b>Revision</b><small>${due} position${due === 1 ? '' : 's'} due · ${cards().length} saved</small></span><em>›</em></button></div>`;
  }
  /* Game Lab: choose a grandmaster game, its lab opens at once */
  const labRow = i => { const x = head(i); return x ? `<button class="strow" data-go="study/lab/${i}"><span><b>${h(x.white)}</b> – <b>${h(x.black)}</b><small>${h(x.opening)}${x.variation ? ': ' + h(x.variation) : ''} · ${x.year || '?'}</small></span><em>${RES[x.res] || ''}</em></button>` : ''; };
  function labRows() {
    const q = (F.lab || '').toLowerCase().split(/[\s,]+/).filter(Boolean); if (!q.length) return '<p class="muted">Write a name, an opening or a year. For example: Carlsen Sicilian 2013.</p>';
    const pl = meta.players.map(x => x.toLowerCase()), op = meta.openings.map(x => x.toLowerCase()), va = meta.variations.map(x => String(x || '').toLowerCase()), ids = [];
    meta.games.forEach((g, i) => { const t = `${pl[g[2]]} ${pl[g[3]]} ${op[g[0]]} ${va[g[1]]} ${g[5] || ''}`; if (q.every(w => t.includes(w))) ids.push(i); }); ids.sort((a, b) => meta.games[b][5] - meta.games[a][5]);
    return `<small class="muted">${ids.length.toLocaleString()} games</small><div class="stlist">${ids.slice(0, F.shown).map(labRow).join('') || '<p class="muted">No game fits. Try fewer words.</p>'}</div>${ids.length > F.shown ? '<button class="stbtn" data-more>Show more</button>' : ''}`;
  }
  function vLab() {
    let was = null; try { was = localStorage.getItem('chess.gamelab.last'); } catch (e) { /* first visit */ } const go1 = was && labRow(was), any = Math.floor(Math.random() * meta.games.length);
    return `<div class="stack">${back('study', 'Study')}<h2 class="sh-gone">Game Lab</h2><section class="card labpick"><p>Sit in the grandmaster's chair. On every move the same six steps: Guard, Strike with Burger and CCT, Read, Aim, Improve, Move.</p>
      ${go1 ? `<h3>Go on with your last game</h3>${go1}` : ''}<h3>Find a game</h3><input class="stsel" data-labq type="search" placeholder="Player, opening or year" aria-label="Find a game" value="${h(F.lab || '')}"><div id="stlab">${labRows()}</div></section>
      <section class="card labpick"><h3>Or choose another way</h3><button class="strow" data-go="study/lab/${any}"><span><b>🎲 A random game</b><small>${meta.games.length.toLocaleString()} grandmaster games</small></span><em>›</em></button>
      ${window.Recent ? '<button class="strow" data-go="study/recent"><span><b>🆕 Recent big tournaments</b><small>Open a game, then tap Game Lab</small></span><em>›</em></button>' : ''}
      <button class="strow" data-go="study/openings"><span><b>By opening</b><small>Open a game, then tap Game Lab</small></span><em>›</em></button><button class="strow" data-go="study/players"><span><b>By grandmaster</b><small>Open a game, then tap Game Lab</small></span><em>›</em></button></section></div>`;
  }
  function vOpenings() {
    const c = counts(meta.games.map(g => g[0]));
    return `<div class="stack">${back('study', 'Study')}<h2>Openings</h2><div class="stlist">${[...c].sort((a, b) => b[1] - a[1])
      .map(([i, n]) => `<button class="strow" data-go="study/opening/${i}"><span><b>${h(meta.openings[i])}</b></span><em>${n}</em></button>`).join('')}</div></div>`;
  }
  function vOpening(o) {
    const all = [], vars = new Map();
    meta.games.forEach((g, i) => { if (g[0] === o) { all.push(i); vars.set(g[1], (vars.get(g[1]) || 0) + 1); } });
    const ids = all.filter(i => (F.res < 0 || meta.games[i][4] === F.res) && (F.variation < 0 || meta.games[i][1] === F.variation))
      .sort((a, b) => meta.games[b][5] - meta.games[a][5]);
    return `<div class="stack">${back('study/openings', 'Openings')}<h2>${h(meta.openings[o] || '')}</h2>
      <select class="stsel" data-var aria-label="Variation"><option value="-1">All variations (${all.length})</option>${[...vars].sort((a, b) => b[1] - a[1])
        .map(([v, n]) => `<option value="${v}" ${F.variation === v ? 'selected' : ''}>${h(meta.variations[v] || 'Main line')} (${n})</option>`).join('')}</select>
      ${chips('res', [[-1, 'All'], [0, 'White won'], [2, 'Black won'], [1, 'Draw']])}<small class="muted">${ids.length} games</small>${listOf(ids)}</div>`;
  }
  function playerRows() {
    const c = counts(meta.games.flatMap(g => [g[2], g[3]])), q = F.q.trim().toLowerCase();
    const rows = [...c].filter(([i, n]) => q ? meta.players[i].toLowerCase().includes(q) : n >= 30).sort((a, b) => b[1] - a[1]);
    return rows.map(([i, n]) => `<button class="strow" data-go="study/player/${i}"><span><b>${h(meta.players[i])}</b></span><em>${n}</em></button>`).join('') || '<p class="muted">No player found.</p>';
  }
  const vPlayers = () => `<div class="stack">${back('study', 'Study')}<h2>Grandmasters</h2><input class="stsel" data-q type="search" placeholder="Search a name" value="${h(F.q)}" aria-label="Search a player"><div class="stlist" id="stplayers">${playerRows()}</div></div>`;
  function vPlayer(p) {
    const ids = [];
    meta.games.forEach((g, i) => {
      const white = g[2] === p, black = g[3] === p;
      if (!white && !black) return;
      if (F.color === 0 && !white || F.color === 1 && !black) return;
      const won = white ? g[4] === 0 : g[4] === 2;
      if (F.res === 0 && !won || F.res === 1 && g[4] !== 1 || F.res === 2 && (won || g[4] === 1)) return;
      ids.push(i);
    });
    ids.sort((a, b) => meta.games[b][5] - meta.games[a][5]);
    return `<div class="stack">${back('study/players', 'Grandmasters')}<h2>${h(meta.players[p] || '')}</h2>
      ${chips('color', [[-1, 'Both colours'], [0, 'As White'], [1, 'As Black']])}${chips('res', [[-1, 'All'], [0, 'Won'], [1, 'Draw'], [2, 'Lost']])}
      <small class="muted">${ids.length} games</small>${listOf(ids)}</div>`;
  }

  /* ---------- one game ---------- */
  async function openGame(i) {
    const x = /^r/.test(i) && Recent.get(i);
    if (!x && /^r/.test(i)) throw new Error('This game is no longer kept');
    const n = Math.floor(i / meta.chunk);
    if (!x && !chunks[n]) chunks[n] = fetch(`study/data/moves/${String(n).padStart(2, '0')}.json`).then(r => r.json()).catch(e => { delete chunks[n]; throw e; });
    const row = x ? [x.t + (x.r ? ', ' + x.r : ''), x.we, x.be, x.m] : (await chunks[n])[i - n * meta.chunk];
    const c = new Chess(), fens = [c.fen()], moves = [];
    for (const san of row[3].split(' ')) { const m = c.move(san, { sloppy: true }); if (!m) break; moves.push(m); fens.push(c.fen()); }
    return { i, event: row[0], elo: [row[1], row[2]], moves, fens, ply: 0, flip: false, line: null, lineAt: 0 };
  }

  const uciOf = m => m.from + m.to + (m.promotion || '');
  const posKey = fen => fen.split(' ').slice(0, 4).join(' ');

  function engine(fen) {                          // one search per position, however often it is asked for
    const k = posKey(fen);
    if (evals.has(k)) return Promise.resolve(evals.get(k));
    if (!asked.has(k)) asked.set(k, search(fen, k).finally(() => asked.delete(k)));
    return asked.get(k);
  }
  async function search(fen, k) {
    const c = new Chess(fen);
    let r;
    if (c.game_over()) r = { bestmove: null, score: c.in_checkmate() ? { mate: 0 } : { cp: 0 }, pv: [] };
    else {
      if (!(await Engines.isCached('stockfish'))) await Engines.download('stockfish', () => {});   // the app's own files
      r = await Engines.bestMove('stockfish', fen, { movetime: 700 });
    }
    evals.set(k, r);
    if (G && window.EvalStrip && posKey(shownFen()) === k) EvalStrip.put(G.i, whiteCp(fen, r));   // the strip need not wait for the verdict
    return r;
  }
  // centipawns for the side to move; a forced mate counts as a very large number
  const cp = s => !s ? 0 : s.mate != null ? (s.mate > 0 ? 10000 - s.mate : -10000 - s.mate) : s.cp;

  /* the winning strip above the board, with Stockfish's value of the position that is shown (also inside a line) */
  const shownFen = () => (!G.line ? G.fens[G.ply] : G.lineAt ? G.line.steps[G.lineAt - 1].fen : G.line.fen);
  const whiteCp = (fen, r) => (r.score && r.score.mate === 0 ? -1e6 : cp(r.score)) * (fen.split(' ')[1] === 'w' ? 1 : -1);
  function strip() {
    if (!window.EvalStrip || !EvalStrip.on || G.info && G.info.error) return '';
    const fen = shownFen(), r = evals.get(posKey(fen));
    if (!r && G.line) engine(fen).catch(() => {});   // a position of the game itself is searched by analyse()
    return EvalStrip.bar(G.i, r ? whiteCp(fen, r) : null);
  }

  /* ---------- reading the position: Adam's names, pawns, plans ---------- */
  function arr(fen) {
    const a = new Array(64).fill(null);
    new Chess(fen).board().forEach((row, r) => row.forEach((p, f) => { if (p) a[(7 - r) * 8 + f] = { t: p.type, c: p.color }; }));
    return a;
  }
  function tacticsOf(before, after, m) {
    if (!window.AdamMotifs || !window.AdamCore) return [];
    try {
      const b = arr(after), me = m.color, mv = { f: AdamCore.sqIdx(m.from), t: AdamCore.sqIdx(m.to), promo: m.promotion };
      const out = AdamMotifs.tactics(arr(before), b, mv, me);
      if (new Chess(after).in_checkmate()) { const mp = AdamMotifs.matePattern(b, me); if (mp) out.unshift(mp); }
      // Adam also reports old, harmless pins of a pawn (e.g. Bb6 'pinning' f2): not a tactic worth naming
      return out.filter(x => !(x.id === 'pin' && /pins (his|the) pawn/.test(x.why))).sort((x, y) => (y.weight || 20) - (x.weight || 20)).slice(0, 3);
    } catch (e) { return []; }
  }
  const PLANS = {
    maroczy: ['Keep the grip on d5, develop behind the pawns and play on the side where you have space.', 'Exchange a pair of minor pieces and prepare ...b5 or ...f5 to break the bind.'],
    sicilian: ['Use the space and the d-file: attack on the kingside before the c-file counts.', 'Play on the half-open c-file and the queenside; the central pawns are a long-term asset.'],
    stonewall: ['Put a knight on e5 and attack the king.', 'Use the e4 square and break with ...c5.'],
    benoni: ['Break with e5 or f4 and use the space in the centre.', 'Break with ...b5 or ...f5 and use the long diagonal and the e-file.'],
    'caro-slav': ['Develop quickly and use the extra space before Black frees the game.', 'Break with ...c5 or ...e5, and get the light-squared bishop out first.'],
    french: ['Keep the d4–e5 chain and play on the kingside.', 'Attack the base of the chain with ...c5 and its head with ...f6.'],
    alekhine: ['Support the advanced centre and use the space.', 'Attack the centre with ...d6 and ...c5.'],
  };
  function pawns(fen) {
    const a = arr(fen), files = c => Array.from({ length: 8 }, (_, f) => a.reduce((n, p, s) => n.concat(p && p.t === 'p' && p.c === c && s % 8 === f ? [s >> 3] : []), []));
    const w = files('w'), b = files('b'), L = 'abcdefgh', out = [];
    for (const [who, own, opp, dir] of [['White', w, b, 1], ['Black', b, w, -1]]) {
      const iso = [], dbl = [], passed = [];
      own.forEach((ranks, f) => {
        if (!ranks.length) return;
        if (ranks.length > 1) dbl.push(L[f]);
        if (!(own[f - 1] || []).length && !(own[f + 1] || []).length) iso.push(L[f]);
        ranks.forEach(r => { if (![f - 1, f, f + 1].some(x => (opp[x] || []).some(y => (y - r) * dir > 0))) passed.push(L[f] + (r + 1)); });
      });
      if (iso.length) out.push(`${who}: isolated pawn on the ${iso.join(', ')}-file`);
      if (dbl.length) out.push(`${who}: doubled pawns on the ${dbl.join(', ')}-file`);
      if (passed.length) out.push(`${who}: passed pawn ${passed.join(', ')}`);
    }
    const open = [...L].filter((_, f) => !w[f].length && !b[f].length);
    if (open.length && open.length < 8) out.push(`Open file${open.length > 1 ? 's' : ''}: ${open.join(', ')}`);
    return out;
  }
  function position(fen, ply) {
    const a = arr(fen), pieces = a.filter(p => p && p.t !== 'p' && p.t !== 'k').length;
    const structures = window.AdamMotifs ? AdamMotifs.structures(a) : [];
    const centre = window.AdamMotifs ? AdamMotifs.centreType(a) : null;
    const known = structures.find(s => PLANS[s.id]);
    let white, black;
    if (known) { const [own, other] = PLANS[known.id]; [white, black] = known.W === 'w' ? [own, other] : [other, own]; }
    else if (pieces <= 4) white = black = 'Endgame: bring the king to the centre, push passed pawns and put rooks behind them.';
    else if (ply <= 16) white = black = 'Opening: develop knights and bishops, make the king safe and fight for the centre.';
    else {
      const tip = !centre ? 'Improve your worst piece.' : centre.type === 'closed' ? 'Play on the wing where your pawn chain points and prepare a pawn break there.'
        : centre.type === 'open' ? 'Put rooks on the open files and keep the king safe: piece activity decides.' : 'Improve your worst piece and prepare the right pawn break before changing the centre.';
      white = black = tip;
    }
    return { structures, centre, white, black, pawns: pawns(fen) };
  }
  const lessonFor = words => lessons.find(l => l.title.toLowerCase().includes(words.toLowerCase()));
  const lessonBtn = words => { const l = lessonFor(words); return l ? `<button class="stlesson" data-go="learn/${l.id}">Lesson: ${h(l.title)}</button>` : ''; };

  /* ---------- the move's verdict ---------- */
  async function analyse(game, ply) {
    const out = { ply };
    const after = await engine(game.fens[ply]);
    out.after = after;
    if (ply) {
      const m = game.moves[ply - 1], before = await engine(game.fens[ply - 1]);
      out.m = m; out.before = before;
      out.loss = before.bestmove === uciOf(m) ? 0 : Math.max(0, cp(before.score) + cp(after.score));
      out.tactics = out.loss <= 60 ? tacticsOf(game.fens[ply - 1], game.fens[ply], m) : [];
      // a good tactical or capturing move after the opening is worth remembering
      if (before.bestmove === uciOf(m) && ply > 10 && (out.tactics.length || /[+x]/.test(m.san))) saveCard(game, ply);
    }
    return out;
  }
  function evalText(game, ply, r) {
    const stm = game.fens[ply].split(' ')[1], s = r.score || { cp: 0 }, sign = stm === 'w' ? 1 : -1;
    if (s.mate != null) return s.mate === 0 ? 'Checkmate' : `Mate in ${Math.abs(s.mate)} for ${s.mate * sign > 0 ? 'White' : 'Black'}`;
    const v = s.cp * sign / 100;
    return (Math.abs(v) < 0.3 ? 'Equal' : `${v > 0 ? 'White' : 'Black'} is ${Math.abs(v) < 1 ? 'slightly better' : Math.abs(v) < 2.5 ? 'clearly better' : 'winning'}`) + ` (${v > 0 ? '+' : ''}${v.toFixed(1)})`;
  }
  function sanLine(fen, pv) {
    const c = new Chess(fen), out = [];
    for (const u of pv || []) { const m = c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); if (!m) break; out.push({ m, fen: c.fen() }); if (out.length === 6) break; }
    return out;
  }
  function infoHTML() {
    const i = G.info, ply = G.ply, p = position(G.fens[ply], ply);
    let verdict = '<p class="muted">Analysing…</p>';
    if (i && i.error) verdict = '<p class="muted">The engine could not run on this device.</p>';
    else if (i && i.ply === ply) {
      let t = `<p class="steval">${evalText(G, ply, i.after)}</p>`;
      if (i.m) {
        const who = i.m.color === 'w' ? 'White' : 'Black';
        const tag = i.loss <= 10 ? ['best', 'Best move'] : i.loss <= 50 ? ['good', 'Good move'] : i.loss <= 120 ? ['soft', 'Inaccuracy'] : i.loss <= 300 ? ['bad', 'Mistake'] : ['bad', 'Serious mistake'];
        t += `<p><span class="sttag ${tag[0]}">${tag[1]}</span> ${who} played <b>${h(i.m.san)}</b>.`;
        const best = i.loss > 50 && i.before.bestmove ? sanLine(G.fens[ply - 1], [i.before.bestmove])[0] : null;
        if (best) t += ` The engine prefers <b>${h(best.m.san)}</b>.`;
        t += '</p>';
        t += (i.tactics || []).map(x => `<p><b>${h(x.name[0].toUpperCase() + x.name.slice(1))}</b> (${who}'s idea): ${h(x.why)}. ${lessonBtn(x.name)}</p>`).join('');
        t += '<div class="stchips">' + (best ? '<button data-line="better">Show the better line</button>' : '') + (i.after.pv && i.after.pv.length ? '<button data-line="next">Show the best continuation</button>' : '') + '</div>';
      }
      verdict = t;
    }
    const g = head(G.i);
    return `<section class="stcard">${verdict}</section>
      <section class="stcard"><h3>Plans</h3><p><b>White:</b> ${p.white}</p><p><b>Black:</b> ${p.black}</p><small class="muted">General advice from the pawn structure and the stage of the game, not the players' own words.</small></section>
      <section class="stcard"><h3>Pawn structure</h3>${p.structures.map(s => `<p><b>${h(s.name)}</b>: ${h(s.why)}. ${lessonBtn(s.name.split(' ')[0])}</p>`).join('')}
        ${p.centre ? `<p><b>Centre ${p.centre.type}:</b> ${h(p.centre.why)}.</p>` : ''}${p.pawns.map(x => `<p>${h(x)}</p>`).join('')}</section>
      <section class="stcard"><h3>Opening</h3><p>${h(g.opening)}${g.variation ? ': ' + h(g.variation) : ''} (${h(g.eco)})</p>${lessonBtn(g.opening.replace(/ (Game|Defense|Opening)$/, ''))}</section>`;
  }
  function boardPart() {
    if (G.line) {
      const step = G.line.steps[G.lineAt - 1], fen = step ? step.fen : G.line.fen;
      return '<div class="sttop">' + boardHTML(fen, { above: strip(), flip: G.flip, noswitch: true, from: step && step.m.from, to: step && step.m.to, label: step ? `${G.line.title}: ${step.m.san}` : G.line.title }) +
        `<div class="stnav"><button data-lstep="-1" ${G.lineAt ? '' : 'disabled'}>◀</button><button data-lstep="1" ${G.lineAt < G.line.steps.length ? '' : 'disabled'}>Next in line ▶</button><button data-lclose>Back to game</button></div></div>
         <p class="stline">${G.line.steps.map((s, k) => `<b class="${k === G.lineAt - 1 ? 'on' : ''}">${h(s.m.san)}</b>`).join(' ')}</p>`;
    }
    const m = G.moves[G.ply - 1];
    return '<div class="sttop">' + boardHTML(G.fens[G.ply], { above: strip(), flip: G.flip, noswitch: true, from: m && m.from, to: m && m.to }) +
      `<div class="stnav"><button data-ply="0" aria-label="First move">⏮</button><button data-ply="${G.ply - 1}" ${G.ply ? '' : 'disabled'}>◀ Previous</button><button data-ply="${G.ply + 1}" ${G.ply < G.moves.length ? '' : 'disabled'}>Next ▶</button><button data-ply="${G.moves.length}" aria-label="Last move">⏭</button><button data-flip aria-label="Flip the board">⇅</button></div></div>
       <div class="stchips"><button data-adam>🔍 Analyze with a coach</button><button data-addpz>➕ Add to puzzles</button></div>
       <div class="stmoves">${G.moves.map((x, k) => `${k % 2 ? '' : `<i>${k / 2 + 1}.</i>`}<button data-ply="${k + 1}" class="${G.ply === k + 1 ? 'on' : ''}">${h(x.san)}</button>`).join('')}</div>`;
  }
  function vGame(i) {
    if (!G || G.i !== i) {
      if (!head(i)) return `<div class="stack">${back('study', 'Study')}<p class="muted">Game not found.</p></div>`;
      openGame(i).then(game => { if (route[0] === 'game' && route[1] === String(i)) { G = game; step(0); } })
        .catch(() => { if (on()) main.innerHTML = back('study', 'Study') + '<p class="muted">This game could not be loaded.</p>'; });
      return '<p class="muted">Opening the game…</p>';
    }
    const g = head(i) || head(0);
    return `<div class="stack">${back(...g.back)}
      <div><b>${h(g.white)}</b> ${G.elo[0] ? `<small class="muted">${h(G.elo[0])}</small>` : ''} – <b>${h(g.black)}</b> ${G.elo[1] ? `<small class="muted">${h(G.elo[1])}</small>` : ''} · <b>${RES[g.res]}</b><br><small class="muted">${h(G.event)} ${h(g.date)}</small></div>
      ${window.GameLab && GameLab.has(i) ? `<button class="stbtn" data-go="study/lab/${i}">🧪 Game Lab: every move explained</button>` : ''}
      <div id="stboard">${boardPart()}</div><div id="stinfo" class="stack">${infoHTML()}</div></div>`;
  }
  // redraw the board and notes in place (keeps the page from jumping)
  function paint() {
    const b = document.getElementById('stboard'), n = document.getElementById('stinfo');
    if (!b || !n) { redraw(); return; }
    b.innerHTML = boardPart(); n.innerHTML = infoHTML();
    const cur = b.querySelector('.stmoves .on'); if (cur) cur.parentNode.scrollTop = cur.offsetTop - cur.parentNode.offsetTop - 30;
  }
  let timer = 0;
  function step(ply) {
    G.ply = Math.max(0, Math.min(G.moves.length, ply)); G.line = null; G.info = null;
    redraw(); paint();
    clearTimeout(timer);
    const game = G, at = G.ply;
    timer = setTimeout(() => analyse(game, at)
      .then(info => { if (G === game && G.ply === at) { G.info = info; if (!G.line) paint(); } })
      .catch(() => { if (G === game && G.ply === at) { G.info = { error: true }; paint(); } }), 250);
  }
  function showLine(kind) {
    const i = G.info, from = kind === 'better' ? G.ply - 1 : G.ply, r = kind === 'better' ? i.before : i.after;
    const steps = sanLine(G.fens[from], r.pv && r.pv.length ? r.pv : [r.bestmove]);
    if (steps.length) { G.line = { fen: G.fens[from], steps, title: kind === 'better' ? 'Better line' : 'Best continuation' }; G.lineAt = 1; paint(); }
  }

  /* ---------- revision (spaced repetition) ---------- */
  function cards() { try { return JSON.parse(localStorage.getItem(CARDS)) || []; } catch (e) { return []; } }
  const keep = list => { try { localStorage.setItem(CARDS, JSON.stringify(list)); } catch (e) { /* storage full */ } };
  const dueCards = () => cards().filter(c => c.due <= Date.now());
  function saveCard(game, ply) {
    const list = cards(), fen = game.fens[ply - 1], m = game.moves[ply - 1];
    if (list.some(c => posKey(c.fen) === posKey(fen))) return;
    const g = head(game.i); if (!g) return;
    list.push({ fen, uci: uciOf(m), san: m.san, game: game.i, label: `${g.white} – ${g.black}, ${g.year}`, box: 0, due: Date.now() });
    keep(list.slice(-2000));
  }
  function grade(ok) {
    const list = cards(), c = list.find(x => x.fen === quiz.card.fen);
    if (!c) return;
    c.box = ok ? Math.min(c.box + 1, DAYS.length) : 0;
    c.due = Date.now() + 864e5 * (ok ? DAYS[c.box - 1] : 1);
    keep(list);
  }
  function vRevise() {
    if (!quiz) { const card = dueCards()[0]; if (card) quiz = { card, sel: null, done: null }; }
    if (!quiz) return `<div class="stack">${back('study', 'Study')}<h2>Revision</h2><p class="muted">${cards().length ? 'Nothing is due now. Come back tomorrow, or open more games.' : 'No positions yet. Open a game and step through it: its key moves are saved here.'}</p></div>`;
    const c = quiz.card, black = c.fen.split(' ')[1] === 'b', d = quiz.done;
    const board = d === null ? boardHTML(c.fen, { flip: black, noswitch: true, tap: true, sel: quiz.sel })
      : boardHTML(new Chess(c.fen).fen(), { flip: black, noswitch: true, play: c.uci, from: c.uci.slice(0, 2), to: c.uci.slice(2, 4), label: c.san });
    return `<div class="stack">${back('study', 'Study')}<h2>What would you play?</h2><small class="muted">${h(c.label)} · ${dueCards().length} due</small><div>${board}</div>
      ${d === null ? '<button class="stbtn" data-show>Show the answer</button>' : `<p><span class="sttag ${d ? 'best' : 'bad'}">${d ? 'Correct' : 'Not this time'}</span> The move was <b>${h(c.san)}</b>.</p>
        <div class="stchips"><button data-nextcard>Next position</button><button data-go="study/game/${c.game}">Open the game</button></div>`}</div>`;
  }

  /* ---------- view and events ---------- */
  function view(el, r) {
    main = el;
    if (r[0] === 'analyze') { route = r.slice(); return Analyze.view(el, r.slice(1)); }
    if (r[0] === 'lab') { route = r.slice(); return GameLab.view(el, r.slice(1)); }
    if (r[0] === 'board') { route = r.slice(); return FreeBoard.view(el); }
    if (r.join('/') !== route.join('/')) { F.shown = PAGE; if (r[0] !== 'game') { F.res = -1; F.color = -1; F.variation = -1; } if (r[0] !== 'revise') quiz = null; if (G) G.line = null; }
    route = r.slice();
    if (!meta) { el.innerHTML = '<p class="muted">Loading the game library…</p>'; load(); return; }
    const [page, n] = r;
    if (window.Recent && (!page || page === 'recent')) Recent.refresh();
    el.innerHTML = page === 'games' ? vLab() : page === 'openings' ? vOpenings() : page === 'opening' ? vOpening(+n) : page === 'players' ? vPlayers()
      : page === 'player' ? vPlayer(+n) : page === 'game' ? vGame(/^r/.test(n) ? n : +n) : page === 'recent' && window.Recent ? `<div class="stack">${back('study', 'Study')}${Recent.html()}</div>` : page === 'revise' ? vRevise() : vHome();
  }
  function click(e) {
    if (route[0] === 'analyze') return Analyze.click(e);
    if (route[0] === 'lab') return GameLab.click(e);
    if (route[0] === 'board') { if (FreeBoard.click(e)) return true; const g = e.target.closest('[data-go]'); if (g) { go(g.dataset.go); return true; } return false; }
    const t = e.target.closest('button'); if (!t) return;
    const d = t.dataset;
    if (route[0] === 'recent' && window.Recent && Recent.click(d)) return;
    if (d.go) { if (route[0] === 'games') window.labFrom = d.go; go(d.go); }      /* Back in the lab leads to the page where the game was chosen */
    else if (d.f) { F[d.f] = +d.v; F.shown = PAGE; redraw(); }
    else if ('more' in d) { F.shown += PAGE; redraw(); }
    else if ('addpz' in d && G) {                        // the position on the board is saved in the Puzzle Lab
      const g = head(G.i), q = new URLSearchParams({ save: 1, fen: G.fens[G.ply], name: `${g.white} v ${g.black}, move ${Math.floor(G.ply / 2) + 1}` });
      window.open('puzzle-lab/#' + q, '_blank');
    }
    else if ('adam' in d && G) { const g = head(G.i); Analyze.open({ moves: G.moves.map(uciOf), white: g.white, black: g.black }); }
    else if (d.ply && G) step(+d.ply);
    else if ('flip' in d && G) { G.flip = !G.flip; if (window.Board) Board.skipAnim(); paint(); }
    else if (d.line && G) showLine(d.line);
    else if (d.lstep && G && G.line) { G.lineAt += +d.lstep; paint(); }
    else if ('lclose' in d && G) { G.line = null; paint(); }
    else if (route[0] === 'revise' && quiz) {
      if ('show' in d) { quiz.done = false; grade(false); redraw(); }
      else if ('nextcard' in d) { quiz = null; redraw(); }
      else if (d.sq && quiz.done === null) {
        if (Board.legalTargets(quiz.card.fen, quiz.sel).includes(d.sq) || quiz.sel && quiz.card.uci.startsWith(quiz.sel + d.sq)) { quiz.done = quiz.card.uci.startsWith(quiz.sel + d.sq); grade(quiz.done); }
        else { const p = new Chess(quiz.card.fen).get(d.sq); quiz.sel = p && p.color === quiz.card.fen.split(' ')[1] ? d.sq : null; }
        redraw();
      }
    }
  }
  document.addEventListener('input', e => {
    if (e.target.matches && e.target.matches('[data-q]')) { F.q = e.target.value; document.getElementById('stplayers').innerHTML = playerRows(); }
    if (e.target.matches && e.target.matches('[data-labq]')) { F.lab = e.target.value; F.shown = PAGE; document.getElementById('stlab').innerHTML = labRows(); }
  });
  document.addEventListener('change', e => { if (e.target.matches && e.target.matches('[data-var]')) { F.variation = +e.target.value; F.shown = PAGE; redraw(); } });
  document.addEventListener('keydown', e => {
    if (!on() || route[0] !== 'game' || !G || G.line || /INPUT|SELECT/.test(e.target.tagName)) return;
    if (e.key === 'ArrowRight') step(G.ply + 1); else if (e.key === 'ArrowLeft') step(G.ply - 1);
  });

  if (window.Recent) Recent.onChange(() => { if (on() && meta && (!route[0] || route[0] === 'recent')) redraw(); });
  if (window.GameLab) GameLab.onReady(() => { if (on() && meta && (!route[0] || route[0] === 'game' && G)) redraw(); });
  window.Study = { view, click, value: async fen => whiteCp(fen, await engine(fen)),
    game: async i => { if (!meta) meta = await fetch('study/data/meta.json').then(r => r.json()); const g = await openGame(i); return { ...head(i), sans: g.moves.map(m => m.san) }; } };
})();
