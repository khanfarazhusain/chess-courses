'use strict';
/* Learn while playing (play/learn-play.js): on every move of a game (you vs computer, or computer vs computer),
 * shows step by step how Adam, the rule-based human-like engine, thinks about that position:
 *   reading his last move (step 1), loose pieces (2), targets (3), which room (phase) it is in and why,
 *   the rule sets of that room and the facts they read, the candidate list (4), the spices (5),
 *   the calculation of every candidate with his replies, the expected line and what was cut short (6),
 *   the gate and the safety check, every rule and every weighted judgement term on every kept move, the ranking,
 *   his best answer (7) and the move (8).
 * Each step is drawn on its own board (the app's 2D/3D board) with arrows and marked squares.
 *
 * The trace comes from Adam itself: Engines.bestMove('adam', fen, {trace:true, all:true, ...}) (engines/adam/adam.js).
 * For Adam's own moves it is the very thinking that chose the move; for any other player's move Adam thinks
 * about the same position, and the last step compares its choice with the move that was played.
 *
 *   LearnPlay.html()                       the card, placed by play.js under the game board
 *   LearnPlay.game(G, who)                 a game started or was loaded (who(ply) -> {name, adamLevel|null})
 *   LearnPlay.got(ply, r)                  Adam played move ply and r.trace is its thinking (no second run)
 *   LearnPlay.moved()                      a move was played (follow the game if "Live" is on)
 *   LearnPlay.holding() / LearnPlay.idle() computer vs computer waits while the explanation plays, if asked
 * Settings are saved in localStorage['chesscourse.learnplay.v1'].
 */
