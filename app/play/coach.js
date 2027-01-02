'use strict';
/* Play with Coach (play/coach.js). On each of the player's moves the coach puts a question and its answer, step by step.
 * It knows nothing about the opponent: play.js and lichess.js hand it the position through Coach.update(ctx).
 *   ctx = { key, fens, moves, me, source: 'engine'|'lichess-ai'|'lichess-other', over, clock, flip }
 * FAIR PLAY: a game against a person or a bot account ('lichess-other') gets no help while it runs. The rule is
 * allowed() below; think() and explain() are the only calls to the engine and both check it. */
(function () {
  const KEY = 'chesscourse.coach.v1';
  const COACHES = CoachPick.NAMES;
  const isF = () => CoachPick.deep(S.eng);                    // FHK have their own card (fhk-view.js)
  const opening = () => (isF() ? S.openingFhk : S.opening) || '';      // each coach has its own
  const lane = () => (isF() ? S.eng : 'adam2') + 'coach';       // the worker the coach calculates in
  const METHODS = { course: 'Course', engine: 'Strong' };      // how the coach calculates its own suggestion
  const LIVE_SOURCES = ['engine', 'lichess-ai', 'free', 'lichess-other'];
  let S = { on: false, speed: null, level: 3, eng: 'adam2', method: 'course', opening: '', openingFhk: '', hide: false, choose: false, deep: true };
  try { Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { /* first run */ }
  const syncLevel = () => { S.level = Engines[S.eng].level(); };  // chosen in the coach box or in Puzzle Lab, 5 unless changed
  if (!COACHES[S.eng]) S.eng = 'adam2';
  if (!METHODS[S.method]) S.method = 'course';
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage full */ } };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const allowed = ctx => !!ctx;

  const on = () => S.on || !!(ctx && ctx.force);
  let ctx = null, ply = -1, step = 0, data = null, verdict = null, picks = [], marking = false, from = null, token = 0, review = null;

  const STEPS = [
    { id: 1, q: 'What did his last move change?' },
    { id: 2, q: 'What is hanging? Is there a mate threat?' },
    { id: 3, q: 'Name up to 3 candidate moves. Press "Mark my moves" and tap them on the board.' },
    { id: 4, q: 'You have chosen a move. What is his best reply to it?' },
    { id: 5, q: 'Which move do you play, and is the position better, equal or worse?' },
  ];
  const speed = () => S.speed || (ctx && ctx.clock ? 'quick' : 'full');
  const steps = () => (speed() === 'quick' ? STEPS.filter(s => s.id === 2 || s.id === 5) : STEPS);

  const ply0 = () => (ctx.fens[0].split(' ')[1] === 'w' ? 'w' : 'b');
  const turnAt = p => ctx.fens[p].split(' ')[1];
  let busy = false;                                            // the coach's worker is calculating
  const memo = new Map();                                      // finished answers, so a position is never calculated twice
  function reset() {
    stopDeep(); token++; step = 0; data = null; picks = []; marking = false; from = null;
    if (busy) { busy = false; ['adam2', 'fhk'].forEach(id => Engines.stop(id + 'coach')); }     // the position has changed: drop the old calculation at once
  }

  /* Hide arrows: the coach's move stays secret until "Show coach's move", so the player can choose his own move first. */
  let shownAt = '';
  const here = () => (ctx ? ctx.key + '|' + ply + '|' + ctx.moves.length : '');
  const hidden = () => !!(S.hide && ctx && !ctx.over && shownAt !== here());
  /* "Choose my move" stays on for the whole game: on each of my moves a tap only marks, until the coach's move is shown. */
  const choosing = () => !!(S.choose && hidden() && myMove());
  function hideRow() {
    if (ctx.over || !myMove()) return '';
    if (hidden()) return `<div class="cbtns chide"><button class="btn ${S.choose ? '' : 'ghost'}" data-coach="try" aria-pressed="${!!S.choose}">✋ Choose my move${S.choose ? ': ON' : ''}</button>${S.choose ? '' : `<button class="btn" data-coach="reveal">👁 Show coach's move</button>`}</div>${picks.length ? `<p class="cmine">Your choice: <b>${picks.map(u => esc(sanAt(ply, u))).join(', ')}</b> (not played yet)</p>` : S.choose ? '<p class="cmine">Tap your move on the board (it is not played yet). The coach\'s move then shows.</p>' : ''}<button class="btn ghost chidebtn" data-coach="hide">Always show arrows</button>`;
    return `${S.hide ? verifyHTML() : ''}${S.hide && S.choose ? '<p class="cmine">Now play your move on the board.</p><button class="btn chidebtn" data-coach="try" aria-pressed="true">✋ Choose my move: ON</button>' : ''}<button class="btn ghost chidebtn" data-coach="hide">${S.hide ? 'Always show arrows' : '🙈 Hide arrows (choose my move first)'}</button>`;
  }
  /* after "Show coach's move": the player's own choice against the coach's */
  function verifyHTML() {
    if (!picks.length || !data || !data.r || data.quick) return '';
    const best = data.r.bestmove, list = data.r.candidates || [], top = list.find(c => c.uci === best);
    return picks.map(u => {
      const c = list.find(q => q.uci === u), d = c && top && c.calc > -90000 ? (top.calc - c.calc) / 100 : null;
      return `<p class="cmine">Your <b>${esc(sanAt(ply, u))}</b>: ${u === best ? '✅ the same as the coach' : d == null ? 'the coach did not calculate this move' : d <= 0.3 ? 'about as good as the coach' : `about ${d.toFixed(1)} pawns weaker than ${esc(data.r.san)}`}</p>`;
    }).join('');
  }

  /* ---------- the engine, always behind allowed() ---------- */
  const history = p => ({ moves: ctx.moves.slice(0, p), fens: ctx.fens.slice(0, p) });
  /* Fast answer: a quick look is shown first, the full calculation replaces it. (Only where allowed() gives help.) */
  const fastGame = () => allowed(ctx);
  /* One engine call that cannot hang: a worker that dies or stays silent is replaced. */
  async function ask(my, fen, o, ms) {
    let t;
    try {
      return await Promise.race([Engines.bestMove(S.eng, fen, o), new Promise((_, no) => { t = setTimeout(() => no(new Error('no answer in time')), ms); })]);
    } catch (e) { if (my === token) Engines.stop(lane()); throw e; }
    finally { clearTimeout(t); }
  }
  /* The coach's move must always arrive (yellow and black arrows): the chosen setting first, then simpler and simpler ones. */
  async function sure(my, fen, tries) {
    let err;
    for (const [o, ms] of tries) {
      if (my !== token) break;
      try { const r = await ask(my, fen, o, ms); if (r && r.bestmove) return r; } catch (e) { err = e; }
    }
    throw err || new Error('no move found');
  }
  async function think() {
    if (!on() || !allowed(ctx) || (data && !data.error) || ply < 0 || !ctx.fens[ply]) return;
    syncLevel();
    const my = ++token, p = ply, fen = ctx.fens[p];
    if (new Chess(fen).game_over()) return;
    const id = [S.eng, S.level, S.method, opening(), ...ctx.fens.slice(0, p + 1)].join('|');
    stopDeep();
    if (prep.id !== id) stopPrep();
    else if (prep.job) { data = { wait: true }; busy = true; render(); await prep.job.catch(() => null); if (my !== token) return; busy = false; }   // the helper is on this very position
    if (memo.has(id) && !(memo.get(id).k < 1 && !canDeep())) { data = memo.get(id); render(); return deeper(my, p, fen); }
    data = { wait: true };
    busy = true;
    const base = (level, method) => Object.assign({ lane: 'coach', level, method, opening: opening(), all: true }, history(p));
    let quick = null;
    try {
      // yellow first, at every level
      quick = await sure(my, fen, [[base(Math.min(isF() ? 3 : 2, S.level), S.method), 20000], [base(1, 'engine'), 20000], [{ lane: 'coach', level: 1, method: 'engine', all: true }, 20000]]);
      if (my !== token || !allowed(ctx)) return;
      data = { r: quick, reply: speed() === 'quick' ? undefined : null, quick: true, first: quick.bestmove }; render();
      // then black: if the chosen setting fails, a simpler one answers
      const first1 = quickFirst();
      const r = await sure(my, fen, [[Object.assign(base(S.level, S.method), first1), 90000], [base(Math.min(3, S.level), 'engine'), 45000], [base(1, 'engine'), 20000]]).catch(() => quick);
      if (my !== token || !allowed(ctx)) return;
      const changed = quick.bestmove !== r.bestmove ? quick.san : null, first = quick.bestmove;
      data = { r, reply: undefined, changed, first }; render();          // show the move at once; his best reply follows
      let reply = null;
      const c = new Chess(fen), u = r.bestmove;
      if (r.coach) reply = r.reply;                            // the answer of FHK already has it
      else if (c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }) && !c.game_over()) {
        try {
          const q = await ask(my, c.fen(), Object.assign({ lane: 'coach', level: S.level, method: S.method, moves: ctx.moves.slice(0, p).concat(u), fens: ctx.fens.slice(0, p + 1) }, first1), 60000);
          reply = { uci: q.bestmove, san: q.san };
        } catch (e) { /* the move and its arrows stay */ }
        if (my !== token || !allowed(ctx)) return;
      }
      data = { r, reply, changed, first, k: first1.deep };
      busy = false;
      memo.set(id, data);
      if (memo.size > 200) memo.delete(memo.keys().next().value);
    } catch (e) { if (my !== token) return; busy = false; data = { error: String((e && e.message) || e) }; }
    render();
    deeper(my, p, fen);
  }
  /* ---------- keep thinking ---------- */
  /* After the answer a second worker (the helper) looks at the same position again and again, each round with twice the
     time of the one before (up to 32 times, then on at that length) until a move is played. Every new best move gets its
     own arrow and explanation; the earlier ones stay. */
  let deepRun = 0;                                            // the round now running; 0 = the helper is idle
  function stopDeep() { if (deepRun) { deepRun = 0; Engines.stop('adam2deep'); Engines.stop('fhkcoachdeep'); } }
  const helps = () => isF() || (S.eng === 'adam2' && (S.method === 'engine' || S.level >= 2));   // coaches the helper works for
  const canDeep = () => S.deep && helps() && on() && ctx && !ctx.over && allowed(ctx) && !!document.querySelector('.play .pbwrap');
  const altOf = (r, sec) => ({ uci: r.bestmove, san: r.san, sec, cp: r.score && r.score.cp, why: (r.reasons || []).slice(0, 3) });
  /* FHK takes its thinking time directly (3 s for the first answer); Adam's course method takes a multiple of its own. */
  const helperCall = (fen, lane, more) => (isF()
    ? Engines.bestMove(S.eng, fen, Object.assign({ lane: 'coach', own: lane, level: S.level, opening: opening() }, more))
    : Engines.bestMove('adam2', fen, Object.assign({ lane, level: S.level, method: S.method, opening: opening(), all: true }, more)));
  async function deeper(my, p, fen) {
    const d = data;
    if (deepRun || !d || !d.r || d.quick || !canDeep()) return;
    if (!d.alts) { d.alts = [altOf(d.r, 0)]; d.now = d.r.bestmove; d.spent = 0; }
    const run = deepRun = my;
    render();
    prepareAhead(p, fen, d.now);
    while (run === deepRun && my === token && data === d && canDeep()) {
      const k = d.k = d.k < 1 ? 1 : Math.min(32, (d.k || 1) * 2), t = Date.now();
      let r = null;
      try { r = await helperCall(fen, 'deep', Object.assign(isF() ? { time: 3000 * Math.max(2, k) } : { deep: S.method === 'engine' ? Math.min(8, Math.max(2, k)) : k }, history(p))); }
      catch (e) { break; }
      if (run !== deepRun || my !== token || data !== d || !r || !r.bestmove) break;
      d.spent += (Date.now() - t) / 1000; d.rounds = (d.rounds || 0) + 1;
      if (!d.alts.some(a => a.uci === r.bestmove)) d.alts.push(altOf(r, Math.round(d.spent)));
      const moved = d.r.bestmove !== r.bestmove;
      if (moved) { d.reply = r.coach ? r.reply : null; d.changed = null; }
      d.r = r; d.now = r.bestmove; render();      // the card shows the latest, deepest answer
      if (moved) prepareAhead(p, fen, r.bestmove);
      if (Date.now() - t < 300) break;                        // nothing left to search (book move, only move, mate)
    }
    if (run === deepRun) { deepRun = 0; render(); }
  }
  setInterval(() => { if (deepRun && !canDeep()) { stopDeep(); render(); } if (prep.root !== null && !canDeep()) stopPrep(); }, 2000);   // left the board or turned off
  /* With the helper on, the first answer uses a quarter of the time (about 2 s at level 5); the helper improves it. */
  const FIRST = 0.25;
  const quickFirst = () => (canDeep() && !isF() && S.method === 'course' && S.level >= 3 ? { deep: FIRST } : {});
  /* ---------- prepared in advance ---------- */
  /* The helper works out my coach's next answer before it is needed: already on my turn (taking it that I play the coach's
     move), and again while he thinks if I played something else. It looks at his three likeliest replies. */
  const prep = { run: 0, id: null, job: null, root: null };
  function stopPrep() { prep.run++; if (prep.id !== null) { Engines.stop('adam2prep'); Engines.stop('fhkcoachprep'); } prep.id = prep.job = prep.root = null; }
  /* fen: a position with him to move; moves and before: the moves played and the positions before it */
  async function prepare(fen, moves, before) {
    if (prep.root === fen) return;                             // already on it
    stopPrep();
    const run = prep.run;
    if (!canDeep() || !Engines.adam2.replies || new Chess(fen).game_over()) return;
    prep.root = fen; prep.id = '';                             // busy: finding his likely moves
    const list = await Engines.adam2.replies(fen, before).catch(() => []), seen = before.concat(fen);
    for (const u of list) {
      if (run !== prep.run) return;
      const g = new Chess(fen);
      if (!g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }) || g.game_over()) continue;
      const id = [S.eng, S.level, S.method, opening(), ...seen, g.fen()].join('|');
      if (memo.has(id)) continue;
      const quick = quickFirst();
      prep.id = id;
      prep.job = helperCall(g.fen(), 'prep', Object.assign({ moves: moves.concat(u), fens: seen }, quick));
      const r = await prep.job.catch(() => null);
      if (r && r.bestmove) memo.set(id, { r, reply: r.coach ? r.reply : null, changed: null, first: r.bestmove, k: quick.deep });
      if (run !== prep.run) return;
      prep.job = null;
    }
    prep.id = null;
  }
  function prepareAhead(p, fen, u) {                          // on my turn: as if I play u
    if (!canDeep() || turnAt(p) !== ctx.me) return;
    const g = new Chess(fen);
    if (g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] })) prepare(g.fen(), ctx.moves.slice(0, p).concat(u), ctx.fens.slice(0, p + 1));
  }
  function altsHTML() {
    if (ctx.over || !myMove() || hidden() || !helps() || !data || !data.r || data.quick) return '';
    const l = data.alts || [], many = l.length > 1, now = l.findIndex(a => a.uci === data.now) + 1;
    const word = cp => (cp >= 250 ? 'winning' : cp >= 60 ? 'better' : cp > -60 ? 'equal' : cp > -250 ? 'worse' : 'losing');
    const status = !S.deep ? '' : deepRun ? `🔁 Still thinking… ${data.rounds ? `${data.rounds} deeper look${data.rounds > 1 ? 's' : ''}, ${Math.round(data.spent)} s` : ''}` : '';
    return `${status ? `<p class="cmine">${status}</p>` : ''}${many ? `<p class="cmine">Now it prefers <b>${now}. ${esc(l[now - 1].san)}</b>. All its moves:</p>${l.map((a, i) => `<details class="ccourse" data-calt="${i}" ${openAlt.has(ply + ':' + i) ? 'open' : ''}><summary>${i + 1}. ${esc(a.san)} <small>${i ? `after ${a.sec} s more` : 'first answer'} · ${word(a.cp)}</small></summary><ul>${a.why.map(x => `<li>${text(x)}</li>`).join('')}</ul></details>`).join('')}` : ''}<button class="btn ghost chidebtn" data-coach="deep" aria-pressed="${!!S.deep}">🔁 Keep thinking: ${S.deep ? 'ON' : 'OFF'}</button>`;
  }
  const openAlt = new Set();
  document.addEventListener('toggle', e => { const i = e.target.dataset && e.target.dataset.calt; if (i != null && data && data.r) openAlt[e.target.open ? 'add' : 'delete'](ply + ':' + i); }, true);
  /* Safety net: on your move the arrows must be on the board. If anything removed or lost them, put them back. */
  let tries = 0, triedAt = '';
  setInterval(() => {
    if (!on() || !ctx || !allowed(ctx) || ply < 0 || (!ctx.over && turnAt(ply) !== ctx.me) || !document.querySelector('.play .pbwrap') || document.querySelector('#cmarks line, #cmarks circle')) return;
    if (data && data.r) return paint();
    if (busy) return;
    const k = ctx.key + ply; if (k !== triedAt) { triedAt = k; tries = 0; }
    if (tries++ < 3) { data = null; think(); }
  }, 1500);
  async function explain(p) {
    if (!on() || !allowed(ctx)) return;
    syncLevel();
    const key = ctx.key, u = ctx.moves[p], eng = S.eng;
    verdict = { p, wait: true };
    try {
      // the deep calculation here: the course method leaves quiet moves off its candidate list and cannot value them
      const t = await Engines[eng].explain(ctx.fens[p], u, Object.assign({ level: S.level, method: 'engine', opening: opening() }, history(p)));
      if (!ctx || ctx.key !== key || !verdict || verdict.p !== p || eng !== S.eng || !allowed(ctx)) return;
      verdict = { p, t };
    } catch (e) { verdict = null; }
    render();
  }

  /* ---------- the game tells the coach where it is ---------- */
  function update(next) {
    const before = ctx;
    ctx = next;
    if (!ctx) { reset(); verdict = null; review = null; ply = -1; return; }
    const same = before && before.key === ctx.key && before.moves.length === ctx.moves.length && before.over === ctx.over;
    if (!before || before.key !== ctx.key) { verdict = null; review = null; }
    if (before && before.key === ctx.key && ctx.moves.length < before.moves.length) verdict = null;      // taken back
    if (same) { if (on() && allowed(ctx) && !busy && !data && ply >= 0 && (ctx.over || turnAt(ply) === ctx.me)) think(); return; }
    const last = ctx.moves.length - 1;
    const mineJustPlayed = before && before.key === ctx.key && last >= 0 && ctx.moves.length > before.moves.length;
    reset();
    if (ctx.over) { ply = review == null ? firstMine() : review; review = ply; verdict = null; }
    else {
      ply = ctx.moves.length;
      if (ctx.sides) { verdict = null; if (mineJustPlayed && ctx.sides[turnAt(last)]) explain(last); }
      else if (mineJustPlayed) for (let p = last; p >= before.moves.length; p--) if (turnAt(p) === ctx.me) { explain(p); break; }
    }
    if (on() && allowed(ctx) && ply >= 0 && (ctx.over || turnAt(ply) === ctx.me)) think();
    else if (!ctx.over) setTimeout(() => {                   // after the board is drawn
      const p = ctx && !ctx.over ? ctx.moves.length : 0;
      if (ctx && ctx.fens[p] && turnAt(p) !== ctx.me) prepare(ctx.fens[p], ctx.moves.slice(0, p), ctx.fens.slice(0, p));
    }, 400);
  }
  const myPlies = () => ctx.moves.map((m, i) => i).filter(i => turnAt(i) === ctx.me);
  const firstMine = () => { const l = myPlies(); return l.length ? l[0] : -1; };
  function reviewMove(d) {
    const l = myPlies(), i = l.indexOf(ply) + d;
    if (i < 0 || i >= l.length) return;
    reset(); ply = review = l[i]; think(); render();
  }

  /* ---------- the card ---------- */
  const sanAt = (p, u) => { const c = new Chess(ctx.fens[p]); const m = c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); return m ? m.san : u; };
  /* ---------- which part of the course is in use ---------- */
  const lessons = codes => {                                   // course codes -> lesson links, each lesson once
    const L = window.AdamLessons; if (!L) return [];
    const seen = new Set();
    return codes.filter(u => L.MAP[u] && !seen.has(L.MAP[u][0]) && seen.add(L.MAP[u][0])).map(u => L.link(u));
  };
  const text = s => { const h = esc(s); return window.CourseExplain ? CourseExplain.ref(h) : h; };
  const ruleHTML = x => {                                      // one rule: what it saw, what the course's rule says, its lessons
    const d = ((window.CoachRules || {})[S.eng] || {})[x.id], l = d ? lessons(d[1]).slice(0, 2) : [];
    const ok = x.v > 0, head = `<i>${ok ? '✓' : '✗'}</i><span>${text(x.why)}</span>`;
    if (!d) return `<div class="crow ${ok ? 'ok' : 'no'}">${head}</div>`;
    return `<details class="crow ${ok ? 'ok' : 'no'}"><summary>${head}<em>${esc(x.id)}</em></summary><p>Course rule: ${esc(d[0])}${l.length ? ' · ' + l.join(', ') : ''}</p></details>`;
  };
  const PART = { 1: ['read', [1]], 2: ['loose', [1, 2]], 3: ['cands', [3, 4]], 4: ['safety', [7]], 5: ['choose', [8]] };
  function courseHTML(id) {
    const r = data.r, C = window.CourseExplain; if (!C || !r.phase) return '';
    const [part, loopSteps] = PART[id], ph = C.of(r.phase.name), st = ph.steps.find(x => x.key === C.key(r.phase.name, part, r.san));
    if (!st) return '';
    const used = lessons(loopSteps.flatMap(n => (r.loop.find(x => x.step === n) || {}).lessons || [])).slice(0, 4);
    return `<details class="ccourse"><summary>📚 ${esc(ph.code)}: ${esc(st.name)}</summary><p>${lessons([st.lesson]).join('') || esc(st.lesson)}</p>
      <ul>${st.lines.map(x => `<li>${esc(x)}</li>`).join('')}</ul>${used.length ? `<p>Lessons used: ${used.join(', ')}</p>` : ''}</details>`;
  }
  function answer(id) {
    const r = data.r, loop = n => ((r.loop || []).find(x => x.step === n) || { found: [] }).found;
    const list = a => (a.length ? a.map(x => { const t = /^THREAT/.test(x); return `<div class="crow ${t ? 'no' : ''}"><i>${t ? '!' : '•'}</i><span>${text(x.replace(/^THREAT:?\s*/, ''))}</span></div>`; }).join('') : '<p class="muted">Nothing special.</p>');
    if (id === 1) return ply === 0 ? '<p>This is the first move.</p>' : `<p>He played <b>${esc(sanAt(ply - 1, ctx.moves[ply - 1]))}</b>.</p>${list(loop(1))}`;
    if (id === 2) return list(loop(1).filter(x => x.startsWith('THREAT')).concat(loop(2)));
    if (id === 3) {
      const top = r.candidates.filter(c => !c.out).slice(0, 3).map(c => c.san);
      const tie = r.quietTie, why = tie ? `<p>🤫 About equal quiet moves (${lessons(['M34']).join('') || 'M34'}):</p><ul>${tie.map((x, i) => `<li><b>${esc(x.san)}</b>: ${x.hints.length ? esc(x.hints.join(', and ')) : i ? 'no hint for it' : 'no hint, but the calculation chose it first'}</li>`).join('')}</ul>` : '';
      return `${why}<p>Coach's candidates: <b>${esc(top.join(', '))}</b></p><p>Yours: ${picks.length ? `<b>${esc(picks.map(u => sanAt(ply, u)).join(', '))}</b>` : 'none marked'}</p>`;
    }
    if (id === 4) {
      if (data.reply === undefined) return '<p class="muted">Calculating his best reply…</p>';
      if (!data.reply) return '<p>He has no reply.</p>';
      return `<p>After <b>${esc(r.san)}</b> his best reply is <b>${esc(data.reply.san)}</b>.</p>`;
    }
    const c = r.candidates.find(x => x.uci === r.bestmove) || { rules: [] };
    const book = r.reasons.some(x => /^your chosen opening/i.test(x));      // a book move is played without being valued
    const word = r.score.cp >= 250 ? 'winning' : r.score.cp >= 60 ? 'better' : r.score.cp > -60 ? 'equal' : r.score.cp > -250 ? 'worse' : 'losing';
    const kept = c.rules.filter(x => x.v > 0), broke = c.rules.filter(x => x.v < 0), rules = a => a.map(ruleHTML).join('');
    const lk = r.secondLook, look = lk && lk.moves.length ? `<p>🔎 Second look (${lessons(['M158']).join('') || 'M158'}): first <b>${esc(lk.first.san)}</b>, then I calculated all moves again. Best: ${lk.moves.slice(0, 3).map(x => `<b>${esc(x.san)}</b>`).join(', ')}.${lk.changed ? ' So I changed my mind.' : lk.first.uci === r.bestmove ? ' Nothing clearly better, so I kept it.' : ''}</p>` : '';
    return `<p class="cbig">Play <b>${esc(r.san)}</b> (${book ? 'opening move' : word})</p>${look}${list(r.reasons.filter(x => !look || !/^second look/.test(x)).slice(0, 3))}${kept.length ? `<h4 class="ch4">Rules kept · ${kept.length}</h4>${rules(kept)}` : ''}${broke.length ? `<h4 class="ch4 no">Rules broken · ${broke.length}</h4>${rules(broke)}` : ''}`;
  }
  const judged = () => (verdict && !ctx.over && !verdict.wait && verdict.t.ok ? verdict.t : null);
  const brokeRules = () => { const t = judged(); return t && t.lost < 80 ? t.broke.filter(x => x.v <= -20) : []; };
  function verdictChip() {
    if (!verdict || ctx.over) return '';
    const san = esc(sanAt(verdict.p, ctx.moves[verdict.p]));
    if (verdict.wait) return `<span class="cchip">${san} …</span>`;
    const t = judged();
    if (!t || t.lost >= 80) return '';
    if (isF()) return t.lost >= 15 ? `<span class="cchip warn" title="${COACHES[S.eng]} plays ${esc(t.adam.san)}">${san} −${(t.lost / 100).toFixed(2)}</span>` : `<span class="cchip ok">${san} ✓ good</span>`;
    return brokeRules().length ? `<span class="cchip warn" title="Playable, but a course rule was broken">${san} ⚠ rule</span>` : `<span class="cchip ok" title="Good move">${san} ✓ good</span>`;
  }
  function verdictHTML() {
    const t = judged();
    if (!t || t.lost < 80) return '';
    const text = t.lost > 5000 ? 'allows or misses mate' : `loses about ${(t.lost / 100).toFixed(1)}`;
    const back = ctx.source === 'engine' ? '<button class="btn ghost" data-pa="undo">↶ Take back</button>' : '';
    return `<div class="cverdict bad"><span>⚠ ${esc(sanAt(verdict.p, ctx.moves[verdict.p]))} ${text}. Better: ${esc(t.adam.san)}</span>${back}</div>${missedHTML(ctx.fens[verdict.p], t.adam.san)}`;
  }
  /* Burger Technique (burger/scan.js): the same three steps for every coach. Count, targets of both sides, what the coach's move does to them */
  const FIVE = ['👍 Loose', '☝️ Lines', '🛡️ Guards', '💍 King', '🤙 Squares'];
  function burgerHTML() {
    const B = window.BurgerScan, fen = ctx.fens[ply]; if (!B || !fen) return '';
    const s = B.scan(fen), d = s.mat.diff, rows = L => L.filter(x => (!x.pawn || x.k === 'free' || x.k === 'short' || x.k === 'queen')).slice(0, 7).map(x => `<div class="crow"><i>•</i><span><b>${FIVE[x.f]}.</b> ${esc(x.t)}</span></div>`).join('') || '<p class="muted">Nothing to mark.</p>';
    const u = data && data.r && data.r.bestmove, does = u ? B.does(fen, u).filter(x => x.k !== 'push' || (s.me === 'w' ? +u[3] >= 6 : +u[3] <= 3)).slice(0, 4) : [];
    const early = fen.split(' ')[0].replace(/[^a-z]/gi, '').length >= 30, real = x => !early || (x.f !== 3 && !(x.k === 'loose' && /^[ah][18]$/.test(x.sq)));      // corner rooks and an uncastled king are no news in the opening
    return `<h4 class="ch4">1 Count</h4><p>${d ? `You are ${Math.abs(d)} ${d > 0 ? 'ahead' : 'behind'}.` : 'Material is level.'} ${d <= -2 ? 'You need a real gain, mate or a draw by checks.' : d >= 2 ? 'Take the safe way. Fair trades help you.' : ''}</p>
      <h4 class="ch4">2 His targets</h4>${rows(s.his.filter(real))}<h4 class="ch4">2 Turned round: your weak points</h4>${rows(s.own.filter(x => real(x) && (x.f === 0 || x.f === 3 || x.k === 'pin')))}
      <h4 class="ch4">Threat score ${s.score[0]}–${s.score[1]}</h4><p class="small">You could win ${s.score[0]}, he could win ${s.score[1]}, counted by attackers and defenders.</p>
      ${does.length ? `<h4 class="ch4">3 What ${esc(data.r.san)} does</h4>${does.map(x => `<div class="crow"><i>•</i><span>${esc(x.t)}</span></div>`).join('')}` : ''}<p class="small"><a href="#learn/burger">Learn the Burger Technique</a></p>`;
  }
  /* the target behind the better move, after a mistake */
  function missedHTML(fen, san) {
    const B = window.BurgerScan; if (!B) return ''; const m = new Chess(fen).move(san); if (!m) return '';
    const x = B.does(fen, m.from + m.to + (m.promotion || '')).find(y => !['quiet', 'cage', 'push'].includes(y.k)); return x ? `<p class="small">🍔 <b>The target you missed:</b> ${esc(x.t)}</p>` : '';
  }
  const TAB = { 1: 'His move', 2: 'Threats', 3: 'Ideas', 4: 'Reply', 5: 'Best' };
  function body() {
    const list = steps(); if (step >= list.length) step = list.length - 1;
    if (isF()) return !data || data.wait ? '<p class="muted">The coach is thinking…</p>' : data.error ? `<p class="perr">The coach could not think: ${esc(data.error)}</p>` : `${FHKView.card(data.r)}${canShowCalc() ? '<button class="btn ghost" data-coach="calc">▶ Show the calculation</button><p class="small" id="calcout"></p>' : ''}`;
    const quick = speed() === 'quick';                        // quick: no questions to step through, the move is shown at once
    const s = quick ? list[list.length - 1] : list[step];
    const ans = !data || data.wait ? '<p class="muted">The coach is thinking…</p>' : data.error ? `<p class="perr">The coach could not think: ${esc(data.error)}</p>` : `<div class="cans">${data.quick ? `<p class="muted">⚡ Quick answer (yellow arrow). Checking deeper…</p>` : data.changed ? `<p class="perr">Deeper look: <b>${esc(data.r.san)}</b> is better than ${esc(data.changed)}.</p>` : ''}${quick ? answer(5) + answer(2) + courseHTML(5) : answer(s.id) + courseHTML(s.id)}</div>`;
    const mark = s.id === 3 ? `<button class="btn ${marking ? 'main' : 'ghost'}" data-coach="mark">${marking ? 'Done marking' : 'Mark my moves'}</button>` : '';
    const calcBtn = canShowCalc() && s.id >= 3 ? '<button class="btn ghost" data-coach="calc">▶ Show the calculation</button><p class="small" id="calcout"></p>' : '';
    if (quick) return `${ans}${calcBtn}`;
    const tabs = `<div class="ctabs">${list.map((x, i) => `<button class="${i === step ? 'on' : ''}" data-coach="goto" data-v="${i}">${TAB[x.id]}</button>`).join('')}</div>`;
    return `${tabs}<p class="cq">${esc(s.q)}</p>
      ${s.id === 3 && picks.length ? `<p class="small">Marked: <b>${esc(picks.map(u => sanAt(ply, u)).join(', '))}</b></p>` : ''}${ans}
      <div class="cbtns">${mark}
        ${step >= list.length - 1 ? '' : '<button class="btn main" data-coach="step">Next ▶</button>'}</div>${calcBtn}`;
  }
  const engSeg = () => `<div class="cspeed ceng cengs">${Object.entries(COACHES).map(([k, t]) => `<button class="${S.eng === k ? 'on' : ''}" data-coach="eng" data-v="${k}">${t}</button>`).join('')}</div>`;
  const methodSeg = () => `<div class="cspeed ceng">${Object.entries(METHODS).map(([k, t]) => `<button class="${S.method === k ? 'on' : ''}" data-coach="method" data-v="${k}">${t}</button>`).join('')}</div>`;
  const levelSeg = () => isF() ? `<p class="muted small">${`${COACHES[S.eng]} always coaches at its highest level (3 seconds for the main search).`}</p>` : `<div class="cspeed ceng"><span class="small">Level</span>${[1, 2, 3, 4, 5].map(n => `<button class="${Engines[S.eng].level() === n ? 'on' : ''}" data-coach="level" data-v="${n}">${n}</button>`).join('')}</div>`;
  function openingHTML() {                                    // the opening this coach follows while the game stays in the lines of the Opening Repertoire
    const L = window.OpeningLine; if (!L || !Object.keys(L.list).length) return '';
    return `<label class="pval-open copen"><span><b>${COACHES[S.eng]}'s opening</b></span><select class="popen" data-copen><option value="">${COACHES[S.eng]} decides</option>${L.options(opening())}</select></label><p class="muted small">${COACHES[S.eng]} follows your Opening Repertoire. When the line ends, it thinks for itself.</p>`;
  }
  /* the card, smallest first: the coach's move on top, then the explanation and the settings as closed drop downs */
  const open = { why: false, set: false, you: false, burger: false };
  const myMove = () => ply >= 0 && (ctx.over || turnAt(ply) === ctx.me);
  function moveHTML() {
    if (!myMove()) return '';
    if (!data || data.wait) return '<p class="cmove muted">🧑‍🏫 Coach is thinking…</p>';
    if (hidden() && !data.error) return '<p class="cmove">🧑‍🏫 Choose your move, then check it.</p>';
    if (data.error) return `<p class="perr">The coach could not think: ${esc(data.error)}</p>`;
    const r = data.r, cp = r.score.cp;
    const word = r.reasons.some(x => /^your chosen opening/i.test(x)) ? 'opening move' : cp >= 250 ? 'winning' : cp >= 60 ? 'better' : cp > -60 ? 'equal' : cp > -250 ? 'worse' : 'losing';
    const note = data.quick ? '⚡ checking deeper…' : data.changed ? `better than ${esc(data.changed)}` : word;
    return `<p class="cmove">🧑‍🏫 ${data.quick ? 'First look' : 'Coach'}: <b>${esc(r.san)}</b> <small>${note}</small></p>`;
  }
  function navRow() {
    if (!ctx.over) return '';
    const l = myPlies(), i = l.indexOf(ply);
    return ply < 0 ? '' : `<div class="cmv"><button class="btn ghost" data-coach="prev" ${i <= 0 ? 'disabled' : ''}>◀</button><span>Move ${i + 1}/${l.length}: you played <b>${esc(sanAt(ply, ctx.moves[ply]))}</b></span><button class="btn ghost" data-coach="next" ${i >= l.length - 1 ? 'disabled' : ''}>▶</button></div>`;
  }
  const drop = (k, title, h) => `<details class="cdrop" data-cdrop="${k}" ${open[k] ? 'open' : ''}><summary>${title}</summary>${h}</details>`;
  function inner() {
    const sp = speed(), can = allowed(ctx);
    const settings = `<div class="cspeed">${[['full', 'Full'], ['quick', 'Quick']].map(([k, t]) => `<button class="${sp === k ? 'on' : ''}" data-coach="speed" data-v="${k}">${t}</button>`).join('')}${ctx.force ? '' : '<button data-coach="off" aria-label="Turn the coach off">Coach off</button>'}</div>
      ${can ? `<div class="cml">${engSeg()}${S.eng === 'adam2' ? methodSeg() : ''}${levelSeg()}</div>` + openingHTML() : ''}`;
    const broke = can && !isF() ? brokeRules() : [], you = can && isF() && judged() ? FHKView.verdict(sanAt(verdict.p, ctx.moves[verdict.p]), judged()) : '';
    const why = can && myMove() && !hidden() ? body() : '';
    return `${can ? navRow() + `<div class="chd">${moveHTML()}${verdictChip()}</div>${hideRow()}${altsHTML()}` : '<p class="coff">Coach is off while you play a person or a bot (fair play). It explains every move after the game.</p>'}
      ${can ? verdictHTML() : ''}
      ${window.Coach.controls ? window.Coach.controls() : ''}
      ${you ? drop('you', `🆚 Your move and ${COACHES[S.eng]}’s move`, you) : ''}
      ${why || broke.length ? drop('why', '📖 Explanation', (broke.length ? `<h4 class="ch4 no">Your move broke</h4>${broke.map(ruleHTML).join('')}` : '') + why) : ''}
      ${can && myMove() && !hidden() && window.BurgerScan ? drop('burger', '🍔 Burger: count, targets, move', open.burger ? burgerHTML() : '') : ''}
      ${drop('set', '⚙ Coach settings', settings)}`;
  }
  document.addEventListener('toggle', e => { const k = e.target.dataset && e.target.dataset.cdrop; if (k) { const was = open[k]; open[k] = e.target.open; if (k === 'burger' && open[k] && !was) render(); } }, true);
  const html = () => (on() && ctx ? `<section class="card coach" id="coach">${inner()}</section>` : '');

  /* ---------- marks on the game board (one board only) ---------- */
  /* ---------- show the calculation: the coach's three best lines, one arrow at a time ---------- */
  let calcRun = 0;
  const canShowCalc = () => !!(ctx && data && data.r && allowed(ctx) && (ctx.source !== 'lichess-other' || ctx.over));   // never against a person while the game runs
  function showCalc() {
    if (!canShowCalc()) return;
    const my = ++calcRun, key = ctx.key, at = ply, lines = data.r.candidates.filter(c => !c.out && c.pv && c.pv.length).slice(0, 3);
    const fl = !!ctx.flip, xy = q => { const f = q.charCodeAt(0) - 97, r = +q[1]; return fl ? [7 - f + .5, r - .5] : [f + .5, 8 - r + .5]; };
    let i = 0, n = 0;
    paint();
    const tick = () => {
      const out = document.getElementById('calcout'), svg = document.querySelector('#cmarks svg');
      if (my !== calcRun || !ctx || ctx.key !== key || ply !== at || !canShowCalc() || !svg || !out || i >= lines.length) return;
      const l = lines[i]; n++;
      const c = new Chess(ctx.fens[at]), san = [];
      let h = '';
      l.pv.slice(0, n).forEach((u, k) => {
        const m = c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); if (!m) return;
        san.push(m.san);
        const [a, b] = xy(u.slice(0, 2)), [d, e] = xy(u.slice(2, 4)), col = k % 2 ? '#d03b3b' : '#1a8f3c';
        h += `<line x1="${a}" y1="${b}" x2="${d}" y2="${e}" stroke="${col}" stroke-width=".13" stroke-linecap="round" opacity=".85"/><circle cx="${d}" cy="${e}" r=".27" fill="${col}"/><text x="${d}" y="${e + .11}" font-size=".32" text-anchor="middle" fill="#fff">${k + 1}</text>`;
      });
      svg.innerHTML = h;
      out.textContent = `Line ${i + 1} of ${lines.length}: ${san.join('  ')} (value ${(l.calc / 100).toFixed(1)})`;
      if (n >= l.pv.length) { i++; n = 0; }
      setTimeout(tick, n ? 900 : 1800);
    };
    tick();
  }
  function paint() {
    const old = document.getElementById('cmarks'); if (old) old.remove();
    const wrap = document.querySelector('.play .pbwrap');
    if (!on() || !ctx || !wrap || !allowed(ctx)) return;
    const fl = !!ctx.flip, past = ctx.over && ply >= 0;
    const xy = q => { const f = q.charCodeAt(0) - 97, rk = +q[1] - 1; return fl ? [7 - f, rk] : [f, 7 - rk]; };
    const ar = [], sq = [];
    const add = (u, k, n) => ar.push([u.slice(0, 2), u.slice(2, 4), k, n]);
    const shown = !hidden() && data && data.r && ply >= 0 && (ctx.over || turnAt(ply) === ctx.me);
    picks.forEach(u => add(u, 'pick'));   // first, so the coach's arrow is drawn on top of mine
    // the coach's move is always on the board, in Full and in Quick and at every level: yellow = quick look, only until the final move (black) is there
    if (shown && (ctx.source !== 'lichess-other' || ctx.over)) {   // never against a person while the game runs
      if (data.quick && data.first) add(data.first, 'quick');
      if (!data.quick && data.alts && data.alts.length > 1 && !ctx.over) data.alts.forEach((a, i) => add(a.uci, 'final', i + 1));
      else if (!data.quick && data.r.bestmove) add(data.r.bestmove, 'final');
    }
    try {
    if (shown && speed() === 'quick') {
      (((data.r.loop || []).find(x => x.step === 2) || {}).marks || { sq: [] }).sq.forEach(x => sq.push(x));
    } else if (shown) {
      const list = steps(), s = list[Math.min(step, list.length - 1)], r = data.r, m = n => ((r.loop || []).find(x => x.step === n) || {}).marks || { sq: [], ar: [] };
      if (s.id === 1 && ply > 0) { add(ctx.moves[ply - 1], 'his'); m(1).ar.forEach(a => ar.push([a[0], a[1], 'warn'])); }
      if (s.id === 2) m(2).sq.forEach(x => sq.push(x));
      if (s.id === 3) (r.candidates || []).filter(c => !c.out).slice(0, 3).filter(c => c.uci !== r.bestmove).forEach(c => add(c.uci, 'mine'));
      if (s.id === 4 && data.reply) add(data.reply.uci, 'his');
    }
    } catch (e) { console.warn('coach marks', e); }
    if (shown && data.r.coach && data.r.coach.threat && data.r.coach.threat.real) add(data.r.coach.threat.uci, 'warn');   // what he does if I do nothing
    let g = '';
    sq.forEach(([q, k]) => { const [x, y] = xy(q); g += `<rect class="cs-${esc(k)}" x="${x + 0.05}" y="${y + 0.05}" width=".9" height=".9"/>`; });
    if (from) { const [x, y] = xy(from); g += `<rect class="cs-from" x="${x + 0.05}" y="${y + 0.05}" width=".9" height=".9"/>`; }
    ar.forEach(([a, b, k, n]) => {
      const [x1, y1] = xy(a).map(v => v + 0.5), [x2, y2] = xy(b).map(v => v + 0.5), d = Math.hypot(x2 - x1, y2 - y1) || 1;
      const ex = x2 - (x2 - x1) / d * 0.34, ey = y2 - (y2 - y1) / d * 0.34;
      g += `<g class="ca-${k}"><line x1="${x1}" y1="${y1}" x2="${ex.toFixed(2)}" y2="${ey.toFixed(2)}" marker-end="url(#cah-${k})"/>${n ? `<circle cx="${x2}" cy="${y2}" r=".2" fill="#000" stroke="#fff" stroke-width=".04"/><text x="${x2}" y="${y2}" fill="#fff" font-size=".28" font-weight="800" text-anchor="middle" dominant-baseline="central">${n}</text>` : ''}</g>`;
    });
    const defs = `<defs>${['his', 'warn', 'mine', 'pick', 'quick', 'final'].map(k => `<marker id="cah-${k}" class="ca-${k}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="2.6" markerHeight="2.6" orient="auto"><path d="M0 0L10 5L0 10z"/></marker>`).join('')}</defs>`;
    let pieces = '';
    if (past) {                                            // reviewing: show that move's position over the board
      const rows = ctx.fens[ply].split(' ')[0].split('/'), grid = rows.map(r => r.replace(/\d/g, n => ' '.repeat(+n)));
      for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
        const R = fl ? 7 - r : r, F = fl ? 7 - f : f, p = grid[R][F];
        pieces += `<div class="sq ${(f + r) % 2 ? 'dk' : 'lt'}">${p !== ' ' ? `<span class="pc ${p === p.toUpperCase() ? 'w' : 'b'} p-${p.toUpperCase()}"></span>` : ''}</div>`;
      }
      pieces = `<div class="board cpast">${pieces}</div>`;
    }
    wrap.insertAdjacentHTML('beforeend', `<div id="cmarks">${pieces}<svg viewBox="0 0 8 8" aria-hidden="true">${defs}${g}</svg></div>`);
  }
  function render() {
    const el = document.getElementById('coach'); if (el && ctx) el.innerHTML = inner();
    paint();
  }

  /* ---------- clicks ---------- */
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-coach]'); if (!b) return;
    const a = b.dataset.coach;
    if (a === 'eng' || a === 'method') {                      // which Adam coaches and how: from the setup screen or during a game
      if (S[a] === b.dataset.v) return;
      S[a] = b.dataset.v; save(); reset(); if (a === 'eng') verdict = null;
      if (!ctx) return redraw();
      if (on() && allowed(ctx) && ply >= 0 && (ctx.over || turnAt(ply) === ctx.me)) think();
      return render();
    }
    if (a === 'on') { S.on = true; save(); reset(); ctx = null; redraw(); return; }
    if (a === 'level') {                                       // how deep the coach analyses
      Engines[S.eng].setLevel(+b.dataset.v); reset();
      if (!ctx) return redraw();
      if (on() && allowed(ctx) && ply >= 0 && (ctx.over || turnAt(ply) === ctx.me)) think();
      return render();
    }
    if (!ctx) return;
    if (a === 'calc') return showCalc();
    if (a === 'deep') { S.deep = !S.deep; save(); if (!S.deep) stopDeep(); else if (data && data.r && ply >= 0) deeper(token, ply, ctx.fens[ply]); return render(); }
    if (a === 'hide') { S.hide = !S.hide; if (!S.hide) S.choose = false; save(); shownAt = ''; marking = false; from = null; return render(); }
    if (a === 'reveal') { shownAt = here(); marking = false; from = null; return render(); }
    if (a === 'try') { S.choose = !S.choose; save(); marking = false; from = null; if (hidden()) picks = []; return render(); }
    if (a === 'off') { S.on = false; save(); reset(); redraw(); return; }
    if (a === 'speed') { S.speed = b.dataset.v; save(); step = 0; marking = false; }
    else if (a === 'step') { step++; marking = false; from = null; }
    else if (a === 'goto') { step = +b.dataset.v; marking = false; from = null; }
    else if (a === 'mark') { marking = !marking; from = null; }
    else if (a === 'prev') return reviewMove(-1);
    else if (a === 'next') return reviewMove(1);
    render();
  });
  /* while marking candidates, a tap on the board marks a move and never plays it */
  const boardSquare = e => { const s = e.target.closest && e.target.closest('.play .pboard [data-sq], .play .pboard [data-lsq]'); return s ? s.dataset.sq || s.dataset.lsq : null; };
  function intercept(e) {
    if (!(marking || choosing()) || !on()) return;
    const q = boardSquare(e); if (!q) return;
    e.stopPropagation(); e.preventDefault();
    if (e.type !== 'click') return;
    const c = new Chess(ctx.fens[ply]), own = c.get(q);
    if (own && own.color === ctx.me) from = q;
    else if (from) {
      const m = c.move({ from, to: q, promotion: 'q' });
      if (m) { const u = m.from + m.to + (m.promotion || ''); if (hidden()) { picks = [u]; shownAt = here(); } else if (!picks.includes(u) && picks.length < 3) picks.push(u); }
      from = null;
    }
    render();
  }
  for (const t of ['pointerdown', 'pointerup', 'click']) window.addEventListener(t, intercept, true);

  const redraw = () => { if (ctx && ctx.redraw) return ctx.redraw(); if (window.Lichess && Lichess.active) Lichess.draw(); else if (window.Play) Play.redraw(); };
  const switchHTML = () => `<label class="tgl ptgl plt"><span><b>🧑‍🏫 Play with coach</b><small>On your move the coach goes through five questions and their answers. Against a person or a bot on Lichess it only explains after the game.</small></span><input type="checkbox" data-coachsw ${S.on ? 'checked' : ''}><i aria-hidden="true"></i></label>${S.on ? `<div class="cml">${engSeg()}${S.eng === 'adam2' ? methodSeg() : ''}${levelSeg()}</div>${openingHTML()}` : ''}`;
  document.addEventListener('change', e => {
    if (e.target.matches && e.target.matches('[data-copen]')) {
      S[isF() ? 'openingFhk' : 'opening'] = e.target.value; save(); reset(); verdict = null;
      if (ctx && S.on && allowed(ctx) && ply >= 0 && (ctx.over || turnAt(ply) === ctx.me)) think();
      return render();
    }
    if (!e.target.matches || !e.target.matches('[data-coachsw]')) return;
    S.on = e.target.checked; save(); reset(); ctx = null; redraw();
  });

  window.Coach = {
    update, html, paint, switchHTML, controls: null, allowed,
    onButton: () => '<button class="btn ghost conbtn" data-coach="on">🧑‍🏫 Turn coach on</button>',
    release(prefix) { if (ctx && ctx.key.startsWith(prefix)) update(null); },
    get on() { return S.on; }, set on(v) { S.on = !!v; save(); reset(); ctx = null; },
    state: () => ({ ply, step, source: ctx && ctx.source, thought: !!(data && data.r), verdict: !!(verdict && verdict.t), picks: picks.slice() }),
  };
})();
