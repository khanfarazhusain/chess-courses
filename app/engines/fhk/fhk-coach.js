/* FHK coach, part 2 (runs in the worker, me-worker.js, loaded the first time it is needed).
 *   coach({fen, fens, moves, time, depth})        -> FHK's move with everything a student can learn from it
 *   explain({fen, fens, moves, uci, time, depth}) -> the same about the student's own move: what it cost and which rule it broke
 * The numbers come from FHK's search (fhk.wasm + FHK-Net). What the student reads comes from the board (fhk-ideas.js) and from
 * the course rules of Adam 2.0 (../adam2/adam-rules.js): FHK decides which move is good, the course says why.
 * Each idea carries the share of cases in which Stockfish agreed with it (fhk-verified.js): 90% or more is a rule, less is a pattern. */
var FHKCoach = (function () {
  const E = MEEngine, C = AdamCore, M = AdamMotifs, I = FHKIdeas, N = FHKMore, { search, go, before, scoreOf } = FHKAnalyze;
  const { NAME, VAL, sqName: SQ, opp } = C, V = (typeof FHKVerified !== 'undefined' && FHKVerified) || { ideas: {} };
  const MATE = 100000, val = s => (s > E.MATE_BOUND ? MATE - (E.MATE - s) : s < -E.MATE_BOUND ? -MATE + (E.MATE + s) : s);   // the app counts mate as 100000 - moves
  const split = u => ({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
  function boardMove(m, me) {                              // chess.js move -> move on the array of 64 squares
    const x = { f: C.sqIdx(m.from), t: C.sqIdx(m.to), cap: m.captured || null, promo: m.promotion || null };
    if (m.flags.includes('e')) x.ep = x.t + (me === 'w' ? -8 : 8);
    if (m.flags.includes('k')) x.rook = me === 'w' ? [7, 5] : [63, 61];
    if (m.flags.includes('q')) x.rook = me === 'w' ? [0, 3] : [56, 59];
    return x;
  }
  const sanLine = (fen, uci) => { const c = new Chess(fen), out = []; for (const u of uci) { const m = c.move(split(u)); if (!m) break; out.push(m.san); } return out; };
  const pass = fen => { const p = fen.split(' '); p[1] = p[1] === 'w' ? 'b' : 'w'; p[3] = '-'; return p.join(' '); };
  const verified = id => { const v = V.ideas[id]; return v ? { pct: v.pct, n: v.n, rule: !!v.rule } : { pct: null, n: 0, rule: false }; };

  // the move played just before this position
  function lastMove(d) {
    const u = d.moves && d.moves.length ? d.moves[d.moves.length - 1] : null, f = d.fens && d.fens.length ? d.fens[d.fens.length - 1] : null;
    if (!u || !f) return null;
    const c = new Chess(f), m = c.move(split(u));
    return m && c.fen().split(' ')[0] === d.fen.split(' ')[0] ? { f: C.sqIdx(m.from), t: C.sqIdx(m.to), san: m.san, captured: m.captured, before: f } : null;
  }

  /* everything both commands need: the main search, the board, and the candidates with their course rules */
  function setup(d, S) {
    const pos = new E.Position(d.fen), prev = before(d.fens), ch = new Chess(d.fen), me = ch.turn(), a = C.fromChess(ch);
    const told = (d.quick || d.line) && d.cmd === 'coach' && d.uci && pos.legalMoves().find(q => pos.uci(q) === d.uci), all = [];      // the move of the chosen opening: no search for another move first
    let main = told ? Object.assign({ deep: all }, go(pos, S, { time: d.time, depth: d.depth, moves: [told], prev, onIter: z => all.push(z) })) : search(d, S, pos, prev);
    if (d.cmd === 'coach' && d.uci && pos.uci(main.move) !== d.uci) {   // the move is already played: that one is explained
      const m = pos.legalMoves().find(q => pos.uci(q) === d.uci), deep = []; if (m) main = Object.assign({ deep }, go(pos, S, { time: d.time, depth: d.depth, moves: [m], prev, onIter: z => deep.push(z) }));
    }
    const short = (o, p = pos, h = prev) => go(p, S, Object.assign({ prev: h }, o));
    const rules = Adam.think(d.fen, { level: 1, method: 'engine', all: true, moves: d.moves || [], fens: d.fens });
    return { d, pos, prev, main, ch, me, a, short, rules, last: lastMove(d), root: val(main.score) };
  }
  function value(x, uci, o) {                              // FHK's value of one move, from my side
    const m = x.pos.legalMoves().find(q => x.pos.uci(q) === uci);
    if (!m) return null;
    const r = m === x.main.move ? x.main : x.short(Object.assign({ moves: [m] }, o));
    return { v: val(r.score), pv: r.pv.map(q => x.pos.uci(q)), depth: r.depth };
  }
  // two ideas in the same move: together they are right more often than each alone (verify_merge.js, pairs)
  const PAIR = { 'R:big-win + R:only-safe': 'It wins a piece or more, and every other move loses something: play it', 'R:big-win + X1': 'It is a tactic, and after counting what he can take I still win a piece or more: play it', 'R:only-safe + X1': 'It is a tactic, and every other move loses something: play it' };
  const pairsOf = (list, rules) => { const has = new Set([...list.map(i => i.id), ...rules.filter(r => r.v > 0).map(r => r.id)]);
    return Object.keys(V.pairs || {}).filter(k => PAIR[k] && k.split(' + ').every(i => has.has(i))).slice(0, 1).map(k => ({ id: k, title: PAIR[k], why: (list.find(i => k.startsWith(i.id)) || {}).why || '', lessons: ['U022', 'U023', 'U024'], pct: V.pairs[k].pct, n: V.pairs[k].n, rule: true })); };
  // the ideas of one move, with its board before and after
  function look(x, uci, extra) {
    const c = new Chess(x.d.fen), m = c.move(split(uci)), mv = boardMove(m, x.me), b = C.make(x.a, mv);
    if (!x.nets) { const l = x.ch.moves({ verbose: true }), n = I.nets(l.map(q => { const z = boardMove(q, x.me); return [C.make(x.a, z), z]; }), x.me); x.nets = { ...n, by: new Map(l.map((q, i) => [q.from + q.to + (q.promotion || ''), n.v[i]])) }; }
    const r = I.ideas(x.a, b, mv, x.me, Object.assign({ last: x.last, mate: c.in_checkmate(), nets: { v: x.nets.by.get(uci), max: x.nets.max, second: x.nets.second } }, extra));
    const own = (x.rules.candidates.find(q => q.uci === uci) || { rules: [] }).rules, both = r.safe ? pairsOf(r.list, own) : [];
    return { m, mv, b, after: c.fen(), over: c.game_over(), check: c.in_check(), list: both.concat(r.list.map(i => Object.assign(i, verified(i.id), r.safe || c.in_checkmate() || I.TWO.includes(i.id) ? {} : { rule: false }))),   // the check against Stockfish was made with safe moves only
      changes: c.in_check() ? r.changes.filter(q => q.id !== 'leaves-loose') : r.changes };      // after a check he has no time to take
  }
  // patterns in the line, named move by move
  // the motif texts are written for the side that moves; a move of the other side is told from my side: my <-> his, I <-> he
  const S3 = v => (/(s|ch|sh)$/.test(v) ? v + 'es' : v + 's'), VERBS = 'give get destroy threaten attack move take play need see answer win open'.split(' '), ONE = Object.fromEntries(VERBS.map(v => [v, S3(v)])), MANY = Object.fromEntries(VERBS.map(v => [S3(v), v]));
  const SWAP = { my: 'his', his: 'my', i: 'he', he: 'I', me: 'him', him: 'me', mine: 'his' };
  const swap = s => s.replace(/\b(I|he) ([a-z]+)\b/g, (_, p, v) => (p === 'I' ? 'he\u0001 ' + ({ am: 'is', have: 'has', do: 'does' }[v] || ONE[v] || v) : 'I\u0001 ' + ({ is: 'am', has: 'have', does: 'do' }[v] || MANY[v] || v))).replace(/\b(my|his|I|he|me|him|mine)\b(?!\u0001)/g, w => SWAP[w.toLowerCase()]).replace(/\u0001/g, '');
  function inLine(fen, pv, me = new Chess(fen).turn(), value) {
    const c = new Chess(fen), out = [], steps = [], told = new Set();
    for (const u of pv.slice(0, 12)) { const a = C.fromChess(c), who = c.turn(), m = c.move(split(u)); if (!m) break; const mv = boardMove(m, who); steps.push({ a, b: C.make(a, mv), mv, who, san: m.san, mate: c.in_checkmate() }); }
    steps.forEach((z, i) => {
      const say = t => { if (!told.has(t.name + z.who)) { told.add(t.name + z.who); out.push({ i, san: z.san, name: t.name, why: z.who === me ? t.why : swap(t.why), lessons: t.lessons }); } };
      if (z.mate) { const p = M.matePattern(z.b, z.who), l = N.mates(z.b, z.who).slice(0, p ? 2 : 3); if (p) say(p); l.forEach(say); if (!p && !l.length) say({ name: 'checkmate', why: 'the king is attacked and has no square', lessons: ['U060'] }); return; }
      if (i > 7) return;
      const all = N.tactics(z.a, z.b, z.mv, z.who, { line: steps.slice(i), value: i ? undefined : value }).concat(M.tactics(z.a, z.b, z.mv, z.who).filter(t => t.id !== 'sacrifice'));
      all.slice(0, i ? 2 : 6).forEach(say);                 // the move itself: everything; later moves: the two main things
    });
    return out;
  }

  // what would he do if I did nothing? (the null move test)
  function threatOf(x) {
    if (x.ch.in_check()) return { check: true, text: 'I am in check: I must answer that first.', lessons: ['U024'] };
    const f = pass(x.d.fen), p = new E.Position(f); if (!p.legalMoves().length) return null;
    const r = go(p, S0(x), { time: x.quick, prev: [] }), v = val(r.score), uci = p.uci(r.move), size = Math.abs(x.root) > MATE / 2 || Math.abs(v) > MATE / 2 ? 0 : v + x.root;
    const san = p.san(r.move), t = inLine(f, r.pv.map(m => p.uci(m)), x.me).find(z => z.i === 0) || null;
    // about half a pawn is the normal worth of one free move
    const real = size >= 130 || (v > MATE / 2 && x.root > -MATE / 2);
    return { uci, san, v, size, real, tactic: t && t.i === 0 ? t : null, line: sanLine(f, r.pv.slice(0, 5).map(m => p.uci(m))), lessons: ['U023', 'U154'],
      text: real ? (v > MATE / 2 ? `If I do nothing, he mates, starting with ${san}.` : `If I do nothing, he plays ${san}${t && t.i === 0 ? ` (${t.name})` : ''} and gains about ${(size / 100).toFixed(1)}.`) : `If I do nothing, he would play ${san}, but it wins nothing.` };
  }
  const S0 = x => x.S;

  // a move without check or capture: what is it for?
  function quietOf(x, best, threat, plans) {
    if (best.m.captured || best.check || best.m.promotion) return null;
    const why = (label, text, lessons) => ({ label, text, lessons });
    const mine = (() => {                                  // my own threat after the move, if he passes
      const f = pass(best.after), p = new E.Position(f); if (best.over || !p.legalMoves().length) return null;
      const r = go(p, x.S, { time: x.quick, prev: [] }); return { san: p.san(r.move), v: val(r.score) };
    })();
    if (threat && threat.real) {
      const c = new Chess(best.after), m = c.move(split(threat.uci)); let left = null;
      if (m) { const p = new E.Position(best.after), q = p.legalMoves().find(z => p.uci(z) === threat.uci); if (q) left = val(go(p, x.S, { time: x.quick, moves: [q], prev: [] }).score); }
      if (left == null || threat.v - left >= 100 || (threat.v > MATE / 2 && left < MATE / 2)) return why('prophylaxis', `He wanted ${threat.san}. After ${best.m.san} ${left == null ? 'he cannot play it any more' : 'it does not work any more'}.`, ['U154']);
    }
    if (best.mv.rook) return why('king safety', 'Castling: the king goes to safety and the rook comes out.', ['U102']);
    if (mine && mine.v - x.root >= 150) return why('threat', `A quiet move with a threat: next comes ${mine.san}${mine.v > MATE / 2 ? ' with mate' : ''}.`, ['U139']);
    const plan = plans.find(p => p.now);
    if (plan) { const good = best.changes.find(c => c.good); return why('plan', `It belongs to the plan “${plan.name}”.${good ? ' ' + good.text : ''}`, plan.lessons); }
    const up = best.changes.find(c => c.id === 'piece-up'); if (up) return why('piece improvement', up.text, ['U140', 'U199']);
    return why('waiting move', 'It keeps everything protected and gives him the move. Nothing needs to be forced here.', ['U054', 'U200']);
  }

  // the candidates, valued by FHK
  function candidates(x) {
    const main = x.pos.uci(x.main.move), all = x.rules.candidates, n = all.length, t = Math.max(x.d.quick ? 4 : 8, Math.min(60, x.quick * 6 / n));
    const L = all.map(c => { const forced = c.kind !== 'safe', r = value(x, c.uci, { time: forced || !c.out ? t * 1.6 : t }); return { uci: c.uci, san: c.san, kind: c.kind, rules: c.rules, calc: r.v, depth: r.depth, pv: r.pv.slice(0, 8) }; });
    const best = L.find(c => c.uci === main), top = best.calc;
    L.filter(c => c !== best).sort((p, q) => q.calc - p.calc).slice(0, 4).forEach(c => { const r = value(x, c.uci, { time: x.quick }); c.calc = r.v; c.depth = r.depth; c.pv = r.pv.slice(0, 8); });   // the rivals once more, deeper
    for (const c of L) {
      if (c !== best && c.calc > top) c.calc = top;          // the deep search of all moves together has the last word
      const loss = top - c.calc;
      c.loss = loss; c.out = c !== best && loss > 50; c.why = !c.out ? null : c.calc < -MATE / 2 ? 'mated' : loss >= 150 ? 'unsafe' : 'word';
    }
    return L.sort((p, q) => (q === best) - (p === best) || q.calc - p.calc);
  }
  // how the choice changed from depth to depth
  function deepOf(x) {
    const out = []; let old = null;
    for (const it of x.main.deep || []) {
      const uci = x.pos.uci(it.pv[0]), pv = it.pv.map(m => x.pos.uci(m));
      out.push({ depth: it.depth, uci, san: x.pos.san(it.pv[0]), v: val(it.score), nodes: it.nodes, pv, line: sanLine(x.d.fen, pv), changed: old != null && old !== uci }); old = uci;
    }
    return out;
  }

  function coach(d, S) {
    const t0 = Date.now(), x0 = new Chess(d.fen);
    if (!x0.moves().length) return FHKAnalyze.think(d, S);
    const x = setup(d, S); x.S = S; x.quick = Math.max(60, Math.min(300, (d.time || 1000) / 5)); if (d.depth) x.quick = 60; if (d.quick) x.quick = d.quick;
    const uci = x.pos.uci(x.main.move), pv = x.main.pv.map(m => x.pos.uci(m)), L = candidates(x), mine = L[0], second = L[1];
    const best = look(x, uci), threat = threatOf(x);
    const plans = I.plans(x.a, x.me).slice(0, 3).map(p => ({ id: p.id, name: p.name, text: p.text, lessons: p.lessons, sq: p.sq, now: p.fits(best.mv, best.b), ...verified('P:' + p.id) }));
    const quiet = quietOf(x, best, threat, plans), line = inLine(d.fen, pv, x.me, mine.calc);
    const kept = mine.rules.filter(r => r.v > 0).map(r => ({ ...r, ...verified(r.id) })), broke = mine.rules.filter(r => r.v < 0);
    const lost = second ? mine.calc - second.calc : 0;
    const ideas = best.list.sort((p, q) => q.rule - p.rule || (q.pct || 0) - (p.pct || 0));
    // no threat, plan or tactic: say what the move does on the board, and never only "a waiting move"
    if (quiet && quiet.label === 'waiting move') {
      const good = best.changes.filter(c => c.good).slice(0, 2).map(c => c.text), rule = kept[0], safe = L.filter(q => q !== mine && q.loss < 30).slice(0, 2).map(q => q.san);
      quiet.text = good.length ? good.join(' ') : rule ? `${rule.why[0].toUpperCase() + rule.why.slice(1)}.` : safe.length ? `${best.m.san} changes little on purpose: nothing of mine becomes loose, and he has to show his plan.`
        : `${best.m.san} keeps everything protected. ${second ? `Other moves give something away, for example ${second.san}.` : ''}`.trim();
    }
    // the main reason in one sentence
    const w = best.m, T = i => ideas.find(z => z.id === 'T:' + i);
    const lead = T('checkmate') ? 'It is checkmate.' : mine.calc > MATE / 2 ? `It leads to mate in ${Math.ceil((MATE - mine.calc) / 2)}.` : L.length === 1 ? 'It is the only legal move.'
      : quiet && ['prophylaxis', 'threat'].includes(quiet.label) ? quiet.text : T('wins-material') ? `It wins material: ${T('wins-material').why}.` : ideas.find(z => z.id.startsWith('T:')) ? (z => `${z.title}: ${z.why}.`)(ideas.find(z => z.id.startsWith('T:')))
      : ideas.find(z => z.id === 'R:only-safe') ? (z => `It is the only move that loses nothing: ${z.why}.`)(ideas.find(z => z.id === 'R:only-safe'))
      : line.find(z => z.i % 2 === 0 && z.i) ? (z => `It prepares ${z.san} (${z.name}): ${z.why}.`)(line.find(z => z.i % 2 === 0 && z.i)) : quiet ? quiet.text : kept[0] ? kept[0].why[0].toUpperCase() + kept[0].why.slice(1) + '.' : ideas[0] ? ideas[0].why : 'The calculation finds nothing better.';
    const reasons = [lead], ends = q => (q.pv && q.pv[1] ? `he answers ${sanLine(d.fen, q.pv)[1]}` : '');
    // and why not another move
    if (second && !T('checkmate')) {
      const r = lost >= 30 ? second : L.slice(1).find(q => q.loss >= 50 && q.kind !== 'safe') || null, near = L.slice(1).filter(q => q.loss < 30).slice(0, 2).map(q => q.san);
      if (r) { const a = ends(r); reasons.push(`Why not ${r.san}? ${r.calc < -MATE / 2 ? `${a ? a[0].toUpperCase() + a.slice(1) + ' and' : 'Then he'} mates me.` : r.loss > MATE / 2 ? 'It misses the mate.' : `${a ? a[0].toUpperCase() + a.slice(1) + ', and it' : 'It'} is about ${(r.loss / 100).toFixed(1)} worse.`}`); }
      if (lost < 30 && near.length) reasons.push(`${near.join(' and ')} ${near.length > 1 ? 'are' : 'is'} about as good.`);
    }
    const opening = FHKOpenings.find([...(d.fens || []), d.fen]), next = FHKOpenings.find([best.after]), endings = I.isEnd(x.a) ? N.ending(x.a, x.me, mine.calc) : [];
    const signs = I.board(x.a, x.me).map(q => q.name), end = mine.calc > MATE / 2 ? 'It ends in checkmate.' : mine.calc < -MATE / 2 ? 'I get mated, so this only holds out longest.' : `After the last capture I am ${Math.abs(mine.calc) < 50 ? 'about equal' : `${mine.calc > 0 ? 'better' : 'worse'} by about ${(Math.abs(mine.calc) / 100).toFixed(1)}`}.`;
    const lazy = plans.find(p => p.id === 'improve');
    const method = N.method({ last: x.last ? `He played ${x.last.san}. What did it attack, and what did it leave alone?` : '', signs: [...new Set(signs)], forcing: L.filter(q => q.kind !== 'safe').slice(0, 6).map(q => q.san), isForcing: mine.kind !== 'safe', san: w.san, sleeping: lazy ? lazy.text : '', reply: pv[1] ? sanLine(d.fen, pv)[1] : '', line: pv.length > 2 ? sanLine(d.fen, pv).slice(0, 8).join(' ') : '', end, value: mine.calc });
    const reply = pv[1] ? { uci: pv[1], san: sanLine(d.fen, pv)[1] } : null;
    return { bestmove: uci, san: w.san, eval: x.main.score, score: { cp: mine.calc }, evalText: MEExplain.scoreText(x.main.score), depth: x.main.depth, nodes: x.main.nodes, pv, line: sanLine(d.fen, pv), core: FHKW.ok() ? 'wasm-net' : 'js',
      reasons, candidates: L, phase: x.rules.phase, last: x.last && { san: x.last.san, sq: [SQ(x.last.f), SQ(x.last.t)], did: lastDid(x) }, reply,
      coach: { lead, threat, ideas, changes: best.changes, plans, quiet, pawns: I.pawns(x.a, x.me), board: I.board(x.a, x.me), line, kept, broke, deep: deepOf(x), opening: opening && Object.assign(opening, { next: !!(next && next.now && next.ids.some(q => opening.ids.some(w => w.slice(0, 3) === q.slice(0, 3)))), lessons: opening.ids.map(q => q + '|' + FHKOpenings.NAMES[q]) }), endings, method, sources: V.about || null },
      ms: Date.now() - t0 };
  }
  // what his last move did, in the words of "what changed"
  function lastDid(x) {
    const c = new Chess(x.last.before), a = C.fromChess(c), m = c.moves({ verbose: true }).find(q => C.sqIdx(q.from) === x.last.f && C.sqIdx(q.to) === x.last.t); if (!m) return [];
    const o = opp(x.me), mv = boardMove(m, o), out = [];
    if (m.captured) out.push(`it took my ${NAME[m.captured]}`);
    M.tactics(a, C.make(a, mv), mv, o).slice(0, 2).forEach(t => out.push(t.name));
    const hits = C.attacksFrom(x.a, x.last.t).filter(s => x.a[s] && x.a[s].c === x.me); if (hits.length) out.push(`it attacks my ${hits.map(s => `${NAME[x.a[s].t]} on ${SQ(s)}`).join(', ')}`);
    return out;
  }

  /* the student's move */
  function explain(d, S) {
    const x = setup(d, S); x.S = S; x.quick = Math.max(80, Math.min(500, (d.time || 1000) / 3)); if (d.depth) x.quick = 80; if (d.quick) x.quick = d.quick;
    const uci = x.pos.uci(x.main.move), all = x.rules.candidates, c = all.find(q => q.uci === d.uci) || all.find(q => q.uci.slice(0, 4) === d.uci.slice(0, 4));
    if (!c) return { ok: false, why: 'not a legal move' };
    const same = c.uci === uci, r = value(x, c.uci, { time: d.quick ? d.time : Math.max(300, (d.time || 1000) / 2) }), lost = same ? 0 : Math.max(0, x.root - r.v);
    const you = look(x, c.uci), best = look(x, uci), line = sanLine(d.fen, r.pv), broke = c.rules.filter(q => q.v < 0).map(q => ({ ...q, ...verified(q.id) }));
    const missed = same ? [] : best.list.filter(i => !you.list.some(j => j.id === i.id)).sort((p, q) => q.rule - p.rule || (q.pct || 0) - (p.pct || 0));
    const punish = inLine(d.fen, r.pv).find(t => t.i % 2 === 1);
    const costs = lost < 50 ? null : r.v < -MATE / 2 ? `It lets him mate: ${line.slice(1, 6).join(' ')}` : `He answers ${line[1] || 'well'}${punish && punish.i === 1 ? ` (${punish.name}: ${punish.why})` : ''}.`;
    // which step of the move loop was skipped (the same steps as in Adam 2.0's review)
    const bc = all.find(q => q.uci === uci), threat = lost >= 80 ? threatOf(x) : null, seen = threat && threat.real && r.pv[1] === threat.uci;
    const step = lost < 80 ? null : seen ? 1 : bc && bc.kind !== 'safe' ? 4 : lost >= 150 || (punish && punish.i === 1) ? 7 : x.rules.phase.name;
    const note = lost < 80 ? '' : seen ? `you missed his threat: ${threat.san}${threat.tactic ? ` (${threat.tactic.name})` : ''}` : step === 4 ? `${bc.san} was there (a ${bc.kind})${best.list[0] ? `: ${best.list[0].why}` : ''}` : (costs || '').replace(/\.$/, '') || `it costs about ${(lost / 100).toFixed(1)}`;
    return { ok: true, step, note, move: Object.assign({}, c, { calc: r.v }), adam: { san: x.pos.san(x.main.move), uci }, lost, broke, followed: c.rules.filter(q => q.v > 0), missed: missed.slice(0, 3), bad: you.changes.filter(q => !q.good), costs, line, phase: x.rules.phase };
  }
  return { coach, explain, boardMove };
})();
