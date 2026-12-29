/* Adam 5.0. The order of a move is the order a student is taught:
 *   1 The opening the player chose, then the course's book, each move checked for safety first.
 *   2 Calculate every move, every reply, until the position is quiet.
 *   3 Among moves that are as good as each other, take the one with a reason a student can see (the Burger
 *     method: it hits, forks, checks, takes, defends ...).
 *   Adam.think(fen, {moves, fens, level:1-5, opening, judge:'course'|'tuned'}) -> {bestmove, san, reasons, source, depth, value, ms} */
(function (root) {
  'use strict';
  const isNode = typeof module !== 'undefined' && module.exports;
  const SCAN = isNode ? require('../../burger/scan.js') : null;
  const SEARCH = isNode ? require('./adam5-calc.js') : root.Adam5Calc;
  const MOT = isNode ? require('../adam2/adam-motifs.js') : root.AdamMotifs;
  const MS = { 1: 150, 2: 400, 3: 1000, 4: 2000, 5: 4000 };
  const BOOK_SLACK = 45, SAME = 12;                    // centipawns: a book move may cost this much; "as good as each other"
  const scan = () => SCAN || root.BurgerScan;
  const PLAN = isNode ? require('./adam5-plan.js') : root.Adam5Plan;
  const plan = (fen, uci) => { try { return PLAN.why(fen, uci); } catch (e) { return []; } };
  /* The playbook's order of move selection (Part I, step 3): mate, two targets at once, trap one target,
   * save yours and hit his (1-1 to 2-0), then a quiet threat that makes a target. */
  const ORDER = { mate: 0, double: 1, fork: 1, trap: 2, save: 3, take: 4, guard: 5, pin: 5, queen: 5, hit: 6, open: 6, opencheck: 6, threat: 7, check: 8 };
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

  function think(fen, opts = {}) {
    const t0 = Date.now(), C = root.Chess, ch = new C(fen);
    if (!ch.moves().length) return { bestmove: null, san: null };
    const ms = Math.round((MS[opts.level] || MS[5]) * (+opts.scale || (isNode && +process.env.ADAM5_SCALE) || 1));
    const scanned = scan().scan(fen), cand = candidates(fen);                  // step 1 count, step 2 targets
    const R = SEARCH.analyse(fen, { timeMs: ms, gate: BOOK_SLACK + 1, history: opts.fens || [], first: [...cand.keys()], judge: opts.judge || (isNode && process.env.ADAM5_JUDGE) || 'tuned' });   // step 4: verify
    const best = R.value, val = new Map(R.moves.map(m => [m.uci, m]));
    const safe = (u, slack = BOOK_SLACK) => { const m = val.get(u); return !!m && m.exact && m.v >= best - slack; };
    let pick = null, source = 'calculation';
    const rep = opts.opening ? MOT.repMove(opts.opening, fen) : null;
    if (rep && safe(rep.uci)) { pick = rep.uci; source = rep.name; }
    if (!pick) {
      const b = MOT.bookMoves(fen).filter(q => safe(q.uci)).sort((p, q) => q.n - p.n)[0];
      if (b) { pick = b.uci; source = 'course book'; }
    }
    if (!pick && Math.abs(best) < 90000) {                 // never trade a mate for a prettier move
      const list = [...cand].filter(([u]) => safe(u, SAME)).sort((a, b) => a[1].rank - b[1].rank || b[1].jobs - a[1].jobs || b[1].plan - a[1].plan || val.get(b[0]).v - val.get(a[0]).v);
      if (list.length) { pick = list[0][0]; source = 'Burger candidate'; }
    }
    if (!pick) pick = R.best;
    const san = ch.move({ from: pick.slice(0, 2), to: pick.slice(2, 4), promotion: pick[4] }).san;
    return { bestmove: pick, san, source, count: scanned.mat.diff, targets: scanned.his.map(t => t.sq), own: scanned.own.map(t => t.sq), candidates: [...cand.keys()], reasons: burger(fen, pick).concat(plan(fen, pick)).map(d => d.t), depth: R.depth, value: (val.get(pick) || R).v ?? best, ms: Date.now() - t0 };
  }
  const Adam = { think, version: '5.0' };
  if (isNode) module.exports = Adam; else root.Adam5 = Adam;
})(typeof self !== 'undefined' ? self : typeof window !== 'undefined' ? window : global);
