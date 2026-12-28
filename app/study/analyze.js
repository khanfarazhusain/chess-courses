/* Analyze a game with a coach: Adam 2.0, Adam 4.0, FHK or Horizon (route study/analyze/<game id | now | new>).
   Step through the moves, see Adam's move for every position (green arrow), how good the played move was, try your
   own moves on the board, and get a report of the whole game. */
(() => {
  const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', NOW = 'analyze_now';
  const h = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let main = null, G = null, key = '', token = 0, level = 3, msg = '';
  let ver = CoachPick.get();                                // which coach analyses
  const who = () => CoachPick.name(ver), F = () => CoachPick.deep(ver), lev = () => (F() ? 5 : level);   // FHK and Horizon always at their highest level
  const uciOf = m => m.from + m.to + (m.promotion || '');
  const mk = u => ({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
  const on = () => /^#?study\/analyze/.test(location.hash.replace(/^#\/?/, '#'));

  function make(g) {                                        // {moves (uci), white, black, startFen, me}
    const start = g.startFen || START, c = new Chess(start), fens = [c.fen()], moves = [], sans = [];
    for (const u of g.moves || []) { const m = c.move(mk(u)); if (!m) break; moves.push(uciOf(m)); sans.push(m.san); fens.push(c.fen()); }
    return { white: g.white || 'White', black: g.black || 'Black', start, moves, sans, fens, ply: 0, flip: g.me === 'b', sel: null,
      best: {}, verdict: {}, report: null, running: 0 };
  }
  function load(id) {
    let g = null;
    if (id === 'now') { try { g = JSON.parse(sessionStorage.getItem(NOW)); } catch (e) { g = null; } }
    else if (id && id !== 'new' && window.Games) g = Games.list().find(x => x.id === id);
    return make(g || { moves: [] });
  }
  function open(g) { try { sessionStorage.setItem(NOW, JSON.stringify(g)); } catch (e) { /* storage full */ } key = ''; go('study/analyze/now'); }

  /* text box: a FEN, a PGN or a list of moves */
  function paste(text) {
    const t = text.trim(); if (!t) return null;
    if (/^[1-8pnbrqkPNBRQK/]+\s+[wb]\s/.test(t)) { const v = new Chess().validate_fen(t); return v.valid ? { moves: [], startFen: t } : null; }
    const tag = n => (t.match(new RegExp('\\[' + n + ' "([^"]*)"\\]')) || [])[1];
    const start = tag('FEN') || START, c = new Chess(start), moves = [];
    const body = t.replace(/\[[^\]]*\]/g, ' ').replace(/\{[^}]*\}/g, ' ').replace(/\([^()]*\)/g, ' ').replace(/\d+\.(\.\.)?/g, ' ');
    for (const s of body.split(/\s+/)) {
      if (!s || /^(1-0|0-1|1\/2-1\/2|\*|\$\d+)$/.test(s)) continue;
      const m = c.move(s.replace(/[!?]+$/, ''), { sloppy: true }); if (!m) break; moves.push(uciOf(m));
    }
    return moves.length ? { moves, startFen: start, white: tag('White'), black: tag('Black') } : null;
  }

  /* ---------- Adam ---------- */
  const history = (g, p) => ({ moves: g.moves.slice(0, p), fens: g.fens.slice(0, p), startFen: g.start === START ? undefined : g.start });
  async function think(g, p) {
    if (g.best[p]) return g.best[p];
    const c = new Chess(g.fens[p]); if (c.game_over()) return (g.best[p] = { over: c.in_checkmate() ? 'Checkmate' : 'Draw' });
    return (g.best[p] = await Engines.bestMove(ver, g.fens[p], Object.assign({ lane: 'coach', level: lev(), method: 'engine', all: true, own: 'Analyze' }, history(g, p))));
  }
  async function judge(g, p, lane) {                              // the move that led to position p
    if (p < 1) return null;
    return g.verdict[p] || (g.verdict[p] = await Engines[ver].explain(g.fens[p - 1], g.moves[p - 1], Object.assign({ level: lev(), method: 'engine', lane }, history(g, p - 1))));
  }
  async function look() {
    const g = G, p = g.ply, my = ++token;
    try {
      if (F()) { Engines[ver].drop('Analyze'); await new Promise(f => setTimeout(f, 200)); if (my !== token || g !== G) return; }   // quick steps through the game: only the last position is calculated
      const j = judge(g, p, 'Analyze').then(() => { if (my === token && g === G) paint(); }); if (!F()) await j; if (my !== token || g !== G) return;   // FHK and Horizon do both at once
      await think(g, p); if (my !== token || g !== G) return; paint(); await j;
    } catch (e) { if (my === token && g === G) { msg = who() + ' could not analyse: ' + ((e && e.message) || e); paint(); } }
  }
  async function report() {
    const g = G, run = ++g.running;
    let next = 1, done = 0, stop = false;
    await Promise.all(Array.from({ length: F() ? Engines[ver].LANES : 1 }, async (_, lane) => {
      while (!stop && next <= g.moves.length) {
        const p = next++;
        try { await judge(g, p, lane); } catch (e) { stop = true; break; }
        if (g !== G || run !== g.running || !on()) { stop = true; return; }
        g.report = { done: ++done }; paint();
      }
    }));
    if (F()) Engines[ver].freeLanes();
    if (g !== G || run !== g.running || !on()) return;
    g.report = { done: g.moves.length, full: true }; paint();
  }

  /* ---------- page ---------- */
  const tag = t => !t || !t.ok ? null : t.lost >= 200 ? ['??', 'Blunder', 'bad'] : t.lost >= 100 ? ['?', 'Mistake', 'bad'] : t.lost >= 50 ? ['?!', 'Inaccuracy', 'soft'] : ['', 'Good move', 'best'];
  const num = p => { const f = G.start.split(' '), k = p - 1 + (f[1] === 'b' ? 1 : 0); return `${+f[5] + Math.floor(k / 2)}${k % 2 ? '…' : '.'}`; };
  function verdictHTML() {
    const g = G, p = g.ply, v = g.verdict[p], b = g.best[p];
    let out = '';
    if (p) {
      const t = tag(v);
      out += `<p class="anv"><b>${num(p)} ${h(g.sans[p - 1])}</b> ${!v ? '<span class="muted">checking…</span>' : t ? `<span class="sttag ${t[2]}">${t[1]}</span>` : ''}${t && v.lost >= 50 ? ` <span class="muted">−${(Math.min(v.lost, 2000) / 100).toFixed(1)} · ${who()}: <b>${h(v.adam.san)}</b></span>` : ''}</p>`;
    }
    out += `<p class="anb">🧑‍🏫 ${!b ? `<span class="muted">${who()} is thinking…</span>` : b.over ? `<b>${b.over}</b>` : `${who()} plays <b>${h(b.san)}</b>`}</p>`;
    const why = (b && b.reasons ? b.reasons.slice(0, 4) : []).map(x => `<li>${h(x)}</li>`).join('');
    const broke = (v && v.broke ? v.broke.filter(x => x.v <= -20) : []).map(x => `<li>${h(g.sans[p - 1])}: ${h(x.why)} (${h(x.id)})</li>`).join('');
    if (F() && b && b.coach) return out + (v && p && v.lost >= 50 ? FHKView.verdict(g.sans[p - 1], v) : '') + `<details class="androp" data-androp="why" ${g.openWhy ? 'open' : ''}><summary>Why ${h(b.san)}</summary>${FHKView.card(b)}</details>`;
    if (why || broke) out += `<details class="androp" data-androp="why" ${g.openWhy ? 'open' : ''}><summary>Why</summary><ul>${why}${broke}</ul></details>`;
    return out;
  }
  function reportHTML() {
    const g = G, r = g.report;
    if (!g.moves.length) return '';
    if (!r) return '<button class="btn main wide" data-an="report">📊 Report of the whole game</button>';
    if (!r.full) return `<p class="muted">${who()} is reading the game… ${r.done}/${g.moves.length}</p><div class="bar anbar"><i style="width:${Math.round(100 * r.done / g.moves.length)}%"></i></div>`;
    const white = g.start.split(' ')[1] === 'w', side = p => ((p % 2 === 1) === white ? 'w' : 'b');
    const S = { w: [0, 0, 0, 0, 0], b: [0, 0, 0, 0, 0] }, list = [];   // inaccuracy, mistake, blunder, moves, loss
    for (let p = 1; p <= g.moves.length; p++) {
      const v = g.verdict[p]; if (!v || !v.ok) continue;
      const s = S[side(p)]; s[3]++; s[4] += Math.min(v.lost, 1000);
      if (v.lost >= 50) { s[v.lost >= 200 ? 2 : v.lost >= 100 ? 1 : 0]++; list.push(p); }
    }
    const row = (n, s) => `<tr><th>${h(n.replace(/ \(.*/, ''))}</th><td>${s[0]}</td><td>${s[1]}</td><td>${s[2]}</td><td>${s[3] ? (s[4] / s[3] / 100).toFixed(2) : '–'}</td></tr>`;
    return `<table class="antab"><tr><th></th><td title="Inaccuracies">?!</td><td title="Mistakes">?</td><td title="Blunders">??</td><td>avg loss</td></tr>${row(g.white, S.w)}${row(g.black, S.b)}</table>
      <div class="anlist">${list.map(p => `<button data-ply="${p}" class="${g.ply === p ? 'on' : ''}">${num(p)} ${h(g.sans[p - 1])}${tag(g.verdict[p])[0]}</button>`).join('') || '<span class="muted">No mistakes found.</span>'}</div>`;
  }
  function boardPart() {
    const g = G, m = g.ply ? mk(g.moves[g.ply - 1]) : null, b = g.best[g.ply];
    let arrow = '';
    if (b && b.bestmove) {
      const xy = q => { const f = q.charCodeAt(0) - 97, r = +q[1]; return g.flip ? [7 - f + .5, r - .5] : [f + .5, 8 - r + .5]; };
      const [x1, y1] = xy(b.bestmove.slice(0, 2)), [x2, y2] = xy(b.bestmove.slice(2, 4)), d = Math.hypot(x2 - x1, y2 - y1) || 1;
      arrow = `<svg class="anarrow" viewBox="0 0 8 8" aria-hidden="true"><defs><marker id="anh" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="2.6" markerHeight="2.6" orient="auto"><path d="M0 0L10 5L0 10z"/></marker></defs><line x1="${x1}" y1="${y1}" x2="${x2 - (x2 - x1) / d * .34}" y2="${y2 - (y2 - y1) / d * .34}" marker-end="url(#anh)"/></svg>`;
    }
    return `<div class="anboard">${boardHTML(g.fens[g.ply], { flip: g.flip, noswitch: true, nocm: true, tap: true, sel: g.sel, from: m && m.from, to: m && m.to })}${arrow}</div>`;
  }
  const movesHTML = () => G.sans.map((s, k) => { const t = tag(G.verdict[k + 1]); return `<button data-ply="${k + 1}" class="${G.ply === k + 1 ? 'on' : ''}">${k % 2 ? '' : `<i>${num(k + 1)}</i> `}${h(s)}${t ? t[0] : ''}</button>`; }).join('') || '<span class="muted">Move the pieces, or load a game below.</span>';
  function html() {
    const g = G, p = g.ply, end = g.moves.length;
    const nb = (to, text, label, off) => `<button class="btn ghost" data-ply="${to}" aria-label="${label}" ${off ? 'disabled' : ''}>${text}</button>`;
    return `<div class="stack an">
      <div class="phead"><button class="btn ghost" data-an="back" aria-label="Back">←</button><h2>${g.moves.length ? `${h(g.white.replace(/ \(.*/, ''))} – ${h(g.black.replace(/ \(.*/, ''))}` : 'Analyze'}</h2></div>
      <div class="anleft">${boardPart()}
      <div class="annav">${nb(0, '⏮', 'First', !p)}${nb(p - 1, '◀', 'Previous', !p)}${nb(p + 1, '▶', 'Next', p >= end)}${nb(end, '⏭', 'Last', p >= end)}<button class="btn ghost" data-an="flip" aria-label="Flip the board">⇅</button>${window.Calc ? Calc.btn(g.fens[p], g.flip, 'btn ghost cmin') : ''}</div></div>
      <div class="anright">
      <section class="card">${CoachPick.select()}${msg ? `<p class="perr">${h(msg)}</p>` : ''}${verdictHTML()}</section>
      <section class="card">${reportHTML()}<div class="anlist anmoves">${movesHTML()}</div></section>
      <details class="card androp" data-androp="load" ${g.openLoad ? 'open' : ''}><summary>Load a game or position · ${who()}, level ${lev()}</summary>
        <textarea data-an-text rows="3" placeholder="Paste a PGN, moves (e4 e5 Nf3) or a FEN" aria-label="PGN or FEN"></textarea>
        <div class="anrow">${F() ? '' : `<select data-an-level aria-label="Level">${(ver === 'adam4' ? [1, 2, 3, 4, 5] : [1, 2, 3, 4]).map(n => `<option value="${n}" ${n === level ? 'selected' : ''}>Level ${n}</option>`).join('')}</select>`}<button class="btn main" data-an="load">Load</button><button class="btn ghost" data-an="copy">Copy FEN</button></div></details></div>
    </div>`;
  }
  /* The coach's answers redraw the page at any moment. That must not swallow a button that is being pressed, close a box
   * that was just opened, or interrupt typing. */
  let held = false, due = false;
  document.addEventListener('pointerdown', e => { held = !!(main && main.contains(e.target)); }, true);
  ['pointerup', 'pointercancel'].forEach(n => document.addEventListener(n, () => setTimeout(() => { held = false; if (due) paint(); }, 50), true));
  function paint() {
    if (!on() || !main) return;
    if (held) { due = true; return; }
    due = false;
    const y = scrollY, t = main.querySelector('[data-an-text]'), typed = t ? t.value : '', at = t && document.activeElement === t ? [t.selectionStart, t.selectionEnd] : null;
    main.querySelectorAll('[data-androp]').forEach(e => { G[e.dataset.androp === 'why' ? 'openWhy' : 'openLoad'] = e.open; });
    main.innerHTML = html();
    const n = main.querySelector('[data-an-text]'); if (typed) n.value = typed;
    if (at) { n.focus({ preventScroll: true }); n.setSelectionRange(...at); }
    const list = main.querySelector('.anmoves'), cur = list && list.querySelector('.on');
    if (cur) list.scrollTop = cur.offsetTop - list.offsetTop - 30;
    scrollTo(0, y);
  }
  function step(p) { G.ply = Math.max(0, Math.min(G.moves.length, p)); G.sel = null; msg = ''; paint(); look(); }
  function tryMove(from, to) {                              // my own move: the game goes on from here as a side line
    const g = G, c = new Chess(g.fens[g.ply]), m = c.move({ from, to, promotion: 'q' });
    if (!m) return false;
    const u = uciOf(m), p = g.ply;
    if (g.moves[p] !== u) {
      g.moves = g.moves.slice(0, p).concat(u); g.sans = g.sans.slice(0, p).concat(m.san); g.fens = g.fens.slice(0, p + 1).concat(c.fen());
      for (const o of [g.best, g.verdict]) Object.keys(o).forEach(k => { if (+k > p) delete o[k]; });
      g.report = null; g.running++;
    }
    step(p + 1); return true;
  }
  function view(el, r) {
    main = el;
    if (ver !== CoachPick.get()) { ver = CoachPick.get(); if (G) { G.best = {}; G.verdict = {}; G.report = null; G.running++; } }   // chosen on another page
    const id = r[0] || 'new';
    if (!G || key !== id) { G = load(id); key = id; msg = ''; }
    main.innerHTML = html(); look();
  }
  function click(e) {
    held = false; const t = e.target.closest('button'); if (!t || !G) return;
    const d = t.dataset;
    if (d.sq) {
      const c = new Chess(G.fens[G.ply]), p = c.get(d.sq);
      if (G.sel && tryMove(G.sel, d.sq)) return;
      G.sel = p && p.color === c.turn() && G.sel !== d.sq ? d.sq : null; paint();
    } else if (d.ply !== undefined) step(+d.ply);
    else if (d.an === 'back') window.history.length > 1 ? window.history.back() : go('study');
    else if (d.an === 'flip') { G.flip = !G.flip; if (window.Board) Board.skipAnim(); paint(); }
    else if (d.an === 'report') { G.report = { done: 0 }; paint(); report(); }
    else if (d.an === 'copy') (navigator.clipboard ? navigator.clipboard.writeText(G.fens[G.ply]) : Promise.reject()).then(() => toast('FEN copied'), () => toast('Could not copy'));
    else if (d.an === 'load') {
      const g = paste(main.querySelector('[data-an-text]').value);
      if (!g) { msg = 'That is not a PGN, move list or FEN I can read.'; return paint(); }
      main.querySelector('[data-an-text]').value = '';
      main.querySelector('[data-androp="load"]').open = false; G = make(g); msg = ''; paint(); look();
    }
  }
  document.addEventListener('toggle', e => { const k = e.target.dataset && e.target.dataset.androp; if (k && G && e.target.isConnected) G[k === 'why' ? 'openWhy' : 'openLoad'] = e.target.open; }, true);
  document.addEventListener('change', e => {
    if (!e.target.matches || !e.target.matches('[data-an-level]') || !G) return;
    level = +e.target.value; G.best = {}; G.verdict = {}; G.report = null; G.running++; paint(); look();
  });
  CoachPick.onChange(v => { ver = v; if (!G) return; G.best = {}; G.verdict = {}; G.report = null; G.running++; msg = ''; if (on()) { paint(); look(); } });
  document.addEventListener('keydown', e => {
    if (!on() || !G || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.key === 'ArrowRight') step(G.ply + 1); else if (e.key === 'ArrowLeft') step(G.ply - 1);
  });
  window.Analyze = { view, click, open };
})();
