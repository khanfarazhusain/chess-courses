'use strict';
/* Play tab: a full game against any engine in engines/ (Adam, Stockfish 19, Patricia, Lc0, Maia-3, DSC,
 * chess-autocomplete 91M / 350M), with each engine's own strength setting.
 *
 * Rules come from chess.js (practice/chess.js): legal moves, check, mate, stalemate, castling, en passant,
 * promotion, 50-move rule, threefold repetition and insufficient material.
 * The engines run in their own Web Workers (engines/engines.js), so the screen never freezes while they think.
 *
 * Two modes: you vs computer, and computer vs computer (pick the engine and strength of each side and watch,
 * with pause, one move at a time, speed and a new game). "Play with coach" (play/coach.js) shows Adam's
 * thinking for every move, step by step, on its own board.
 *
 * Saved on the phone in localStorage['chesscourse.play.v1']:
 *   { v:1, set:{eng, color, s:{engine id: strength settings}, mode:'human'|'cvc', cvc:{w:{eng, ss:{id: settings}}, b:{...}}, speed},
 *     game:{...the game in progress...}, hist:[results, newest first] }
 * Hook: window.Play.onResult = r => {...}  is called after every finished game with
 *   { date, eng, engName, level, color, result:'1-0'|'0-1'|'1/2-1/2', score:1|0.5|0, why, moves, rated, oppElo, eloBefore, eloAfter, xp }
 */