(function () {
  const KEY = 'chesscourse.learnplay.v3';
  const DEF = { on: false, detail: 'course', view: 'steps', speed: 1, level: 3, method: 'course', hold: true, marks: true, auto: true, safe: false };
  let S = Object.assign({}, DEF);
  try { Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { /* first run */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage full */ } };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MATE = 100000;
  const PN = { k: 'king', q: 'queen', r: 'rook', b: 'bishop', n: 'knight', p: 'pawn' };
  const fmtV = v => v == null ? '–' : v >= MATE - 1000 ? 'mate' : v <= -MATE + 1000 ? 'gets mated' : (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v / 100).toFixed(2);
  const word = v => (v >= 250 ? 'winning' : v >= 60 ? 'better' : v > -60 ? 'equal' : v > -250 ? 'worse' : 'losing');
  const side = c => (c === 'w' ? 'White' : 'Black');
  const KIND = { check: 'Check', capture: 'Capture', threat: 'Threat', safe: 'Safe move' };

  /* ---------- state ---------- */
  let G = null, who = () => ({ name: '?', adamLevel: null });
  const T = {};                 // ply -> Adam's think() result with .trace
  const busy = {};              // ply -> waiting for Adam
  let ply = -1, step = 0, live = true, timer = null, playing = false, gameKey = '';
  let peek = false, seen = -1;   // peek: the player touched the board, show the real position; seen: the last move already played through
  const stepsCache = {};        // ply + detail -> steps

  function game(g, w) {
    const k = g ? String(g.start) : '';
    if (k !== gameKey) { gameKey = k; for (const x in T) delete T[x]; for (const x in busy) delete busy[x]; for (const x in stepsCache) delete stepsCache[x]; ply = -1; step = 0; live = true; seen = -1; peek = false; stop(); }
    G = g; if (w) who = w;
    if (G && ply < 0 && G.moves.length) ply = G.moves.length - 1;
  }
  // live game (G.hold): when it is the player's turn the newest "ply" is the position on the board, not yet played: Adam's suggestion for it
  const pending = () => !!(G && G.hold && !G.result && G.fens[G.moves.length] && G.fens[G.moves.length].split(' ')[1] === G.color);
  const lastPly = () => (G ? G.moves.length - 1 + (pending() ? 1 : 0) : -1);

  /* ---------- getting Adam's thinking for a ply ---------- */
  function got(p, r) { if (r && r.trace) { T[p] = r; for (const x in stepsCache) if (x.startsWith(p + S.detail)) delete stepsCache[x]; if (p === ply) render(); } }
  async function ensure(p) {
    if (!S.on || !G || p < 0 || p > lastPly() || T[p] || busy[p] || !window.Engines) return;
    const k = gameKey; busy[p] = true; render();
    const lv = who(p).adamLevel || S.level, method = who(p).adamLevel ? (who(p).adamMethod || 'engine') : (S.method || 'course');
    try {
      const r = await Engines.bestMove('adam', G.fens[p], { level: lv, method, moves: G.moves.slice(0, p), fens: G.fens.slice(0, p), trace: true, all: true });
      if (k !== gameKey) return;
      T[p] = r;
    } catch (e) { if (k === gameKey) T[p] = { error: String(e.message || e) }; }
    delete busy[p];
    if (k === gameKey && p === ply) { render(); if (playing) tick(true); }
  }
  function moved() {
    if (!S.on || !G) return;
    const lp = lastPly();
    // a live game (Lichess): the real board stays clean; the explanation is Adam's thinking about the position on the board
    if (G.hold && !G.result && lp >= 0) { if (lp !== seen) { seen = lp; live = true; peek = true; playing = false; stop(); ply = lp; step = 0; ensure(ply); } render(); return; }
    // against the computer: wait for its answer, then explain that new move
    if (G.mode !== 'cvc' && !G.result && lp >= 0 && G.fens[lp].split(' ')[1] === G.color) { if (lp !== seen) { seen = lp; stop(); peek = true; render(); } return; }
    if (lp !== seen) { seen = lp; live = true; peek = false; ply = lp; step = 0; if (S.auto) playing = true; ensure(ply); render(); if (playing) tick(true); return; }
    if (live && lp !== ply) { ply = lp; step = 0; }
    ensure(ply); render();
  }

  /* ---------- turning one trace into steps ---------- */
  function fenAfter(fen, ucis) {
    const c = new Chess(fen), out = [];
    for (const u of ucis) { let m = null; try { m = c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' }); } catch (e) { m = null; } if (!m) break; out.push({ fen: c.fen(), uci: m.from + m.to, san: m.san }); }
    return out;
  }
  const li = a => a.length ? `<ul class="lpl">${a.map(x => `<li>${x}</li>`).join('')}</ul>` : '';
  const lessons = L => L && L.length ? ` <small class="lpls">${esc(L.join(' '))}</small>` : '';
  const chip = (k, t) => `<span class="lpk k-${k}">${esc(t)}</span>`;

  function build(p) {
    const ck = p + S.detail + S.safe + (G.moves[p] || ''); if (stepsCache[ck]) return stepsCache[ck];
    const r = T[p]; if (!r || !r.trace) return null;
    const tr = r.trace, me = tr.me, fen = tr.fen, played = G.moves[p], W = who(p);
    const prev = p > 0 ? G.moves[p - 1].slice(0, 4) : '', mine = !played;   // mine: the live position, Adam's suggestion for the player
    const loop = r.loop, steps = [];
    const add = (g, t, h, o = {}) => steps.push(Object.assign({ g, t, h: window.AdamLessons ? AdamLessons.link(h) : h, fen, mv: prev, sq: [], ar: [] }, o));
    const C = tr.cands, byU = u => C.find(c => c.uci === u) || C.find(c => c.uci.slice(0, 4) === u.slice(0, 4));
    const pick = byU(tr.pick), isAdam = !!W.adamLevel;
    const det = S.detail;
    const L = n => loop.find(x => x.step === n) || { found: [], lessons: [], marks: { sq: [], ar: [] } };
    // every question Adam asks inside a step, one step each, with its answer on the board (detail "Every move" and "Every ply")
    const CK = (tr.checks || {});
    const pickAfter = fenAfter(fen, [tr.pick])[0];
    const pieceTbl = rows => `<table class="lpt"><tr><th>Piece</th><th>Attackers</th><th>Defenders</th><th></th></tr>${rows.map(x => `<tr class="${x.loose ? 'neg' : ''}"><td>${esc(PN[x.piece])} ${x.sq}</td><td>${x.attackers}</td><td>${x.defenders}</td><td>${x.loose ? '<b class="lpbad">loose</b>' : x.hanging ? 'undefended' : ''}</td></tr>`).join('')}</table>`;
    const ans = c => `<p class="lpans ${c.ok === true ? 'good' : c.ok === false ? 'bad' : ''}">${c.ok === true ? '✓ ' : c.ok === false ? '⚠ ' : '→ '}${esc(c.a)}</p>`;
    // why Adam asks each question, and what the answer means for the move (from the course)
    const WHY = [
      [/attack now/, 'A move changes what is attacked. If his piece now hits one of mine, that piece must be moved, defended, or the attack answered with something bigger.'],
      [/stop defending/, 'A piece that moved left squares and pieces behind. Whatever it stopped guarding is the first target to look at (the weakness of the last move, U125).'],
      [/line did it open/, 'Moving a piece can uncover a bishop, rook or queen behind it. A newly opened line onto my pieces is a hidden threat.'],
      [/line of mine did it close/, 'His piece may now block one of my long-range pieces. Lines I lost change which of my moves still work.'],
      [/new squares/, 'The squares his piece controls now. My pieces should not go there without a reason, and his next move may use them.'],
      [/capture something/, 'After a capture, first check whether I can take back, and whether the count of material changed.'],
      [/mate in one/, 'Before anything else: if he threatens mate, every candidate that does not stop it is out.'],
      [/win material next move/, 'His best capture if I do nothing. A candidate that ignores it must win more than it loses.'],
      [/Trace his long-range/, 'Pieces standing on the same line as his bishop, rook or queen can be pinned or skewered, even through other pieces that may later move away.'],
      [/pawns attack/, 'A square his pawn attacks is no place for my knight, bishop, rook or queen: the pawn takes it for free.'],
      [/intruder/, 'A piece of his in my camp is a focal square waiting to happen. Drive it away first (U182).'],
      [/Count the material/, 'The starting point of every judgement: who is ahead, and by how much.'],
      [/my pieces: attackers/, 'A piece with more attackers than real defenders (or none) is loose and can drop off. Loose pieces must be fixed before any plan.'],
      [/his pieces: attackers/, 'His loose pieces are my first targets: a capture or a double attack can win them.'],
      [/Which pieces are pinned/, 'A pinned piece cannot move without losing something bigger, so it defends nothing. Adam does not count it as a defender.'],
      [/queen on a line/, 'Two pieces on one line of his long-range piece is a fork and a skewer in one. Move one of them before he uses it.'],
      [/squares each of my pieces/, 'A piece is worth the squares it has. My piece with the fewest squares is the one to improve.'],
      [/no attacker and no defender/, 'An undefended piece is a target for a double attack: one move can hit it and something else.'],
      [/equal attackers and defenders/, 'One more attacker, or removing one defender, wins this piece.'],
      [/loose pieces \(more/, 'These hang right now: Adam looks for a move that takes them.'],
      [/target his king/, 'When my pieces hit his king zone more often than he defends it, the attack rules switch on.'],
      [/wrong with his pieces/, 'Loose, pinned or far-away pieces are the resources tactics are made from.'],
      [/resources/, 'The number of checks, captures and threats: these are calculated first in step 6.'],
      [/weak pawns/, 'Isolated and doubled pawns cannot be defended by other pawns. They are long-term targets for the plan.'],
      [/checks after my move/, 'A check forces my answer and can win a tempo or a piece. A move that allows a strong check is not yet a move.'],
      [/captures after my move/, 'If he can take something safely after my move, my move hangs that piece.'],
      [/threats after my move/, 'His quiet moves that would win material next. My move must leave an answer to each.'],
      [/best answer/, 'The reply the calculation expects. Adam judges every move by the position after his best answer, never his worst.'],
      [/what does it give him/, 'A capture can help him: his recapture may develop a piece or open a file for him.'],
      [/Stalemate/, 'When I am winning, a move that leaves him no legal move throws the win away.'],
    ];
    const whyOf = q => { const w = WHY.find(([re]) => re.test(q)); return w ? `<p class="lpwhy">💡 ${esc(w[1])}</p>` : ''; };
    const addChecks = (key, g, prefix) => {
      const k = key === 2 ? 'loose' : key === 3 ? 'targets' : undefined;
      if (det === 'summary') return;
      const list = CK[key] || [];
      list.forEach((c, i) => add(g, `${prefix}.${i + 1} · ${c.q}`, `<p class="lpq">Question ${i + 1} of ${list.length}${lessons(c.lessons)}</p>${ans(c)}${whyOf(c.q)}${c.table ? pieceTbl(c.table) : ''}`,
        { k, sq: c.sq, ar: c.ar, sub: true, fen: c.fen === 'after' && pickAfter ? pickAfter.fen : fen, mv: c.fen === 'after' && pickAfter ? pickAfter.uci : prev }));
    };

    add('start', `Move ${Math.floor(p / 2) + 1}${p % 2 ? '…' : '.'} ${side(me)} to move`,
      mine ? `<p><b>Adam</b> (level ${tr.level}) suggests a move for you here. This is the thinking behind it: your move is still to be played.</p>` : `<p>${isAdam ? `<b>Adam</b> (level ${tr.level}) is playing ${side(me)} here. This is the thinking that chose its move.`
        : `<b>${esc(W.name)}</b> plays ${side(me)} here. Adam (level ${tr.level}) thinks about the same position, the way the course teaches, and at the end we compare its choice with the move that was played.`}</p>
       <p>The explanation follows the course: <b>${esc(CourseExplain.of(r.phase.name).code)}</b> (${esc(CourseExplain.of(r.phase.name).lesson)}), ${esc(CourseExplain.of(r.phase.name).title)}. Press <b>Next</b> to go through it step by step.</p>`,
      // the opponent's move that was just played is shown on the board: the first step starts from the position after it
      G.mode !== 'cvc' && !G.result && p === G.moves.length - 1 && G.fens[p + 1] ? { fen: G.fens[p + 1], mv: played.slice(0, 4), ar: [[played.slice(0, 2), played.slice(2, 4), 'his']] } : {});

    const s1 = L(1);
    add('read', 'Step 1 · What did his move do?', `<p class="lpq">Before anything else: read the opponent's last move.${lessons(s1.lessons)}</p>${li(s1.found.map(f => f.startsWith('THREAT') ? `<b class="lpbad">${esc(f)}</b>` : esc(f)))}`,
      { sq: s1.marks.sq, ar: s1.marks.ar });
    addChecks(1, 'read', 'Step 1');
    const s2 = L(2), tbl = (rows, cls) => rows.length ? `<table class="lpt ${cls}"><tr><th>Piece</th><th>Attackers</th><th>Defenders</th><th>Loses</th></tr>${rows.map(x => `<tr><td>${esc(PN[x.piece])} ${x.sq}</td><td>${x.attackers}</td><td>${x.defenders}</td><td>${x.loss ? (x.loss / 100).toFixed(1) : '–'}</td></tr>`).join('')}</table>` : '<p class="muted small">none</p>';
    add('read', 'Step 2 · Loose pieces, both sides', `<p class="lpq">Which pieces hang? A pinned piece does not count as a defender.${lessons(s2.lessons)}</p>
      <p class="small">${esc(s2.found[0] || '')}</p><b class="small">Mine</b>${tbl(s2.looseMe || [], 'mine')}<b class="small">His</b>${tbl(s2.looseHim || [], 'his')}`, { k: 'loose', sq: s2.marks.sq });
    addChecks(2, 'read', 'Step 2');
    const s3 = L(3);
    add('read', 'Step 3 · Targets', `<p class="lpq">Targets before moves: his king zone, his loose and pinned pieces, his weak pawns.${lessons(s3.lessons)}</p>${li(s3.found.map(esc))}`, { k: 'targets', sq: s3.marks.sq });
    addChecks(3, 'read', 'Step 3');

    const ph = r.phase, d = ph.detail || { tests: [] };
    add('room', `Phase: ${ph.name}`, `<p class="lpq">Which phase is it? Found by the position, not by move number (U228).</p>
      <table class="lpt"><tr><th>Question</th><th>Answer</th></tr>${d.tests.map(t => `<tr><td>${esc(t.q)}</td><td class="${t.yes ? 'lpyes' : 'lpno'}">${esc(t.a)}</td></tr>`).join('')}</table>
      <p>→ <b>${esc(ph.name)}</b>: ${esc(ph.why)}.</p>`);

    const fired = new Set(); C.forEach(c => (c.rules || []).concat(c.judg || []).forEach(x => fired.add(x.id)));
    add('rules', 'Points checked in this phase', `<p class="lpq">Every rule of the room is run on every candidate that survives the calculation. The judgement rules, which a machine cannot answer with yes or no, are weighted terms: each measures one thing on the board and multiplies it by its weight, fitted on the course's worked examples.</p>
      ${tr.sets.map(s => `<details class="lpd" ${S.view === 'steps' ? 'open' : ''}><summary><b>${esc(s.name)}</b> · ${s.rules.length} rules · ${s.rules.filter(x => fired.has(x.id)).length} fire on some move</summary>
        <ul class="lprl">${s.rules.map(x => `<li class="${fired.has(x.id) ? 'on' : ''}">${esc(x.title)} <small>${esc((x.lessons || []).join(' '))}</small></li>`).join('')}</ul></details>`).join('')}
      <p class="small"><b>Facts the rules read in this position</b></p>${tr.facts.length ? li(tr.facts.map(f => esc(f.text))) : '<p class="muted small">nothing special</p>'}`);

    // the structure, the centre and the three-move plan (U198), and the clock (U132, U231)
    {
      const st = tr.structure || [], cen = tr.centre, pl = tr.plan || [];
      add('plan', 'Structure and plan', `<p class="lpq">Before the candidates: what kind of position is this, and what is my plan? A plan is a count of what each side can exploit, two or three moves long (U198).</p>
        ${st.length ? st.map(q => `<p>${chip('kept', 'Structure')} <b>${esc(q.name)}</b> <small>${esc(q.lessons.join(' '))}</small><br><span class="small">${esc(q.why)}. I am ${q.mine ? 'the side this structure belongs to' : 'the other side'}.</span></p>`).join('') : '<p class="small">No named pawn structure (Maroczy, Stonewall, Benoni, Caro-Kann/Slav, French, Sicilian, Alekhine) on the board.</p>'}
        ${cen ? `<p class="small"><b>The centre is ${esc(cen.type)}</b> (U173): ${esc(cen.why)}.</p>` : ''}
        ${tr.clock ? `<p class="small">⏱ <b>Clock</b>: ${esc(tr.clock)} (U132, U231).</p>` : ''}
        <table class="lpt"><tr><th>Plan</th><th>Move</th><th>Why</th></tr>${pl.map((q, i) => `<tr><td>${i + 1}. ${esc(q.what)}</td><td><b>${esc(q.move || '—')}</b></td><td>${esc(q.why)}</td></tr>`).join('')}</table>
        <p class="muted small">A rule gives the plan's moves a small bonus, so the moves keep one direction.</p>`,
        { ar: pl.flatMap((q, i) => (q.ar || []).map(a => [a[0], a[1], 'kept', String(i + 1)])) });
    }

    const s4 = L(4), groups = ['check', 'capture', 'threat', 'safe'].map(k => [k, C.filter(c => c.kind === k)]);
    const safeAr = S.safe ? C.filter(c => c.kind === 'safe').map(c => [c.uci.slice(0, 2), c.uci.slice(2, 4), 'safe']) : [];
    add('cands', 'Candidate moves', `<p class="lpq">Every legal move goes on the list, in a fixed order: checks, then captures, then threats, then safe moves.${lessons(s4.lessons)}</p>
      ${groups.map(([k, l]) => `<p class="small">${chip(k, KIND[k] + 's')} <b>${l.length}</b>${l.length ? ': ' + l.map(c => esc(c.san)).join(' ') : ''}</p>`).join('')}
      <p class="muted small">Arrows: red checks, orange captures, blue threats${S.safe ? ', grey safe moves' : ' (turn on "safe moves" to see those too)'}.</p>`,
      { ar: s4.marks.ar.map(([f, t, k]) => [f, t, k === 'threat' ? 'tq' : k]).concat(safeAr) });
    if (det !== 'summary') {
      const c4 = CK[4] || [], forcing = c4.filter(c => c.kind !== 'safe'), quiet = c4.filter(c => c.kind === 'safe');
      forcing.forEach((c, i) => add('cands', `Step 4.${i + 1} · ${KIND[c.kind]}: ${c.q}`, `<p>${chip(c.kind, KIND[c.kind])} <b>${esc(c.q)}</b></p><p>Why it is in this group: ${esc(c.a)}.</p>`, { ar: c.ar, sub: true }));
      if (quiet.length) add('cands', `Step 4.${forcing.length + 1} · Safe moves (${quiet.length})`, `<p>No check, capture or threat: ${quiet.map(c => esc(c.q)).join(' ')}</p><p class="muted small">They are still calculated in step 6: every legal move is on the list.</p>`,
        { ar: quiet.map(c => [c.ar[0][0], c.ar[0][1], 'safe']), sub: true });
    }
    const s5 = L(5);
    add('spice', 'The five spices (M83)', `<p class="lpq">Each forcing move gets a closer look: does it hit the weakness of his last move, a common square next to his king, free a blocked piece, interfere with a defender, or lock his king in?${lessons(s5.lessons)}</p>${li(s5.found.map(esc))}`, { ar: s5.marks.ar });
    if (det !== 'summary') (CK[5] || []).forEach((c, i) => add('spice', `Step 5.${i + 1} · ${c.q}`, `<ul class="lpl">${c.a.split(' · ').map(x => `<li class="${/yes$/.test(x) ? 'lpgood' : 'muted'}">${esc(x)}</li>`).join('')}</ul>${(c.spices || []).length ? `<p class="small">${esc(c.spices.join('; '))}</p>` : ''}`, { ar: c.ar, sub: true }));

    // step 6: the calculation
    const s6 = L(6);
    add('calc', 'How deep to calculate', `<p class="lpq">Calculate every candidate to a quiet position and judge it in one word.${lessons(s6.lessons)}</p>
      ${li([tr.method === 'course'
        ? `<b>The course's method</b> (M154, M86, M87): the candidates are the checks, the captures, the threats and <b>one safe move</b>${tr.safeMove ? ` (${esc(tr.safeMove)}, the safest quiet move, or the book's move when it is as safe)` : ''}. For each one Adam lists <b>all</b> his answers (U131), then continues only with <b>my forcing moves</b> (checks and captures), up to <b>${tr.searchDepth}</b> of them, and stops only at a <b>quiet position</b> (U121). ${tr.searchNodes || 0} positions in ${tr.searchMs || 0} ms.`
        : `Level ${tr.level}: every candidate, every reply and every next move, <b>${tr.searchDepth || tr.depth} moves deep</b>, then the captures and checks until the position is quiet (${tr.searchNodes || 0} positions in ${tr.searchMs || 0} ms)`,
        tr.extra ? `<b>Key moment</b> (${esc(tr.keyMoment.join(', '))}): 40% more time to calculate` : 'Not a key moment: normal time',
        'For each candidate Adam lists <b>all</b> of his replies and assumes the best one for him',
        `The position now is judged ${fmtV(tr.judgeNow)} (${word(tr.judgeNow)}) for ${side(me)}`])}`);
    if (det !== 'summary' && (CK.key || []).length) add('calc', 'Step 6 · Is this a key moment? (M88)', `<p class="lpq">A key moment deserves more calculation. Adam asks each trigger:</p>${(CK.key || []).map(ans).join('')}<p>${tr.extra ? `→ <b>Key moment</b>: forcing moves get ${tr.extra} more plies.` : '→ Not a key moment (or level 1): normal depth.'}</p>`, { sub: true });
    const calcList = det === 'summary' ? [] : tr.method === 'course' ? C.filter(c => c.out !== 'notcand') : C;
    for (const c of calcList) {
      const line = fenAfter(fen, [c.uci].concat(c.line.map(x => x.uci)));
      const ar = line.map((x, i) => [x.uci.slice(0, 2), x.uci.slice(2, 4), i % 2 ? 'his' : 'mine', String(i + 1)]);
      const reps = c.replies.slice().sort((a, b) => a.v - b.v);
      const top = reps.slice(0, 6).map(x => { const s = fenAfter(line[0] ? line[0].fen : fen, [x.uci])[0]; return `${esc(s ? s.san : x.uci)} ${x.bound ? '≥ ' : ''}${fmtV(x.v)}`; });
      const verdict = c.mate ? '<b class="lpgood">Checkmate: played at once.</b>' : c.draw ? 'Repeats a position or draws: worth 0 (−0.25 when Adam is not worse).'
        : c.stalemate && !c.replies.length ? 'Stalemate: worth 0.' : c.out === 'gate' ? `<b class="lpbad">Dropped</b>: more than ${(tr.gate / 100).toFixed(1)} below the best.` : c.out === 'mated' ? '<b class="lpbad">Dropped</b>: walks into mate.'
        : c.out === 'word' ? `<b class="lpbad">Dropped</b>: its word is <b>${word(c.calc)}</b>, the best is <b>${esc(tr.bestWord || '')}</b> (compare the words, U121).` : c.out === 'notcand' ? 'Not a candidate: a quiet move, and the one safe move is another.'
        : c.out === 'unsafe' ? `<b class="lpbad">Refused by the safety check</b>: the line leaves me ${(c.given / 100).toFixed(1)} down with no forced return.` : c.sac === 'judged' ? `<b class="lpgood">Kept</b>: a positional sacrifice of ${(c.given / 100).toFixed(1)}, judged sound (J1/J2).` : '<b class="lpgood">Kept</b> for the rules and the judgement terms.';
      const body = `<p>${chip(c.kind, KIND[c.kind])} candidate ${c.order + 1} of ${C.length}${c.spices.length ? ` · spice: ${esc(c.spices.join(', '))}` : ''}</p>
        ${c.replies.length ? `<p class="small">His replies: <b>${c.replies.length}</b> of ${c.replies.length + (c.cut ? c.cut.left : 0)} looked at${c.cut ? ` · <b>cut short</b>: after ${c.cut.after} repl${c.cut.after > 1 ? 'ies' : 'y'} this move was already ${((tr.best == null ? 0 : 260) / 100).toFixed(1)}+ worse than the best so far, so the other ${c.cut.left} were not needed` : ''}${c.floor != null ? '' : ''}.</p>
        <p class="small">Best for him first: ${top.join(' · ')}${reps.length > 6 ? ' …' : ''} <span class="muted">(≥ = proved at least this good for me; searching further was not needed)</span></p>` : ''}
        ${line.length > 1 ? `<p class="small">Expected line: <b>${line.map((x, i) => `${i + 1}. ${esc(x.san)}`).join(' ')}</b>, then quiet.</p>` : ''}
        <p>Value: <b>${fmtV(c.calc)}</b> (${word(c.calc)}) · ${c.nodes} positions · ${verdict}</p>`;
      add('calc', `Step 6 · Calculate ${c.san}`, body, { ar, cand: c.uci });
      if (det === 'ply' && line.length) line.forEach((x, i) => add('calc', `Step 6 · ${c.san}: ply ${i + 1} of ${line.length}`,
        `<p>${i % 2 ? 'His reply' : i ? 'My next move' : 'My candidate'}: <b>${esc(x.san)}</b></p><p class="small">Line so far: ${line.slice(0, i + 1).map(y => esc(y.san)).join(' ')}</p>${i === line.length - 1 ? `<p>Quiet position. Judged <b>${fmtV(c.calc)}</b> (${word(c.calc)}) for ${side(me)}.</p>` : ''}`,
        { fen: x.fen, mv: x.uci, ar: [[x.uci.slice(0, 2), x.uci.slice(2, 4), i % 2 ? 'his' : 'mine', String(i + 1)]], sub: true, ply: true }));
    }
    // the names of the tactics each move creates (part 04) and of the mates (part 05)
    {
      const named = C.filter(c => (c.motifs || []).length || c.mateName || c.lineMate || c.book);
      const tag = c => [].concat(c.mateName ? [`mate: ${c.mateName.name}`] : [], c.lineMate ? [`the line ends in ${c.lineMate.name}`] : [], (c.motifs || []).map(q => q.name), c.book ? [`book move (${c.book.n}× in the course, ${c.book.src})`] : []);
      add('calc', 'Step 6 · Name the tactics', `<p class="lpq">What pattern does each move make? Fork, pin, skewer, x-ray, discovered attack, back rank, removing the guard, overload, trapped piece, decoy, deflection, intermediate move, quiet move, promotion, threat of mate (the Tactics lessons), and which mate (the Checkmates lessons).</p>
        ${named.length ? `<table class="lpt"><tr><th>Move</th><th>Pattern</th></tr>${named.map(c => `<tr class="${c.out ? 'out' : ''}"><td><b>${esc(c.san)}</b></td><td>${esc(tag(c).join(' · '))}</td></tr>`).join('')}</table>` : '<p class="small">No move here makes a named pattern.</p>'}`,
        { ar: named.filter(c => !c.out).map(c => [c.uci.slice(0, 2), c.uci.slice(2, 4), 'spice']) });
      if (det !== 'summary') for (const c of named) {
        const items = (c.motifs || []).map(q => ({ n: q.name, w: q.why, l: q.lessons, sq: q.sq || [], ar: q.ar || [] }));
        if (c.mateName) items.unshift({ n: c.mateName.name, w: c.mateName.why, l: c.mateName.lessons, sq: [], ar: [] });
        if (c.lineMate) items.push({ n: c.lineMate.name, w: 'at the end of the expected line: ' + c.lineMate.why, l: c.lineMate.lessons, sq: [], ar: [] });
        items.forEach(q => add('calc', `Step 6 · ${c.san}: ${q.n}`, `<p>${chip('spice', q.n)} <b>${esc(c.san)}</b></p><p>${esc(q.w)}.</p><p class="small">${lessons(q.l)}</p>`,
          { ar: [[c.uci.slice(0, 2), c.uci.slice(2, 4), 'spice']].concat(q.ar), sq: q.sq, sub: true }));
      }
    }
    const kept = C.filter(c => !c.out), out = C.filter(c => c.out && c.out !== 'notcand');
    const valRows = C.slice().sort((a, b) => b.calc - a.calc);
    const sf = tr.safety || { blocked: [], allowed: [] };
    add('gate', tr.method === 'course' ? 'Step 6 · Compare the words, then the safety check' : `Step 6 · Tactics first: the ${(tr.gate / 100).toFixed(1)}-pawn gate and the safety check`, `<p class="lpq">${tr.method === 'course'
        ? `Each line ends in one word: winning, better, equal, worse, losing. Only the moves with the best word (<b>${esc(tr.bestWord || '')}</b>) stay; compare the words, not the moves (U121, U136).`
        : `Only moves within ${(tr.gate / 100).toFixed(1)} pawn of the best calculated value (${fmtV(tr.best)}) stay.`} A rule can never pay for lost material (U230).</p>
      <p class="small"><b>Safety check</b>: a move whose expected line leaves me 1.5 pawns or more down without mate is a sacrifice. It is played only as a positional pawn or exchange sacrifice that the judgement terms J1/J2 find paid for (U158, U159), or when every other move is worse. A queen or a piece is never given for "compensation".
      ${sf.blocked.length ? `<br><b class="lpbad">Refused</b>: ${sf.blocked.map(esc).join('; ')}` : '<br>Nothing refused in this position.'}${sf.allowed.length ? `<br><b class="lpgood">Judged sound</b>: ${sf.allowed.map(esc).join('; ')}` : ''}</p>
      <p class="small"><b class="lpgood">Kept ${kept.length}</b>: ${kept.map(c => `${esc(c.san)} ${fmtV(c.calc)}`).join(' · ') || 'none'}</p>
      <p class="small"><b class="lpbad">Dropped ${out.length}</b>: ${out.map(c => `${esc(c.san)} ${fmtV(c.calc)}`).join(' · ') || 'none'}</p>
      ${det === 'summary' ? `<table class="lpt"><tr><th>Move</th><th>Kind</th><th>Value</th><th>Line</th></tr>${valRows.map(c => `<tr class="${c.out ? 'out' : ''}"><td>${esc(c.san)}</td><td>${c.kind}</td><td>${fmtV(c.calc)}</td><td>${esc(c.line.map(x => x.san).join(' '))}</td></tr>`).join('')}</table>` : ''}`,
      { ar: kept.map(c => [c.uci.slice(0, 2), c.uci.slice(2, 4), 'kept']).concat(out.filter(c => c.kind !== 'safe' || S.safe).map(c => [c.uci.slice(0, 2), c.uci.slice(2, 4), 'out'])) });

    // the room's rules on each kept move
    const ranked = kept.slice().sort((a, b) => b.score - a.score);
    const ruleList = det === 'summary' ? ranked.slice(0, 4) : ranked;
    const ruleTxt = c => ((c.rules || []).length ? `<table class="lpt"><tr><th>Points</th><th>Why</th></tr>${c.rules.slice().sort((a, b) => b.v - a.v).map(x => `<tr class="${x.v > 0 ? 'pos' : x.v < 0 ? 'neg' : ''}"><td>${x.v > 0 ? '+' : ''}${x.v}</td><td>${esc(x.why)}</td></tr>`).join('')}</table>` : '<p class="muted small">No rule of the room fired on this move.</p>')
      + ((c.judg || []).length ? `<p class="small"><b>Judgement terms</b> (measure × weight = points)</p><table class="lpt"><tr><th>Measure</th><th>Weight</th><th>Points</th><th>Why</th></tr>${c.judg.slice().sort((a, b) => b.v - a.v).map(x => `<tr class="${x.v > 0 ? 'pos' : x.v < 0 ? 'neg' : ''}"><td>${x.f}</td><td>${x.w}</td><td>${x.v > 0 ? '+' : ''}${x.v}</td><td>${esc(x.why)}</td></tr>`).join('')}</table>` : '<p class="muted small">No judgement term measured anything on this move.</p>');
    ruleList.forEach((c, i) => add('rules2', `Rules on ${c.san} (${i + 1}/${ruleList.length})`,
      `<p class="small">Calculated ${fmtV(c.calc)} · rules ${c.ruleSum >= 0 ? '+' : ''}${(c.ruleSum / 100).toFixed(2)} · judgement ${(c.judgSum || 0) >= 0 ? '+' : ''}${((c.judgSum || 0) / 100).toFixed(2)}${c.kind !== 'safe' ? ' · +0.03 because it asks a question (forcing)' : ''} = <b>${fmtV(c.score)}</b></p>${ruleTxt(c)}`,
      { ar: [[c.uci.slice(0, 2), c.uci.slice(2, 4), c.uci === tr.pick ? 'pick' : 'kept']] }));
    const mateFirst = pick && pick.mate;
    add('choose', 'When rules collide: the ranking', `<p class="lpq">Order of the course (M152): tactics first${mateFirst ? ' — a mate is played at once' : ''}; then the room's rules choose. Of two equal moves, the one that asks more wins.</p>
      <table class="lpt"><tr><th>#</th><th>Move</th><th>Calc</th><th>Rules</th><th>Judgement</th><th>Total</th></tr>${ranked.slice(0, det === 'summary' ? 6 : 12).map((c, i) => `<tr class="${c.uci === tr.pick ? 'pick' : ''}"><td>${i + 1}</td><td>${esc(c.san)}</td><td>${fmtV(c.calc)}</td><td>${c.ruleSum >= 0 ? '+' : ''}${(c.ruleSum / 100).toFixed(2)}</td><td>${(c.judgSum || 0) >= 0 ? '+' : ''}${((c.judgSum || 0) / 100).toFixed(2)}</td><td><b>${fmtV(c.score)}</b></td></tr>`).join('')}</table>`,
      { ar: ranked.slice(0, 3).map((c, i) => [c.uci.slice(0, 2), c.uci.slice(2, 4), i ? 'kept' : 'pick', String(i + 1)]) });
    const s7 = L(7);
    add('safety', 'Step 7 · His checks, captures and threats against my move', `<p class="lpq">Before letting go: what is his best answer?${lessons(s7.lessons)}</p>${li(s7.found.map(esc))}`, { ar: s7.marks.ar });
    addChecks(7, 'safety', 'Step 7');
    const ph8 = `<p>${chip('pick', 'Adam plays')} <b class="lpbig">${esc(r.san)}</b></p>${li(r.reasons.map(esc))}
      <p class="small">Verdict: <b>${esc(r.verdict)}</b> · plan: ${esc(r.mode)}</p>`;
    let cmp = '';
    if (!isAdam && played) {
      const mine = byU(played);
      const same = played.slice(0, 4) === tr.pick.slice(0, 4);
      const rank = mine && !mine.out ? ranked.findIndex(c => c.uci === mine.uci) + 1 : 0;
      cmp = same ? `<p class="lpgood"><b>${esc(W.name)} played the same move.</b></p>`
        : mine ? `<p><b>${esc(W.name)}</b> played <b>${esc(mine.san)}</b>: calculated ${fmtV(mine.calc)} (${word(mine.calc)})${mine.out ? `, <b class="lpbad">dropped by Adam's gate</b>` : `, Adam's #${rank} of ${ranked.length}`}. Difference: ${((pick.calc - mine.calc) / 100).toFixed(2)} pawns.</p>
          ${(mine.rules || []).length ? `<p class="small">Rules on that move: ${mine.rules.map(x => `${esc(x.why)} ${x.v > 0 ? '+' : ''}${x.v}`).join(' · ')}</p>` : ''}` : '';
    }
    add('play', 'Step 8 · Play', ph8 + cmp, { ar: [[tr.pick.slice(0, 2), tr.pick.slice(2, 4), 'pick']].concat(!isAdam && played && played.slice(0, 4) !== tr.pick.slice(0, 4) ? [[played.slice(0, 2), played.slice(2, 4), 'played']] : []) });
    // the move on the board
    const after = played ? fenAfter(fen, [played])[0] : null;
    if (after) add('play', `Played: ${after.san}`, `<p><b>${esc(W.name)}</b> played <b>${esc(after.san)}</b>.</p>`, { fen: after.fen, mv: after.uci });
    stepsCache[ck] = S.detail === 'course' ? courseSteps(courseOrder(steps, r), r, p) : courseOrder(steps, r);
    return stepsCache[ck];
  }

  /* ---------- the same thinking, in the order the course teaches it (play/course-explain.js) ---------- */
  function courseOrder(steps, r) {
    const ph = CourseExplain.of(r.phase.name), found = CourseExplain.found(r);
    const keyOf = s => CourseExplain.key(r.phase.name, s.k || s.g, r.san);
    const out = steps.filter(s => s.g === 'start');
    ph.steps.forEach((cs, i) => {
      const mine = steps.filter(s => s.g !== 'start' && keyOf(s) === cs.key), first = mine[0] || { fen: r.trace.fen, mv: '', sq: [], ar: [] };
      out.push({ card: true, g: 'c-' + cs.key, t: /^Step \d/.test(cs.name) ? cs.name : `${i + 1}. ${cs.name}`, fen: first.fen, mv: first.mv, sq: first.sq, ar: first.ar,
        h: window.AdamLessons ? AdamLessons.link(`<p class="lpq">The course teaches (${esc(cs.lesson)}):</p>${li(cs.lines.map(esc))}<p class="small"><b>What Adam found here</b></p>${found[cs.key] ? li(found[cs.key].map(esc)) : '<p class="muted small">nothing special in this step</p>'}`) : li(cs.lines.map(esc)) });
      mine.forEach(s => out.push(Object.assign(s, { g: 'c-' + cs.key, t: s.t.replace(/^Step \d+(\.\d+)? · /, '') })));
    });
    return out.concat(steps.filter(s => s.g !== 'start' && !ph.steps.some(cs => cs.key === keyOf(s))));
  }

  /* "Course steps": only what the course says to do on every move, one step each, with the answer in this position.
     The opening starts with the five basic questions of B13. */
  function courseSteps(all, r, p) {
    const cards = all.filter(s => s.g === 'start' || /^c-/.test(s.g) && s.card);
    const played = all.filter(s => /^Played: /.test(s.t)).slice(-1).map(s => Object.assign({}, s, { g: cards[cards.length - 1].g }));
    if (CourseExplain.of(r.phase.name) !== CourseExplain.of('opening')) return cards.concat(played);
    const ask = CourseExplain.of('opening').steps[0], at = cards.findIndex(s => s.g === 'c-' + ask.key), base = cards[at];
    const answers = askAnswers(r, p);
    const qs = ask.lines.map((q, i) => Object.assign({}, base, { t: `Question ${i + 1} of ${ask.lines.length}`,
      h: `<p class="lpq">Before every move (B13):</p><p><b>${esc(q)}</b></p><p class="lpans">→ ${esc(answers[i] || '')}</p>` }));
    return cards.slice(0, at).concat(qs, cards.slice(at + 1), played);
  }
  function askAnswers(r, p) {
    const fen = r.trace.fen, me = r.trace.me, rights = fen.split(' ')[2], c = new Chess(fen);
    const sides = col => [[col === 'w' ? 'K' : 'k', 'king side'], [col === 'w' ? 'Q' : 'q', 'queen side']].filter(x => rights.includes(x[0])).map(x => x[1]).join(' and ');
    const home = col => (col === 'w' ? ['b1:n', 'g1:n', 'c1:b', 'f1:b'] : ['b8:n', 'g8:n', 'c8:b', 'f8:b']).filter(x => { const [q, t] = x.split(':'), pc = c.get(q); return pc && pc.color === col && pc.type === t; }).length;
    const other = me === 'w' ? 'b' : 'w', loop2 = (r.loop.find(x => x.step === 2) || { found: [] }).found;
    let from = r.trace.pick.slice(0, 2), again = false;
    for (let i = p - 2; i >= 0; i -= 2) if (G.moves[i].slice(2, 4) === from) { again = true; break; }
    const pc = c.get(from), name = pc ? PN[pc.type] : 'piece';
    return [
      sides(me) ? `I may still castle on the ${sides(me)}.` : 'I have no castling right left (castled already, or the king or rooks moved).',
      !loop2[1] || loop2[1] === 'mine: none' ? 'Nothing of mine is loose.' : 'Loose / attacked, ' + loop2[1],
      sides(other) ? `He may still castle on the ${sides(other)}.` : 'He has no castling right left.',
      `Knights and bishops still on their starting squares: mine ${home(me)}, his ${home(other)}.`,
      again ? `Yes: the ${name} on ${from} has moved before, and ${r.san} moves it again.` : `No: with ${r.san} the ${name} moves for the first time${p < 2 ? '' : ' from its square'}.`,
    ];
  }

  /* ---------- the board with marks ---------- */
  const flipped = () => G && ((G.persp || (G.mode === 'cvc' ? 'w' : G.color)) === 'b') !== !!G.flip;   // G.persp: the side at the bottom of the game board, when it is not the player's colour
  function boardHTML(st) {
    const fl = flipped(), files = 'abcdefgh', rows = st.fen.split(' ')[0].split('/');
    const grid = rows.map(r => { const o = []; for (const ch of r) { if (/\d/.test(ch)) for (let i = 0; i < +ch; i++) o.push(null); else o.push(ch); } return o; });
    const marks = {}; if (S.marks) st.sq.forEach(([q, k]) => { (marks[q] = marks[q] || []).push(k); });
    const mv = st.mv || '';
    let h = '';
    for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
      const R = fl ? 7 - r : r, F = fl ? 7 - f : f, sq = files[F] + (8 - R), p = grid[R][F];
      const cls = ['sq', (f + r) % 2 ? 'dk' : 'lt'];
      if (mv.slice(0, 2) === sq) cls.push('hfrom'); if (mv.slice(2, 4) === sq) cls.push('hto');
      (marks[sq] || []).forEach(k => cls.push('lm-' + k));
      const co = (f === 0 ? `<em class="rk">${8 - R}</em>` : '') + (r === 7 ? `<em class="fl">${files[F]}</em>` : '');
      h += `<div class="${cls.join(' ')}" data-sq="${sq}">${co}${p ? `<span class="pc ${p === p.toUpperCase() ? 'w' : 'b'} p-${p.toUpperCase()}"></span>` : ''}</div>`;
    }
    const xy = q => { const f = q.charCodeAt(0) - 97, rk = +q[1] - 1; return fl ? [7 - f + 0.5, rk + 0.5] : [f + 0.5, 7 - rk + 0.5]; };
    const arrows = (S.marks ? st.ar : []).map(([a, b, k, lab]) => {
      const [x1, y1] = xy(a), [x2, y2] = xy(b), dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len;
      const sx = x1 + ux * 0.25, sy = y1 + uy * 0.25, ex = x2 - ux * 0.32, ey = y2 - uy * 0.32;
      const lx = x1 + dx * 0.5, ly = y1 + dy * 0.5;
      return `<g class="la a-${k}"><line x1="${sx.toFixed(2)}" y1="${sy.toFixed(2)}" x2="${ex.toFixed(2)}" y2="${ey.toFixed(2)}" marker-end="url(#lph-${k})"/>${lab ? `<circle cx="${lx.toFixed(2)}" cy="${ly.toFixed(2)}" r=".22"/><text x="${lx.toFixed(2)}" y="${(ly + 0.09).toFixed(2)}">${esc(lab)}</text>` : ''}</g>`;
    }).join('');
    const kinds = ['his', 'threat', 'tq', 'check', 'capture', 'safe', 'spice', 'kept', 'out', 'pick', 'mine', 'played'];
    const defs = `<defs>${kinds.map(k => `<marker id="lph-${k}" class="a-${k}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="2.6" markerHeight="2.6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z"/></marker>`).join('')}</defs>`;
    return `<div class="board lpboard" id="lpboard" data-mv="${mv.slice(0, 4)}" data-pos="${esc(st.fen.split(' ')[0])}">${h}<svg class="lparrows" viewBox="0 0 8 8" aria-hidden="true">${defs}${arrows}</svg></div>`;
  }

  /* ---------- the card ---------- */
  const ICON = { guard: '🛡', strike: '⚔', read: '👁', aim: '🎯', improve: '♞', move: '♟', tactics: '⚔', count: '🔢', passers: '♙', king: '♔', pieces: '♜', ask: '❓', centre: '🏰', knights: '♞', bishops: '♝' };
  const groupsFor = r => [['start', '▶', 'Start']].concat(CourseExplain.of(r.phase.name).steps.map(s => ['c-' + s.key, ICON[s.key] || '•', (/^Step \d/.test(s.name) ? s.name.split(': ')[1] : s.name.split(/[:,]/)[0])]));
  function html() {
    if (!S.on) return '';
    return `<section class="card lp" id="lp">${inner()}</section>`;
  }
  function inner() { return CourseExplain.ref(card()); }
  function card() {
    const head = `<div class="chead"><h2>🎓 Learn while playing</h2><button class="lpx" data-lp="off" aria-label="Turn off Learn while playing">Off</button></div>`;
    if (!G || !G.moves.length) return head + '<p class="muted small">Adam\'s thinking appears here after the first move.</p>';
    if (ply < 0 || ply > lastPly()) ply = lastPly();
    const W = who(ply), r = T[ply];
    const moveNav = `<div class="lpmv">
      <button data-lp="m0" aria-label="First move" ${ply <= 0 ? 'disabled' : ''}>⏮</button>
      <button data-lp="m-" aria-label="Previous move" ${ply <= 0 ? 'disabled' : ''}>⏪</button>
      <span class="lpmn"><b>${ply >= G.moves.length ? 'Your move: Adam suggests' : Math.floor(ply / 2) + 1 + (ply % 2 ? '… ' : '. ') + esc(sanOf(ply))}</b><small>${ply >= G.moves.length ? 'the position on the board' : esc(W.name) + ' · move ' + (ply + 1) + ' of ' + (lastPly() + 1)}</small></span>
      <button data-lp="m+" aria-label="Next move" ${ply >= lastPly() ? 'disabled' : ''}>⏩</button>
      <button data-lp="mlive" class="${live ? 'on' : ''}" aria-label="Latest move, follow the game">${live ? '● Live' : '⏭ Live'}</button></div>`;
    if (!r) { ensure(ply); return head + moveNav + `<p class="muted small lpwait">Adam is thinking about this position…</p>`; }
    if (r.error) return head + moveNav + `<p class="perr">Adam could not explain this move: ${esc(r.error)}</p>`;
    if (!r.trace) return head + moveNav + '<p class="muted small">No thinking for this move (the game was over).</p>';
    const steps = build(ply); if (step >= steps.length) step = steps.length - 1; if (step < 0) step = 0;
    const st = steps[step], GROUPS = groupsFor(r);
    const groupNav = `<div class="lpgr" role="tablist">${GROUPS.filter(g => steps.some(s => s.g === g[0])).map(g => `<button data-lp="g" data-g="${g[0]}" class="${g[0] === st.g ? 'on' : ''}" title="${esc(g[2])}">${g[1]}<small>${esc(g[2])}</small></button>`).join('')}</div>`;
    const stepNav = `<div class="lpsn">
      <button data-lp="s0" aria-label="First step" ${step === 0 ? 'disabled' : ''}>⏮</button>
      <button data-lp="s-" aria-label="Previous step" ${step === 0 && ply <= 0 ? 'disabled' : ''}>◀</button>
      <button data-lp="play" class="lpplay ${playing ? 'on' : ''}" aria-label="${playing ? 'Pause' : 'Play the explanation'}">${playing ? '⏸' : '▶'}</button>
      <button data-lp="s+" aria-label="Next step">▶</button>
      <button data-lp="s9" aria-label="Last step" ${step === steps.length - 1 ? 'disabled' : ''}>⏭</button></div>
      <label class="lpscrub"><span>Step <b>${step + 1}</b> / ${steps.length}</span><input type="range" min="1" max="${steps.length}" value="${step + 1}" data-lp="scrub" aria-label="Go to step"></label>`;
    const opts = `<details class="lpopt"><summary>⚙ Options</summary>
      <div class="lpo"><span>View</span>${seg('view', [['steps', 'Step by step'], ['full', 'Full list']])}</div>
      <div class="lpo"><span>Detail</span>${seg('detail', [['course', 'Course steps'], ['summary', 'Summary'], ['detailed', 'Every move'], ['ply', 'Every ply']])}</div>
      <div class="lpo"><span>Autoplay speed</span>${seg('speed', [[0.5, '0.5×'], [1, '1×'], [2, '2×'], [4, '4×']])}</div>
      <div class="lpo"><span>Adam's level for other players' moves</span>${seg('level', [[1, '1'], [2, '2'], [3, '3'], [4, '4']])}</div>
      <div class="lpo"><span>How Adam calculates other players' moves</span>${seg('method', [['course', 'Course method'], ['engine', 'Deep']])}</div>
      ${tog('marks', 'Arrows and marks on the board')}${tog('safe', 'Show safe (quiet) moves as arrows too')}${tog('auto', 'Autoplay each new move')}
      ${G.mode === 'cvc' ? tog('hold', 'Computer vs computer waits while the explanation plays') : ''}</div></details>`;
    const legend = `<div class="lplg"><span class="a-mine">my move</span><span class="a-his">his move</span><span class="a-check">check</span><span class="a-capture">capture</span><span class="a-tq">threat (candidate)</span><span class="a-threat">his threat</span><span class="a-kept">kept</span><span class="a-out">dropped</span><span class="a-pick">chosen</span></div>`;
    let body;
    if (S.view === 'full') {
      body = `<div class="lpfull">${steps.map((s, i) => `<div class="lpst ${i === step ? 'on' : ''} ${s.sub ? 'sub' : ''}" data-lp="go" data-i="${i}"><h3><i>${i + 1}</i>${esc(s.t)}</h3>${i === step || !s.ply ? `<div class="lpb">${s.h}</div>` : ''}</div>`).join('')}</div>`;
    } else body = `<div class="lpst on"><h3><i>${step + 1}</i>${esc(st.t)}</h3><div class="lpb">${st.h}</div></div>`;
    return head + moveNav + stepNav + groupNav + body + legend + opts;
  }
  const seg = (k, L) => `<div class="lpseg">${L.map(([v, t]) => `<button data-lp="set" data-k="${k}" data-v="${v}" class="${String(S[k]) === String(v) ? 'on' : ''}">${t}</button>`).join('')}</div>`;
  const tog = (k, t) => `<label class="lptg"><input type="checkbox" data-lp="tog" data-k="${k}" ${S[k] ? 'checked' : ''}><span>${esc(t)}</span></label>`;
  function sanOf(p) {
    const c = new Chess(G.fens[p]), u = G.moves[p]; let m = null;
    try { m = c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); } catch (e) { m = null; }
    return m ? m.san : u;
  }

  /* one board only: the step's position, arrows and marks are laid over the game board. It is taken away when the
     explanation has finished or the player touches the board, so the move is made on the real position. */
  function paint() {
    const o = document.getElementById('pbover'); if (!o) return;
    const s = S.on && !peek && stepsNow(), st = s && s[step];
    const rest = st && !playing && ply === lastPly() && step === s.length - 1;
    o.innerHTML = st && !rest ? boardHTML(st) : '';
  }
  function render() {
    paint();
    const el = document.getElementById('lp'); if (!el) return;
    const sy = el.querySelector('.lpfull') ? el.querySelector('.lpfull').scrollTop : 0;
    const openOpt = el.querySelector('.lpopt') && el.querySelector('.lpopt').open;
    el.innerHTML = inner();
    document.dispatchEvent(new Event('learnplay:render'));
    if (openOpt) { const o = el.querySelector('.lpopt'); if (o) o.open = true; }
    const f = el.querySelector('.lpfull'); if (f) { f.scrollTop = sy; const on = f.querySelector('.lpst.on'); if (on && (on.offsetTop < f.scrollTop || on.offsetTop > f.scrollTop + f.clientHeight - 40)) f.scrollTop = on.offsetTop - 8; }
  }

  /* ---------- moving through steps and moves ---------- */
  const stepsNow = () => (T[ply] && T[ply].trace ? build(ply) : null);
  function goMove(p, atEnd) {
    p = Math.max(0, Math.min(lastPly(), p)); live = p === lastPly() && live;
    ply = p; step = 0; ensure(p);
    if (atEnd) { const s = stepsNow(); if (s) step = s.length - 1; }
    render();
  }
  function next() {
    const s = stepsNow(); if (!s) return false;
    if (step < s.length - 1) { step++; render(); return true; }
    if (ply < lastPly()) { live = false; goMove(ply + 1); if (ply === lastPly()) live = true; render(); return true; }
    return false;
  }
  function prev() {
    if (step > 0) { step--; render(); return; }
    if (ply > 0) { live = false; goMove(ply - 1, true); }
  }
  const delay = () => {
    const s = stepsNow(), st = s && s[step];
    const n = st ? st.h.replace(/<[^>]+>/g, '').length : 200;                  // longer steps stay longer
    return Math.max(1200, Math.min(7000, 900 + n * 18)) / S.speed;
  };
  function tick(fresh) {
    clearTimeout(timer); timer = null;
    if (!playing) return;
    if (!stepsNow()) return;                 // waiting for Adam: ensure() calls tick again
    timer = setTimeout(() => { if (!playing) return; if (next()) tick(); else { playing = false; render(); } }, fresh ? 600 / S.speed : delay());
  }
  function stop() { playing = false; clearTimeout(timer); timer = null; }

  function act(a, el) {
    const wasPeek = peek; peek = false;
    if (wasPeek && a === 's+' && G && G.hold) { stop(); render(); return; }   // first press only brings the explanation board back
    if (a === 'off') { S.on = false; save(); stop(); if (window.Play && Play.redraw) Play.redraw(); return; }
    if (a === 's+') { stop(); next(); }
    else if (a === 's-') { stop(); prev(); }
    else if (a === 's0') { stop(); step = 0; render(); }
    else if (a === 's9') { stop(); const s = stepsNow(); if (s) step = s.length - 1; render(); }
    else if (a === 'm-') { stop(); live = false; goMove(ply - 1); }
    else if (a === 'm+') { stop(); live = false; goMove(ply + 1); }
    else if (a === 'm0') { stop(); live = false; goMove(0); }
    else if (a === 'mlive') { live = true; goMove(lastPly()); if (G && G.hold) { stop(); peek = true; render(); } }   // back to the position on the board
    else if (a === 'play') { playing = !playing; if (playing) { const s = stepsNow(); if (s && step >= s.length - 1 && ply >= lastPly()) step = 0; tick(true); } else stop(); render(); }
    else if (a === 'g') { stop(); const s = stepsNow(); if (s) { const i = s.findIndex(x => x.g === el.dataset.g); if (i >= 0) step = i; } render(); }
    else if (a === 'go') { stop(); step = +el.dataset.i; render(); }
    else if (a === 'set') { const k = el.dataset.k; let v = el.dataset.v; if (k === 'speed' || k === 'level') v = +v; S[k] = v; save(); if (k === 'detail') step = 0; if (k === 'level' || k === 'method') { for (const x in T) if (!who(+x).adamLevel) delete T[x]; ensure(ply); } render(); if (playing) tick(); }
  }

  /* computer vs computer: wait for the explanation of the latest move before the next move */
  const holding = () => S.on && S.hold && playing && live;
  const idle = () => new Promise(res => { const t = setInterval(() => { if (!holding() || (ply === lastPly() && stepsNow() && step >= stepsNow().length - 1)) { clearInterval(t); res(); } }, 200); });

  /* ---------- events (the card lives inside #main, which play.js redraws) ---------- */
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('#lp [data-lp]'); if (!b || b.dataset.lp === 'scrub' || b.dataset.lp === 'tog') return;
    if (b.tagName === 'SUMMARY') return;
    act(b.dataset.lp, b);
  });
  document.addEventListener('input', e => {
    const r = e.target.closest && e.target.closest('#lp [data-lp="scrub"]'); if (!r) return;
    stop(); step = +r.value - 1; const lb = r.parentNode.querySelector('b'); if (lb) lb.textContent = r.value;
    peek = false; clearTimeout(scrubT); scrubT = setTimeout(render, 60);
  });
  let scrubT = null;
  document.addEventListener('change', e => {
    const t = e.target.closest && e.target.closest('#lp [data-lp="tog"]'); if (!t) return;
    S[t.dataset.k] = t.checked; save(); for (const x in stepsCache) delete stepsCache[x]; render();
  });
  document.addEventListener('keydown', e => {
    if (!S.on || !document.getElementById('lp') || /INPUT|TEXTAREA|SELECT/.test((e.target.tagName || ''))) return;
    if (e.key === 'ArrowRight') { stop(); next(); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { stop(); prev(); e.preventDefault(); }
    else if (e.key === 'ArrowUp' && e.shiftKey) { stop(); live = false; goMove(ply - 1); e.preventDefault(); }
    else if (e.key === 'ArrowDown' && e.shiftKey) { stop(); live = false; goMove(ply + 1); e.preventDefault(); }
  });


  window.LearnPlay = {
    html, game, got, ensure,
    moved, paint,
    touch() { if (!S.on) return; peek = true; stop(); render(); },
    holding, idle,
    get on() { return S.on; }, set on(v) { S.on = !!v; save(); if (!v) stop(); else moved(); },
    settings: () => Object.assign({}, S),
    state: () => ({ ply, step, live, playing, steps: stepsNow() ? stepsNow().length : 0, title: stepsNow() ? stepsNow()[step].t : null, have: Object.keys(T).map(Number) }),
    go(p, s) { stop(); live = false; peek = false; ply = p; step = s || 0; ensure(p); render(); },   // for tests
    act,
  };
})();
