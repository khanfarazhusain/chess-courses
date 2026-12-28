/* Puzzle Rush: pick a time, solve as many puzzles as you can. Puzzles come from the offline Lichess pack
 * (practice/lichess/*.json), so they never run out and no internet is needed once saved. They get harder as you solve. */
'use strict';
const Rush = (() => {
  const TIMES = [1, 3, 5, 10];
  let R = null, timer = 0, gen = 0;            // R: the run on screen; gen: cancels late timeouts of an old run
  const best = m => ((PR.rush || {})[m]) || 0;
  const clock = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

  function card() {
    const m = TIMES.includes(PR.rushMin) ? PR.rushMin : 3;
    return `<section class="card prush"><div class="chead"><h2>⚡ Puzzle Rush</h2><span>best ${best(m)}</span></div>
      <p class="muted">Choose a time and solve as many puzzles as you can. They get harder as you go.</p>
      <div class="seg one">${TIMES.map(t => `<button class="${t === m ? 'on' : ''}" data-pa="rush-time" data-n="${t}">${t} min</button>`).join('')}</div>
      <button class="btn main" data-pa="rush-start">Start</button></section>`;
  }
  function load(run, n) {                       // add the puzzles of n more themes to the pool
    const left = run.themes.splice(0, n);
    return Promise.all(left.map(t => fetch(`practice/lichess/${t}.json`).then(r => (r.ok ? r.json() : [])).catch(() => [])))
      .then(lists => { lists.forEach(l => l.forEach(p => { if (!run.seen.has(p[0])) { run.seen.add(p[0]); run.pool.push(p); } })); });
  }
  function start(min) {
    stop();
    const run = R = { min, solved: 0, missed: 0, pool: [], seen: new Set(), themes: shuf(Object.keys((PK && PK.themes) || {})), end: 0, cur: null, over: false };
    const g = gen;
    load(run, 8).then(() => {
      if (g !== gen) return;
      if (!run.pool.length) { run.over = true; run.error = true; render(); return; }
      run.end = Date.now() + min * 60000;
      timer = setInterval(tick, 200);
      next();
    });
  }
  function stop() { gen++; clearInterval(timer); R = null; }
  function tick() {
    if (!R || R.over) return;
    if (Date.now() >= R.end) return finish();
    const el = document.getElementById('rclock'); if (el) el.textContent = clock(R.end - Date.now());
  }
  function finish() {
    clearInterval(timer); R.over = true;
    R.record = R.solved > best(R.min);
    if (R.record) { (PR.rush = PR.rush || {})[R.min] = R.solved; savePr(); }
    if (R.solved) prXP(R.solved);
    if (tab === 'practice') render();
  }
  function next() {
    if (!R || R.over) return;
    if (!R.pool.length) { if (!R.themes.length) { R.themes = shuf(Object.keys(PK.themes)); R.seen.clear(); } const g = gen; R.cur = null; load(R, 4).then(() => { if (g === gen) next(); }); render(); return; }
    const want = Math.max(400, Math.min(2400, 500 + 45 * R.solved - 20 * R.missed));
    let near = [];
    for (const w of [100, 250, 500, 9999]) { near = R.pool.filter(p => Math.abs(p[3] - want) <= w); if (near.length) break; }
    const p = pick(near); R.pool.splice(R.pool.indexOf(p), 1);
    if (R.pool.length < 300 && R.themes.length) load(R, 4);
    R.cur = { id: p[0], c: new Chess(p[1]), sol: p[2].split(' '), r: p[3], black: p[1].split(' ')[1] === 'b', step: 0, sel: null, last: null, state: null, promo: null };
    render();
  }
  const mv = u => ({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
  function later(fn, ms) { const g = gen, q = R.cur; setTimeout(() => { if (g === gen && R.cur === q && !R.over) fn(q); }, ms); }
  function solved(q) { q.state = 'ok'; R.solved++; render(); later(next, 500); }
  function tryMove(from, to, promo) {
    const q = R.cur, m = q.c.move({ from, to, promotion: promo || 'q' });
    q.sel = null; q.promo = null;
    if (!m) return;
    const mate = q.c.in_checkmate();
    if (mate || from + to + (m.promotion || '') === q.sol[q.step]) {
      q.last = { from, to }; q.step++;
      if (mate || q.step >= q.sol.length) return solved(q);
      q.state = 'wait'; render();
      later(() => { const u = q.sol[q.step]; q.c.move(mv(u)); q.last = mv(u); q.step++; q.state = null; if (q.step >= q.sol.length) return solved(q); render(); }, 300);
      return;
    }
    q.c.undo(); R.missed++; q.state = 'no';
    render();
    later(() => { const u = q.sol[q.step]; q.c.move(mv(u)); q.last = mv(u); render(); later(next, 800); }, 350);   // show the right move, then go on
  }
  function tap(s) {
    const q = R && R.cur; if (!q || R.over || q.state) return;
    const turn = q.c.turn(), pc = q.c.get(s);
    if (pc && pc.color === turn) q.sel = q.sel === s ? null : s;
    else if (q.sel) {
      const moves = q.c.moves({ square: q.sel, verbose: true }).filter(m => m.to === s);
      if (moves.some(m => m.promotion)) q.promo = { from: q.sel, to: s };
      else if (moves.length) tryMove(q.sel, s);
      else q.sel = null;
    }
    render();
  }
  function view() {
    if (!R) { PV = { v: 'home' }; render(); return; }
    let h = `<div class="stack prac rush">`;
    const head = `<div class="prun-head"><button class="btn ghost back" data-pa="rush-exit">‹ Back</button><span>⚡ Puzzle Rush</span>`;
    if (R.over) {
      h += head + `</div><section class="card center">` + (R.error ? `<p>Could not load the puzzles. Open the app once with internet so they can be saved.</p>` :
        `<div class="eic">${R.record ? '🏆' : '⏱'}</div><h3>Time is up</h3><p class="rscore">${R.solved}</p><p>puzzles solved in ${R.min} minute${R.min > 1 ? 's' : ''} · ${R.missed} missed</p><p class="muted">${R.record ? 'New best!' : 'Your best: ' + best(R.min)}</p>`) +
        `<button class="btn main" data-pa="rush-again">Play again</button></section></div>`;
      main.innerHTML = h; return;
    }
    const q = R.cur;
    h += head + `<b class="rclock">⏱ <span id="rclock">${clock(R.end ? R.end - Date.now() : R.min * 60000)}</span></b><b class="rok">✓ ${R.solved}</b><b class="rno">✗ ${R.missed}</b></div>`;
    if (!q) { main.innerHTML = h + `<p class="muted center">Loading…</p></div>`; return; }
    const who = q.black ? 'Black' : 'White';
    h += `<p class="rsay ${q.state === 'ok' ? 'ok' : q.state === 'no' ? 'no' : ''}">${q.state === 'ok' ? '✓ Solved!' : q.state === 'no' ? '✗ Wrong. This was the move.' : who + ' to move'} <span class="muted">· rating ${q.r}</span></p>`;
    h += boardHTML(q.c.fen(), { flip: q.black, label: 'You play ' + who, tap: !q.state, sel: q.sel, from: q.last && q.last.from, to: q.last && q.last.to });
    if (q.promo) h += `<div class="promo">${['q', 'r', 'b', 'n'].map(x => `<button class="btn" data-pa="rush-promo" data-p="${x}">${GLYPH[x]}</button>`).join('')}</div>`;
    main.innerHTML = h + '</div>';
  }
  function click(e) {
    const a = e.target.closest('[data-pa^="rush"]'), sq = e.target.closest('[data-sq]');
    if (sq && PV.v === 'rush' && !a) { tap(sq.dataset.sq); return true; }
    if (!a) return false;
    const act = a.dataset.pa;
    if (act === 'rush-time') { PR.rushMin = +a.dataset.n; savePr(); render(); }
    else if (act === 'rush-start' || act === 'rush-again') { PV = { v: 'rush' }; start(act === 'rush-again' && R ? R.min : (TIMES.includes(PR.rushMin) ? PR.rushMin : 3)); render(); scrollTo(0, 0); }
    else if (act === 'rush-exit') { stop(); PV = { v: 'home' }; render(); scrollTo(0, 0); }
    else if (act === 'rush-promo' && R && R.cur && R.cur.promo) { const p = R.cur.promo; tryMove(p.from, p.to, a.dataset.p); }
    return true;
  }
  return { card, view, click };
})();