(function () {
  const PKEY = 'chesscourse.play.v1';
  const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const escp = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const myElo = () => (window.Progress ? Progress.get().elo : 800);
  const temp = s => (s.varied ? 1 : 0);

  /* ---------- the engines and their strength settings ----------
     kind: 'elo'   = a real playing-strength setting (Elo) from the engine itself
           'nodes' = search size (Lc0), not an Elo
           'imit'  = the rating of the players the model copies (a model input), not a measured Elo   */
  const ADAM_LV = [[1, 'Verify only'], [2, 'Short lines'], [3, 'Full loop'], [4, 'Deep'], [5, 'Max']];
  const ADAM3_LV = [[1, 'Sharp reply'], [2, 'All replies'], [3, 'Until quiet'], [4, 'Second look'], [5, 'Three moves ahead']];
  const HOR_LV = [[1, 'depth 2'], [2, 'Bullet'], [3, 'Blitz'], [4, 'Rapid'], [5, '3 s']];
  const FHK_LV = [[1, 'depth 2'], [2, 'depth 4'], [3, '0.3 s'], [4, '1 s'], [5, '3 s']];
  const ENG = [
    { id: 'adam2', name: 'Adam 2.0', ic: '🧑‍🏫', tag: 'Rule-based coach · built in · explains every move',
      note: 'Adam 2.0 plays by the course\'s own rules and explains every move. Level = how far it calculates. It has no measured Elo, so games do not change your rating.',
      def: { level: 3, method: 'engine' },
      opts: (s, G) => ({ level: s.level, method: s.method || 'engine', opening: s.opening || '', moves: G.moves.slice(), fens: G.fens.slice(0, -1) }),
      level: s => `Level ${s.level} · ${(ADAM_LV.find(x => x[0] === s.level) || ADAM_LV[2])[1]}${s.method === 'course' ? ' · course method' : ''}`, eloOf: () => null },
    { id: 'adam4', name: 'Adam 4.0', ic: '🎓', tag: 'Course method only · you can repeat every step',
      note: 'Adam 4.0 calculates only the way the course teaches: checks, captures, threats and one safe move, their every reply, checks and captures until quiet, then a second look. It is weaker than Adam 2.0. Each level adds one step of the method. Games do not change your rating.',
      def: { level: 5 }, opts: (s, G) => ({ level: s.level || 5, opening: s.opening || '', moves: G.moves.slice(), fens: G.fens.slice(0, -1) }),
      level: s => `Level ${s.level || 5} · ${ADAM3_LV[(s.level || 5) - 1][1]}`, eloOf: () => null },
    { id: 'fhk', name: 'FHK', ic: '🚀', tag: 'Own engine · built in · strong, and says why',
      note: 'FHK is our own engine with its own neural network. Levels 1 and 2 look only a few half-moves ahead; levels 3 to 5 think for a fixed time and are very strong. After each move it gives its reasons. It has no measured Elo here, so games do not change your rating.',
      def: { level: 5 }, opts: (s, G) => ({ level: s.level, moves: G.moves.slice(), fens: G.fens.slice(0, -1) }),
      level: s => `Level ${s.level} · ${FHK_LV[s.level - 1][1]}`, eloOf: () => null },
    { id: 'horizon', name: 'Horizon', ic: '🌅', tag: 'Own engine · built in · light, and says why',
      note: 'Horizon is our own light engine from the Lightning Chess app. It starts with the course\'s opening book, then calculates by itself. Level 1 looks 2 half-moves ahead; Bullet, Blitz and Rapid are its own settings (4, 6 and 7 half-moves); level 5 always thinks 3 seconds. After each move it gives its reasons. It is much weaker than FHK and Adam 2.0: in our test it lost 118 of 120 games to Adam 2.0 (level 3), but won 111 of 120 against Stockfish set to 1500. It has no measured Elo here, so games do not change your rating.',
      def: { level: 3 }, opts: (s, G) => ({ level: s.level, moves: G.moves.slice(), fens: G.fens.slice(0, -1) }),
      level: s => `Level ${s.level} · ${HOR_LV[s.level - 1][1]}`, eloOf: () => null },
    { id: 'stockfish', name: 'Stockfish 19', ic: '🐟', tag: 'Engine · very strong',
      note: 'The strongest engine here. Its Elo setting is Stockfish\'s own (UCI_Elo, 1320-3190). Below 1320 use Skill level 0-20 instead. It plays like an engine, not like a human.',
      def: { mode: 'elo', elo: 1500, skill: 5 },
      opts: s => s.mode === 'skill' ? { skill: s.skill, movetime: 600 } : { elo: s.elo, movetime: 700 },
      level: s => s.mode === 'skill' ? `Skill ${s.skill}` : `Elo ${s.elo}`,
      eloOf: s => (s.mode === 'skill' ? null : s.elo) },
    { id: 'patricia', name: 'Patricia 5.1', ic: '⚔️', tag: 'Engine · aggressive',
      note: 'A strong attacking engine. Its Elo setting (500-3000) is Patricia\'s own "human" mode, which picks slightly worse moves on purpose; the levels are 500, 800, 1000, 1200 ... 2500, 2650, 2800, 3000.',
      def: { elo: 1200 },
      opts: s => ({ elo: s.elo, movetime: 800 }),
      level: s => `Elo ${s.elo}`, eloOf: s => s.elo },
    { id: 'lc0', name: 'Leela Chess Zero', ic: '🧠', tag: 'Neural engine · not human-like',
      note: 'Very strong, but it plays like an engine, not a human (its moves match human moves only about 26-46% of the time). It has no Elo setting: you choose how many positions it looks at (nodes). 1 node is its first instinct and is already quite strong.',
      def: { nodes: 10 },
      opts: s => ({ nodes: s.nodes }),
      level: s => `${s.nodes} node${s.nodes > 1 ? 's' : ''}`, eloOf: () => null },
    { id: 'maia', name: 'Maia-3', ic: '🙂', tag: 'Human-like · by rating',
      note: 'Plays like a human of the rating you pick (600-2600), including human mistakes. The rating tells the model which players to copy; it is the model\'s own setting, so its real strength can be a bit different.',
      def: { elo: 1100, varied: false },
      opts: s => ({ elo: s.elo, oppElo: clamp(myElo(), 600, 2600), temperature: temp(s) }),
      level: s => `Elo ${s.elo}${s.varied ? ' · varied' : ''}`, eloOf: s => s.elo },
    { id: 'dsc', name: 'DSC (ChessDS)', ic: '🎓', tag: 'Human-like · master games',
      note: 'Human-like model trained on games of 2200+ online and 2400+ classical players. There is no true Elo setting: the rating below only tells the model which players to copy (2200-2800). Its real playing strength has not been measured.',
      def: { elo: 2400, varied: false },
      opts: (s, G) => ({ whiteElo: s.elo, blackElo: s.elo, timeControl: 'classical', history: G.fens.slice(0, -1), temperature: temp(s) }),
      level: s => `copies ${s.elo}${s.varied ? ' · varied' : ''}`, eloOf: () => null },
    { id: 'ac91', name: 'chess-autocomplete 91M', ic: '✍️', tag: 'Human-like · reads the whole game',
      note: 'Guesses the move a human would play next from the whole game so far. There is no true Elo setting: the rating below only tells the model which players to copy (1000-2500). Its real playing strength has not been measured.',
      def: { elo: 1500, varied: false },
      opts: (s, G) => acOpts(s, G),
      level: s => `copies ${s.elo}${s.varied ? ' · varied' : ''}`, eloOf: () => null },
    { id: 'ac350', name: 'chess-autocomplete 350M', ic: '✍️', tag: 'Human-like · bigger, for computers',
      note: 'The same as 91M but bigger (about 386 MB). Best on a computer; on a phone it may not load or may be slow. No true Elo setting (it copies players of 1000-2500); real strength not measured.',
      def: { elo: 1500, varied: false },
      opts: (s, G) => acOpts(s, G),
      level: s => `copies ${s.elo}${s.varied ? ' · varied' : ''}`, eloOf: () => null },
  ];
  function acOpts(s, G) {
    if (G.mode === 'cvc') return { moves: G.moves.slice(), whiteElo: s.elo, blackElo: s.elo, timeControl: 'rapid', temperature: temp(s) };
    const me = clamp(myElo(), 1000, 2500), eng = s.elo;
    return { moves: G.moves.slice(), whiteElo: G.color === 'w' ? me : eng, blackElo: G.color === 'w' ? eng : me, timeControl: 'rapid', temperature: temp(s) };
  }
  const isAdam = id => id === 'adam2' || id === 'adam4';
  const deep = CoachPick.deep;                             // FHK and Horizon: the move first, then the reasons from their own coach
  const explains = id => isAdam(id) || deep(id);      // engines that give reasons for their moves
  const E = id => ENG.find(e => e.id === id) || ENG[0];
  const LC0_NODES = [[1, 'instant'], [10, 'about 0.5 s'], [50, 'about 3 s'], [150, 'about 8 s'], [400, 'about 20 s']];

  /* ---------- saved data ---------- */
  function loadP() {
    try { const j = JSON.parse(localStorage.getItem(PKEY)); if (j && j.v === 1) return Object.assign({ set: {}, game: null, hist: [] }, j); } catch (e) { /* start fresh */ }
    return { v: 1, set: {}, game: null, hist: [] };
  }
  let D = loadP();
  D.set = Object.assign({ eng: 'adam2', color: 'w', s: {}, mode: 'human', speed: 'normal' }, D.set);
  D.set.cvc = Object.assign({ w: { eng: 'adam2', ss: {} }, b: { eng: 'stockfish', ss: { stockfish: { mode: 'skill', skill: 3 } } } }, D.set.cvc || {});
  // the first Adam is no longer in the app: saved settings and a saved game move to Adam 2.0
  const toAdam2 = o => { if (o && o.eng === 'adam') o.eng = 'adam2'; };
  [D.set, D.set.cvc.w, D.set.cvc.b, D.game, D.game && D.game.sides && D.game.sides.w, D.game && D.game.sides && D.game.sides.b].concat(D.hist).forEach(toAdam2);
  // FHK used to start at level 2 (only 4 half-moves deep). A saved level 2 goes to full strength once; a level chosen after that stays.
  if (!D.set.fhkFull) { D.set.fhkFull = 1; [D.set.s, D.set.cvc.w.ss, D.set.cvc.b.ss].forEach(s => { if (s && s.fhk && s.fhk.level === 2) s.fhk.level = 5; }); }
  if (window.Games) Games.importOld(D.hist);
  const SPEED = { slow: 2000, normal: 700, fast: 80 };
  const saveP = () => { record(); try { localStorage.setItem(PKEY, JSON.stringify(D)); } catch (e) { /* storage full */ } };
  const strength = id => (D.set.s[id] = Object.assign({}, E(id).def, D.set.s[id] || {}));
  // computer vs computer: each side has its own engine and its own strength for every engine
  const sideStrength = sd => { const x = D.set.cvc[sd]; return (x.ss[x.eng] = Object.assign({}, E(x.eng).def, x.ss[x.eng] || {})); };
  const strengthOf = sd => (sd ? sideStrength(sd) : strength(D.set.eng));

  /* ---------- the game ---------- */
  let G = D.game, ch = null;          // G: {eng, s, color, moves:[uci], fens:[...], flip, undos, result, why, rated, oppElo, start}
  if (G) G.reviewing = false;          // a review cut off when the app closed starts again
  let view = 'setup';                 // always open on the setup screen; an unfinished game waits behind "Back to your game"
  let sel = null, promo = null, thinking = false, tok = 0, engErr = null, lastMs = null, lastDepth = '', sure = null;
  const stats = { illegal: 0, engineMoves: 0 };     // read by the tests

  function rebuild() {
    ch = new Chess();
    if (!G) return;
    for (const u of G.moves) if (!ch.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] })) { G.moves.length = 0; G.fens = [START]; ch = new Chess(); break; }
  }
  rebuild();

  const cvc = () => !!(G && G.mode === 'cvc');
  const myTurn = () => G && !G.result && !cvc() && ch.turn() === G.color;
  const engTurn = () => G && !G.result && (cvc() ? !G.paused : ch.turn() !== G.color);
  // who plays colour c: {eng, s} for an engine, null for you
  const player = c => (cvc() ? G.sides[c] : c === G.color ? null : { eng: G.eng, s: G.s });
  const pname = c => { const pl = player(c); return pl ? `${E(pl.eng).name} (${E(pl.eng).level(pl.s)})` : 'You'; };
  const hasAdam2 = () => !!G && ['w', 'b'].some(c => isAdam((player(c) || {}).eng));
  const coachOn = () => !!(window.Coach && Coach.on && G && !cvc());          // Play with coach: you against an engine
  function coachUpdate() {
    if (!window.Coach) return;
    if (!coachOn() || view !== 'game') { Coach.controls = null; Coach.update(null); return; }
    Coach.controls = () => `<div class="pbtns">${humanBtns(!!G.result)}</div>`;
    Coach.update({ key: 'play:' + G.start, fens: G.fens.slice(), moves: G.moves.slice(), me: G.color, source: 'engine', over: !!G.result, clock: !!G.clock, flip: flipped() });
  }

  /* ---------- the clock (U132, U231): base minutes + increment seconds; whoever runs out of time loses ---------- */
  const TC = { none: null, '1+0': [60, 0], '3+2': [180, 2], '5+0': [300, 0], '10+0': [600, 0], '15+10': [900, 10] };
  const mkClock = () => { const t = TC[D.set.tc || 'none']; return t ? { w: t[0] * 1000, b: t[0] * 1000, inc: t[1] * 1000, since: null, tc: D.set.tc } : null; };
  const left = c => { const k = G && G.clock; if (!k) return null; return k[c] - (k.since != null && ch.turn() === c && !G.result ? Date.now() - k.since : 0); };
  const clockStart = () => { const k = G && G.clock; if (k && !G.result && k.since == null) k.since = Date.now(); };
  const clockStop = () => { const k = G && G.clock; if (!k || k.since == null) return; k[ch.turn()] -= Date.now() - k.since; k.since = null; };
  const fmtClock = ms => { ms = Math.max(0, ms); if (ms < 20000) return (ms / 1000).toFixed(1); const t = Math.ceil(ms / 1000); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };
  if (G && G.clock && G.clock.since != null) G.clock.since = Date.now();     // the app was closed: the clock does not run while it is
  function flag(c) {                                  // c ran out of time; the other side wins if it can still mate
    const o = c === 'w' ? 'b' : 'w', bd = ch.board().flat().filter(p => p && p.color === o && p.type !== 'k');
    const canMate = bd.some(p => 'pqr'.includes(p.type)) || bd.length >= 2;
    G.clock[c] = 0; G.clock.since = null;
    finish(canMate ? (o === 'w' ? '1-0' : '0-1') : '1/2-1/2', canMate ? `${c === 'w' ? 'White' : 'Black'} lost on time` : 'time ran out, but the other side cannot mate');
    draw();
  }
  setInterval(() => {
    if (!G || !G.clock || G.result || view !== 'game') return;
    for (const c of ['w', 'b']) { const el = document.querySelector(`[data-clk="${c}"]`); if (el) { const l = left(c); el.textContent = fmtClock(l); el.classList.toggle('low', l < 20000); } }
    if (G.clock.since != null && left(ch.turn()) <= 0) flag(ch.turn());
  }, 200);
  const clockHTML = () => `<p class="small ptch"><b>⏱ Clock</b> <span class="muted">${D.set.tc && D.set.tc !== 'none' ? 'minutes + seconds added per move' : 'no clock'}</span></p>
    <div class="seg ptc">${[['none', 'None'], ['1+0', '1+0'], ['3+2', '3+2'], ['5+0', '5+0'], ['10+0', '10+0'], ['15+10', '15+10']].map(([k, t]) => `<button class="${(D.set.tc || 'none') === k ? 'on' : ''}" data-ptc="${k}">${t}</button>`).join('')}</div>`;

  function newGame() {
    const id = D.set.eng, s = Object.assign({}, strength(id));
    let color = D.set.color; if (color === 'r') color = Math.random() < 0.5 ? 'w' : 'b';
    const oppElo = E(id).eloOf(s);
    G = D.game = { eng: id, s, color, moves: [], fens: [START], flip: false, undos: 0, result: null, why: '',
      rated: oppElo != null, oppElo, start: Date.now(), clock: mkClock() };
    sel = promo = engErr = lastMs = null; sure = null; tok++; thinking = false;
    rebuild(); if (myTurn()) clockStart(); saveP(); view = 'game'; draw(); think();
  }
  function newCvc() {
    const sides = {}; for (const c of ['w', 'b']) sides[c] = { eng: D.set.cvc[c].eng, s: Object.assign({}, sideStrength(c)) };
    G = D.game = { mode: 'cvc', sides, color: 'w', moves: [], fens: [START], flip: false, undos: 0, result: null, why: '', rated: false, oppElo: null,
      start: Date.now(), paused: D.set.speed === 'next', speed: D.set.speed || 'normal', clock: mkClock() };
    sel = promo = engErr = lastMs = null; sure = null; tok++; thinking = false;
    rebuild(); saveP(); view = 'game'; draw(); if (!G.paused) think();
  }

  function play(uci, byEngine) {
    const mover = ch.turn();
    if (G.clock && left(mover) <= 0) { flag(mover); return null; }
    const m = ch.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
    if (!m) return null;
    if (G.clock) { const k = G.clock; if (k.since != null) k[mover] -= Date.now() - k.since; k[mover] += k.inc; k.since = null; }
    G.moves.push(m.from + m.to + (m.promotion || ''));
    G.fens.push(ch.fen());
    sel = promo = null;
    if (window.Board) { Board.moveSound(m, ch.in_check()); if (byEngine) Board.say(m, ch.in_check(), ch.in_checkmate()); }
    checkEnd(); saveP(); draw();
    if (cvc()) { if (!G.result && !G.paused) { const g = G, t = tok; setTimeout(() => { if (G === g && t === tok) think(); }, SPEED[G.speed] || 700); } }
    else if (!byEngine) think();
    else clockStart();                                  // your clock runs from the moment the engine has moved
    return m;
  }

  function checkEnd() {
    if (G.result) return;
    let r = null, why = '';
    if (ch.in_checkmate()) { r = ch.turn() === 'w' ? '0-1' : '1-0'; why = 'checkmate'; }
    else if (ch.in_stalemate()) { r = '1/2-1/2'; why = 'stalemate'; }
    else if (ch.insufficient_material()) { r = '1/2-1/2'; why = 'not enough pieces to mate'; }
    else if (ch.in_threefold_repetition()) { r = '1/2-1/2'; why = 'the same position three times'; }
    else if (ch.in_draw()) { r = '1/2-1/2'; why = '50 moves without a capture or pawn move'; }
    if (r) finish(r, why);
  }

  function finish(result, why) {
    clockStop();
    G.result = result; G.why = why; tok++; thinking = false;
    if (cvc()) {                                          // computer vs computer: no rating and no XP, just the record
      if (window.Board) setTimeout(() => Board.sound(result === '1/2-1/2' ? 'stale' : 'win'), 500);
      const rec = { date: new Date().toISOString().slice(0, 10), mode: 'cvc', eng: G.sides.w.eng, engName: `${E(G.sides.w.eng).name} v ${E(G.sides.b.eng).name}`,
        level: `${E(G.sides.w.eng).level(G.sides.w.s)} v ${E(G.sides.b.eng).level(G.sides.b.s)}`, white: pname('w'), black: pname('b'),
        color: 'w', result, score: result === '1/2-1/2' ? 0.5 : result === '1-0' ? 1 : 0, why, moves: G.moves.length, rated: false, xp: 0, pgn: pgnOf() };
      G.rec = rec; D.hist.unshift(rec); D.hist = D.hist.slice(0, 100); saveP();
      return;
    }
    const score = result === '1/2-1/2' ? 0.5 : (result === '1-0') === (G.color === 'w') ? 1 : 0;
    if (window.Board) setTimeout(() => Board.sound(score === 1 ? 'win' : score === 0.5 ? 'stale' : 'lose'), 500);
    const enough = G.moves.length >= 10;                 // very short games give no rating or XP
    const rated = G.rated && !G.undos && enough;
    const before = myElo(); let after = before;
    if (rated) {                                          // standard Elo update, K = 24
      const exp = 1 / (1 + Math.pow(10, (G.oppElo - before) / 400));
      after = Math.max(100, Math.round(before + 24 * (score - exp)));
    }
    const xp = enough ? (score === 1 ? 20 : score === 0.5 ? 10 : 5) : 0;
    const rec = { date: new Date().toISOString().slice(0, 10), eng: G.eng, engName: E(G.eng).name, level: E(G.eng).level(G.s),
      color: G.color, result, score, why, moves: G.moves.length, rated, oppElo: G.oppElo, eloBefore: before, eloAfter: after, xp,
      undos: G.undos, pgn: pgnOf() };
    G.rec = rec;
    D.hist.unshift(rec); D.hist = D.hist.slice(0, 100); saveP();
    if (window.Progress) {
      if (rated && after !== before) Progress.setElo(after);
      if (xp) Progress.addXP(xp);
    }
    if (typeof Play.onResult === 'function') { try { Play.onResult(rec); } catch (e) { /* hook error */ } }
    setTimeout(runReview, 600);
  }

  // every game goes to "Played games" (play/games.js), also one that was left half way
  function record() {
    try {
      const G = D.game; if (!window.Games || !G || !G.moves || G.moves.length < 2) return;
      const c = G.mode === 'cvc', who = x => (c ? pname(x) : x === G.color ? 'You' : `${E(G.eng).name} (${E(G.eng).level(G.s)})`);
      Games.save({ id: 'g' + G.start, t: G.start, src: c ? 'cvc' : 'engine', white: who('w'), black: who('b'), result: G.result || '*', why: G.why || '', me: c ? null : G.color, moves: G.moves.slice() });
    } catch (e) { /* a record must never stop the game */ }
  }
  function pgnOf() {
    const c = new Chess(); const out = [];
    G.moves.forEach((u, i) => { const m = c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); if (i % 2 === 0) out.push(`${i / 2 + 1}.`); out.push(m ? m.san : u); });
    return out.join(' ');
  }

  /* ---------- the engine's turn (in a worker, never blocks the screen) ---------- */
  // computer vs computer, "Play next move": exactly one move
  function nextMove() {
    if (!G || G.result || !cvc() || thinking || view !== 'game') return;
    const g = G; G.paused = false;
    think().finally(() => { g.paused = true; saveP(); if (G === g) draw(); });
  }

  // Adam 4.0, FHK and Horizon: the reasons for the move just played, worked out once it is on the board
  function explainAfter(eng, fen, o, g, ply) {
    const uci = g.moves[ply];
    (deep(eng) ? Engines[eng].coach(fen, Object.assign({}, o, { uci, level: 5 })) : Engines.bestMove(eng, fen, o)).then(r => {
      if (!r.reasons || g.moves[ply] !== uci) return;       // taken back meanwhile
      if (deep(eng)) (g.whys = g.whys || {})[ply] = { uci, san: r.san, reasons: r.reasons, eng };   // the reason of every such move stays with the game
      if (G !== g) return saveP();
      if (g.moves.length !== ply + 1) { saveP(); draw(); return; }
      g.why2 = { who: E(eng).name, san: r.san, phase: r.phase, verdict: r.verdict, mode: r.mode, reasons: r.reasons, loop: r.loop, routine: r.routine, coach: r.coach, line: r.line, depth: r.depth };
      saveP(); draw(); if (deep(eng)) fillWhys();
    }).catch(() => { /* the game goes on without the reasons */ });
  }

  // moves of FHK and Horizon without a reason yet (engine games run faster than the reasons, or the page was closed): one after another, newest first
  let filling = false;
  async function fillWhys() {
    if (filling || !G) return; filling = true;
    const g = G, by = p => (g.mode === 'cvc' ? g.sides[(START_TURN(g) === 'w') === (p % 2 === 0) ? 'w' : 'b'].eng : (p % 2 === 0) === (START_TURN(g) === g.color) ? null : g.eng), bad = new Set();
    try {
      while (G === g) {
        let p = g.moves.length - 1; while (p >= 0 && (!deep(by(p)) || bad.has(p + g.moves[p]) || ((g.whys || {})[p] || {}).uci === g.moves[p])) p--;
        if (p < 0) break;
        const uci = g.moves[p], cut = g.mode === 'cvc';
        try {
          const r = await Engines[by(p)].coach(g.fens[p], Object.assign({ uci, moves: g.moves.slice(0, p), fens: g.fens.slice(0, p) }, cut ? { level: 5, time: 500 } : { level: 5 }));
          if (g.moves[p] === uci && r.reasons) { (g.whys = g.whys || {})[p] = { uci, san: r.san, reasons: r.reasons, eng: by(p) }; saveP(); if (G === g) draw(); } else bad.add(p + uci);
        } catch (e) { bad.add(p + uci); }
      }
    } finally { filling = false; }
    if (G && G !== g) fillWhys();
  }
  const START_TURN = g => g.fens[0].split(' ')[1];

  async function think() {
    if (!engTurn() || thinking) return;
    const my = ++tok, pl = player(ch.turn()), eng = E(pl.eng), ply = G.moves.length;
    thinking = true; engErr = null; clockStart(); draw();
    const t0 = performance.now();
    let r, why = null;
    try {
      const o = eng.opts(pl.s, G);
      if (G.clock) { const c = ch.turn(); o.clock = { me: left(c), him: left(c === 'w' ? 'b' : 'w'), inc: G.clock.inc }; }   // Adam shortens its thinking in time trouble
      const later = pl.eng === 'adam4' || (deep(pl.eng) && !cvc());
      if (later || deep(pl.eng)) o.moveOnly = true;                                 // the move first, the reasons after it
      r = await Engines.bestMove(pl.eng, ch.fen(), o);
      if (later && !r.reasons) { const g = G, fen = ch.fen(); why = () => explainAfter(pl.eng, fen, Object.assign({}, o, { moveOnly: false }), g, ply); }
      if (why && pl.eng === 'adam4') { why(); why = null; }                    // he needs long: he starts at once
    } catch (e) {
      if (my !== tok) return;
      thinking = false; clockStop();
      if (e.code === 'NEEDS_DOWNLOAD') {
        const ok = window.EngineUI ? await EngineUI.askDownload(pl.eng) : false;
        if (my !== tok) return;
        if (ok) return think();
        engErr = `${eng.name} is not downloaded yet.`;
      } else engErr = `${eng.name} could not move: ${e.message || e}`;
      draw(); return;
    }
    if (my !== tok) return;                       // the game changed while it was thinking (undo, new game)
    // keep the move on screen for at least a moment so the player sees it happen
    const wait = 250 - (performance.now() - t0); if (wait > 0) await new Promise(res => setTimeout(res, wait));
    if (my !== tok) return;
    thinking = false; lastMs = r.ms != null ? r.ms : Math.round(performance.now() - t0); lastDepth = r.book ? 'opening book' : deep(pl.eng) && r.depth ? `depth ${r.depth}${r.core === 'js' ? ' · slow mode' : ''}` : '';
    // match the engine's answer to a legal move (a promotion without a piece letter becomes a queen)
    const all = ch.moves({ verbose: true }).map(m => m.from + m.to + (m.promotion || ''));
    const fit = u => u && (all.includes(u) ? u : all.includes(u.slice(0, 4) + 'q') ? u.slice(0, 4) + 'q' : null);
    let uci = fit(r.bestmove);
    if (!uci) {                                    // never play an illegal move: take the engine's next legal choice
      stats.illegal++;
      uci = (r.moves || []).map(m => fit(m.uci)).find(Boolean);
      if (!uci) { engErr = `${eng.name} gave no legal move (${r.bestmove || 'none'}).`; draw(); return; }
    }
    stats.engineMoves++;
    G.why2 = r.reasons ? { who: eng.name, san: r.san, phase: r.phase, verdict: r.verdict, mode: r.mode, reasons: r.reasons, loop: r.loop, routine: r.routine } : null;
    // Next mode: another engine's move is explained too, through what Adam would do in the same position
    if (cvc() && G.speed === 'next' && deep(pl.eng)) {          // FHK and Horizon explain their own move
      const o = Object.assign(eng.opts(pl.s, G), { moves: G.moves.slice(), level: 5 }); thinking = true; draw();
      try { const q = await Engines[pl.eng].coach(ch.fen(), Object.assign(o, { uci })); G.why2 = q.coach ? { who: eng.name, by: eng.name, own: true, san: q.san, reasons: q.reasons, coach: q.coach, line: q.line, depth: q.depth } : null; } catch (e) { G.why2 = null; }
      if (my !== tok) return;
      thinking = false;
    } else if (cvc() && G.speed === 'next' && !isAdam(pl.eng)) {
      const coach = CoachPick.get();
      const before = ch.fen(), san = (ch.moves({ verbose: true }).find(m => m.from + m.to + (m.promotion || '') === uci) || {}).san;
      thinking = true; draw();
      if (deep(coach)) try { const q = await Engines[coach].coach(before, { level: 5, moves: G.moves.slice(), fens: G.fens.slice(0, -1) }); G.why2 = q.coach ? { who: E(coach).name, by: eng.name, san, adam: q.san, reasons: q.reasons, coach: q.coach, line: q.line, depth: q.depth } : null; } catch (e) { G.why2 = null; }
      else try { const t = await Engines[coach].explain(before, uci, { level: Engines[coach].level() }); if (t.ok) G.why2 = { who: E(coach).name, by: eng.name, san, adam: t.adam.san, phase: t.phase, verdict: t.verdict, mode: t.mode, reasons: t.reasons, loop: t.loop, routine: t.routine }; } catch (e) { G.why2 = null; }
      if (my !== tok) return;
      thinking = false;
    }
    if (cvc() && deep(pl.eng) && G.why2 && G.why2.own) (G.whys = G.whys || {})[ply] = { uci, san: G.why2.san, reasons: G.why2.reasons, eng: pl.eng };
    play(uci, true);
    if (cvc() && deep(pl.eng)) fillWhys();
    if (why) why();                                 // a quick engine: asked earlier, the reasons could come before the move is on the board
  }

  /* ---------- player moves ---------- */
  const targets = from => ch.moves({ square: from, verbose: true });
  function tryMove(from, to) {
    const ms = targets(from).filter(m => m.to === to);
    if (!ms.length) return false;
    if (ms.some(m => m.promotion)) { promo = { from, to }; sel = from; draw(); return true; }
    play(from + to);
    return true;
  }
  function tapSquare(sq) {
    if (!myTurn() || promo || shownN() !== G.moves.length) return;
    if (sel && sel !== sq && tryMove(sel, sq)) return;
    const p = ch.get(sq);
    sel = p && p.color === G.color && sel !== sq ? sq : null;
    paint();
  }

  function undo() {
    if (!G || G.result || !G.moves.length || cvc()) return;
    tok++; thinking = false; engErr = null; clockStop();
    // take back the engine's reply too, so it is your move again
    const n = ch.turn() === G.color ? 2 : 1;
    for (let i = 0; i < n && G.moves.length; i++) { G.moves.pop(); G.fens.pop(); }
    G.undos++; sel = promo = null; rebuild(); saveP();
    if (ch.turn() === G.color) clockStart(); draw();
    think();                                       // you play Black and undid to the start: the engine moves again
  }

  /* ---------- drawing ---------- */
  const GL = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' };
  const VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
  const flipped = () => (G.color === 'b') !== !!G.flip;

  /* looking back through the game: at = how many moves are shown, null = the live position. Nothing in the game changes. */
  let at = null, atGame = null;
  const shownN = () => { if (atGame !== G.start || at >= G.moves.length) at = null; return at == null ? G.moves.length : at; };
  const shownPos = () => { const n = shownN(); if (at == null) return ch; const c = new Chess(); G.moves.slice(0, n).forEach(u => c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] })); return c; };
  function goTo(n) {
    if (!G) return;
    n = Math.max(0, Math.min(G.moves.length, n));
    atGame = G.start; at = n === G.moves.length ? null : n; sel = promo = null; draw();
  }
  const navHTML = () => {
    const n = shownN(), end = G.moves.length;
    const b = (a, label, text, off) => `<button class="btn ghost" data-pa="${a}" aria-label="${label}" ${off ? 'disabled' : ''}>${text}</button>`;
    return `<div class="pnav">${b('nav-first', 'First position', '⏮', !n)}${b('nav-prev', 'Previous move', '◀ Previous', !n)}${b('nav-next', 'Next move', 'Next ▶', n === end)}${b('nav-last', 'Current position', '⏭', n === end)}</div>` +
      (n === end ? '' : `<p class="muted small center">Looking back: ${n} of ${end} half-moves. ⏭ returns to the game.</p>`);
  };

  function squaresHTML() {
    const pos = shownPos(), n = shownN(), fl = flipped(), files = 'abcdefgh', last = G.moves[n - 1];
    const tg = sel ? targets(sel).map(m => m.to) : [];
    let king = null;
    if (pos.in_check()) { const B = pos.board(); B.forEach((row, r) => row.forEach((p, f) => { if (p && p.type === 'k' && p.color === pos.turn()) king = files[f] + (8 - r); })); }
    let h = '';
    for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
      const file = fl ? files[7 - f] : files[f], rank = fl ? r + 1 : 8 - r, sq = file + rank, p = pos.get(sq);
      const cls = ['sq', (f + r) % 2 ? 'dk' : 'lt'];
      if (last && (last.slice(0, 2) === sq)) cls.push('hfrom');
      if (last && (last.slice(2, 4) === sq)) cls.push('hto');
      if (sel === sq) cls.push('sel');
      if (tg.includes(sq)) cls.push(p ? 'tcap' : 'tdot');
      if (king === sq) cls.push('chk');
      const co = (f === 0 ? `<em class="rk">${rank}</em>` : '') + (r === 7 ? `<em class="fl">${file}</em>` : '');
      const name = p ? ` ${p.color === 'w' ? 'white' : 'black'} ${{ k: 'king', q: 'queen', r: 'rook', b: 'bishop', n: 'knight', p: 'pawn' }[p.type]}` : '';
      h += `<button class="${cls.join(' ')}" data-sq="${sq}" aria-label="${sq}${name}">${co}${p ? `<span class="pc ${p.color} p-${p.type.toUpperCase()}" aria-hidden="true"></span>` : ''}</button>`;
    }
    return h;
  }
  // the last move and the position, so board/board.js can slide the piece once
  const lastAttrs = () => { const last = G.moves[shownN() - 1]; return last ? { mv: last.slice(0, 4), pos: shownPos().fen().split(' ')[0] } : { mv: '', pos: '' }; };
  function paint() {
    const b = document.getElementById('pboard'); if (!b) return;
    const a = lastAttrs(); b.dataset.mv = a.mv; b.dataset.pos = a.pos; b.innerHTML = squaresHTML();
  }

  function material(color) {      // captured pieces shown next to each player, plus the point lead
    const cnt = { w: { p: 0, n: 0, b: 0, r: 0, q: 0 }, b: { p: 0, n: 0, b: 0, r: 0, q: 0 } };
    ch.board().forEach(row => row.forEach(p => { if (p && p.type !== 'k') cnt[p.color][p.type]++; }));
    const full = { p: 8, n: 2, b: 2, r: 2, q: 1 }, opp = color === 'w' ? 'b' : 'w';
    let took = '', pts = 0;
    for (const t of ['q', 'r', 'b', 'n', 'p']) {
      const gone = Math.max(0, full[t] - cnt[opp][t]); took += GL[t].repeat(gone);
      pts += VAL[t] * (cnt[color][t] - cnt[opp][t]);
    }
    return `<span class="pcap ${opp}">${took}</span>${pts > 0 ? `<b class="plead">+${pts}</b>` : ''}`;
  }

  function barHTML(color, isEng, first) {
    const pl = player(color), e = pl ? E(pl.eng) : null;
    isEng = !!pl;
    const name = isEng ? `${e.ic} ${e.name}` : '🙂 You', sub = isEng ? e.level(pl.s) : `Elo ${myElo()}`;
    const turn = !G.result && ch.turn() === color;
    const st = isEng && thinking ? '<span class="pthink">thinking<i>.</i><i>.</i><i>.</i></span>'
      : isEng && lastMs != null && !turn ? `<span class="pms">${(lastMs / 1000).toFixed(1)} s${lastDepth ? ' · ' + lastDepth : ''}</span>` : '';
    const l = G.clock ? left(color) : null, clk = G.clock ? `<span class="pclk ${turn && G.clock.since != null ? 'run' : ''} ${l < 20000 ? 'low' : ''}" data-clk="${color}">${fmtClock(l)}</span>` : '';
    const back = first ? '<button class="lback pback" data-pa="back" aria-label="Back">←</button>' : '';
    return `<div class="pbar ${turn ? 'on' : ''}">${back}<i class="pdot ${color}"></i><div class="pnm"><b>${escp(name)}</b> <small>(${escp(sub)})</small></div>${st}<div class="pmat">${material(color)}</div>${clk}</div>`;
  }

  function statusText() {
    if (G.result) {
      const rec = G.rec || {}, s = rec.score;
      if (cvc()) {
        const head = G.result === '1/2-1/2' ? '🤝 Draw' : `🏆 ${G.result === '1-0' ? 'White' : 'Black'} wins`;
        return `<div class="pres"><b>${head}</b><span>${G.result} · ${escp(G.why)} · ${escp(G.result === '0-1' ? pname('b') : G.result === '1-0' ? pname('w') : pname('w') + ' v ' + pname('b'))}</span></div>`;
      }
      const head = G.result === '1/2-1/2' ? '🤝 Draw' : s === 1 ? '🏆 You won!' : (G.why === 'resigned' ? '🏳 You resigned' : '😔 You lost');
      let extra = '';
      if (rec.rated) extra = ` · Elo ${rec.eloBefore} → ${rec.eloAfter} (${rec.eloAfter >= rec.eloBefore ? '+' : ''}${rec.eloAfter - rec.eloBefore})`;
      else if (G.moves.length < 10) extra = ' · too short to count';
      else if (G.undos) extra = ' · not rated (takebacks used)';
      else if (!G.rated) extra = ' · not rated (this bot has no true Elo)';
      if (rec.xp) extra += ` · +${rec.xp} XP`;
      return `<div class="pres"><b>${head}</b><span>${G.result} · ${escp(G.why)}${escp(extra)}</span></div>`;
    }
    if (engErr) return `<div class="perr">⚠ ${escp(engErr)} <button class="btn main" data-pa="retry">Try again</button></div>`;
    if (cvc() && G.paused) return `<p class="pst">⏸ Paused · ${ch.turn() === 'w' ? 'White' : 'Black'} to move</p>`;
    if (thinking) { const pl = player(ch.turn()); return `<p class="pst">${escp(pl ? E(pl.eng).name : '')}${cvc() ? ` (${ch.turn() === 'w' ? 'White' : 'Black'})` : ''} is thinking…</p>`; }
    return ch.in_check() ? '<p class="pst">⚠ Check!</p>' : '';
  }

  function movesHTML() {
    const c = new Chess(); let h = '';
    G.moves.forEach((u, i) => {
      const m = c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
      if (i % 2 === 0) h += `<span class="mn">${i / 2 + 1}.</span>`;
      h += `<span class="mv ${i === shownN() - 1 ? 'last' : ''}" data-pgo="${i + 1}">${escp(m ? m.san : u)}</span>`;
    });
    return h || '<span class="muted">No moves yet.</span>';
  }

  const cmBtn = () => (window.Calc ? Calc.btn(shownPos().fen(), flipped(), 'btn ghost cmin') : '');
  function humanBtns(over) {
    return `${over ? `<button class="btn main" data-pa="analyze">🔍 Analyze</button><button class="btn ghost" data-pa="again">↻ Again</button><button class="btn ghost" data-pa="setup">⚙ Change</button>`
      : `<button class="btn ghost" data-pa="undo" ${G.moves.length ? '' : 'disabled'}>↶ Undo</button>
         <button class="btn ghost" data-pa="flip">⇅ Flip</button>${cmBtn()}
         <button class="btn ${sure === 'resign' ? 'danger' : 'ghost'}" data-pa="resign" ${G.moves.length < 1 ? 'disabled' : ''}>${sure === 'resign' ? 'Sure?' : '🏳 Resign'}</button>
         <button class="btn ${sure === 'new' ? 'danger' : 'ghost'}" data-pa="new">${sure === 'new' ? 'Sure?' : '＋ New'}</button>`}
      ${over ? `<button class="btn ghost" data-pa="flip">⇅ Flip</button>${cmBtn()}` : ''}`;
  }

  function gameHTML() {
    if (coachOn()) at = null;
    const fl = flipped(), top = fl ? 'w' : 'b', bot = fl ? 'b' : 'w';
    const promoBox = promo ? `<div class="ppromo" role="dialog" aria-label="Promote to"><span>Promote to</span>${['q', 'r', 'b', 'n'].map(x =>
      `<button class="pc ${G.color} p-${x.toUpperCase()}" data-pa="promo" data-p="${x}" aria-label="${{ q: 'queen', r: 'rook', b: 'bishop', n: 'knight' }[x]}"></button>`).join('')}<button class="pcx" data-pa="promo-x" aria-label="Cancel">✕</button></div>` : '';
    const over = !!G.result;
    return `<div class="stack play">
      <div class="pgame">
        ${barHTML(top, top !== G.color, true)}
        <div class="pbwrap">${window.EvalStrip ? EvalStrip.html(shownPos().fen()) : ''}<div id="pbover"></div><div class="board tap pboard ${myTurn() && !promo && shownN() === G.moves.length ? 'live' : ''}" id="pboard" role="grid" aria-label="Chess board" data-mv="${lastAttrs().mv}" data-pos="${lastAttrs().pos}">${squaresHTML()}</div>${promoBox}</div>
        ${barHTML(bot, bot !== G.color)}
        ${coachOn() ? '' : navHTML()}
        <div class="pstrow"><div id="pstatus">${statusText()}</div>${window.Board ? Board.switchHTML() : ''}</div>
        ${coachOn() ? '' : cvc() ? cvcBtns(over) : `<div class="pbtns">${humanBtns(over)}</div>`}
      </div>
      ${coachOn() ? Coach.html() : ''}
      <section class="card">${window.Coach && !cvc() && !coachOn() ? Coach.switchHTML() : ''}${window.EvalStrip ? EvalStrip.switchHTML() : ''}</section>
      ${whyHTML()}${whysHTML()}
      ${cvc() ? '' : reviewHTML()}
      ${fold('mv', `📝 Moves <small>${Math.ceil(G.moves.length / 2)}</small>`, `<div class="pmoves" id="pmoves">${movesHTML()}</div>
        <button class="btn ghost wide" data-pa="addpz">➕ Add this position to puzzles</button>
        ${over ? `<button class="btn main wide" data-pa="analyze">🔍 Analyze with Adam</button><button class="btn ghost wide" data-pa="pgn">Copy PGN</button>` : ''}`)}
    </div>`;
  }

  // computer vs computer: pause / play, one move, speed, flip, new game
  function cvcBtns(over) {
    const sp = G.speed || 'normal';
    return `<div class="pbtns pcvc">
      ${over ? `<button class="btn main" data-pa="analyze">🔍 Analyze</button><button class="btn ghost" data-pa="again">↻ Again</button><button class="btn ghost" data-pa="setup">⚙ Change</button>`
        : sp === 'next' ? `<button class="btn main" data-pa="step1" ${thinking ? 'disabled' : ''}>${thinking ? 'Thinking…' : 'Next move ▶'}</button>`
        : `<button class="btn ${G.paused ? 'main' : 'ghost'}" data-pa="pause">${G.paused ? '▶ Play' : '⏸ Pause'}</button>
           <button class="btn ghost" data-pa="step1" ${G.paused && !thinking ? '' : 'disabled'}>⏭ One move</button>`}
      <button class="btn ghost" data-pa="flip">⇅ Flip</button>${cmBtn()}
      ${over ? '' : `<button class="btn ghost" data-pa="new">＋ New</button>`}
    </div>
    <div class="seg pspeed" role="group" aria-label="Speed">${[['next', '👆 Next'], ['slow', '🐢 Slow'], ['normal', 'Normal'], ['fast', '⚡ Fast']].map(([k, t]) => `<button class="${sp === k ? 'on' : ''}" data-pspeed="${k}">${t}</button>`).join('')}</div>`;
  }
  // Adam explains its last move: the room it is in, the reasons, and the eight steps of the move loop
  const lk = h => window.AdamLessons ? AdamLessons.link(h) : h;
  function courseHTML(w) {
    if (!window.CourseExplain) return '';
    const ph = CourseExplain.of(w.phase.name), f = CourseExplain.found(w);
    return `<details class="ploop" open><summary>The course way: ${ph.code} ${lk(ph.lesson)}</summary><ol>${ph.steps.map(st => `<li><b>${escp(st.name)}</b> <small>${lk(st.lesson)}</small><br>${(f[st.key] || ['nothing special in this step']).map(x => lk(escp(x))).join('<br>')}</li>`).join('')}</ol></details>`;
  }
  const ref = h => window.CourseExplain ? CourseExplain.ref(h) : h;
  // the cards under the board are closed drop downs, so the page stays short; what was opened stays open
  const folds = {};
  const fold = (k, title, body, cls = '') => `<details class="card pfold ${cls}" data-fold="${k}" ${folds[k] ? 'open' : ''}><summary>${title}</summary><div class="pfbody">${body}</div></details>`;
  document.addEventListener('toggle', e => { const k = e.target.dataset && e.target.dataset.fold; if (k) folds[k] = e.target.open; }, true);
  function whyHTML() { return ref(whyCard()); }
  // every move FHK or Horizon played in this game, each with its reasons
  function whysHTML() {
    const L = Object.entries(G.whys || {}).filter(([p, w]) => G.moves[p] === w.uci).sort((a, b) => b[0] - a[0]); if (!L.length) return '';
    const names = [...new Set(L.map(([, w]) => E(w.eng || 'fhk').name))], two = names.length > 1;
    return fold('whys', `🧑‍🏫 Why ${names.join(' and ')} played each move <small>${L.length}</small>`, L.map(([p, w]) => `<p class="small"><b>${Math.floor(p / 2) + 1}${p % 2 ? '…' : '.'} ${escp(w.san)}</b>${two ? ` (${E(w.eng || 'fhk').name})` : ''} ${w.reasons.map(escp).join(' ')}</p>`).join(''), 'pwhy');
  }
  function whyCard() {
    const w = G.why2; if (!w || !(cvc() ? w.by || [G.sides.w.eng, G.sides.b.eng].some(isAdam) : explains(G.eng))) return '';
    const who = escp(w.who || 'Adam');
    if (w.coach && window.FHKView) return fold('why', w.adam ? `🧑‍🏫 ${escp(w.by)} played ${escp(w.san)} · ${who} would play ${escp(w.adam)}` : `🧑‍🏫 Why ${who} played ${escp(w.san)}`, (w.adam ? CoachPick.select() : '') + `<p class="muted small">${who} speaks here: “I” is ${who}, “he” is the other side.</p>` + FHKView.card(w), 'pwhy');
    if (!w.phase) return fold('why', `${E(G.eng).ic} Why ${who} played ${escp(w.san)}`, `<ul class="pwl">${w.reasons.map(r => `<li>${escp(r)}</li>`).join('')}</ul>`, 'pwhy');
    const pick = w.by ? CoachPick.select() : '';
    return fold('why', `🧑‍🏫 ${w.by ? `${escp(w.by)} played ${escp(w.san)} · ${who} would play ${escp(w.adam)}` : `Why ${who} played ${escp(w.san)}`} <small>${escp(w.phase.name)}</small>`, `${pick}
      <ul class="pwl">${w.reasons.map(r => `<li>${lk(escp(r))}</li>`).join('')}</ul>
      ${courseHTML(w)}
      <p class="muted small">Room: <b>${escp(w.phase.name)}</b> (${escp(w.phase.why)}). ${who}'s verdict: <b>${escp(w.verdict)}</b> · plan: ${escp(w.mode)}.</p>`, 'pwhy');
  }
  // after the game: Adam names the step of the move loop that was skipped (U234: one conclusion)
  function reviewHTML() { return ref(reviewCard()); }
  function reviewCard() {
    if (!G.result) return '';
    const v = G.review, id = G.reviewer || CoachPick.get(), who = CoachPick.name(id), pick = cvc() || G.moves.length < 6 ? '' : CoachPick.select(undefined, id);
    if (!v) return fold('rev', `🧑‍🏫 ${who}'s review`, `${pick}<p class="muted small">${G.reviewing ? who + ' is reading your game…' + (id === 'fhk' ? ' It looks at every move at its highest level, so a long game takes a minute or two.' : '') : 'Too short to review.'}</p>`, 'pwhy');
    return fold('rev', `🧑‍🏫 ${who}'s review <small>${v.moments.length} moment${v.moments.length === 1 ? '' : 's'}</small>`, `${pick}<p><b>${escp(v.conclusion)}</b></p>
      ${v.moments.slice(0, 6).map(m => `<p class="small"><b>${Math.floor(m.ply / 2) + 1}${m.ply % 2 ? '…' : '.'} ${escp(m.move)}</b> (${who}: ${escp(m.best)}): ${escp(m.note)}</p>`).join('')}`, 'pwhy');
  }
  async function runReview() {
    if (!G || !G.result || G.review || G.reviewing || !Engines.adam2 || G.moves.length < 6 || cvc()) return;
    const g = G, coach = g.reviewer = CoachPick.get(); g.reviewing = true; draw();
    try { g.review = await Engines[coach].review(g.moves.slice(), { color: g.color, level: Engines[coach].level() }); } catch (e) { g.review = { moments: [], conclusion: E(coach).name + ' could not review this game: ' + (e.message || e) }; }
    g.reviewing = false; if (g.reviewer !== CoachPick.get()) { g.review = null; if (G === g) runReview(); return; }   // another coach was chosen meanwhile
    saveP();
    try { if (window.Games) Games.addMistakes(g.moves, g.review && g.review.moments); } catch (e) { /* the review still shows */ } if (G === g) draw();
  }

  CoachPick.onChange((v, el) => { if (!G || !el.closest('.play')) return; if (el.closest('[data-fold="rev"]') && !G.reviewing) { G.review = null; runReview(); } else draw(); });

  function strengthHTML(id, sd) {
    const e = E(id), s = strengthOf(sd), cv = !!sd;
    const slider = (key, min, max, step, val, label) => `<label class="pslider"><span>${label} <b class="pval">${val}</b></span>
      <input type="range" min="${min}" max="${max}" step="${step}" value="${val}" data-ps="${key}" aria-label="${label}"></label>`;
    let h = '';
    if (id === 'adam4') h += `<div class="seg four" style="grid-template-columns:repeat(5,1fr)">${ADAM3_LV.map(([n, t]) => `<button class="${(s.level || 5) === n ? 'on' : ''}" data-plevel="${n}">${n}<small>${t}</small></button>`).join('')}</div><p class="muted small">${e.note}</p>`;
    else if (deep(id)) h += `<div class="seg four" style="grid-template-columns:repeat(5,1fr)">${(id === 'fhk' ? FHK_LV : HOR_LV).map(([n, t]) => `<button class="${s.level === n ? 'on' : ''}" data-plevel="${n}">${n}<small>${t}</small></button>`).join('')}</div><p class="muted small">${e.note}</p>`;
    else if (id === 'adam2') {
      h += `<div class="seg four" style="grid-template-columns:repeat(5,1fr)">${ADAM_LV.map(([n, t]) => `<button class="${s.level === n ? 'on' : ''}" data-plevel="${n}">${n}<small>${t}</small></button>`).join('')}</div>
        <p class="muted small"><b>How ${e.name} calculates</b></p>
        <div class="seg two">${[['engine', 'Deep (strongest)'], ['course', 'Course method']].map(([m, t]) => `<button class="${(s.method || 'engine') === m ? 'on' : ''}" data-pmethod="${m}">${t}</button>`).join('')}</div>
        <p class="muted small">${(s.method || 'engine') === 'course'
          ? 'Course method, as the lessons teach (M154 Strike, M86 Their Best Reply, M87 Evaluate at the End of the Line): checks, captures, threats and one safe move; all his answers to each; then only my forcing moves, up to the level (1-4 forcing moves), until the position is quiet; the moves are compared by their one-word verdict. From level 3 on, most of the time then goes to a second look over all moves for a better one (M158 Step 6 - Move, Check and Judge); a rule only chooses between moves that calculate about equal.'
          : 'Deep: every move and every answer, as deep as the time allows (level 1: 2 moves; 2: up to 4; 3: 0.7 s, usually 5-7 moves; 4: 2 s).'} Every level runs the whole move loop, every rule of the phase, the weighted judgement terms and the safety check.</p>`;
    } else if (id === 'stockfish') {
      h += `<div class="seg two">${[['elo', 'Elo 1320-3190'], ['skill', 'Skill 0-20']].map(([m, t]) => `<button class="${s.mode === m ? 'on' : ''}" data-pmode="${m}">${t}</button>`).join('')}</div>`;
      h += s.mode === 'skill' ? slider('skill', 0, 20, 1, s.skill, 'Skill level') : slider('elo', 1320, 3190, 10, s.elo, 'Elo');
    } else if (id === 'patricia') h += slider('elo', 500, 3000, 50, s.elo, 'Elo');
    else if (id === 'maia') h += slider('elo', 600, 2600, 100, s.elo, 'Elo');
    else if (id === 'lc0') h += `<div class="seg five">${LC0_NODES.map(([n]) => `<button class="${s.nodes === n ? 'on' : ''}" data-pnodes="${n}">${n}</button>`).join('')}</div>
      <p class="muted small">Nodes: ${s.nodes} · ${LC0_NODES.find(x => x[0] === s.nodes)[1]} per move on a fast phone (slower phones take 2-4×). Not an Elo.</p>`;
    else if (id === 'dsc') h += slider('elo', 2200, 2800, 100, s.elo, 'Copies players rated');
    else h += slider('elo', 1000, 2500, 100, s.elo, 'Copies players rated');
    if ('varied' in s) h += `<label class="tgl ptgl"><span><b>Varied moves</b><small>Picks moves at random in proportion to how likely a human is to play them (temperature 1), instead of always the most likely move. More human, usually weaker and different every game.</small></span>
      <input type="checkbox" data-pvar ${s.varied ? 'checked' : ''}><i aria-hidden="true"></i></label>`;
    if (isAdam(id) && window.AdamBook) h += `<label class="pval-open"><span><b>Opening ${e.name} plays</b></span><select class="popen" data-popen><option value="">${e.name} decides</option>${[['O', 'Openings'], ['S', 'Systems'], ['G', 'Gambits']].map(([l, t]) => `<optgroup label="${t}">${Object.entries(AdamBook.reps).filter(([k]) => k[0] === l).map(([k, r]) => `<option value="${k}" ${s.opening === k ? 'selected' : ''}>${escp(r.name)}</option>`).join('')}</optgroup>`).join('')}</select></label>
      <p class="muted small">Pick an opening for the colour ${e.name} plays. ${e.name} follows it as long as the game stays in its lines.</p>`;
    if (id === 'patricia') h += `<p class="muted small">Patricia uses its nearest level: ${patLevel(s.elo)}.</p>`;
    if (cv) h += '';
    else if (e.eloOf(s) == null) h += `<p class="pwarn small">ℹ Games against this setting do not change your Elo, because it is not a measured Elo. You still get XP.</p>`;
    else h += `<p class="muted small">Games without takebacks change your Elo (now ${myElo()}) against this rating.</p>`;
    return h;
  }
  const PAT = [500, 800, 1000, 1200, 1300, 1400, 1500, 1600, 1700, 1800, 1900, 2000, 2100, 2200, 2300, 2400, 2500, 2650, 2800, 3000];
  const patLevel = elo => `Elo ${PAT.reduce((b, x) => Math.abs(x - elo) < Math.abs(b - elo) ? x : b, PAT[0])}`;

  let cachedInfo = null;
  // computer vs computer: one card per side, each with its engine and strength
  function cvcSideHTML(sd) {
    const x = D.set.cvc[sd], e = E(x.eng), inf = cachedInfo || {}, i = inf[x.eng];
    return `<section class="card pside" data-pside="${sd}"><div class="chead"><h2>${sd === 'w' ? '♔ White' : '♚ Black'}</h2><span>${escp(e.name)} · ${escp(e.level(sideStrength(sd)))}</span></div>
      <div class="pchips">${ENG.map(y => `<button class="pchip ${y.id === x.eng ? 'on' : ''}" data-pseng="${y.id}" aria-label="${escp(y.name)}"><span>${y.ic}</span>${escp(y.name.replace(' (ChessDS)', '').replace('chess-autocomplete ', 'Autocomplete '))}</button>`).join('')}</div>
      <p class="pnote small">${escp(e.tag)}${i && !i.builtin ? (i.cached ? ' · ✓ saved' : ` · needs a one-time download of about ${i.mb} MB`) : ''}</p>
      ${strengthHTML(x.eng, sd)}</section>`;
  }
  function setupCvcHTML() {
    const cv = D.hist.filter(r => r.mode === 'cvc');
    return `<div class="stack play">` + tabHero('t-play', '♚', 'Play a game', 'Computer vs computer', 'Pick an engine and a strength for each side, then watch') + `
      ${modeHTML()}
      ${cvcSideHTML('w')}${cvcSideHTML('b')}
      <section class="card"><div class="chead"><h2>▶ Watch</h2></div>
        <div class="seg pspeed">${[['next', '👆 Next'], ['slow', '🐢 Slow'], ['normal', 'Normal'], ['fast', '⚡ Fast']].map(([k, t]) => `<button class="${(D.set.speed || 'normal') === k ? 'on' : ''}" data-pspeed="${k}">${t}</button>`).join('')}</div>
        ${clockHTML()}
        <button class="btn main wide pstart" data-pa="start">▶ Start the game</button>
        <p class="muted small center">No rating and no XP: the computers play each other.</p>
        ${G && !G.result && G.mode === 'cvc' ? `<button class="btn ghost wide" data-pa="resume">↩ Back to the game</button>` : ''}</section>
      <section class="card"><div class="chead"><h2>📊 Computer games</h2><span>${cv.length}</span></div>
        ${cv.slice(0, 5).map(r => `<div class="phist"><b>${r.result}</b><span>${escp(r.white || '')} v ${escp(r.black || '')} · ${escp(r.why)}</span><small>${r.date} · ${Math.ceil(r.moves / 2)} moves</small></div>`).join('') || '<p class="muted small">No games yet.</p>'}
      </section></div>`;
  }
  // the Play page first asks which of the three ways to play; only then does it show that way's options
  let section = null;                                   // null = the choice, 'human' or 'cvc'
  const modeHTML = () => '<button class="btn ghost pmodes" data-pmodesel="" aria-label="All ways to play">← Play</button>';
  function menuHTML() {
    const card = (attr, ic, title, text) => `<button class="pmode" ${attr}><span class="pei">${ic}</span><span class="pet"><b>${title}</b><small>${text}</small></span><span class="pmarrow">›</span></button>`;
    const run = G && !G.result;
    return `<div class="stack play">` + tabHero('t-play', '♚', 'Play a game', 'Play', 'Choose how you want to play') + `
      <div class="pmenu">${run ? '<button class="btn main wide" data-pa="resume">↩ Back to your game</button>' : ''}
        ${card('data-pmodesel="human"', '🙂', 'You vs computer', 'Pick an opponent, strength, colour and clock')}
        ${card('data-pmodesel="cvc"', '🤖', 'Computer vs computer', 'Pick two engines and watch them play')}
        ${card('data-lichess', '🌐', 'Play a real person', 'Play online on Lichess')}
        ${card('data-pmodesel="games"', '📚', 'My games', 'Played and Lichess games, analyze with Adam')}
      </div></div>`;
  }
  function setupHTML() {
    if (!section) return menuHTML();
    if (section === 'games') return `<div class="stack play"><div class="phead">${modeHTML()}<h2>My games</h2></div>${window.Games ? Games.html() : ''}</div>`;
    if (section === 'cvc') return setupCvcHTML();
    const id = D.set.eng, e = E(id), inf = cachedInfo || {};
    const rec = D.hist.filter(r => r.eng === id && r.mode !== 'cvc'), w = rec.filter(r => r.score === 1).length, d = rec.filter(r => r.score === 0.5).length;
    return `<div class="stack play">` + tabHero('t-play', '♚', 'Play a game', 'Play vs computer', 'Pick an opponent, set its strength, and play') + `
      ${modeHTML()}
      <section class="card"><div class="chead"><h2>🤖 Opponent</h2></div>
        <div class="pengs">${ENG.map(x => { const i = inf[x.id];
          return `<button class="peng ${x.id === id ? 'on' : ''}" data-peng="${x.id}"><span class="pei">${x.ic}</span><span class="pet"><b>${escp(x.name)}</b><small>${escp(x.tag)}</small></span>
            <span class="ped">${i ? (i.builtin ? 'built in' : i.cached ? '✓ saved' : `${i.mb} MB`) : ''}</span></button>`; }).join('')}</div>
        <p class="pnote small">${escp(e.note)}</p></section>
      <section class="card"><div class="chead"><h2>💪 Strength</h2><span>${escp(e.level(strength(id)))}</span></div>${strengthHTML(id)}</section>
      <section class="card"><div class="chead"><h2>♟ Your colour</h2></div>
        <div class="seg three">${[['w', '♔ White'], ['r', '🎲 Random'], ['b', '♚ Black']].map(([c, t]) => `<button class="${D.set.color === c ? 'on' : ''}" data-pcol="${c}">${t}</button>`).join('')}</div>
        ${clockHTML()}
        ${window.Coach ? Coach.switchHTML() : ''}${window.EvalStrip ? EvalStrip.switchHTML() : ''}
        <button class="btn main wide pstart" data-pa="start">▶ Start game</button>
        ${inf[id] && !inf[id].cached ? `<p class="muted small center">${escp(e.name)} needs a one-time download of about ${inf[id].mb} MB first.</p>` : ''}
        ${G && !G.result && G.mode !== 'cvc' ? `<button class="btn ghost wide" data-pa="resume">↩ Back to your game</button>` : ''}</section>
      <section class="card"><div class="chead"><h2>📊 Your games vs ${escp(e.name)}</h2><span>${rec.length}</span></div>
        <p class="muted small">${rec.length ? `Won ${w} · Drew ${d} · Lost ${rec.length - w - d}` : 'No games yet.'}</p>
        ${D.hist.filter(r => r.mode !== 'cvc').slice(0, 5).map(r => `<div class="phist"><b>${r.score === 1 ? 'Won' : r.score === 0.5 ? 'Draw' : 'Lost'}</b><span>vs ${escp(r.engName)} (${escp(r.level)}) · ${r.color === 'w' ? 'White' : 'Black'} · ${escp(r.why)}</span><small>${r.date}${r.rated ? ` · Elo ${r.eloAfter - r.eloBefore >= 0 ? '+' : ''}${r.eloAfter - r.eloBefore}` : ''}</small></div>`).join('')}
      </section></div>`;
  }

  let shown = '';
  function draw() {
    if (window.Lichess && Lichess.active) return Lichess.draw();
    if (typeof tab !== 'undefined' && tab !== 'play') return;
    const main = document.getElementById('main');
    const vk = view + (G ? G.start : '');
    if (vk !== shown) { shown = vk; scrollTo(0, 0); }          // a new screen starts at the top
    if (view === 'game' && G) {
      section = cvc() ? 'cvc' : 'human';
      // a move must not move the page: keep the scroll position and the opened details through the redraw
      const y = scrollY, open = [...main.querySelectorAll('.pwhy details')].map(d => d.open), h = main.offsetHeight;
      main.style.minHeight = h + 'px';
      coachUpdate();
      main.innerHTML = gameHTML();
      main.querySelectorAll('.pwhy details').forEach((d, i) => { if (open[i] != null) d.open = open[i]; });
      if (coachOn()) Coach.paint();
      const mv = document.getElementById('pmoves'); if (mv && at == null) mv.scrollTop = mv.scrollHeight;
      scrollTo(scrollX, y);
      requestAnimationFrame(() => { main.style.minHeight = ''; });
    } else {
      main.innerHTML = setupHTML();
      if (!cachedInfo) Engines.info().then(i => { cachedInfo = i; if (view === 'setup') draw(); }).catch(() => {});
    }
  }

  // Back: leave the game for the Play menu. A running game is lost (and, with two or more moves, recorded as resigned)
  function leaveGame() {
    if (!G) return;
    if (!G.result) {
      if (!confirm(cvc() ? 'This game will be lost. Leave it?' : 'Your game will be lost. Leave it?')) return;
      tok++; thinking = false; clockStop();
      if (!cvc() && G.moves.length >= 2) finish(G.color === 'w' ? '0-1' : '1-0', 'resigned');
    }
    tok++; thinking = false; engErr = null; sel = promo = null; sure = null;
    D.set.mode = cvc() ? 'cvc' : 'human';
    G = D.game = null; ch = null; rebuild(); saveP(); view = 'setup'; cachedInfo = null; draw();
  }

  /* ---------- clicks ---------- */
  async function act(a, el) {
    if (a !== 'resign' && a !== 'new') sure = null;
    if (a === 'back') return leaveGame();
    if (a === 'addpz') {                                  // the position on the board is saved in the Puzzle Lab
      const q = new URLSearchParams({ save: 1, fen: shownPos().fen(), name: `${pname('w')} v ${pname('b')}, move ${Math.floor(shownN() / 2) + 1}` });
      window.open('puzzle-lab/#' + q, '_blank'); return;
    }
    if (a.startsWith('nav-')) return goTo(a === 'nav-first' ? 0 : a === 'nav-last' ? G.moves.length : shownN() + (a === 'nav-prev' ? -1 : 1));
    if (a === 'start') {
      const ids = D.set.mode === 'cvc' ? [...new Set([D.set.cvc.w.eng, D.set.cvc.b.eng])] : [D.set.eng];
      for (const id of ids) if (!(await Engines.isCached(id))) {
        const ok = await EngineUI.askDownload(id);
        cachedInfo = null;
        if (!ok) { draw(); return; }
      }
      if (D.set.mode === 'cvc') newCvc(); else newGame();
    }
    else if (a === 'skip') nextMove();
    else if (a === 'pause') { if (!G.paused) clockStop(); G.paused = !G.paused; saveP(); tok++; thinking = false; draw(); if (!G.paused) think(); }
    else if (a === 'step1') { if (G.paused && !thinking) { G.paused = false; const g = G; think().finally(() => { g.paused = true; saveP(); if (G === g) draw(); }); } } else if (a === 'resume') { view = 'game'; if (cvc()) G.paused = G.speed === 'next'; else if (!G.result && myTurn()) clockStart(); draw(); if (cvc() ? !G.paused : engTurn()) think(); }
    else if (a === 'setup') { view = 'setup'; D.set.mode = cvc() ? 'cvc' : 'human'; cachedInfo = null; draw(); }
    else if (a === 'again') {
      if (cvc()) { for (const c of ['w', 'b']) { D.set.cvc[c].eng = G.sides[c].eng; D.set.cvc[c].ss[G.sides[c].eng] = Object.assign({}, G.sides[c].s); } D.set.mode = 'cvc'; newCvc(); }
      else { D.set.eng = G.eng; D.set.s[G.eng] = Object.assign({}, G.s); D.set.mode = 'human'; newGame(); }
    }
    else if (a === 'undo') undo();
    else if (a === 'flip') { G.flip = !G.flip; saveP(); draw(); }
    else if (a === 'resign') {
      if (sure !== 'resign') { sure = 'resign'; draw(); return; }
      sure = null; finish(G.color === 'w' ? '0-1' : '1-0', 'resigned'); draw();
    } else if (a === 'new') {
      if (cvc()) { tok++; thinking = false; G.paused = true; saveP(); view = 'setup'; cachedInfo = null; draw(); return; }
      if (G && !G.result && G.moves.length >= 2 && sure !== 'new') { sure = 'new'; draw(); return; }
      sure = null;
      if (G && !G.result && G.moves.length >= 2) finish(G.color === 'w' ? '0-1' : '1-0', 'resigned');
      tok++; thinking = false; view = 'setup'; cachedInfo = null; draw();
    } else if (a === 'retry') { engErr = null; think(); }
    else if (a === 'promo') { const { from, to } = promo; promo = null; play(from + to + el.dataset.p); }
    else if (a === 'promo-x') { promo = null; sel = null; draw(); }
    else if (a === 'analyze') Analyze.open({ moves: G.moves.slice(), white: pname('w'), black: pname('b'), me: cvc() ? null : G.color });
    else if (a === 'pgn') {
      const t = `[White "${pname('w')}"]\n[Black "${pname('b')}"]\n[Result "${G.result}"]\n\n${pgnOf()} ${G.result}`;
      (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast('PGN copied'), () => toast('Could not copy'));
    }
  }

  function onClick(e) {
    if (typeof tab !== 'undefined' && tab !== 'play') return;
    const a = e.target.closest('[data-pa]'); if (a) { act(a.dataset.pa, a); return; }
    const go = e.target.closest('[data-pgo]'); if (go) { goTo(+go.dataset.pgo); return; }
    const en = e.target.closest('[data-peng]'); if (en) { D.set.eng = en.dataset.peng; saveP(); draw(); return; }
    const c = e.target.closest('[data-pcol]'); if (c) { D.set.color = c.dataset.pcol; saveP(); draw(); return; }
    const sdEl = e.target.closest('[data-pside]'), sd = sdEl ? sdEl.dataset.pside : null;
    const m = e.target.closest('[data-pmode]'); if (m) { strengthOf(sd).mode = m.dataset.pmode; saveP(); draw(); return; }
    const n = e.target.closest('[data-pnodes]'); if (n) { strengthOf(sd).nodes = +n.dataset.pnodes; saveP(); draw(); return; }
    const lv = e.target.closest('[data-plevel]'); if (lv) { strengthOf(sd).level = +lv.dataset.plevel; saveP(); draw(); return; }
    const pm = e.target.closest('[data-pmethod]'); if (pm) { strengthOf(sd).method = pm.dataset.pmethod; saveP(); draw(); return; }
    const se = e.target.closest('[data-pseng]'); if (se && sd) { D.set.cvc[sd].eng = se.dataset.pseng; saveP(); draw(); return; }
    const ms = e.target.closest('[data-pmodesel]'); if (ms) { section = ms.dataset.pmodesel || null; if (section && section !== 'games') D.set.mode = section; saveP(); scrollTo(0, 0); draw(); return; }
    const tcb = e.target.closest('[data-ptc]'); if (tcb) { D.set.tc = tcb.dataset.ptc; saveP(); draw(); return; }
    const sp = e.target.closest('[data-pspeed]'); if (sp) { D.set.speed = sp.dataset.pspeed; if (G && cvc() && view === 'game') { G.speed = D.set.speed; if (G.speed === 'next') { clockStop(); G.paused = true; } else if (G.paused) { G.paused = false; tok++; thinking = false; saveP(); draw(); think(); return; } } saveP(); draw(); return; }
  }
  function onInput(e) {
    if (typeof tab !== 'undefined' && tab !== 'play') return;
    const sdEl = e.target.closest('[data-pside]'), sd = sdEl ? sdEl.dataset.pside : null;
    const op = e.target.closest('[data-popen]');
    if (op) { strengthOf(sd).opening = op.value; saveP(); return; }
    const r = e.target.closest('[data-ps]');
    if (r) { strengthOf(sd)[r.dataset.ps] = +r.value; saveP(); const v = r.closest('.pslider').querySelector('.pval'); if (v) v.textContent = r.value;
      if (e.type === 'change') draw(); return; }
    const v = e.target.closest('[data-pvar]'); if (v) { strengthOf(sd).varied = v.checked; saveP(); draw(); return; }
  }

  /* ---------- tap or drag on the board ---------- */
  let drag = null;
  const sqAt = (x, y) => { const el = document.elementFromPoint(x, y); const s = el && el.closest && el.closest('#pboard [data-sq]'); return s ? s.dataset.sq : null; };
  function down(e) {
    const s = e.target.closest && e.target.closest('#pboard [data-sq]');
    if (!s || !myTurn() || shownN() !== G.moves.length || promo || (e.button != null && e.button !== 0)) return;
    e.preventDefault();
    const sq = s.dataset.sq, p = ch.get(sq);
    const own = p && p.color === G.color;
    drag = { sq, x: e.clientX, y: e.clientY, own, ghost: null, id: e.pointerId, wasSel: sel === sq };
    if (own && sel !== sq) { sel = sq; paint(); }
  }
  function move(e) {
    if (!drag || e.pointerId !== drag.id || !drag.own) return;
    if (!drag.ghost && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 8) return;
    e.preventDefault();
    if (!drag.ghost) {
      const b = document.getElementById('pboard'), p = ch.get(drag.sq); let size = b.getBoundingClientRect().width / 8;
      const g = document.createElement('div'); g.className = `pghost pc ${p.color} p-${p.type.toUpperCase()}`;
      g.style.width = g.style.height = (size * 1.15) + 'px'; size *= 1.15;
      document.body.appendChild(g); drag.ghost = g; drag.size = size;
      const from = b.querySelector(`[data-sq="${drag.sq}"] .pc`); if (from) from.style.opacity = '.25';
    }
    drag.ghost.style.transform = `translate(${e.clientX - drag.size / 2}px,${e.clientY - drag.size / 2}px)`;
  }
  function up(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag; drag = null;
    if (d.ghost) {
      d.ghost.remove();
      const to = sqAt(e.clientX, e.clientY);
      if (window.Board) Board.skipAnim();          // the piece was dragged there: no slide
      if (!(to && to !== d.sq && tryMove(d.sq, to))) { if (window.Board) Board.skipAnim(false); paint(); }
      return;
    }
    // a tap
    if (d.own && !d.wasSel) return;                // the piece was just selected on pointer-down
    if (d.own && d.wasSel) { sel = null; paint(); return; }
    tapSquare(d.sq);
  }
  function cancel() { if (drag && drag.ghost) drag.ghost.remove(); drag = null; paint(); }

  /* Play tapped in the menu: show the choices; a running game waits behind "Back to your game". */
  function menu() {
    if (view !== 'game') return;
    if (G && !G.result) { if (cvc()) G.paused = true; else { tok++; thinking = false; } clockStop(); saveP(); }
    view = 'setup'; section = null; cachedInfo = null;
  }
  function vPlayTab() { if (window.Lichess && Lichess.active) return Lichess.open(); section = null; draw(); if (G && view === 'game') think(); }
  // arrow keys: back and forward through the moves
  document.addEventListener('keydown', e => {
    if (view !== 'game' || !G || (typeof tab !== 'undefined' && tab !== 'play') || (window.Lichess && Lichess.active) || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) || coachOn()) return;
    if (e.key === 'ArrowLeft') goTo(shownN() - 1); else if (e.key === 'ArrowRight') goTo(shownN() + 1); else return;
    e.preventDefault();
  });

  const host = () => document.getElementById('main');
  function bind() {
    const m = host(); if (!m) return setTimeout(bind, 50);
    m.addEventListener('click', onClick);
    m.addEventListener('input', onInput);
    m.addEventListener('change', onInput);
    m.addEventListener('pointerdown', down);
    addEventListener('pointermove', move, { passive: false });
    addEventListener('pointerup', up);
    addEventListener('pointercancel', cancel);
  }
  bind();

  /* a new game against Adam 2.0 that starts with one opening (Opening Trainer) */
  function startOpening(id, color) { if (D.set.eng !== 'adam4') D.set.eng = 'adam2'; D.set.mode = 'human'; D.set.color = color; strength(D.set.eng).opening = id; section = null; newGame(); }

  window.Play = { nextMove, menu, startOpening, view: vPlayTab, redraw: () => draw(), onResult: null, stats, state: () => ({ G, view, thinking, sel, promo, engErr, fen: ch.fen() }),
    history: () => D.hist.slice(), reset() { D = { v: 1, set: { eng: 'maia', color: 'w', s: {}, mode: 'human', speed: 'normal', cvc: { w: { eng: 'adam2', ss: {} }, b: { eng: 'stockfish', ss: { stockfish: { mode: 'skill', skill: 3 } } } } }, game: null, hist: [] }; G = null; view = 'setup'; saveP(); draw(); } };
})();

function vPlay() { Play.view(); }
