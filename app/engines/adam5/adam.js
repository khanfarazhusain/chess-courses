/* Adam 5.0. The order of a move is the order a student is taught:
 *   1 The opening the player chose, then the course's book, each move checked for safety first.
 *   2 Calculate every move, every reply, until the position is quiet.
 *   3 Among moves that are as good as each other, take the one with a reason a student can see (the Burger
 *     method: it hits, forks, checks, takes, defends ...).
 *   Adam.think(fen, {moves, fens, level:1-5, opening, judge:'course'|'tuned', explain}) -> {bestmove, san, reasons, source, depth, value, ms} */
(function (root) {
  'use strict';
  const isNode = typeof module !== 'undefined' && module.exports;
  const SCAN = isNode ? require('../../burger/scan.js') : null;
  const SEARCH = isNode ? require('./adam5-calc.js') : root.Adam5Calc;
  const MOT = isNode ? require('../adam2/adam-motifs.js') : root.AdamMotifs;
  const MS = { 1: 150, 2: 400, 3: 1000, 4: 2000, 5: 4000 };
  const BOOK_SLACK = 15, SAME = 12;                    // centipawns: a book move may cost this much; "as good as each other"
  const scan = () => SCAN || root.BurgerScan;
  const PLAN = isNode ? require('./adam5-plan.js') : root.Adam5Plan;
  const plan = (fen, uci) => { try { return PLAN.why(fen, uci); } catch (e) { return []; } };
  /* The playbook's order of move selection (Part I, step 3): mate, two targets at once, trap one target,
   * save yours and hit his (1-1 to 2-0), then a quiet threat that makes a target. */
  const ORDER = { mate: 0, double: 1, fork: 1, trap: 2, save: 3, take: 4, guard: 5, pin: 5, queen: 5, hit: 6, open: 6, opencheck: 6, threat: 7, check: 8 };
  const ROUTINE = isNode ? require('./adam5-routine.js') : root.Adam5Routine;
  const LESSONS = () => (isNode ? require('../adam2/adam.js') : root.Adam);
  /* every lesson of the three rooms (Adam 2.0 carries them as rules), asked about each move: uci -> {pts, why} */
  function lessons(fen, opts) {
    const out = new Map();
    try {
      const r = LESSONS().think(fen, { level: 1, ms: 60, rulesOnly: true, all: true, exactGate: 60, moves: opts.moves, fens: opts.fens });
      for (const c of r.candidates || []) out.set(c.uci, { pts: (c.rules || []).reduce((n, q) => n + q.v, 0), why: (c.rules || []).filter(q => q.v > 0).sort((p, q) => q.v - p.v).map(q => q.why) });
    } catch (e) { /* without them the playbook's own order still decides */ }
    return out;
  }
  const OPENINGS = isNode ? require('./adam5-openings.js') : root.Adam5Openings;
  /* which opening of 8D this game is: the latest document position the game has passed through */
  function opening(fens) {
    for (let i = fens.length - 1; i >= 0; i--) { const k = fens[i].split(' ').slice(0, 2).join(' '), o = OPENINGS.find(x => x.moves === k); if (o) return o; }
    const last = fens[fens.length - 1];                          // a system is known by where its men stand (9B)
    if (last && +last.split(' ')[5] <= 20) { const c = new root.Chess(last); return OPENINGS.find(x => x.setup && x.setup[1].every(s => { const p = c.get(s); return p && p.color === x.setup[0]; })) || null; }
    return null;
  }
  /* is this move one the document names for this side? Black's are written ...c5, White's Bd3 or f4-f5 */
  function named(o, me, san, phase) {
    if (!o) return false;
    let text = phase === 'endgame' ? o.end : phase === 'opening' ? o.open : o.mid;
    if (o.ifthen) text = text.slice(text.indexOf('THEN') + 4).replace(/\b\d+\.(?!\.)/g, ' ');      // only what comes after THEN is advice
    const s = san.replace(/[+#x]/g, '');
    const list = me === 'b' ? (text.match(/\.\.\.[KQRBN]?[a-h][1-8](-[a-h][1-8])*/g) || []).map(t => t.slice(3))
      : (text.match(/(?<![.\w])([KQRBN][a-h]?x?[a-h][1-8]|[a-h][1-8](?=-[a-h][1-8]))(-[a-h][1-8])*/g) || []).map(t => t.replace('x', ''));
    return list.some(t => t === s || (/^[a-h]/.test(t) && t.split('-').includes(s)));
  }
  /* Part IX 9A: when two rules disagree, the lower number wins. 1 mate, 2 save my K/Q/R, 3 two targets or a trapped piece,
   * 4 ahead trade / behind keep, 5 stop their threat, 6 opening safety, 7 the chain's base, 8 Dream State, 9 quiet improvement. */
  function ladder(fen, uci, keys, o) {
    const ch = new root.Chess(fen), me = ch.turn(), m = ch.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
    if (keys.includes('mate')) return 1;
    if (keys.includes('save') && o.ownBig.includes(m.from)) return 2;
    if (keys.some(k => k === 'fork' || k === 'double' || k === 'trap')) return 3;
    if (o.count >= 2 && (m.captured === 'q' || m.captured === 'r')) return 4;
    if (o.count <= -1 && !m.captured && /\+$/.test(m.san)) return 4;
    if (o.stops) return 5;
    const home = me === 'w' ? '1' : '8';
    if (+fen.split(' ')[5] <= 12 && o.undeveloped >= 2 && (/^O-O/.test(m.san) || ('nb'.includes(m.piece) && m.from[1] === home))) return 6;
    if (o.lockedBase.includes(m.to)) return 7;
    if (o.dream) return 8;
    return 9;
  }
  /* 9A 7, M119: with the centre locked, the squares from which a pawn hits the base of his chain */
  function lockedBase(c, me) {
    const up = me === 'w' ? 1 : -1, he = me === 'w' ? 'b' : 'w', F = 'abcdefgh', out = [];
    const pawn = (f, r, col) => { const p = f >= 0 && f < 8 && r >= 1 && r <= 8 && c.get(F[f] + r); return !!p && p.type === 'p' && p.color === col; };
    let locked = 0; for (const f of [3, 4]) for (let r = 2; r <= 7; r++) if (pawn(f, r, 'w') && pawn(f, r + 1, 'b')) locked++;
    if (!locked) return out;
    for (let f = 0; f < 8; f++) for (let r = 1; r <= 8; r++) if (pawn(f, r, he) && !pawn(f - 1, r + up, he) && !pawn(f + 1, r + up, he) && (pawn(f - 1, r - up, he) || pawn(f + 1, r - up, he)))
      for (const d of [-1, 1]) if (f + d >= 0 && f + d < 8) out.push(F[f + d] + (r - up));
    return out;
  }
  const burger = (fen, uci) => { try { return scan().does(fen, uci); } catch (e) { return []; } };
  /* candidates: every check, capture and threat (CCT) and every move the Burger scan finds a job for */
  function candidates(fen) {
    const c = new root.Chess(fen), out = new Map();
    for (const m of c.moves({ verbose: true })) {
      const uci = m.from + m.to + (m.promotion || ''), does = burger(fen, uci), jobs = does.filter(d => d.k in ORDER);
      const cct = !!m.captured || /[+#]/.test(m.san) || !!m.promotion;
      const quiet = plan(fen, uci), worth = quiet.reduce((n, q) => n + q.w, 0);
      if (!cct && !jobs.length && worth <= 0) continue;                        // no tactic and no plan: not a candidate
      const keys = jobs.map(d => d.k), two = keys.includes('save') && keys.some(k => k === 'hit' || k === 'fork' || k === 'threat');
      out.set(uci, { rank: two ? 3 : Math.min(9, ...jobs.map(d => ORDER[d.k])), jobs: jobs.length, plan: worth, why: does.concat(quiet).map(d => d.t) });
    }
    return out;
  }

  const phaseOf = fen => { const b = fen.split(' ')[0]; let n = 0; for (const c of b.toLowerCase()) n += { n: 3, b: 3, r: 5, q: 9 }[c] || 0; return n <= 26 ? 'endgame' : +fen.split(' ')[5] <= 10 ? 'opening' : 'middlegame'; };

  function think(fen, opts = {}) {
    const t0 = Date.now(), C = root.Chess, ch = new C(fen);
    if (!ch.moves().length) return { bestmove: null, san: null };
    const ms = Math.round((MS[opts.level] || MS[5]) * (+opts.scale || (isNode && +process.env.ADAM5_SCALE) || 1));
    const scanned = scan().scan(fen), cand = candidates(fen);                  // step 1 count, step 2 targets
    const budget = Math.round(ms * (scanned.his.length + scanned.own.length >= 2 ? 1.25 : 0.75));   // Part X 10.6: more targets, more time
    const their = ROUTINE.theirPlan(fen), me = fen.split(' ')[1];               // M104: their idea before mine
    const R = SEARCH.analyse(fen, { timeMs: budget, gate: BOOK_SLACK + 1, history: opts.fens || [], first: [...cand.keys()], judge: opts.judge || (isNode && process.env.ADAM5_JUDGE) || 'course' });   // step 4: verify
    const best = R.value, val = new Map(R.moves.map(m => [m.uci, m]));
    const safe = (u, slack = BOOK_SLACK) => { const m = val.get(u); return !!m && m.exact && m.v >= best - slack; };
    let pick = null, source = 'calculation', extra = [];
    const rep = opts.opening ? MOT.repMove(opts.opening, fen) : null;
    if (rep && safe(rep.uci)) { pick = rep.uci; source = rep.name; }
    if (!pick) {
      const b = MOT.bookMoves(fen).filter(q => safe(q.uci)).sort((p, q) => q.n - p.n)[0];
      if (b) { pick = b.uci; source = 'course book'; }
    }
    if (!pick && Math.abs(best) < 90000) {                 // never trade a mate for a prettier move
      const op = opening([...(opts.fens || []), fen]), stage = phaseOf(fen), taught = lessons(fen, opts), list = [...cand].filter(([u]) => safe(u, SAME));
      for (const m of R.moves) if (safe(m.uci, SAME) && !cand.has(m.uci) && (taught.get(m.uci) || {}).pts > 0) list.push([m.uci, { rank: 9, jobs: 0, plan: 0, why: [] }]);
      for (const [u, x] of list) { const t = taught.get(u); x.taught = t ? t.pts : 0; if (named(op, me, new C(fen).move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }).san, stage)) { x.plan += 4; x.why.push(`${op.name}: the playbook's plan names this move.`); } if (t) x.why = x.why.concat(t.why); }
      for (const [u, x] of list) {
        if (ROUTINE.stops(fen, u, their)) x.rank = Math.min(x.rank, 7);                         // M104, M153: stop their idea
        if (scanned.mat.diff > 0) { const m = new C(fen).move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); if (m.captured && m.captured !== 'p') x.plan += 3; }   // M107, M159
        const after = new C(fen); after.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
        const dr = ROUTINE.dream(after.fen(), me); if (dr) { x.plan += 6; x.why.push('Dream State: ' + dr.t); }        // M89, M181
      }
      const board = new C(fen), home = me === 'w' ? '1' : '8';
      const facts = { count: scanned.mat.diff, ownBig: scanned.own.map(t => t.sq).filter(s => 'kqr'.includes((board.get(s) || {}).type)), lockedBase: lockedBase(board, me),
        undeveloped: ['b', 'c', 'f', 'g'].filter(f => { const q = board.get(f + home); return q && q.color === me && 'nb'.includes(q.type); }).length };
      for (const [u, x] of list) x.step = ladder(fen, u, burger(fen, u).map(d => d.k), { ...facts, stops: ROUTINE.stops(fen, u, their), dream: x.why.some(t => String(t).startsWith('Dream State')) });
      list.sort((a, b) => a[1].step - b[1].step || a[1].rank - b[1].rank || b[1].jobs - a[1].jobs || (b[1].plan + b[1].taught / 4) - (a[1].plan + a[1].taught / 4) || val.get(b[0]).v - val.get(a[0]).v);
      if (list.length) { pick = list[0][0]; source = 'Burger candidate'; if (list[0][1].why.length) extra = list[0][1].why.slice(-3); }
    }
    if (!pick) pick = R.best;
    const san = ch.move({ from: pick.slice(0, 2), to: pick.slice(2, 4), promotion: pick[4] }).san;
    const reasons = burger(fen, pick).concat(plan(fen, pick)).map(d => d.t).concat(extra).filter((t, i, L) => typeof t === 'string' && L.indexOf(t) === i);
    const aim = ROUTINE.dream(ch.fen(), me); if (aim) reasons.push('Dream State: ' + aim.t);
    const info = { count: scanned.mat.diff, targets: scanned.his.map(t => t.sq), san, reasons, their, stopped: ROUTINE.stops(fen, pick, their), strike: [...cand.values()].some(x => x.rank <= 4) };
    const line = [pick], walk = new C(ch.fen());                               // the expected line, for the four questions
    while (opts.explain && line.length < 5 && walk.moves().length) { const n = SEARCH.analyse(walk.fen(), { timeMs: Math.max(40, ms >> 3), gate: 1, judge: opts.judge || 'course' }).best; if (!n) break; walk.move({ from: n.slice(0, 2), to: n.slice(2, 4), promotion: n[4] }); line.push(n); }
    return { bestmove: pick, san, source, count: info.count, targets: info.targets, own: scanned.own.map(t => t.sq), candidates: [...cand.keys()], reasons, plan: (o => o && { name: o.name, text: phaseOf(fen) === 'endgame' ? o.end : phaseOf(fen) === 'opening' ? o.open : o.mid })(opening([...(opts.fens || []), fen])), routine: ROUTINE.routine(fen, pick, info), patterns: ROUTINE.patterns(fen, pick), verdict: opts.explain ? ROUTINE.verdict(fen, line, me) : null, depth: R.depth, value: (val.get(pick) || R).v ?? best, ms: Date.now() - t0 };
  }
  const Adam = { think, version: '5.0' };
  if (isNode) module.exports = Adam; else root.Adam5 = Adam;
})(typeof self !== 'undefined' ? self : typeof window !== 'undefined' ? window : global);
