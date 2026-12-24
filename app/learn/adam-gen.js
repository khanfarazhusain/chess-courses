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
      label: labelOf(r, mine), cands };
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
    return [A.best, ...rest].slice(0, n || 5).map(x => [x.s, x.why, x.v == null ? '' : Math.abs(x.v) > 20000 ? (x.v < 0 ? 'I am mated' : 'I mate') : wordOf(x.v), x.v == null || Math.abs(x.v) > 20000 ? '' : (x.v / 100).toFixed(1)]);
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
    if (bare.length && bare.length < 5) add('loose', 'guard', 1.6, { k: 'tap', t: bare.length > 1 ? 'Some of my men have no guard. Tap them all.' : 'One of my men has no guard. Tap it.', want: bare, guard: me, sq: bare.map(q => [q, 'danger']),
      w: `Nobody guards my ${nm(bare)}. ${p.me.some(x => !x[3] && x[2]) ? 'He attacks one of them already.' : 'He does not attack it yet, but a fork or a double attack will aim there.'}`, h: 'Look at the pawns and pieces far from the others.' });
    const pinned = p.pin.filter(q => g.get(q) && g.get(q).color === me);
    if (pinned.length) add('pin', 'guard', 2.2, { k: 'tap', t: pinned.length > 1 ? 'Some of my men are pinned. Tap them.' : 'One of my men is pinned. Tap it.', want: pinned, sq: pinned.map(q => [q, 'danger']), w: `My ${nm(pinned)} cannot leave the line without losing something behind it. A pinned man guards nothing.`, h: 'Follow his bishops, rooks and queen towards my king.' });

    /* 2. what I can force */
    const free = p.him.filter(x => !x[3]).map(x => x[0]);
    if (free.length && free.length < 5) add('target', 'strike', p.him.some(x => !x[3] && x[2]) ? 2.6 : 1.7, { k: 'tap', t: free.length > 1 ? 'Which of his men have no guard? Tap them all.' : 'Which of his men has no guard?', want: free, guard: him, sq: free.map(q => [q, 'target']),
      w: `Nobody guards his ${nm(free)}. ${p.him.some(x => !x[3] && x[2]) ? 'I attack one of them already: check that capture first.' : 'I do not attack it yet. It is where a double attack would land.'}`, h: 'Every man of his: who protects it?' });
    const all = g.moves({ verbose: true }).filter(m => !m.promotion || m.promotion === 'q'), checks = all.filter(m => /[+#]/.test(m.san)), caps = all.filter(m => m.captured && !/[+#]/.test(m.san)), threats = all.filter(m => p.cands.some(c => c.k === 'threat' && c.u.slice(0, 4) === m.from + m.to));
    const find = (kind, l, w, t, why) => add('find-' + kind, 'strike', w, { k: 'find', kind, t, m: l.map(m => m.san), need: kind === 'threat' ? Math.min(2, l.length) : Math.min(6, l.length), ar: l.slice(0, 6).map(m => [m.from, m.to, kind]), w: why });
    if (checks.length) find('check', checks, 2, 'Find every check. Play each one on the board.', `${checks.length === 1 ? 'Only one check' : checks.length + ' checks'}: ${list(checks.map(m => m.san).slice(0, 6))}. Now they are on the list. Calculation decides if they are good.`);
    if (caps.length) find('capture', caps, 1.9, checks.length ? 'Find every other capture.' : 'Find every capture. Play each one on the board.', `${caps.length === 1 ? 'Only one capture' : caps.length + ' captures'}: ${list(caps.map(m => m.san).slice(0, 6))}. For each one I ask: what does he take back?`);
    if (threats.length) find('threat', threats, 1.8, `Find ${threats.length > 1 ? 'two quiet moves that make a threat' : 'the quiet move that makes a threat'}.`, `Moves with a threat: ${list(threats.map(m => m.san).slice(0, 5))}. He must answer, so I choose what happens next.`);
    if (!checks.length && !caps.length) pick('noforce', 'strike', 1, 'Which forcing moves do I have?', threats.length ? 'Only threats' : 'None at all', ['A check', 'A capture', threats.length ? 'None at all' : 'Only threats'], 'I have no check and no capture here. So this is a position for a good quiet move.');

    /* 3. the kind of position */
    const sum = c => { let n = 0; for (const q of c === me ? p.me : p.him) n += PTS[q[1]]; return n; }, diff = sum(me) - sum(him), units = n => (Math.abs(n) === 1 ? 'one pawn' : `${Math.abs(n)} points`);
    pick('count', 'read', Math.abs(diff) > 0 ? 1.5 : 1, 'Count the pieces: pawn 1, knight and bishop 3, rook 5, queen 9. Who has more?', diff > 0 ? `I have more, by ${units(diff)}` : diff < 0 ? `He has more, by ${units(diff)}` : 'It is equal',
      [diff ? 'It is equal' : 'I have more, by one pawn', diff > 0 ? `He has more, by ${units(diff)}` : diff < 0 ? `I have more, by ${units(diff)}` : 'He has more, by one pawn'], `I have ${sum(me)} points and he has ${sum(him)}. ${diff > 0 ? 'Ahead: trade pieces, not pawns.' : diff < 0 ? 'Behind: keep pieces on and stay active.' : 'Equal: the better pieces decide.'}`);
    pick('phase', 'read', .6, 'Which phase is this?', cap1(endgame ? 'endgame' : p.ph === 'opening' ? 'opening' : 'middlegame'), ['Opening', 'Middlegame', 'Endgame'].filter(x => x.toLowerCase() !== (endgame ? 'endgame' : p.ph === 'opening' ? 'opening' : 'middlegame')),
      endgame ? 'Few pieces are left, so the king comes out and passed pawns decide.' : p.ph === 'opening' ? 'Not everything is ready yet: minor pieces out, king safe, rooks connected. Until then I develop.' : 'My minor pieces are out, my king is safe and there are many pieces left. Now I need a plan.');
    if (!endgame && p.centre) {
      const T = { open: ['Open', 'The centre pawns are gone. Bishops and rooks are strong, and speed matters.'], closed: ['Closed', 'The centre pawns are locked. Knights are strong and play goes to the wings.'], fluid: ['Not decided yet', 'The centre pawns can still take or push. I watch that tension before every move.'], 'semi-open': ['Half open', 'One centre pawn is gone on one side. Rooks want the half-open file.'], 'semi-closed': ['Nearly closed', 'Some centre pawns are locked. A pawn break will open a line for one side.'] }, x = T[p.centre];
      if (x) pick('centre', 'read', 1.2, 'Look at the pawns on the d and e files. What is the centre like?', x[0], Object.values(T).map(y => y[0]).filter(y => y !== x[0] && !(/^(Half|Nearly)/.test(y))), x[1], { sq: [['d4', 'zone'], ['e4', 'zone'], ['d5', 'zone'], ['e5', 'zone']] });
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
    const JOB = { 'create imbalance and ask questions': ['Improve my pieces and set him problems', 'The position is about equal. No rush: a better piece, a better square, a question for him.'], 'defend actively: activity, refuse his trades, look for a fortress': ['Defend, but keep my pieces active', 'I am worse. Passive moves lose slowly, so I look for counterplay and avoid trades that help him.'],
      'squeeze: fix one weakness, open a second': ['Press: attack one weakness, then a second', 'I am better. He can guard one weak point, but not two.'], 'convert: trade pieces and strip his counterplay': ['Trade pieces and take away his chances', 'I am winning. Fewer pieces means fewer accidents.'] }, job = JOB[p.mode];
    if (job) pick('job', 'aim', 1.3, 'What is the job of my next move?', job[0], Object.values(JOB).map(x => x[0]).filter(x => x !== job[0]), job[1]);
    if (p.target && g.get(p.target) && g.get(p.target).color === him) add('goal', 'aim', 1.7, { k: 'tap', t: 'Which of his men is the best target for my plan?', want: [p.target], also: weak.concat(free), sq: [[p.target, 'target']], w: `His ${on(p.target)}. ${hits(p.target, him).length ? `It has ${hits(p.target, him).length} guard${hits(p.target, him).length > 1 ? 's' : ''}, and I have ${hits(p.target, me).length} attacker${hits(p.target, me).length === 1 ? '' : 's'}.` : 'It has no guard.'} My plan is to add attackers.`, h: 'Look for a pawn or piece that is hard to guard.' });

    /* 5. my worst piece and the rules */
    const mob = p.mob.filter(x => g.get(x[0])).sort((x, y) => x[2] - y[2]);
    if (mob.length > 1 && mob[0][2] < mob[mob.length - 1][2]) {
      const w = mob[0], same = mob.filter(x => x[2] === w[2]).map(x => x[0]);
      add('worst', 'improve', 1.8, { k: 'tap', t: 'Which of my pieces does the least? Count the squares it can go to.', want: [p.worst && same.includes(p.worst) ? p.worst : w[0]], also: same.concat(p.worst || []), sq: [[w[0], 'target']], table: mob.map(x => [cap1(x[1]) + ' ' + x[0], x[2]]),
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
      add('calc-' + c.u, 'move', 2 + (4 - i) * .01, { k: 'calc', t: `Calculate ${c.s}`, u: c.u, san: c.s, kind: c.k, line: L.all, ask: L.ask, acc, gain: right, opts: gainOptions(right, m, p.f + c.u), get: m.get, give: m.give, word: w, words: near, keep, blind, answers: answerRows(p, c, 5), ask4: (A => [A.checks.length, A.caps.length, A.caps.filter(x => x.moved).length, A.saves.length])(answers(p, c)),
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

  const Gen = { pack, scenes, answers, answerRows, answerScenes, toExtend, extend, endOf, pickCands, lineOf, material, gainText, judge, wordOf, shuffle, hash, list, LABEL, MID, END, ASKS, WORDS, NAME, PTS, DEPTH };
  if (node) module.exports = Gen; else root.AdamGen = Gen;
})(typeof self !== 'undefined' ? self : this);
