/* Learn like Adam, part 1: turns Adam 2.0's own output for a position into training questions.
   No page code here, so tools/build_adam_course.js (Node) and learn/adam-course.js (the app) use the same rules.
     pack(fen, moves, r)        Adam's answer (engine method 'course', trace + all) cut down to what the course needs
     scenes(p, {level, pace})   the questions for that position, in the order of Adam's six steps
     toExtend(p, level) / extend(p, uci, pv)   candidates whose line is too short for 2 or 3 moves of calculation
   A question: { id, k: 'tap' | 'pick' | 'find' | 'calc' | 'play', s: step 0-5, step: its name, t: text, w: Adam's explanation, ... } */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports;
  const C = () => root.AdamCore || (node ? require('../engines/adam2/adam-core.js') : null);
  const Lib = () => root.Chess || global.Chess;
  const MID = ['Guard', 'Strike', 'Read', 'Aim', 'Improve', 'Move'], END = ['Tactics', 'Count', 'Passers', 'King', 'Pieces', 'Move'];
  const ASKS = { Guard: 'What can he do to me?', Strike: 'What can I force?', Read: 'What kind of position is it?', Aim: 'What is my target?', Improve: 'Which move helps most?', Move: 'Calculate, then play.',
    Tactics: 'What can he do, and what can I force?', Count: 'Who has more?', Passers: 'Which pawns can run?', King: 'What should the king do?', Pieces: 'Which piece needs work?' };
  const WORDS = ['winning', 'better', 'equal', 'worse', 'losing'];
  const NAME = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' }, PTS = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
  const other = c => (c === 'w' ? 'b' : 'w');
  const squaresIn = s => String(s || '').match(/\b[a-h][1-8]\b/g) || [];
  const wordOf = v => C().word(v);
  const list = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);
  const an = t => (/^[aeiou]/.test(t) ? 'an ' : 'a ') + t;
  const cap1 = s => s[0].toUpperCase() + s.slice(1);
  const uciMove = (g, u) => g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' });
  const game = fen => new (Lib())(fen);

  /* ---------- Adam's answer, cut down ---------- */
  function pack(fen, moves, r, before) {
    const ch = r.trace.checks, find = (n, s) => ((ch[n] || []).find(q => q.q.startsWith(s)) || {});
    let last = null;
    const u = moves && moves[moves.length - 1];
    if (u && before) { const m = uciMove(game(before), u); if (m) last = [m.from, m.to, m.san, m.piece, m.captured || '']; }
    const table = s => (find(2, s).table || []).map(x => [x.sq, x.piece, x.attackers, x.defenders]);
    const pins = String(find(2, 'Which pieces are pinned').a || '').split('·');
    const mob = String(find(2, 'Correct the count').a || '').split(', ').map(x => x.match(/^(\w+) ([a-h][1-8]) (\d+)$/)).filter(Boolean).map(x => [x[2], x[1], +x[3]]);
    const zone = String(find(3, 'Can I target his king').a || '').match(/zone (\d+) times, he defends it (\d+) times; open files by his king: (.*)$/) || [0, 0, 0, 'none'];
    const target = (r.plan || []).find(p => p.what === 'The target'), tq = target && /^his /.test(target.why) ? squaresIn(target.why)[0] : '';
    const worst = (r.trace.facts || []).find(f => f.id === 'worstPiece'), captured = String(find(1, 'Did it capture').a || '');
    const cands = r.candidates.filter(c => c.why !== 'notcand').map(c => {
      const t = r.trace.cands.find(x => x.uci === c.uci) || {};
      return { u: c.uci, s: c.san, k: c.kind, c: c.calc, o: c.why || '', pv: c.pv || [c.uci], m: c.mate || 0,
        r: c.rules.map(x => [x.id, x.v, x.why]), j: c.judg.slice().sort((a, b) => Math.abs(b.v) - Math.abs(a.v)).slice(0, 3).map(x => [x.v, x.why]), sum: [c.ruleSum, c.judgSum, c.total],
        rp: (t.replies || []).filter(x => !x.bound).slice(0, 8).map(x => [x.uci, x.v]) };
    });
    const mine = cands.find(c => c.u === r.bestmove);
    return { f: fen, b: r.bestmove, s: r.san, ph: r.phase.name, mode: r.mode, centre: r.centre || '', why: r.reasons.slice(0, 4), key: !!(r.critical && r.critical.think), signs: (r.critical && r.critical.signs) || [],
      last, att: last ? squaresIn(find(1, 'What does ').a) : [], stop: last ? squaresIn(find(1, 'What did it stop').a) : [], open: last ? squaresIn(find(1, 'Which line did it open').a) : [], took: /^yes/.test(captured) ? captured.replace(/^yes, my /, '') : '',
      mate: (String(find(1, 'What does it prepare').a).match(/YES: ([a-h][1-8])-([a-h][1-8])/) || []).slice(1), win: (String(find(1, 'Can he win material').a).match(/about ([\d.]+) on ([a-h][1-8])/) || []).slice(1),
      me: table('Every one of my'), him: table('Every one of his'), pin: squaresIn(pins[0]), mob, zone: [+zone[1], +zone[2], zone[3]], weak: squaresIn(find(3, 'His weak pawns').a), target: tq || '',
      worst: worst ? squaresIn(worst.text)[0] || '' : '', facts: (r.trace.facts || []).map(f => f.text).slice(0, 6), look: r.secondLook ? { moves: r.secondLook.moves.map(m => [m.san, m.v]), changed: !!r.secondLook.changed } : null,
      plan: r.plan || [], label: labelOf(r, mine), cands };
  }
  /* why did this move win: a book move, a forced move, one that only calculation finds, or a rule among equals */
  function labelOf(r, mine) {
    if (r.reasons.some(x => /\bbook\b|repertoire/i.test(x))) return 'Book move';
    const ok = r.candidates.filter(c => c.why !== 'notcand' && !c.why && c.calc != null);
    if (!mine || ok.length < 2) return 'Only move';
    const next = ok.filter(c => c.uci !== mine.u).sort((a, b) => b.calc - a.calc)[0];
    if (mine.m > 0 || mine.c - next.calc >= 40) return 'Calculation move';
    return mine.sum[0] > 0 ? 'Rule move' : 'About equal';
  }
  const LABEL = { 'Book move': 'It comes from the opening lines of this course.', 'Only move': 'Every other move Adam looked at fails.', 'Calculation move': 'Only calculation finds it: it is clearly better than the next move.',
    'Rule move': 'Calculation left several moves about equal, and the rules chose.', 'About equal': 'Several moves are about equal. This one came first by a little.' };

  /* ---------- lines ---------- */
  const DEPTH = { beginner: 1, middle: 2, expert: 3 };
  function pickCands(p, n) {                                   // Adam's move, and the moves worth comparing it with
    const ok = p.cands.filter(c => c.pv.length > 1 && c.c != null && Math.abs(c.c) < 20000), mine = ok.find(c => c.u === p.b), out = mine ? [mine] : [];
    const score = c => (c.o ? 0 : 300) + c.c / 4 + (c.k === 'safe' ? 0 : 120);
    const best = l => l.filter(c => !out.includes(c)).sort((a, b) => score(b) - score(a))[0];
    for (const k of ['capture', 'check', 'safe', 'threat', 'capture', 'check', 'safe']) { if (out.length >= n) break; const c = best(ok.filter(x => x.k === k)); if (c) out.push(c); }
    const order = { check: 0, capture: 1, threat: 2, safe: 3 };
    return out.sort((a, b) => order[a.k] - order[b.k] || a.s.localeCompare(b.s));
  }
  const toExtend = (p, level, n) => pickCands(p, n || 5).filter(c => !c.x && c.pv.length < DEPTH[level] * 2 + 2).map(c => c.u);
  function extend(p, uci, pv) { const c = p.cands.find(x => x.u === uci); if (c) { c.x = 1; c.pv = c.pv.concat(pv || []).slice(0, 10); } }
  const endOf = (p, uci) => { const g = game(p.f), c = p.cands.find(x => x.u === uci); c.pv.forEach(u => uciMove(g, u)); return g.fen(); };

  /* the line played out: n moves of mine with his answers, then the captures that finish an exchange */
  function lineOf(p, c, n) {
    const g = game(p.f), out = [];
    for (const u of c.pv) { const m = uciMove(g, u); if (!m) break; out.push([m.from + m.to + (m.promotion || ''), m.san, m.captured || '', m.promotion || '']); }
    let ask = Math.min(n * 2, out.length - out.length % 2), end = ask;
    while (end < out.length && end < ask + 4 && out[end][2]) end++;
    return { all: out.slice(0, end), ask };
  }
  function material(line) {                                    // what I win and what he wins in the line
    const get = [], give = [];
    line.forEach((m, i) => { const mine = i % 2 === 0; if (m[2]) (mine ? get : give).push(m[2]); if (m[3]) { (mine ? get : give).push(m[3]); (mine ? give : get).push('p'); } });
    const cut = t => { while (get.includes(t) && give.includes(t)) { get.splice(get.indexOf(t), 1); give.splice(give.indexOf(t), 1); } };
    const raw = [get.slice(), give.slice()]; 'qrbnp'.split('').forEach(cut);
    return { get: raw[0], give: raw[1], netGet: get, netGive: give, net: get.reduce((s, x) => s + PTS[x], 0) - give.reduce((s, x) => s + PTS[x], 0) };
  }
  const count = l => { const n = {}; l.forEach(t => { n[t] = (n[t] || 0) + 1; }); return list('qrbnp'.split('').filter(t => n[t]).map(t => (n[t] > 1 ? ['', '', 'two', 'three', 'four'][n[t]] || n[t] : 'a') + ' ' + NAME[t] + (n[t] > 1 ? 's' : ''))); };
  function gainText(get, give) {
    if (!get.length && !give.length) return 'Nothing changes: material stays the same';
    if (!give.length) return `I win ${count(get)}`;
    if (!get.length) return `I lose ${count(give)}`;
    return `I give ${count(give)} for ${count(get)}`;
  }
  function gainOptions(right, m, seed) {
    const pool = [gainText([], []), gainText(m.netGive, m.netGet), gainText(m.netGet.concat('p'), m.netGive.filter(x => x !== 'p')), gainText(m.netGet, m.netGive.concat('n').filter((x, i, a) => a.indexOf(x) === i)),
      gainText([], ['p']), gainText(['p'], []), gainText([], ['n']), gainText(['b'], []), gainText([], ['r'])].filter((x, i, a) => x !== right && a.indexOf(x) === i);
    return shuffle([right, ...pool.slice(0, 2)], seed);
  }
  const hash = s => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
  function shuffle(a, seed) { a = a.slice(); let h = hash(seed); for (let i = a.length - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = (h >>> 8) % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  /* ---------- how to find his best answer ----------
     After my move Adam asks four things, in this order: can he check, can he take (first the piece I just moved), can he hit something bigger or save
     an attacked man, and only then what would he like to do. He counts each answer and keeps the one that is worst for me. */
  function answers(p, c) {
    const g = game(p.f), my = uciMove(g, c.u), after = g.fen(), K = C(), a = K.fromChess(g), him = g.turn(), me = other(him), vals = {}; c.rp.forEach(x => { vals[x[0]] = x[1]; });
    if (vals[c.pv[1]] == null && c.pv[1]) vals[c.pv[1]] = c.c;
    const seen = q => K.attackers(a, K.sqIdx(q), me).length, l = g.moves({ verbose: true }).filter(m => !m.promotion || m.promotion === 'q').map(m => {
      const u = m.from + m.to + (m.promotion || ''), v = vals[u] == null ? null : vals[u], hangs = seen(m.from) && !K.attackers(a, K.sqIdx(m.from), him).length;
      const kind = /[+#]/.test(m.san) ? 'check' : m.captured ? 'capture' : hangs ? 'save' : 'quiet', back = m.captured ? K.attackers(a, K.sqIdx(m.to), me).length : 0;
      const why = /#/.test(m.san) ? 'mate' : [kind === 'check' ? 'gives check' : '', m.captured ? `takes ${m.to === my.to ? 'the piece I just moved' : 'my ' + NAME[m.captured]}${back ? ', and I can take back' : ', and I cannot take back'}` : '', kind === 'save' ? `moves his attacked ${NAME[m.piece]} away` : '', kind === 'quiet' ? 'a quiet move' : ''].filter(Boolean).join(', ');
      return { u, s: m.san, from: m.from, to: m.to, kind, v, why, moved: m.to === my.to && !!m.captured };
    });
    const counted = l.filter(x => x.v != null).sort((x, y) => x.v - y.v), best = l.find(x => x.u === c.pv[1]);
    return { fen: after, all: l, checks: l.filter(x => x.kind === 'check'), caps: l.filter(x => x.kind === 'capture'), saves: l.filter(x => x.kind === 'save'), counted, best };
  }
  function answerRows(p, c, n) {                               // [his move, what it does, what it leaves me with]; his best one first
    const A = answers(p, c), rest = A.counted.filter(x => A.best && x.u !== A.best.u); if (!A.best) return [];
    return [A.best, ...rest].slice(0, n || 5).map(x => [x.s, x.why, x.v == null ? '' : Math.abs(x.v) > 20000 ? (x.v < 0 ? 'I am mated' : 'I mate') : wordOf(x.v), x.v == null || Math.abs(x.v) > 20000 ? '' : (x.v / 100).toFixed(1), x.u]);
  }
  /* the search for his best answer as questions of its own: his checks, his captures, then compare */
  function answerScenes(p, c) {
    const A = answers(p, c), side = game(p.f).turn(), out = [], my = c.s, base = { s: 5, step: 'Move', fen: A.fen, side, last: c.u.slice(0, 4) }; if (!A.best) return out;
    const names = l => list(l.slice(0, 6).map(x => x.s));
    if (A.checks.length) out.push(Object.assign({ id: 'his-check', k: 'find', kind: 'check', t: `I played ${my}. First question: does he have a check? Play his checks.`, m: A.checks.map(x => x.s), need: Math.min(4, A.checks.length), ar: A.checks.slice(0, 6).map(x => [x.from, x.to, 'check']),
      w: `His checks: ${names(A.checks)}. A check comes first, because I must answer it before I do anything else.` }, base));
    if (A.caps.length) out.push(Object.assign({ id: 'his-capture', k: 'find', kind: 'capture', t: `${A.checks.length ? '' : `I played ${my}. He has no check. `}Second question: what can he take? Play his captures.`, m: A.caps.map(x => x.s), need: Math.min(4, A.caps.length), ar: A.caps.slice(0, 6).map(x => [x.from, x.to, 'capture']),
      w: `His captures: ${names(A.caps)}. ${A.caps.some(x => x.moved) ? 'I look first at the ones that take the piece I just moved.' : 'He cannot take the piece I just moved.'}` }, base));
    if (!A.checks.length && !A.caps.length) out.push(Object.assign({ id: 'his-quiet', k: 'pick', t: `I played ${my}. He has no check and no capture. What do I look at next?`, o: ['His attacked men and his threats', 'Nothing: my move is good', 'Any move of his'], a: 0, w: 'Third question: does he save something, or attack something of mine? Only after that I look at his quiet plans.' }, base));
    const others = A.counted.filter(x => x.u !== A.best.u && x.v != null && A.best.v != null && x.v > A.best.v + 15), rows = answerRows(p, c, 5);
    if (others.length) {
      const o = shuffle([A.best.s, ...shuffle(others, p.f).slice(0, 2).map(x => x.s)], c.u + p.f), byName = n => A.all.find(x => x.s === n);
      out.push(Object.assign({ id: 'his-best', k: 'pick', t: 'Now compare. Which answer is the worst one for me?', o, a: o.indexOf(A.best.s), open: 1, ar: o.map(n => [byName(n).from, byName(n).to, 'his']), answers: rows,
        w: `${A.best.s}: ${A.best.why}. After it I am ${Math.abs(A.best.v) > 20000 ? 'mated' : wordOf(A.best.v)}. I always count with the answer that is worst for me, not with the one I hope for.` }, base));
    }
    return out;
  }

  const CENTRE = { open: ['Open', 'The centre pawns are gone. Bishops and rooks are strong, and speed matters.', 'Speed first: bring out every piece, put the rooks on the open files, keep both bishops.'], closed: ['Closed', 'The centre pawns are locked. Knights are strong and play goes to the wings.', 'Look where my pawns point: I play on that side. Knights before bishops. Prepare one pawn break.'], fluid: ['Undecided', 'The centre pawns can still take or push. I watch that tension before every move.', 'Before each move I ask: what if he takes, what if he pushes? I keep the tension while it helps me.'], 'semi-open': ['Half open', 'One centre pawn is gone on one side. Rooks want the half-open file.', 'The side with the open line attacks along it. The side with the extra centre pawn has more space.'], 'semi-closed': ['Nearly closed', 'Some centre pawns are locked. A pawn break will open a line for one side.', 'Find the pawn break of each side. The side that breaks at the right moment gets the open line.'] };
  const JOBS = { 'create imbalance and ask questions': ['Improve my pieces and set him problems', 'The position is about equal. No rush: a better piece, a better square, a question for him.'], 'defend actively: activity, refuse his trades, look for a fortress': ['Defend, but keep my pieces active', 'I am worse. Passive moves lose slowly, so I look for counterplay and avoid trades that help him.'],
      'squeeze: fix one weakness, open a second': ['Press: attack one weakness, then a second', 'I am better. He can guard one weak point, but not two.'], 'convert: trade pieces and strip his counterplay': ['Trade pieces and take away his chances', 'I am winning. Fewer pieces means fewer accidents.'] };

  /* ---------- how Adam makes his list of candidate moves ----------
     The same tests as in engines/adam2 (adam.js step 4, analyseCourse): every legal move goes into the first group that fits.
     check, capture, threat: all of them are on the list. Quiet moves: the ones that hit two targets or shut in his king (key),
     and one safe move, the best after all his answers. The rest is not calculated (out). */
  const GROUPS = [['check', 'Checks', 'Can I give a check?', 'All of them go on the list. He must answer a check, so I must know what happens.'], ['capture', 'Captures', 'What can I take?', 'All of them go on the list, also the ones that look bad. A sacrifice looks bad at first.'],
    ['threat', 'Threats', 'If I could move twice, what would I win?', 'A quiet move that lets me win something or give mate next. It counts only if my threat is bigger than what he threatens now.'], ['key', 'Strong quiet moves', 'Does a safe quiet move hit two targets, or leave his king one square or none?', 'At most three of them go on the list.'],
    ['burger', 'Burger moves', 'Does a safe quiet move hit a target, pin, take a guard away, open a line or save my piece?', 'Burger Technique: at most four of them go on the list.'],
    ['safe', 'One safe move', 'Nothing by force? Which quiet move leaves me best after all his answers?', 'Only the best one goes on the list. It is there if the forcing moves fail.'], ['out', 'Not on the list', 'What do I leave out?', 'All other quiet moves. I do not spend time on them.']];
  const isOn = c => !(c.c != null && c.c <= -97000 && c.pv.length < 2);   // Adam marks a move that he never calculated this way
  const listed = new WeakMap();
  function candList(p) {
    if (listed.has(p)) return listed.get(p);
    const K = C(), g = game(p.f), me = g.turn(), him = other(me), a = K.fromChess(g), cap0 = K.bestCapture(a, me).gain, loss0 = K.bestCapture(a, him).gain, sq = K.sqName;
    const box = b => { const k = K.kingSq(b, him); return K.attacksFrom(b, k).filter(t => !(b[t] && b[t].c === him) && !K.attackers(b, t, me).length).length; }, box0 = box(a);
    const target = (b, t) => { const n = K.attackers(b, t, me).length, d = K.attackers(b, t, him).filter(x => b[x].t !== 'k').length; return n > 0 && (d === 0 || n > d); };
    const rows = g.moves({ verbose: true }).filter(m => !m.promotion || m.promotion === 'q').map(m => {
      const u = m.from + m.to + (m.promotion || ''), c = p.cands.find(x => x.u === u && isOn(x)) || null, h = game(p.f); h.move(m.san); const b = K.fromChess(h), t = K.sqIdx(m.to), x = { u, s: m.san, from: m.from, to: m.to, c, sq: [] };
      if (/[+#]/.test(m.san)) return Object.assign(x, { k: 'check', why: `it gives ${m.san.includes('#') ? 'mate' : 'check'}${m.captured ? ` and takes the ${NAME[m.captured]}` : ''}` });
      if (m.captured || m.promotion) return Object.assign(x, { k: 'capture', why: m.captured ? `it takes the ${NAME[m.captured]} on ${m.to}` : 'the pawn becomes a queen' });
      const mate = K.legal(b, me).find(z => { const e = K.make(b, z); return K.inCheck(e, him) && !K.legal(e, him).length; }), win = K.bestCapture(b, me);
      if (mate && c) return Object.assign(x, { k: 'threat', mate: 1, next: [sq(mate.f), sq(mate.t)], sq: [[sq(mate.t), 'danger']], why: `next I give mate on ${sq(mate.t)}` });
      if (win.gain > cap0 + 50 && c) return Object.assign(x, { k: 'threat', at: sq(win.sq), sq: [[sq(win.sq), 'target']], why: `next I can win the ${NAME[b[win.sq].t]} on ${sq(win.sq)}` });
      const lose = K.bestCapture(b, him), stand = K.attackers(b, t, him).length, safe = stand <= K.attackers(b, t, me).length && !(stand && b[t].t !== 'p');
      const hits = safe ? K.attacksFrom(b, t).filter(z => b[z] && b[z].c === him && b[z].t !== 'k' && target(b, z)).map(sq) : [], b1 = box(b);
      const key = hits.length > 1 ? 'two' : safe && b1 < box0 && b1 <= 1 ? 'box' : '';
      if (key && c) return Object.assign(x, { k: 'key', key, hits, sq: hits.map(z => [z, 'target']), why: key === 'two' ? `it hits two targets: ${list(hits.map(z => `${NAME[b[K.sqIdx(z)].t]} ${z}`))}` : `his king had ${box0} free square${box0 === 1 ? '' : 's'}, now ${b1 || 'none'}` });
      // Burger Technique (burger/scan.js): the same quiet moves Adam puts on the list in course mode
      const bg = c && safe && window.BurgerScan && window.BurgerScan.does(p.f, u).find(q => ['fork', 'double', 'trap', 'threat', 'save', 'guard', 'pin', 'open', 'hit'].includes(q.k));
      if (bg) return Object.assign(x, { k: 'burger', sq: bg.sq.map(z => [z, 'target']), why: bg.t.replace(/\.$/, '') });
      if (c) return Object.assign(x, u === p.b && p.look && p.look.changed ? { k: 'safe', why: 'Adam found it in his second look at all moves' } : { k: 'safe', one: 1, why: 'the best quiet move after all his answers' });
      return Object.assign(x, { k: 'out', lose: lose.gain >= loss0 + 100 ? sq(lose.sq) : '', small: win.gain > cap0 + 50 && loss0, why: lose.gain >= loss0 + 100 ? `he can win the ${NAME[b[lose.sq].t]} on ${sq(lose.sq)}` : win.gain > cap0 + 50 ? `it attacks the ${NAME[b[win.sq].t]} on ${sq(win.sq)}, but ${loss0 >= win.gain - 50 ? 'his own threat is as big or bigger' : 'it is slower than the moves on my list'}` : 'no check, no capture, no threat, and another quiet move is better' });
    });
    const one = rows.filter(x => x.one); if (one.length > 1) one.forEach(x => { x.one = 0; x.why = 'another quiet move that Adam calculated here'; });
    const o = { all: rows, on: rows.filter(x => x.k !== 'out'), group: k => rows.filter(x => x.k === k) }; listed.set(p, o); return o;
  }
  const GROUP = { check: 'A check', capture: 'A capture', threat: 'A threat', safe: 'Only a quiet move' };
  /* the questions of the lessons about the list; ask: group | threat | key | safe | cut */
  function listScenes(p, ask) {
    const L = candList(p), side = p.f.split(' ')[1], base = { s: 0, step: '', top: 'My list of moves', fen: p.f, side }, ar = (x, k) => [x.from, x.to, k || (x.k === 'key' || x.k === 'burger' || x.k === 'out' ? 'safe' : x.k)], mk = o => Object.assign(o, base);
    const pickOne = (id, t, right, wrong, w, x) => { const o = shuffle([right, ...wrong], p.f + id); return mk(Object.assign({ id, k: 'pick', t, o, a: o.indexOf(right), w }, x)); };
    if (ask === 'group') {                                      // one move from each group, the arrow has no colour of the group yet
      return shuffle(['threat', 'capture', 'check', 'out'].map(k => shuffle(L.group(k).filter(x => k !== 'out' || !/attacks/.test(x.why)), p.f)[0]).filter(Boolean), p.f + 'g').slice(0, 3).map(x => pickOne('grp-' + x.u, `What kind of move is ${x.s}? The first group that fits counts.`.replace(/[+#]/g, ''), x.k === 'out' ? GROUP.safe : GROUP[x.k], Object.keys(GROUP).filter(k => k !== (x.k === 'out' ? 'safe' : x.k)).map(k => GROUP[k]),
        x.k === 'out' ? `${x.s} gives no check, takes nothing and makes no threat. It is not on the list.` : `${x.s}: ${x.why}. So it goes on the list.`, { ar: [[x.from, x.to, 'mine']], open: 1, sq: x.sq, h: 'Ask in this order: check? capture? If I could move again, would I win something?' }));
    }
    if (ask === 'threat') { const l = L.group('threat').filter(x => x.at); if (!l.length) return []; const x = l.find(y => y.u === p.b) || shuffle(l, p.f)[0];
      return [mk({ id: 'thr-' + x.u, k: 'tap', t: `I play ${x.s}. If I could move again at once, what would I win? Tap it.`, want: [x.at], sq: x.sq, ar: [ar(x)], open: 1, w: `${cap1(x.why)}. That is a threat, so ${x.s} is on the list.`, h: 'What does the moved piece attack now? Which line did it open?' })]; }
    if (ask === 'key') { const x = L.group('key').find(y => y.key === 'two' && y.hits.length === 2); return x ? [mk({ id: 'key-' + x.u, k: 'tap', t: `${x.s} takes nothing, but it hits two targets. Tap both.`, want: x.hits, sq: x.sq, ar: [ar(x)], open: 1, w: `${cap1(x.why)}. He can often save only one, so this quiet move is on the list.`, h: 'A target has no guard, or I attack it more often than he guards it.' })] : []; }
    if (ask === 'safe') { const x = L.group('safe').find(y => y.one), no = shuffle(L.group('out').filter(y => y.lose), p.f).slice(0, 2); if (!x || no.length < 2) return [];
      return [pickOne('safe-' + x.u, 'Only one quiet move joins the list as my safe move. Which one?', x.s, no.map(y => y.s), `${x.s}: ${x.why}. ${no.map(y => `After ${y.s} ${y.why}`).join('. ')}.`, { ar: [x, ...no].map(y => ar(y, 'mine')), open: 1, h: 'After each one ask: what can he take now?' })]; }
    if (ask === 'cut') { const v = c => c.c, ok = L.on.filter(x => x.c && x.c.c != null), bad = ok.filter(x => ['mated', 'unsafe'].includes(x.c.o)), good = ok.filter(x => !x.c.o); if (!bad.length || good.length < 2) return []; const x = shuffle(bad, p.f)[0], two = good.sort((a, b) => v(b.c) - v(a.c)).slice(0, 2), h = x.c.pv[1] && (() => { const g = game(p.f); uciMove(g, x.u); const m = uciMove(g, x.c.pv[1]); return m && m.san; })();
      return [pickOne('cut-' + x.u, 'These three are on my list. I calculate them. Which one do I throw out?', x.s, two.map(y => y.s), `${x.s} is out: ${h ? `he answers ${h}, and ` : ''}${x.c.o === 'mated' ? 'I am mated' : 'I have given material for nothing'}. The other two stay.`, { ar: [x, ...two].map(y => ar(y)), open: 1, walk: x.c.pv.length > 1 ? { line: lineOf(p, x.c, 2).all, kind: x.k, t: `Why ${x.s} is out` } : null, h: 'Play his best answer to each one. Where do I lose something?' })]; }
    return [];
  }

  /* ---------- the questions ---------- */
  function scenes(p, o = {}) {
    const level = o.level || 'beginner', pace = o.pace || 'full', seen = o.seen || {}, K = C(), g = game(p.f), me = g.turn(), him = other(me), a = K.fromChess(g);
    const endgame = p.ph === 'endgame', N = endgame ? END : MID, S = endgame ? { guard: 0, strike: 0, read: 1, pass: 2, aim: 3, improve: 4, move: 5 } : { guard: 0, strike: 1, read: 2, aim: 3, improve: 4, move: 5 };
    const at = q => { const x = g.get(q); return x ? NAME[x.type] : ''; }, on = q => `${at(q)} ${q}`, nm = l => list(l.map(on)), out = [];
    const add = (id, part, w, x) => out.push(Object.assign({ id, s: S[part], step: N[S[part]], v: w - Math.min(1.5, (seen[id] || 0) * .3) }, x));
    const pick = (id, part, w, t, right, wrong, why, x = {}) => { const opts = shuffle([right, ...wrong.filter(Boolean).slice(0, 3)], p.f + id); add(id, part, w, Object.assign({ k: 'pick', t, o: opts, a: opts.indexOf(right), w: why }, x)); };
    const hits = (q, c) => K.attackers(a, K.sqIdx(q), c).map(K.sqName);   // men of colour c that hit square q
    const my = p.me.map(x => x[0]), his = p.him.map(x => x[0]);

    /* 1. his last move and what he can do now */
    if (p.last) {
      const [lf, lt, san, pt] = p.last, seenBy = p.att.filter(q => g.get(q) && g.get(q).color === me && g.get(q).type !== 'k');
      if (g.get(lt) && seenBy.length && seenBy.length < 4) add('attack', 'guard', 2.2, { k: 'tap', t: `He just played ${san}. Which of my men does his ${at(lt)} attack now?`, want: seenBy, ar: seenBy.map(q => [lt, q, 'his']),
        w: `From ${lt} his ${at(lt)} attacks my ${nm(seenBy)}. ${(l => (l.length ? `No guard: ${nm(l)}.` : `${seenBy.length > 1 ? 'They are' : 'It is'} guarded, so nothing is lost yet.`))(seenBy.filter(q => !hits(q, me).length))}`, h: `Follow the lines of the ${at(lt)} on ${lt}.` });
      const stop = p.stop.filter(q => g.get(q) && g.get(q).color === him && g.get(q).type !== 'k'), open = p.open.filter(q => g.get(q) && g.get(q).color === me);
      const false1 = my.find(q => !hits(q, him).length && !p.att.includes(q)), false2 = his.find(q => !stop.includes(q) && q !== lt && hits(q, him).length), truth =
        open.length ? [`It opens a line onto my ${on(open[0])}`, `When the ${NAME[pt]} left ${lf}, a line opened onto my ${nm(open.slice(0, 2))}.`, [[open[0], 'danger']]]
        : stop.length ? [`It stopped guarding his ${on(stop[0])}`, `From ${lf} it guarded his ${nm(stop.slice(0, 2))}. Now it does not. That is the weakness of the last move.`, [[stop[0], 'target']]]
        : !p.att.length && !p.took ? ['Nothing I must react to', 'It attacks none of my men, opens no line and leaves nothing unguarded.', []] : null;
      if (truth) pick('last', 'guard', open.length || stop.length ? 1.8 : .8, `What did his last move, ${san}, change?`, truth[0],
        [false1 && `It attacks my ${on(false1)}`, false2 && `It stopped guarding his ${on(false2)}`, truth[0] !== 'Nothing I must react to' && 'Nothing I must react to'], truth[1], { sq: truth[2], ar: [[lf, lt, 'his']] });
    }
    const winSq = p.win[1] && g.get(p.win[1]) && g.get(p.win[1]).color === me ? p.win[1] : '', from = winSq ? hits(winSq, him)[0] : '';
    if (!g.in_check()) pick('threat', 'guard', p.mate.length ? 3 : winSq ? 2.6 : 1.2, 'If I do nothing, what can he do next move?', p.mate.length ? 'He can mate me at once' : winSq ? `He can win my ${on(winSq)}` : 'Nothing: no mate and no free piece',
      [p.mate.length ? 0 : 'He can mate me at once', winSq || p.mate.length ? 'Nothing: no mate and no free piece' : 0, (() => { const q = my.find(q => q !== winSq && hits(q, me).length); return q && `He can win my ${on(q)}`; })()],
      p.mate.length ? `He threatens mate: ${p.mate[0]} to ${p.mate[1]}. My move must stop it, or be stronger.` : winSq ? `He can take on ${winSq} and come out about ${p.win[0]} ahead. My move must answer that, or win more.` : 'No mate in one and no capture that wins something. I am free to look for my own moves.',
      { ar: p.mate.length ? [[p.mate[0], p.mate[1], 'his']] : from ? [[from, winSq, 'his']] : [] });
    else pick('check', 'guard', 2.4, 'I am in check. How many legal moves do I have?', String(g.moves().length), [String(g.moves().length + 1), String(Math.max(1, g.moves().length - 1)), String(g.moves().length + 3)].filter(x => x !== String(g.moves().length)), `The legal moves are ${list(g.moves())}. I can take the checking piece, block the line, or move the king.`);
    const bare = p.me.filter(x => !x[3]).map(x => x[0]);
    if (bare.length && bare.length < 5) add('loose', 'guard', 1.6, { k: 'tap', t: bare.length > 1 ? 'My loose pieces: which of my men have no guard? Tap them all.' : 'My loose pieces: which of my men has no guard?', want: bare, guard: me, sq: bare.map(q => [q, 'danger']),
      w: `Nobody guards my ${nm(bare)}. ${p.me.some(x => !x[3] && x[2]) ? 'He attacks one of them already.' : 'He does not attack it yet, but a fork or a double attack will aim there.'}`, h: 'Look at the pawns and pieces far from the others.' });
    const pinned = p.pin.filter(q => g.get(q) && g.get(q).color === me);
    if (pinned.length) add('pin', 'guard', 2.2, { k: 'tap', t: pinned.length > 1 ? 'Some of my men are pinned. Tap them.' : 'One of my men is pinned. Tap it.', want: pinned, sq: pinned.map(q => [q, 'danger']), w: `My ${nm(pinned)} cannot leave the line without losing something behind it. A pinned man guards nothing.`, h: 'Follow his bishops, rooks and queen towards my king.' });

    /* 2. what I can force */
    const free = p.him.filter(x => !x[3]).map(x => x[0]);
    if (free.length && free.length < 5) add('target', 'strike', p.him.some(x => !x[3] && x[2]) ? 2.6 : 1.7, { k: 'tap', t: free.length > 1 ? 'His loose pieces: which of his men have no guard? Tap them all.' : 'His loose pieces: which of his men has no guard?', want: free, guard: him, sq: free.map(q => [q, 'target']),
      w: `Nobody guards his ${nm(free)}. ${p.him.some(x => !x[3] && x[2]) ? 'I attack one of them already: check that capture first.' : 'I do not attack it yet. It is where a double attack would land.'}`, h: 'Every man of his: who protects it?' });
    const all = g.moves({ verbose: true }).filter(m => !m.promotion || m.promotion === 'q'), checks = all.filter(m => /[+#]/.test(m.san)), caps = all.filter(m => m.captured && !/[+#]/.test(m.san)), threats = all.filter(m => p.cands.some(c => c.k === 'threat' && c.u.slice(0, 4) === m.from + m.to));
    const find = (kind, l, w, t, why) => add('find-' + kind, 'strike', w, { k: 'find', kind, t, m: l.map(m => m.san), need: kind === 'threat' ? Math.min(2, l.length) : Math.min(6, l.length), ar: l.slice(0, 6).map(m => [m.from, m.to, kind]), w: why });
    if (checks.length) find('check', checks, 2, 'Find every check. Play each one on the board.', `${checks.length === 1 ? 'Only one check' : checks.length + ' checks'}: ${list(checks.map(m => m.san).slice(0, 6))}. Now they are on the list. Calculation decides if they are good.`);
    if (caps.length) find('capture', caps, 1.9, checks.length ? 'Find every other capture.' : 'Find every capture. Play each one on the board.', `${caps.length === 1 ? 'Only one capture' : caps.length + ' captures'}: ${list(caps.map(m => m.san).slice(0, 6))}. For each one I ask: what does he take back?`);
    if (threats.length) find('threat', threats, 1.8, `Find ${threats.length > 1 ? 'two quiet moves that make a threat' : 'the quiet move that makes a threat'}.`, `Moves with a threat: ${list(threats.map(m => m.san).slice(0, 5))}. He must answer, so I choose what happens next.`);
    if (!caps.length && checks.length + threats.length) {       // the question about captures always comes, also when the answer is "none"
      const no = shuffle(p.me.filter(x => x[1] !== 'k').flatMap(x => p.him.filter(y => y[1] !== 'k' && !hits(y[0], me).includes(x[0])).map(y => `My ${NAME[x[1]]} ${x[0]} takes ${y[0]}`)), p.f).slice(0, 2);
      if (no.length > 1) pick('nocapture', 'strike', 1.9, 'Which capture do I have?', 'None', no, 'I look at every man of his: nobody of mine can take it. So there is no capture on my list, only checks and threats.', { h: 'Take his men one by one. Which of my men can reach it?' });
    }
    if (!checks.length && !caps.length) pick('noforce', 'strike', 1, 'Which forcing moves do I have?', threats.length ? 'Only threats' : 'None at all', ['A check', 'A capture', threats.length ? 'None at all' : 'Only threats'], 'I have no check and no capture here. So this is a position for a good quiet move.');

    { const x = listScenes(p, 'safe')[0]; if (x) add('safe-one', 'strike', 1.3, { k: 'pick', t: x.t, o: x.o, a: x.a, w: x.w, ar: x.ar, open: 1, h: x.h }); }

    /* 3. the kind of position */
    const sum = c => { let n = 0; for (const q of c === me ? p.me : p.him) n += PTS[q[1]]; return n; }, diff = sum(me) - sum(him), units = n => (Math.abs(n) === 1 ? 'one pawn' : `${Math.abs(n)} points`);
    pick('count', 'read', Math.abs(diff) > 0 ? 1.5 : 1, 'Count the pieces: pawn 1, knight and bishop 3, rook 5, queen 9. Who has more?', diff > 0 ? `I have more, by ${units(diff)}` : diff < 0 ? `He has more, by ${units(diff)}` : 'It is equal',
      [diff ? 'It is equal' : 'I have more, by one pawn', diff > 0 ? `He has more, by ${units(diff)}` : diff < 0 ? `I have more, by ${units(diff)}` : 'He has more, by one pawn'], `I have ${sum(me)} points and he has ${sum(him)}. ${diff > 0 ? 'Ahead: trade pieces, not pawns.' : diff < 0 ? 'Behind: keep pieces on and stay active.' : 'Equal: the better pieces decide.'}`);
    pick('phase', 'read', .6, 'Which phase is this?', cap1(endgame ? 'endgame' : p.ph === 'opening' ? 'opening' : 'middlegame'), ['Opening', 'Middlegame', 'Endgame'].filter(x => x.toLowerCase() !== (endgame ? 'endgame' : p.ph === 'opening' ? 'opening' : 'middlegame')),
      endgame ? 'Few pieces are left, so the king comes out and passed pawns decide.' : p.ph === 'opening' ? 'Not everything is ready yet: minor pieces out, king safe, rooks connected. Until then I develop.' : 'My minor pieces are out, my king is safe and there are many pieces left. Now I need a plan.');
    if (!endgame && p.centre) {
      const T = CENTRE, x = T[p.centre];
      if (x) pick('centre', 'read', 1.2, 'Look at the pawns on the d and e files. What is the centre like?', x[0], Object.values(T).map(y => y[0]).filter(y => y !== x[0] && !(/^(Half|Nearly)/.test(y))), x[1], { sq: [['d4', 'zone'], ['e4', 'zone'], ['d5', 'zone'], ['e5', 'zone']] });
    }
    if (!endgame) {
      const has = (l, f) => l.some(x => x[1] === 'p' && x[0][0] === f), op = [...'abcdefgh'].filter(f => !has(p.me, f) && !has(p.him, f));
      if (op.length === 1 || !op.length) pick('files', 'read', 1, 'Which file has no pawns at all?', op.length ? `The ${op[0]}-file` : 'None: every file has a pawn', shuffle([...'abcdefgh'].filter(f => !op.includes(f)), p.f).slice(0, 2).map(f => `The ${f}-file`).concat(op.length ? 'None: every file has a pawn' : []), op.length ? `The ${op[0]}-file is open. A rook or the queen belongs there, because nothing stands in the way.` : 'No file is open yet, so the rooks must wait for a pawn move that opens a line.', { h: 'Go from the a-file to the h-file. Look only at pawns.' });
      const kr = reading(p).find(x => x.id === 'kings'), KS = ['His king is still in the middle. I look for ways to open the centre.', 'My king is still in the middle. Its safety comes before my plans.', 'The kings are on different sides. Both sides can attack with pawns, so speed counts.', 'His king has less cover. That is a possible target.', 'My king has less cover. I watch checks and open lines first.', 'Both kings have the same cover. I do not push the pawns in front of mine without a reason.'];
      if (kr) pick('kings', 'read', 1.1, 'Compare the two kings. What is true?', kr.so, shuffle(KS.filter(x => x !== kr.so), p.f).slice(0, 2), kr.here, { sq: kr.sq, h: 'Where do they stand, and how many pawns are in front of each?' });
    }
    const weak = p.weak.filter(q => g.get(q));
    if (weak.length && weak.length < 5) add('weak', endgame ? 'pass' : 'read', 1.5, { k: 'tap', t: weak.length > 1 ? 'Find his weak pawns: alone on their file, or doubled.' : 'One of his pawns is weak: alone, with no pawn beside it to help, or doubled. Tap it.', want: weak, sq: weak.map(q => [q, 'target']), w: `Weak: ${list(weak)}. No pawn can guard ${weak.length > 1 ? 'them' : 'it'}, so his pieces must. That ties them down.`, h: 'A pawn is weak when no pawn stands on the files beside it.' });
    if (endgame) {
      const run = c => p[c === me ? 'me' : 'him'].filter(x => x[1] === 'p' && K.isPassed(a, K.sqIdx(x[0]), c)).map(x => x[0]), pm = run(me), ph = run(him);
      if (pm.length + ph.length && pm.length + ph.length < 6) add('passers', 'pass', 2, { k: 'tap', t: 'Tap every passed pawn, mine and his.', want: pm.concat(ph), sq: pm.map(q => [q, 'target']).concat(ph.map(q => [q, 'danger'])), w: `${pm.length ? 'Mine: ' + list(pm) + '. I push them.' : 'I have none.'} ${ph.length ? 'His: ' + list(ph) + '. I stop them.' : 'He has none.'} No enemy pawn can stop a passed pawn, only a piece or the king.`, h: 'No enemy pawn in front of it and none on the files beside it.' });
      else if (!pm.length && !ph.length && p.me.concat(p.him).some(x => x[1] === 'p')) pick('nopass', 'pass', 1.3, 'Is there a passed pawn on the board?', 'No, not yet', ['Yes, I have one', 'Yes, he has one'], 'Every pawn still has an enemy pawn in front of it or beside its way. So one plan is to make a passed pawn.');
      const pts = p.him.filter(x => x[1] !== 'p').reduce((n, x) => n + PTS[x[1]], 0);
      pick('king', 'aim', 1.6, 'Can my king come out to the centre now?', pts <= 10 ? 'Yes: he has too few pieces to mate me' : 'Not yet: he still has enough to attack it', [pts <= 10 ? 'Not yet: he still has enough to attack it' : 'Yes: he has too few pieces to mate me', 'It makes no difference'], `He has ${pts} points in pieces. Adam's limit is 10: ${pts <= 10 ? 'at 10 or less the king is a strong piece and should walk.' : 'above it the king stays safe.'}`);
    }

    /* 4. my target and the job of this move */
    if (!endgame && p.zone[1] + p.zone[0]) {
      const yes = p.zone[0] > p.zone[1], hk = K.sqName(K.kingSq(a, him)), z = K.kingZone(a, him).map(K.sqName);
      pick('attack-king', 'aim', yes ? 2.2 : 1, 'Can I attack his king now?', yes ? 'Yes: I have more pieces there than he has guards' : 'No: he has more guards there than I have attackers', [yes ? 'No: he has more guards there than I have attackers' : 'Yes: I have more pieces there than he has guards'],
        `Around ${hk} I count ${p.zone[0]} hits for me and ${p.zone[1]} for him${/none/.test(p.zone[2]) ? '' : `, and the ${p.zone[2]} file is open`}. ${yes ? 'The count is on my side, so an attack is real.' : 'An attack now would fail. First bring more pieces.'}`, { sq: z.map(q => [q, 'zone']) });
    }
    const JOB = JOBS, job = JOB[p.mode];
    if (job) pick('job', 'aim', 1.3, 'What is the job of my next move?', job[0], Object.values(JOB).map(x => x[0]).filter(x => x !== job[0]), job[1]);
    if (p.target && g.get(p.target) && g.get(p.target).color === him) add('goal', 'aim', 1.7, { k: 'tap', t: 'Which of his men is the best target for my plan?', want: [p.target], also: weak.concat(free), sq: [[p.target, 'target']], w: `His ${on(p.target)}. ${hits(p.target, him).length ? `It has ${hits(p.target, him).length} guard${hits(p.target, him).length > 1 ? 's' : ''}, and I have ${hits(p.target, me).length} attacker${hits(p.target, me).length === 1 ? '' : 's'}.` : 'It has no guard.'} My plan is to add attackers.`, h: 'Look for a pawn or piece that is hard to guard.' });

    /* 5. my worst piece and the rules */
    const mob = p.mob.filter(x => g.get(x[0])).sort((x, y) => x[2] - y[2]);
    if (mob.length > 1 && mob[0][2] < mob[mob.length - 1][2]) {
      const w = mob[0], same = mob.filter(x => x[2] === w[2]).map(x => x[0]);
      add('worst', 'improve', 1.8, { k: 'tap', t: 'Which is my least active piece? Count the squares each piece can go to.', want: [p.worst && same.includes(p.worst) ? p.worst : w[0]], also: same.concat(p.worst || []), sq: [[w[0], 'target']], table: mob.map(x => [cap1(x[1]) + ' ' + x[0], x[2]]),
        w: `The ${w[1]} on ${w[0]} has ${w[2]} square${w[2] === 1 ? '' : 's'}${same.length > 1 ? `, the same as the ${nm(same.filter(x => x !== w[0]))}` : ''}. When there is nothing to win, I make the worst piece better.`, h: 'Not the king and not a pawn. Which piece is shut in?' });
    }
    const quiet = p.cands.filter(c => !c.o && c.c != null).sort((x, y) => y.sum[0] - x.sum[0]);
    if (quiet.length > 1 && quiet[0].sum[0] >= 5 && quiet[0].sum[0] - quiet[1].sum[0] >= 4 && quiet[0].r.some(x => x[1] > 0)) {
      const b = quiet[0], rest = shuffle(quiet.slice(1), p.f).slice(0, 2);
      pick('rule', 'improve', 2, 'These moves are all safe. Which one do Adam’s rules like best?', b.s, rest.map(c => c.s), `${b.s}: ${list(b.r.filter(x => x[1] > 0).map(x => x[2]))}.`, { ar: [b, ...rest].map(c => [c.u.slice(0, 2), c.u.slice(2, 4), 'mine']), open: 1, rules: b.r });
    }

    /* 6. calculate, then play */
    const n = pace === 'quick' ? 1 : pace === 'smart' ? (p.key ? 3 : 2) : 5, blind = level === 'expert';
    let list6 = pickCands(p, n); if (pace === 'quick') list6 = pickCands(p, 2).filter(c => c.u !== p.b).slice(0, 1);
    list6.forEach((c, i) => {
      const L = lineOf(p, c, o.depth || DEPTH[level]); if (L.ask < 2) return;
      const m = material(L.all), right = gainText(m.netGet, m.netGive), w = wordOf(c.c), wi = WORDS.indexOf(w), near = [w];
      for (const d of [-35, 35]) { const x = wordOf(c.c + d); if (!near.includes(x)) near.push(x); }
      const best = c.pv[1], bv = (c.rp.find(x => x[0] === best) || [0, c.c])[1], acc = [best, ...c.rp.filter(x => x[1] <= bv + 25).map(x => x[0])], keep = !c.o;
      add('calc-' + c.u, 'move', 2 + (4 - i) * .01, { k: 'calc', on: (candList(p).all.find(x => x.u === c.u) || { why: '' }).why, t: `Calculate ${c.s}`, u: c.u, san: c.s, kind: c.k, line: L.all, ask: L.ask, acc, gain: right, opts: gainOptions(right, m, p.f + c.u), get: m.get, give: m.give, word: w, words: near, keep, blind, answers: answerRows(p, c, 5), ask4: (A => [A.checks.length, A.caps.length, A.caps.filter(x => x.moved).length, A.saves.length])(answers(p, c)),
        w: verdict(p, c, m, w, wi, diff), h: L.all[1][2] ? 'Look at what he can take.' : /[+#]/.test(L.all[1][1]) ? 'He has a check.' : /[+#]/.test(c.s) ? 'My move is a check. How does he get out of it best?' : `Look at his ${NAME[pieceAt(p.f, c.u, best)] || 'pieces'}.` });
    });
    add('play', 'move', 9, { k: 'play', t: 'Now play my move.', w: '' });
    return trim(out.map((s, i) => [s, i]).sort((x, y) => x[0].s - y[0].s || x[1] - y[1]).map(x => x[0]), pace, p);
  }
  const pieceAt = (fen, u, reply) => { const g = game(fen); uciMove(g, u); const x = g.get(reply.slice(0, 2)); return x && x.type; };
  function verdict(p, c, m, w, wi, diff) {
    const start = diff ? ` I started ${Math.abs(diff)} point${Math.abs(diff) === 1 ? '' : 's'} ${diff > 0 ? 'ahead' : 'behind'}.` : '';
    if (c.o === 'mated') return `This move walks into mate.${start}`;
    const j = c.j.filter(x => (wi < 3 ? x[0] > 0 : x[0] < 0)).map(x => x[1]);
    const base = m.net >= 1 ? `I come out ${m.net} point${m.net === 1 ? '' : 's'} ahead in this line.` : m.net <= -1 ? `I come out ${-m.net} point${m.net === -1 ? '' : 's'} behind in this line.` : 'Material stays level in this line.';
    const deeper = (wi >= 3 && m.net + diff >= 0) || (wi <= 1 && m.net + diff <= 0) ? ` But Adam looks further than this line: his count is ${(c.c / 100).toFixed(1)}${j.length ? `, because ${j[0]}` : ''}.` : j.length && !c.o ? ` Adam also sees: ${j[0]}.` : '';
    return base + start + deeper;
  }
  /* full: everything. smart: the most useful question of each step, more on a critical move. quick: only what matters now. */
  function trim(all, pace, p) {
    if (pace === 'full') return all.filter(s => s.v > .3);
    const calc = all.filter(s => s.k === 'calc'), play = all.filter(s => s.k === 'play'), rest = all.filter(s => s.s < 5).sort((a, b) => b.v - a.v), out = [], used = new Set();
    const max = pace === 'quick' ? (p.key ? 2 : 1) : p.key ? 4 : 2;
    for (const s of rest) { if (out.length >= max || s.v < (pace === 'quick' ? 1.9 : 1)) break; if (!used.has(s.s)) { used.add(s.s); out.push(s); } }
    if (pace === 'smart') for (const s of rest) if (['find-check', 'find-capture'].includes(s.id) && !out.includes(s)) out.push(s);   // checks and captures are never skipped
    return out.sort((a, b) => all.indexOf(a) - all.indexOf(b)).concat(calc, play);
  }

  /* ---------- the move that was played, against Adam's ---------- */
  function judge(p, uci) {                                     // points: 3 the same move, 2 about equal, 1 a little worse, 0 worse; null: Adam did not look at it
    if (uci === p.b || (uci.length === 4 && p.b.slice(0, 4) === uci)) return { pts: 3, c: p.cands.find(c => c.u === p.b) };
    const c = p.cands.find(x => x.u === uci), b = p.cands.find(x => x.u === p.b);
    if (!c || !b || c.c == null || b.c == null) return { pts: null, c };
    const lost = b.c - c.c;
    return { pts: c.o === 'mated' || c.o === 'unsafe' ? 0 : lost <= 35 ? 2 : lost <= 90 ? 1 : 0, lost, c };
  }

  /* ---------- "what kind of position is it": the seven looks, each with what is on the board and what it asks of me ----------
     [{ id, t: what I look at, how: how to look, here: what I see, so: what follows, sq: marked squares }] */
  function reading(p) {
    const K = C(), g = game(p.f), me = g.turn(), him = other(me), a = K.fromChess(g), end = p.ph === 'endgame', F = 'abcdefgh', out = [];
    const men = c => (c === me ? p.me : p.him), of = (c, t) => men(c).filter(x => x[1] === t).map(x => x[0]), sum = c => men(c).reduce((n, x) => n + PTS[x[1]], 0);
    const add = (id, t, how, here, so, sq = []) => out.push({ id, t, how, here, so, sq });
    const count = c => list(['q', 'r', 'b', 'n', 'p'].map(t => { const n = of(c, t).length; return n ? `${n} ${NAME[t]}${n > 1 ? 's' : ''}` : ''; }).filter(Boolean)) || 'only the king';
    const at = q => `${NAME[(g.get(q) || {}).type]} ${q}`, col = q => (F.indexOf(q[0]) + +q[1]) % 2;
    /* 1. pieces */
    const d = sum(me) - sum(him), mb = of(me, 'b'), hb = of(him, 'b'), mn = of(me, 'n'), hn = of(him, 'n'), noQ = !of(me, 'q').length && !of(him, 'q').length;
    const kind = mb.length === 1 && hb.length === 1 && !mn.length && !hn.length && col(mb[0]) !== col(hb[0]) ? 'The bishops stand on different colours.' : mb.length === 2 && hb.length < 2 ? 'I have both bishops, he does not.' : hb.length === 2 && mb.length < 2 ? 'He has both bishops, I do not.' : noQ && !end ? 'The queens are gone.' : '';
    const kindSo = /different/.test(kind) ? ' With bishops of different colours the attacker is stronger while queens are on, and an endgame is often a draw.' : /^I have both/.test(kind) ? ' Two bishops like open lines.' : /^He has both/.test(kind) ? ' I keep lines closed or trade one bishop.' : /queens/.test(kind) ? ' Without queens the kings are safer and can come out earlier.' : '';
    add('pieces', 'The pieces', 'Count both sides: pawn 1, knight and bishop 3, rook 5, queen 9. Then look at which pieces are left.', `Me: ${count(me)}. Him: ${count(him)}. ${d ? `${d > 0 ? 'I am' : 'He is'} ${Math.abs(d)} point${Math.abs(d) === 1 ? '' : 's'} ahead.` : 'The points are equal.'}${kind ? ' ' + kind : ''}`,
      (d >= 2 ? 'I am ahead, so I trade pieces and keep pawns.' : d <= -2 ? 'I am behind, so I keep pieces and look for activity.' : 'Nobody is clearly ahead, so better placed pieces decide.') + kindSo);
    /* 2. phase */
    const home = c => { const r = c === 'w' ? '1' : '8'; return ['b', 'g'].filter(f => { const x = g.get(f + r); return x && x.type === 'n' && x.color === c; }).concat(['c', 'f'].filter(f => { const x = g.get(f + r); return x && x.type === 'b' && x.color === c; })).map(f => f + r); };
    const hm = home(me), hh = home(him), n = l => `${l.length} minor piece${l.length === 1 ? '' : 's'}`;
    add('phase', 'The phase', 'Ask three things: are the pieces out, are the kings safe, how many pieces are left?', end ? `Few pieces are left: ${sumNoPawn(p.me)} points of pieces for me, ${sumNoPawn(p.him)} for him. This is an endgame.` : p.ph === 'opening' ? `${hm.length ? `I still have ${n(hm)} at home` : 'My minor pieces are out'}, ${hh.length ? `he has ${n(hh)} at home` : 'his are out'}. ${hm.length || hh.length ? '' : 'Some opening jobs are not finished: a safe king and connected rooks. '}This is still the opening.` : 'The pieces are out and the kings have their places. This is the middlegame.',
      end ? 'The king comes out, passed pawns run, rooks get active.' : p.ph === 'opening' ? (hm.length > hh.length ? 'He is faster. I bring pieces out and keep the centre closed.' : hm.length < hh.length ? 'I am faster. I look for a way to open lines before he catches up.' : 'I finish: pieces out, king safe, rooks connected.') : 'Now I need a target and a plan, not only free developing moves.', p.ph === 'opening' ? hm.map(q => [q, 'target']).concat(hh.map(q => [q, 'zone'])) : []);
    /* 3. kings */
    const kq = c => K.sqName(K.kingSq(a, c)), mk = kq(me), hk = kq(him), wing = q => ('abc'.includes(q[0]) ? 'queenside' : 'gh'.includes(q[0]) ? 'kingside' : 'centre');
    const shield = (c, q) => { let k = 0; const up = c === 'w' ? 1 : -1; for (const f of [-1, 0, 1]) for (const r of [1, 2]) { const x = F[F.indexOf(q[0]) + f], y = +q[1] + up * r; if (x && y > 0 && y < 9) { const z = g.get(x + y); if (z && z.type === 'p' && z.color === c) { k++; break; } } } return k; };
    const ms = shield(me, mk), hs = shield(him, hk), pw = k => `${k || 'no'} pawn${k === 1 ? '' : 's'}`;
    if (end) { const cd = q => Math.max(Math.abs(F.indexOf(q[0]) - 3.5), Math.abs(+q[1] - 4.5)) - .5; const x = cd(mk) - cd(hk);
      add('kings', 'The kings', 'In an endgame the king is a fighting piece. Which king is nearer to the centre?', `My king is on ${mk}, his on ${hk}. ${x < 0 ? 'Mine is nearer to the centre.' : x > 0 ? 'His is nearer to the centre.' : 'Both are equally near.'}`, x < 0 ? 'My king is the better one. I use it at once.' : x > 0 ? 'I bring my king closer before I do anything slow.' : 'The next king move can decide who gets in first.', [[mk, 'target'], [hk, 'danger']]);
    } else {
      const same = wing(mk) === wing(hk);
      add('kings', 'The kings', 'Where does each king stand? Count the pawns in front of it. Fewer pawns means less safety.', `My king is on ${mk} with ${pw(ms)} in front, his is on ${hk} with ${pw(hs)}.`,
        wing(hk) === 'centre' && wing(mk) !== 'centre' ? 'His king is still in the middle. I look for ways to open the centre.' : wing(mk) === 'centre' && wing(hk) !== 'centre' ? 'My king is still in the middle. Its safety comes before my plans.' : !same ? 'The kings are on different sides. Both sides can attack with pawns, so speed counts.' : hs < ms ? 'His king has less cover. That is a possible target.' : ms < hs ? 'My king has less cover. I watch checks and open lines first.' : 'Both kings have the same cover. I do not push the pawns in front of mine without a reason.', [[mk, 'target'], [hk, 'danger']]);
    }
    /* 4. centre */
    const cen = CENTRE[p.centre], cp = ['d', 'e'].flatMap(f => [1, 2, 3, 4, 5, 6, 7, 8].map(r => f + r)).filter(q => { const x = g.get(q); return x && x.type === 'p'; });
    if (!end && cen) { const w = c => cp.filter(q => g.get(q).color === c); add('centre', 'The centre', 'Look only at the pawns on the d and e files. Are they gone, are they locked, or can they still take?', `${w(me).length ? `Mine: ${list(w(me))}` : 'I have none'}. ${w(him).length ? `His: ${list(w(him))}` : 'He has none'}. The centre is ${cen[0].toLowerCase()}.`, cen[1], cp.map(q => [q, g.get(q).color === me ? 'target' : 'danger'])); }
    /* 5. pawns */
    const weakOf = c => { const l = of(c, 'p'); return l.filter(q => { const i = F.indexOf(q[0]); return l.some(z => z !== q && z[0] === q[0]) || !l.some(z => Math.abs(F.indexOf(z[0]) - i) === 1); }); }, pass = c => of(c, 'p').filter(q => K.isPassed(a, K.sqIdx(q), c));
    const mw = weakOf(me), hw = weakOf(him), mp = pass(me), hp = pass(him), sayP = (w, v, ps) => [w.length ? `weak ${list(w)}` : '', ps.length ? `passed ${list(ps)}` : ''].filter(Boolean).join(', ') || `nothing ${v}`;
    add('pawns', 'The pawns', 'Look for pawns that are alone or doubled: they are weak. Then look for pawns with no enemy pawn in front or beside: they are passed.', `Mine: ${sayP(mw, 'special', mp)}. His: ${sayP(hw, 'special', hp)}.`,
      mp.length && !hp.length ? 'I have a passed pawn. I support it and push it at the right moment.' : hp.length && !mp.length ? 'He has a passed pawn. I put a piece in front of it.' : hw.length > mw.length ? `His pawns are weaker. ${cap1(at(hw[0]))} can be a target for my pieces.` : mw.length > hw.length ? 'My pawns are weaker. I stay active, so that I do not have to guard them all day.' : 'The pawns give no side a clear target. The pieces matter more.', hw.map(q => [q, 'target']).concat(mw.map(q => [q, 'danger']), mp.concat(hp).map(q => [q, 'zone'])));
    /* 6. files */
    const has = (c, f) => of(c, 'p').some(q => q[0] === f), open = [...F].filter(f => !has(me, f) && !has(him, f)), mine = [...F].filter(f => !has(me, f) && has(him, f)), big = c => of(c, 'r').concat(of(c, 'q')), onF = (c, l) => big(c).filter(q => l.includes(q[0]));
    if (big(me).length + big(him).length) { const mo = onF(me, open), ho = onF(him, open);
      const who = `${mo.length ? `My ${list(mo.map(at))} ${mo.length > 1 ? 'stand' : 'stands'} there` : 'I have nothing there'}, ${ho.length ? `${mo.length ? 'and' : 'but'} his ${list(ho.map(at))} ${ho.length > 1 ? 'stand' : 'stands'} there${mo.length ? ' too' : ''}` : mo.length ? 'he has nothing there' : 'and he has nothing there'}.`;
      add('files', 'The files', 'A file without pawns is open. A file with only his pawn is half open for me. Rooks belong there.', `${open.length ? `Open: ${list(open.map(f => f + '-file'))}. ${who}` : 'No file is open.'}${mine.length ? ` Half open for me: ${list(mine.map(f => f + '-file'))}.` : ''}`,
        open.length ? (mo.length && !ho.length ? 'The open file is mine. I keep it and look for a way in.' : ho.length && !mo.length ? 'He owns the open file. I put a rook against his.' : mo.length ? 'Both sides fight for the open file.' : of(me, 'r').length ? 'Nobody took the open file yet. A rook move there is a good idea.' : 'The open file belongs to the side with a rook or queen on it.') : mine.length && of(me, 'r').length ? 'A rook on my half-open file attacks his pawn.' : 'Rooks have to wait. A pawn move must open a line first.', open.concat(mine).flatMap(f => [1, 2, 3, 4, 5, 6, 7, 8].map(r => [f + r, 'zone']))); }
    /* 7. activity */
    const mob = p.mob.filter(x => g.get(x[0])).sort((x, y) => x[2] - y[2]);
    if (mob.length > 1) { const lo = mob[0], hi = mob[mob.length - 1]; add('active', 'The working pieces', 'Count the squares each of my pieces can go to. A piece with few squares is not working.', `My best piece is the ${hi[1]} on ${hi[0]} with ${hi[2]} squares. The ${lo[1]} on ${lo[0]} has only ${lo[2]}.`, `When there is nothing to win, I make the ${lo[1]} on ${lo[0]} better.`, [[lo[0], 'danger'], [hi[0], 'target']]); }
    const job = JOBS[p.mode]; if (job) add('sum', 'All together', 'Now say it in one sentence: who is better, and what does the position ask of me?', `${cap1(p.ph)}, ${d ? `${d > 0 ? 'I am' : 'he is'} ahead in points` : 'equal points'}${!end && cen ? `, centre ${cen[0].toLowerCase()}` : ''}.`, `${job[0]}. ${job[1]}`);
    return out;
  }
  const sumNoPawn = l => l.reduce((n, x) => n + (x[1] === 'p' ? 0 : PTS[x[1]]), 0);

  /* ---------- quiet moves: boards of tools/adam_course/quiet.json, checked with Stockfish ----------
     e = { f, u, s, last, line, thr: my threat if he passes, n: his legal moves, fl: free squares of his king before, fl1: after, fail: [kind, san, uci, his answer, uci, count, his legal answers], his: his threat, back } */
  const QUIET = {
    mate: ['It threatens mate', 'Find the quiet move that threatens mate.', 'Which square next to his king could my queen or rook reach?'],
    net: ['It takes the last squares from his king', 'Find the quiet move that takes a square away from his king.', 'Which free square of his king can I cover?'],
    piece: ['It attacks a piece that cannot be saved', 'Find the quiet move that attacks something he cannot save.', 'Which of his pieces is pinned, tied down or badly guarded?'],
    stop: ['It is quicker than his threat', 'He has a threat. Find the quiet move that still wins.', 'What does he want? Can one move answer it and threaten something too?'],
    push: ['It lets a pawn run', 'Find the quiet pawn move that wins.', 'Which pawn can he not catch?'],
    zug: ['It leaves him without a good move', 'Find the quiet move after which every move of his is bad.', 'Which squares must his king keep? Take them, and let him move.'],
  };
  const isQuiet = m => !!m && !m.captured && !m.promotion && !/[+#]/.test(m.san);
  const quietWhy = (k, e) => {
    const thr = e.thr[1], gone = (e.fl || []).filter(q => !(e.fl1 || []).includes(q));
    const t = { mate: `It threatens ${thr}, and that is mate. He has ${e.n} legal move${e.n === 1 ? '' : 's'}, and none of them is good enough.`, net: `It takes ${list(gone.slice(0, 4))} away from his king, and now ${thr} would be mate.`, piece: `The threat is ${thr}. He cannot save everything.`, stop: `He wanted ${e.his && e.his[1]}. Now my threat ${thr} comes first.`, push: `The pawn comes closer to promotion. Next comes ${thr}, and he is too slow.`, zug: 'He must move, and every move makes his position worse. If he could pass, I would not be winning.' }[k];
    return `${e.s} gives no check and takes nothing. ${t}${e.back ? ' It goes backwards, so it is easy to miss.' : ''}`;
  };
  const failWhy = (e, n) => { const c = e.fail[5], end = c <= -150 ? 'I gave too much and I am worse' : c < 100 ? 'nothing follows and the win is gone' : 'I am a little better, but the big win is gone'; return `${e.fail[1]} looks strong, but he answers ${e.fail[3]} and ${end}.${n ? ' When the forcing moves do not work, I look for a quiet move.' : ''}`; };
  const failReply = e => { const g = game(e.f); uciMove(g, e.fail[2]); const m = g.move(e.fail[3]); return m.from + m.to + (m.promotion || ''); };   // his answer to my forcing move
  function quietScenes(k, e, o = {}) {
    const g = game(e.f), me = g.turn(), base = { s: 0, step: '', top: 'Quiet moves', fen: e.f, side: me, last: e.last.slice(0, 4), quiet: k }, out = [], Q = QUIET[k], ar = u => [u.slice(0, 2), u.slice(2, 4), 'mine'], x = Object.assign;
    if (o.full && e.fail && e.fail[6].length > 1) { const opt = shuffle([e.fail[3], ...shuffle(e.fail[6].filter(z => z !== e.fail[3]), e.f).slice(0, 2)], e.u + e.f); out.push(x({ id: 'q-force', k: 'pick', t: `First the forcing moves. My best ${e.fail[0]} is ${e.fail[1]}. What does he answer?`, o: opt, a: opt.indexOf(e.fail[3]), w: failWhy(e, 1), ar: [[e.fail[2].slice(0, 2), e.fail[2].slice(2, 4), e.fail[0]]], open: 1, walk: { line: [[e.fail[2]], [failReply(e)]], kind: e.fail[0], t: `Why ${e.fail[1]} does not win`, after: failWhy(e) }, h: 'Play for him. What hurts me most?' }, base)); }
    if ((k === 'net' || (k === 'mate' && o.full)) && e.fl.length && e.fl.length < 5) out.push(x({ id: 'q-squares', k: 'tap', t: e.fl.length > 1 ? 'If it were his turn: where could his king go? Tap every square.' : 'If it were his turn: his king could go to only one square. Tap it.', want: e.fl, sq: e.fl.map(q => [q, 'target']), w: `Free: ${list(e.fl)}. ${k === 'net' ? 'My quiet move should take a square like this away.' : 'If I also threaten mate, these squares are his only way out.'}`, h: 'Look at every square next to his king. Which ones do I not attack?' }, base));
    if (k === 'stop' && e.his) { const h = game(e.f.replace(/ [wb] (\S+) \S+ /, (_, c) => ` ${other(me)} ${c} - `)), l = h.moves(); if (l.length > 1 && l.includes(e.his[1])) { const opt = shuffle([e.his[1], ...shuffle(l.filter(z => z !== e.his[1]), e.f).slice(0, 2)], e.f + e.u), hu = e.his[0]; out.push(x({ id: 'q-his', k: 'pick', t: 'Before I look for my move: what would he play if I did nothing?', o: opt, a: opt.indexOf(e.his[1]), w: `He wants ${e.his[1]}. A quiet move that forgets this loses.`, ar: [[hu.slice(0, 2), hu.slice(2, 4), 'his']], h: 'Look at his checks and captures.' }, base)); } }
    out.push(x({ id: 'q-move', k: 'move', t: o.plain ? 'Play the move that wins.' : Q[1], how: o.plain ? 'It can be a check, a capture or a quiet move.' : 'No check and no capture.', acc: [e.u], h: o.plain ? 'Do the checks and captures work? If not, look for a quiet move.' : Q[2], w: quietWhy(k, e), walk: { line: e.line, thr: k === 'zug' ? null : e.thr }, ar: [ar(e.u)] }, base));
    if (e.line.length > 2 && !o.short) {                       // his answer is on the board: go on
      const c = game(e.f); uciMove(c, e.line[0][0]); const h = uciMove(c, e.line[1][0]), want = e.line[2], fen = c.fen(), acc = c.moves({ verbose: true }).filter(m => m.san.endsWith('#') && want[1].endsWith('#')).map(m => m.from + m.to + (m.promotion || ''));
      if (h) out.push(x({}, base, { id: 'q-next', k: 'move', t: `He answers ${h.san}. ${want[1].endsWith('#') ? 'Finish it.' : 'What now?'}`, how: 'The quiet move prepared this.', fen, last: h.from + h.to, acc: acc.length ? acc : [want[0]], h: want[1].endsWith('#') ? 'There is a mate in one.' : /[+x]/.test(want[1]) ? 'Look at checks and captures now.' : 'Another quiet move.', w: `${want[1]}${want[1].endsWith('#') ? ' is mate' : ''}. The quiet move did the work, this move only collects.`, ar: [ar(want[0])] })); }
    return out;
  }
  /* which of three moves is quiet; what does this quiet move do */
  function quietNames(k, e) {
    const g = game(e.f), l = g.moves({ verbose: true }), ch = l.find(m => /[+#]/.test(m.san)), cp = l.find(m => m.captured && !/[+#]/.test(m.san)), all = [e.s, ch && ch.san, cp && cp.san].filter(Boolean), o = shuffle(all, e.f); if (all.length < 3) return null;
    return { id: 'q-name', k: 'pick', s: 0, step: '', top: 'Quiet moves', fen: e.f, last: e.last.slice(0, 4), t: 'Which of these moves is quiet?', o, a: o.indexOf(e.s), open: 1, ar: [[e.u.slice(0, 2), e.u.slice(2, 4), 'mine'], [ch.from, ch.to, 'check'], [cp.from, cp.to, 'capture']], w: `${e.s} is quiet. ${ch.san} is a check and ${cp.san} is a capture.`, h: 'A plus sign means check. An x means capture.' };
  }
  function quietDoes(k, e) {
    const keys = ['mate', 'piece', 'push', 'zug'], right = k === 'net' ? 'mate' : k; if (!keys.includes(right)) return null; const o = shuffle([right, ...shuffle(keys.filter(x => x !== right), e.f).slice(0, 2)].map(x => QUIET[x][0]), e.u + e.f);
    return { id: 'q-does', k: 'pick', s: 0, step: '', top: 'Quiet moves', fen: e.f, last: e.last.slice(0, 4), t: `${e.s} is a quiet move, and it wins. What does it do?`, o, a: o.indexOf(QUIET[right][0]), open: 1, ar: [[e.u.slice(0, 2), e.u.slice(2, 4), 'mine']], w: quietWhy(k, e), h: 'Imagine that he does nothing. What would I play next?' };
  }
  function forceScene(e) {
    const o = ['A check or a capture', 'A quiet move'];
    return [{ id: 'q-kind', k: 'pick', s: 0, step: '', top: 'Quiet moves', fen: e.f, last: e.last.slice(0, 4), t: 'Look at every check and capture. What wins here?', o, a: e.fail === undefined && e.k ? 0 : 1, w: e.k ? `${e.s} works at once, so I do not need a quiet move.` : e.fail ? failWhy(e, 1) : 'No check and no capture wins here, so I look for a quiet move.', h: 'Calculate the strongest check and the strongest capture first.' }];
  }

  /* ---------- the questions inside the six steps ----------
     [{ step, qs: [{ q, a: Adam's answer on this board, ids: the scenes that ask it, sq, ar: what shows it on the board }] }] */
  function stepQs(p) {
    const K = C(), g = game(p.f), me = g.turn(), him = other(me), a = K.fromChess(g), end = p.ph === 'endgame', L = candList(p), read = reading(p), row = id => read.find(x => x.id === id);
    const is = (q, c) => g.get(q) && g.get(q).color === c, on = q => `${NAME[g.get(q).type]} ${q}`, nm = l => list(l.map(on)), hits = (q, c) => K.attackers(a, K.sqIdx(q), c).map(K.sqName), kq = c => K.sqName(K.kingSq(a, c));
    const mark = (l, k) => l.map(q => [q, k]), arrows = k => L.group(k).map(x => [x.from, x.to, k === 'key' || k === 'burger' ? 'safe' : k]), names = k => list(L.group(k).slice(0, 6).map(x => x.s)) + (L.group(k).length > 6 ? ` and ${L.group(k).length - 6} more` : ''), Q = (q, a, ids, sq = [], ar = []) => ({ q, a, ids, sq, ar });
    const G1 = [], S1 = [], A1 = [], I1 = [], M1 = [], l = p.last, back = l ? [[l[0], l[1], 'his']] : [];
    /* what he can do */
    if (g.in_check()) G1.push(Q('Am I in check?', `Yes. I have ${g.moves().length} legal move${g.moves().length === 1 ? '' : 's'}: take the checking piece, block the line, or move the king.`, ['check'], [[kq(me), 'danger']], hits(kq(me), him).map(q => [q, kq(me), 'his'])));
    if (l && g.get(l[1])) {
      const hit = p.att.filter(q => is(q, me) && g.get(q).type !== 'k'), stop = p.stop.filter(q => is(q, him) && g.get(q).type !== 'k'), open = p.open.filter(q => is(q, me));
      G1.push(Q(`What does his last move, ${l[2]}, attack?`, hit.length ? `My ${nm(hit)}.` : 'None of my men.', ['attack'], mark(hit, 'danger'), hit.length ? hit.map(q => [l[1], q, 'his']) : back));
      G1.push(Q('What does it leave without a guard?', stop.length ? `His ${nm(stop)}: the ${NAME[l[3]]} guarded ${stop.length > 1 ? 'them' : 'it'} from ${l[0]}.` : 'Nothing.', ['last'], mark(stop, 'target'), back));
      G1.push(Q('Which line does it open against me?', open.length ? `A line onto my ${nm(open)}.` : 'None.', ['last'], mark(open, 'danger'), back));
    }
    if (!g.in_check()) {
      const w = p.win[1] && is(p.win[1], me) ? p.win[1] : '';
      G1.push(Q('Does he threaten mate?', p.mate.length ? `Yes: ${p.mate[0]} to ${p.mate[1]}. I must stop it.` : 'No.', ['threat'], p.mate.length ? [] : [[kq(me), 'zone']], p.mate.length ? [[p.mate[0], p.mate[1], 'his']] : []));
      G1.push(Q('Can he win something next move?', w ? `Yes, my ${on(w)}.` : 'No capture of his wins anything.', ['threat'], w ? [[w, 'danger']] : [], w && hits(w, him).length ? [[hits(w, him)[0], w, 'his']] : []));
    }
    const bare = p.me.filter(x => !x[3] && x[1] !== 'k').map(x => x[0]), pin = p.pin.filter(q => is(q, me));
    G1.push(Q('My loose pieces: which of my men have no guard?', bare.length ? `${cap1(nm(bare))}.` : 'None: every man is guarded.', ['loose'], mark(bare, 'danger')));
    G1.push(Q('Is one of my men pinned?', pin.length ? `Yes: ${nm(pin)}. A pinned man guards nothing.` : 'No.', ['pin'], mark(pin, 'danger')));
    /* what I can force */
    const free = p.him.filter(x => !x[3] && x[1] !== 'k').map(x => x[0]);
    S1.push(Q('His loose pieces: which of his men have no guard?', free.length ? `${cap1(nm(free))}.` : 'None.', ['target'], mark(free, 'target')));
    S1.push(Q('Which checks do I have?', L.group('check').length ? `${names('check')}.` : 'None.', ['find-check', 'noforce'], [], arrows('check')));
    S1.push(Q('Which captures do I have?', L.group('capture').length ? `${names('capture')}.` : 'None.', ['find-capture', 'nocapture', 'noforce'], [], arrows('capture')));
    S1.push(Q('Which quiet moves make a threat?', L.group('threat').length ? L.group('threat').slice(0, 4).map(x => `${x.s}: ${x.why}.`).join('\n') : 'None that is bigger than his own threat.', ['find-threat'], [], arrows('threat')));
    S1.push(Q('Does a quiet move hit two targets or shut in his king?', L.group('key').length ? L.group('key').slice(0, 3).map(x => `${x.s}: ${x.why}.`).join('\n') : 'No.', [], L.group('key').flatMap(x => x.sq), arrows('key')));
    S1.push(Q('Which quiet moves pass the Burger test?', L.group('burger').length ? L.group('burger').slice(0, 4).map(x => `${x.s}: ${x.why}.`).join('\n') : 'None.', [], L.group('burger').flatMap(x => x.sq), arrows('burger')));
    { const x = L.group('safe').find(y => y.one); S1.push(Q('Which one safe move goes on my list?', x ? `${x.s}: ${x.why}.` : 'None is needed: the other moves are enough.', ['safe-one'], [], x ? [[x.from, x.to, 'safe']] : [])); }
    /* the kind of position */
    const RQ = { pieces: ['Who has more, and which pieces are left?', ['count']], phase: ['Which phase is it?', ['phase']], kings: [end ? 'Which king is nearer to the centre?' : 'Which king is safer?', ['kings']], centre: ['Is the centre open or closed?', ['centre', 'centre-plan']], pawns: ['Which pawns are weak, which are passed?', ['weak', 'passers', 'nopass']], files: ['Which files are open for a rook?', ['files']], active: ['Which of my pieces works, which does not?', []], sum: ['What does the position ask of me?', []] };
    const R1 = ids => ids.map(row).filter(Boolean).map(r => Q(RQ[r.id][0], `${r.here}\nSo: ${r.so}`, RQ[r.id][1], r.id === 'pieces' && !r.sq.length ? mark(p.me.filter(x => !'pk'.includes(x[1])).map(x => x[0]), 'target').concat(mark(p.him.filter(x => !'pk'.includes(x[1])).map(x => x[0]), 'danger')) : r.sq));
    /* my target */
    const pts = p.him.filter(x => x[1] !== 'p').reduce((n, x) => n + PTS[x[1]], 0), weak = p.weak.filter(q => is(q, him));
    if (end) A1.push(Q('Can my king come out now?', pts <= 10 ? `Yes. He has only ${pts} points in pieces, too few to mate me.` : `Not yet. He has ${pts} points in pieces, and my limit is 10.`, ['king'], [[kq(me), 'target']]));
    else if (p.zone[0] + p.zone[1]) A1.push(Q('Can I attack his king?', `Around ${kq(him)} I count ${p.zone[0]} hits for me and ${p.zone[1]} for him. ${p.zone[0] > p.zone[1] ? 'Yes, an attack is real.' : 'Not yet, I need more pieces there.'}`, ['attack-king'], K.kingZone(a, him).map(K.sqName).map(q => [q, 'zone'])));
    if (!end) A1.push(Q('Does he have a weak pawn?', weak.length ? `Yes: ${list(weak)}. No pawn of his can guard ${weak.length > 1 ? 'them' : 'it'}.` : 'No.', [], mark(weak, 'target')));
    A1.push(Q('Which of his men is my best target?', p.target && is(p.target, him) ? `His ${on(p.target)}: ${hits(p.target, him).length} guard${hits(p.target, him).length === 1 ? '' : 's'}, ${hits(p.target, me).length} attacker${hits(p.target, me).length === 1 ? '' : 's'} of mine.` : 'No clear target yet. So I improve my position first.', ['goal'], p.target && is(p.target, him) ? [[p.target, 'target']] : [], p.target && is(p.target, him) ? hits(p.target, me).map(q => [q, p.target, 'mine']) : []));
    const job = JOBS[p.mode]; if (job) A1.push(Q('What is the job of my next move?', `${job[0]}. ${job[1]}`, ['job'], p.target && is(p.target, him) ? [[p.target, 'target']] : [[kq(him), 'zone']]));
    /* my pieces */
    const mob = p.mob.filter(x => g.get(x[0])).sort((x, y) => x[2] - y[2]), ways = q => g.moves({ square: q, verbose: true }).filter(m => !m.captured).slice(0, 8);
    if (mob.length) { const w = mob.find(x => x[0] === p.worst && x[2] === mob[0][2]) || mob[0], go = ways(w[0]); I1.push(Q('Which is my least active piece?', `The ${w[1]} on ${w[0]}: ${w[2]} square${w[2] === 1 ? '' : 's'}.`, ['worst'], [[w[0], 'danger']]));
      I1.push(Q('Where could it go?', go.length ? `${list(go.map(m => m.to))}.` : 'Nowhere yet. Another piece or a pawn must make room first.', [], [], go.map(m => [m.from, m.to, 'safe']))); }
    const like = p.cands.filter(c => !c.o && c.c != null && isOn(c) && c.r.some(x => x[1] > 0)).sort((x, y) => y.sum[0] - x.sum[0])[0];
    I1.push(Q('Which safe move do the rules like best?', like ? `${like.s}: ${list(like.r.filter(x => x[1] > 0).slice(0, 3).map(x => x[2]))}.` : 'The rules have no favourite here. The calculation decides.', ['rule'], [], like ? [[like.u.slice(0, 2), like.u.slice(2, 4), 'mine']] : []));
    /* the move */
    const real = p.cands.filter(c => c.c != null && isOn(c)), out = real.filter(c => c.o), ok = real.filter(c => !c.o).sort((x, y) => y.c - x.c), ar = (c, k, z) => [c.u.slice(0, 2), c.u.slice(2, 4), k, 0, z], best = p.cands.find(c => c.u === p.b), ans = best && best.pv[1] && (() => { const h = game(p.f); uciMove(h, best.u); const m = uciMove(h, best.pv[1]); return m && m.san; })();
    M1.push(Q('Which moves are on my list?', `${list(L.on.map(x => x.s))}.`, [], [], L.on.map(x => [x.from, x.to, x.k === 'key' ? 'safe' : x.k])));
    M1.push(Q('Which ones do I throw out?', out.length ? `${out.slice(0, 5).map(c => `${c.s}: ${c.o === 'mated' ? 'I get mated' : c.o === 'unsafe' ? 'it gives material for nothing' : `only “${wordOf(c.c)}”`}`).join('\n')}` : 'None: all of them hold.', ['calc'], [], out.map(c => ar(c, 'his', 'off'))));
    M1.push(Q('Which ones are left?', ok.length ? `${ok.slice(0, 5).map(c => `${c.s}: ${wordOf(c.c)}`).join('\n')}` : `Only ${p.s}.`, ['calc'], [], ok.map(c => ar(c, c.k))));
    M1.push(Q('Is there something better in a second look?', p.look ? (p.look.changed ? `Yes: ${p.s}.` : 'No, my first choice stays.') : 'Not needed here.', [], [], [[p.b.slice(0, 2), p.b.slice(2, 4), 'mine']]));
    M1.push(Q('What do I play, and what is his best answer?', `${p.s}.${ans ? ` His best answer is ${ans}.` : ''}\n${p.label}: ${LABEL[p.label] || ''}`, ['play'], [], [[p.b.slice(0, 2), p.b.slice(2, 4), 'mine']].concat(ans ? [[best.pv[1].slice(0, 2), best.pv[1].slice(2, 4), 'his']] : [])));
    const all = end ? [G1.concat(S1), R1(['pieces', 'phase', 'files', 'sum']), R1(['pawns']), R1(['kings']).concat(A1), I1, M1] : [G1, S1, R1(['pieces', 'phase', 'kings', 'centre', 'pawns', 'files', 'active', 'sum']), A1, I1, M1];
    return (end ? END : MID).map((step, i) => ({ step, qs: all[i] }));
  }
  const Gen = { stepQs, candList, listScenes, GROUPS, isOn, reading, isQuiet, QUIET, quietScenes, quietNames, quietDoes, forceScene, CENTRE, pack, scenes, answers, answerRows, answerScenes, toExtend, extend, endOf, pickCands, lineOf, material, gainText, judge, wordOf, shuffle, hash, list, LABEL, MID, END, ASKS, WORDS, NAME, PTS, DEPTH };
  if (node) module.exports = Gen; else root.AdamGen = Gen;
})(typeof self !== 'undefined' ? self : this);
