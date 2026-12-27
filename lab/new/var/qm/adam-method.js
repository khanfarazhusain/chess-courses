/* Adam 3.0: Adam's rules (engines/adam2/) with the calculation done only the way the course teaches it, so that
 * a student can repeat every step, and the same position gives the same move on every device (no clock).
 *   1 Candidates: every check, capture, threat and one safe move.
 *   2 For each one, their best reply: every reply is looked at.
 *   3 Follow checks and captures until the position is quiet.
 *   4 Judge by counting: pawn 1, knight and bishop 3, rook 5, queen 9, or mate.
 *   5 Second look: every move once more, the quiet ones too, calculated the same way.
 *   6 Moves that count the same are chosen by the course's rules (M34 and the rest, in adam2/adam.js).
 * Levels (S.step, default 5), one more step of the method at each:
 *   1 candidates and their sharpest reply (a capture or check, and my recapture)
 *   2 every reply of theirs
 *   3 checks and captures followed until quiet
 *   4 second look
 *   5 passed pawns count extra, pawn pushes to the 7th and a third check are followed, and a look three moves ahead and one rule for moves that count the same (tiePick), used in every phase
 * This file replaces the functions of AdamSearch; load it after adam-search.js and before adam.js. */
(function (root) {
  'use strict';
  const S = root.AdamSearch || require('../adam2/adam-search.js');
  const { Pos, MATE, seeMove, uciOf } = S;
  const INF = 1e9, CHECKS = 2, CHECKS5 = 3;                      // how many of my own checking moves a line may follow on each side
  const to = m => (m >> 6) & 63, promo = m => (m >> 12) & 7, flag = m => (m >> 15) & 3;
  const takes = (pos, m) => !!pos.b[to(m)] || flag(m) === 2 || !!promo(m);
  let nodes = 0, course = null;

  let fast;
  function wasm() {                                       // the counting in C (wasm/adam-method.c); null: JavaScript
    if (fast !== undefined) return fast;
    fast = null;
    try {
      const b64 = root.ADAM3_WASM || (typeof require === 'function' && require('./adam-method-wasm.js') && root.ADAM3_WASM);
      if (b64) {
        const bytes = Uint8Array.from(typeof atob === 'function' ? atob(b64) : Buffer.from(b64, 'base64').toString('binary'), ch => ch.charCodeAt(0));
        fast = new WebAssembly.Instance(new WebAssembly.Module(bytes), { env: { now: () => Date.now() } }).exports;
      }
    } catch (e) { fast = null; }
    return fast;
  }
  function putPos(W, pos) {
    const input = new Int32Array(W.memory.buffer, W.input(), 68);
    input.set(pos.b); input[64] = pos.stm; input[65] = pos.castle; input[66] = pos.ep; input[67] = pos.half;
  }

  /* the count. Level 5: a passed pawn counts more the farther it is: 5th rank +0.5, 6th +1.5, 7th +3.5 */
  const PP = [0, 0, 0, 0, 50, 150, 350, 0];
  function count(pos, c) {
    let v = pos.material(c);
    if (step() < 5) return v;
    for (let i = 8; i < 56; i++) {
      const p = pos.b[i];
      if ((p & 7) !== 1) continue;
      const side = p & 8 ? 1 : 0, r = side ? 7 - (i >> 3) : i >> 3, step = side ? -8 : 8;
      if (r < 4) continue;
      let passed = true;
      for (let j = i + step; passed && j >= 0 && j < 64; j += step)
        for (let d = -1; d <= 1; d++) { const q = pos.b[j + d]; if (((j & 7) + d) >= 0 && ((j & 7) + d) < 8 && (q & 7) === 1 && (q & 8 ? 1 : 0) !== side) passed = false; }
      if (passed) v += side === c ? PP[r] : -PP[r];
    }
    return v;
  }

  /* level 5: every square next to a king that the other side attacks counts 0.6 */
  function kingSquares(pos, c) {
    if (step() < 5) return 0;
    const attackedRound = side => {
      let k = -1, n = 0;
      for (let i = 0; i < 64; i++) if ((pos.b[i] & 7) === 6 && (pos.b[i] & 8 ? 1 : 0) === side) k = i;
      for (let s = 0; k >= 0 && s < 64; s++)
        if (s !== k && Math.abs((s & 7) - (k & 7)) <= 1 && Math.abs((s >> 3) - (k >> 3)) <= 1 && pos.attacked(s, side ^ 1)) n++;
      return n;
    };
    return 60 * (attackedRound(c ^ 1) - attackedRound(c));
  }

  /* level 5, the rule of the square: a passed pawn their bare king cannot catch counts 5 more */
  function squareRule(pos, c) {
    if (step() < 5) return 0;
    const b = pos.b, col = p => (p & 8 ? 1 : 0);
    let v = 0;
    for (let i = 8; i < 56; i++) {
      if ((b[i] & 7) !== 1) continue;
      const side = col(b[i]), up = side ? -8 : 8, them = side ^ 1;
      if (b[i + up] || b.some(p => p && col(p) === them && (p & 7) !== 1 && (p & 7) !== 6)) continue;
      let passed = true;
      for (let j = i + up; passed && j >= 0 && j < 64; j += up)
        for (let d = -1; d <= 1; d++) { const f = (j & 7) + d, q = b[j + d]; if (f >= 0 && f < 8 && (q & 7) === 1 && col(q) !== side) passed = false; }
      if (!passed) continue;
      let k = -1;
      for (let s = 0; s < 64; s++) if ((b[s] & 7) === 6 && col(b[s]) === them) k = s;
      const file = i & 7, last = side ? 0 : 7, left = Math.min(5, side ? i >> 3 : 7 - (i >> 3));
      const dist = Math.max(Math.abs((k & 7) - file), Math.abs((k >> 3) - last));
      if (k >= 0 && dist - (c === them ? 1 : 0) > left) v += side === c ? 500 : -500;
    }
    return v;
  }

  /* captures and checks until quiet, judged by counting; checks: [left for white, left for black] */
  function quiet(pos, alpha, beta, ply, checks) {
    const W = checks[0] === checks[1] && wasm();
    if (W) { putPos(W, pos); return W.quietLine(Math.max(alpha, -INF), Math.min(beta, INF), ply, checks[0], step() >= 5 ? 1 : 0); }
    return quietJS(pos, alpha, beta, ply, checks);
  }
  function quietJS(pos, alpha, beta, ply, checks) {
    nodes++;
    const c = pos.stm, inCheck = pos.inCheck(c);
    let best = -INF;
    if (!inCheck) {
      best = count(pos, c) + kingSquares(pos, c) + squareRule(pos, c);                  // I do not have to take or check: I may stop here
      if (best >= beta || ply > 16) return best;
      if (best > alpha) alpha = best;
    } else if (ply > 24) return count(pos, c);
    const moves = pos.legalMoves(false), forcing = [];
    if (!moves.length) return inCheck ? -MATE + ply : 0;
    for (const m of moves) {
      if (inCheck || takes(pos, m)) { forcing.push(m); continue; }
      if (step() >= 5 && (pos.b[m & 63] & 7) === 1 && (to(m) >> 3) === (c ? 1 : 6)) { forcing.push(m); continue; }
      if (checks[c] > 0) { pos.make(m); const check = pos.inCheck(pos.stm); pos.unmake(); if (check) forcing.push(m); }
    }
    const worth = m => (pos.b[to(m)] & 7) * 10 - (pos.b[m & 63] & 7) + (promo(m) ? 50 : 0);
    forcing.sort((p, q) => worth(q) - worth(p));                 // the biggest capture first
    for (const m of forcing) {
      const quietCheck = !inCheck && !takes(pos, m) && !(step() >= 5 && (pos.b[m & 63] & 7) === 1);
      if (!inCheck && !quietCheck && !promo(m) && seeMove(pos, m) < 0) continue;   // a capture that loses material is not followed
      if (quietCheck) checks[c]--;
      pos.make(m);
      const v = -quietJS(pos, -beta, -alpha, ply + 1, checks);
      pos.unmake();
      if (quietCheck) checks[c]++;
      if (v > best) { best = v; if (v > alpha) alpha = v; if (v >= beta) break; }
    }
    return best;
  }

  const step = () => S.step || 5;
  const checksNow = () => step() >= 5 ? [CHECKS5, CHECKS5] : [CHECKS, CHECKS];
  const checked = (pos, m) => { pos.make(m); const x = pos.inCheck(pos.stm); pos.unmake(); return x; };
  /* levels 1 and 2: after their reply I only take back on that square (or get out of check), then count */
  function short(pos, to0) {
    const c = pos.stm, inCheck = pos.inCheck(c), moves = pos.legalMoves(false);
    if (!moves.length) return inCheck ? -MATE + 2 : 0;
    let best = inCheck ? -INF : count(pos, c);
    for (const m of moves) if (inCheck || (to0 >= 0 && to(m) === to0)) { pos.make(m); best = Math.max(best, -count(pos, pos.stm)); pos.unmake(); }
    return best;
  }

  /* my move m, then every answer of theirs, then quiet. Returns my value, their best answer and every answer. */
  function look(pos, m, history, all) {
    pos.make(m);
    let worst = INF, reply = 0;
    const replies = [];
    if (pos.half >= 100 || history.has(pos.h1)) worst = 0;
    else {
      const rs = pos.legalMoves(false), lv = step();
      const sharp = lv === 1 ? rs.filter(r => takes(pos, r) || checked(pos, r)) : rs;
      if (rs.length && !sharp.length) worst = -count(pos, pos.stm);       // level 1, nothing sharp to answer: count now
      for (const r of sharp) {
        const taken = takes(pos, r) ? to(r) : -1;
        pos.make(r);
        const v = lv < 3 ? short(pos, taken) : quiet(pos, -INF, all ? INF : worst, 2, checksNow());
        pos.unmake();
        replies.push({ uci: uciOf(r), v, bound: !all && v >= worst });
        if (v < worst) { worst = v; reply = r; }
      }
      if (!rs.length) worst = pos.inCheck(pos.stm) ? MATE - 1 : 0;
    }
    pos.unmake();
    return { v: worst, reply, replies };
  }

  const seen = list => new Set((list || []).map(f => new Pos(f).h1));
  const material = (pos, m, reply) => { pos.make(m); if (reply) pos.make(reply); const x = count(pos, pos.stm ^ (reply ? 0 : 1)); if (reply) pos.unmake(); pos.unmake(); return x; };
  const entry = (pos, m, r, startMat) => ({ uci: uciOf(m), m, v: r.v, exact: true, pv: r.reply ? [uciOf(m), uciOf(r.reply)] : [uciOf(m)], leafMat: material(pos, m, r.reply), startMat, replies: r.replies });

  /* step 5, the second look: every move (or the ones asked for), calculated the same way. It is asked for several
   * times while one move is chosen, so the last few positions are kept. */
  const kept = new Map();
  function analyse(fen, opts = {}) {
    const key = [step(), fen, (opts.only || []).join(), (opts.history || []).join(';')].join('|');
    let r = kept.get(key);
    if (!r) { r = analyseNow(fen, opts); kept.set(key, r); if (kept.size > 8) kept.delete(kept.keys().next().value); }
    return Object.assign({}, r, { moves: r.moves.slice() });
  }
  function analyseNow(fen, opts) {
    if (step() < 4 && !opts.only) {                  // no second look below level 4: only the candidates
      const c = course && course.fen === fen && course.step === step() ? course.res : analyseCourse(fen, opts);
      return Object.assign({}, c, { moves: c.moves.filter(m => !m.notCandidate) });
    }
    const pos = new Pos(fen), history = seen(opts.history), startMat = count(pos, pos.stm);
    nodes = 0;
    let roots = pos.legalMoves(true);
    if (opts.only) { const keep = new Set(opts.only); roots = roots.filter(m => keep.has(uciOf(m))); }
    if (!roots.length) return { best: null, value: pos.inCheck(pos.stm) ? -MATE : 0, depth: 0, nodes: 0, ms: 0, moves: [] };
    const moves = roots.map(m => entry(pos, m, look(pos, m, history, false), startMat)).sort((p, q) => q.v - p.v);
    return { best: moves[0].uci, value: moves[0].v, depth: 2 * 3, nodes, ms: 0, moves };
  }

  /* steps 1-3: the candidates */
  function analyseCourse(fen, opts = {}) {
    const pos = new Pos(fen), me = pos.stm, history = seen(opts.history), startMat = count(pos, me);
    nodes = 0;
    const all = pos.legalMoves(true);
    if (!all.length) return { best: null, value: pos.inCheck(me) ? -MATE : 0, depth: 0, nodes: 0, ms: 0, moves: [], method: 'course' };
    const threat = () => { let g = 0; for (const m of pos.legalMoves(false)) if (takes(pos, m)) g = Math.max(g, seeMove(pos, m)); return g; };
    const mateInOne = () => pos.legalMoves(false).some(m => { pos.make(m); const x = pos.inCheck(pos.stm) && !pos.legalMoves(false).length; pos.unmake(); return x; });
    pos.makeNull(); const before = threat(); pos.unmakeNull();
    const kinds = all.map(m => {
      pos.make(m);
      let kind = pos.inCheck(pos.stm) ? 'check' : pos.stack[pos.stack.length - 1].cap || promo(m) ? 'capture' : null;
      if (!kind) { pos.makeNull(); kind = threat() > before + 50 || mateInOne() ? 'threat' : 'safe'; pos.unmakeNull(); }
      pos.unmake();
      return { m, kind };
    });
    // one safe move: the safest quiet one; the course's book or rules name it when it is as safe (opts.prefer)
    const prefer = new Set(opts.prefer || []), quietKeys = new Set(opts.quiet || []), res = new Map();
    let safe = null;
    for (const x of kinds) if (x.kind === 'safe') {
      const r = look(pos, x.m, history, false); x.safeV = r.v;
      if (!safe || r.v > safe.safeV || (r.v === safe.safeV && prefer.has(uciOf(x.m)) && !prefer.has(uciOf(safe.m)))) safe = x;
    }
    const cands = new Set(kinds.filter(x => x.kind !== 'safe' || x === safe || quietKeys.has(uciOf(x.m))));
    for (const x of cands) res.set(x, look(pos, x.m, history, false));
    const moves = kinds.map(x => res.has(x) ? Object.assign(entry(pos, x.m, res.get(x), startMat), { kind: x.kind })
      : { uci: uciOf(x.m), m: x.m, v: -INF, exact: false, notCandidate: true, kind: x.kind, pv: [uciOf(x.m)], leafMat: null, startMat, replies: [] })
      .sort((p, q) => q.v - p.v);
    const out = { best: moves[0].uci, value: moves[0].v, depth: 3, nodes, ms: 0, moves, method: 'course', safe: safe ? uciOf(safe.m) : null };
    course = { fen, step: step(), res: out };
    return out;
  }

  /* level 5, the last step: look three moves of my own ahead, every move of both sides, then captures and checks until
   * quiet, and count. It takes longer in busy positions; Moves still tied after
   * that get a fourth move of mine (only checks, captures and threats). After 90 seconds the best found so far stands. */
  const captureValue = (pos, m) => pos.b[to(m)] & 7;
  /* speed only, never changes a value: the answer that refuted an earlier line at this depth is tried first */
  const killer = [];
  const first = (list, m) => { const i = list.indexOf(m); if (i > 0) { list.splice(i, 1); list.unshift(m); } return list; };
  function deep(pos, n, a, b, ply, end) {
    const W = wasm();
    if (!W) return deepJS(pos, n, a, b, ply, end);
    putPos(W, pos);
    const v = W.deepLine(n, a, b, ply, Math.max(0, end - Date.now()), step() >= 5 ? 1 : 0);
    if (v === -2147483648) throw deep;
    return v;
  }
  function deepJS(pos, n, a, b, ply, end) {
    if (n === 0) return quiet(pos, a, b, ply, [2, 2]);
    if (Date.now() > end) throw deep;
    const check = pos.inCheck(pos.stm);
    let all = pos.legalMoves(false);
    if (!all.length) return check ? -MATE + ply : 0;
    let best = -INF;
    all.sort((x, y) => captureValue(pos, y) - captureValue(pos, x));
    for (const m of all) {
      pos.make(m);
      let worst = INF, beta = b;
      const rs = pos.legalMoves(false);
      if (!rs.length) worst = pos.inCheck(pos.stm) ? MATE - ply : 0;
      else {
        first(rs.sort((x, y) => captureValue(pos, y) - captureValue(pos, x)), killer[ply]);
        for (const r of rs) {
          pos.make(r);
          const v = deepJS(pos, n - 1, a, beta, ply + 2, end);
          pos.unmake();
          if (v < worst) { worst = v; if (v < beta) beta = v; if (v <= a) { killer[ply] = r; break; } }
        }
      }
      pos.unmake();
      if (worst > best) { best = worst; if (worst > a) a = worst; if (worst >= b) break; }
    }
    return best;
  }
  const allReplies = (pos, m) => { pos.make(m.m); const n = pos.legalMoves(false).length; pos.unmake(); return n; };
  function threatensMate(pos, m) {                                  // if they did nothing, could I mate next?
    pos.make(m.m);
    let mate = 0;
    if (!pos.inCheck(pos.stm)) {
      pos.makeNull();
      for (const q of pos.legalMoves(false)) {
        pos.make(q); mate = +(pos.inCheck(pos.stm) && !pos.legalMoves(false).length); pos.unmake();
        if (mate) break;
      }
      pos.unmakeNull();
    }
    pos.unmake();
    return mate;
  }

  /* how often my pieces attack the squares around their king (and its own square), after my move */
  function ringAttackers(pos, move) {
    pos.make(move.m);
    const them = pos.stm, me = them ^ 1, b = pos.b;
    let k = -1;
    for (let i = 0; i < 64; i++) if ((b[i] & 7) === 6 && (b[i] & 8 ? 1 : 0) === them) k = i;
    let n = 0;
    for (let s = 0; s < 64; s++) {
      if (k < 0 || Math.abs((s & 7) - (k & 7)) > 1 || Math.abs((s >> 3) - (k >> 3)) > 1) continue;
      const x = s & 7, y = s >> 3, is = (f, r, types) => {
        if (f < 0 || f > 7 || r < 0 || r > 7) return 0;
        const p = b[r * 8 + f];
        return p && (p & 8 ? 1 : 0) === me && types.includes(p & 7) ? 1 : 0;
      };
      const dy = me ? 1 : -1;
      n += is(x - 1, y + dy, [1]) + is(x + 1, y + dy, [1]);
      for (const [a, c] of [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]]) n += is(x + a, y + c, [2]);
      for (const [a, c] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
        n += is(x + a, y + c, [6]);
        for (let i = 1; i < 8; i++) {
          const f = x + a * i, r = y + c * i;
          if (f < 0 || f > 7 || r < 0 || r > 7) break;
          if (b[r * 8 + f]) { n += is(f, r, a && c ? [3, 5] : [4, 5]); break; }
        }
      }
    }
    pos.unmake();
    return n;
  }

  /* after move m: the worst the other side can leave me, n more moves of mine ahead. Exact when it is at least floor */
  /* speed only: the reply that was worst for this move a level less deep is tried first */
  const hardest = new Map();
  const moveKey = (pos, m) => pos.h1 + ':' + pos.h2 + ':' + m;
  const note = (key, r) => { if (hardest.size > 5000) hardest.clear(); hardest.set(key, r); };
  function worstOf(pos, m, floor, n, end) {
    const key = moveKey(pos, m);
    pos.make(m);
    const rs = pos.legalMoves(false);
    let worst = INF;
    if (!rs.length) worst = pos.inCheck(pos.stm) ? MATE : 0;
    else {
      first(rs.sort((x, y) => captureValue(pos, y) - captureValue(pos, x)), hardest.get(key));
      for (const r of rs) {
        pos.make(r);
        const v = deep(pos, n, floor - 1, worst, 3, end);
        pos.unmake();
        if (v < worst) { worst = v; note(key, r); if (v < floor) break; }
      }
    }
    pos.unmake();
    return worst;
  }
  /* at most two pieces (and kings and pawns): two moves deeper; only kings and pawns: four deeper */
  const extra = pos => (pos.b.filter(p => p && (p & 7) > 1 && (p & 7) < 6).length <= 2 ? (pos.b.some(p => p && (p & 7) > 1 && (p & 7) < 6) ? 2 : 4) : 0);
  const NEARER = 150;                                  // and for the step after that: within 0.6
  const CLOSE = 120;                                  // "close to the best": within 1.2 pawns
  const deadline = () => Date.now() + (S.lookMs || 90000);
  /* first a look one move less deep at every move: the clearly worse ones are dropped, the rest are taken best first */
  const margin = () => (S.margin === undefined ? 500 : S.margin);
  const screened = (list, vals) => {
    const best = Math.max(...vals);
    return list.map((m, i) => i).filter(i => vals[i] >= best - margin()).sort((p, q) => vals[q] - vals[p] || p - q).map(i => list[i]);
  };

  /* The two stages (every move, then only the tied ones one move deeper) spread over several processors.
   * run(job) works out worstOf in a helper. The result is the same tied moves as tiePick finds on one processor. */
  async function deepAsync(fen, opts, run, lanes) {
    const one = analyse(fen, opts), pos = new Pos(fen), end = deadline(), more = extra(pos);
    let late = false;
    /* every move of the list against every reply. The unit of work is one reply, so no helper stands idle: a move's
     * first reply goes alone (it often settles the move), then its other replies together. got[k] is set for the moves
     * whose worst reply is within slack of the best */
    const sweep = async (list, n, slack) => {
      const got = new Array(list.length).fill(-INF);
      let best = -INF;
      const st = list.map(m => {
        const key = moveKey(pos, m.m);
        pos.make(m.m);
        const rs = first(pos.legalMoves(false).sort((x, y) => captureValue(pos, y) - captureValue(pos, x)), hardest.get(key));
        const worst = rs.length ? INF : pos.inCheck(pos.stm) ? MATE : 0;
        pos.unmake();
        return { key, rs, at: 0, done: 0, worst, dead: false };
      });
      const settle = k => { const x = st[k]; if (!x.dead && x.done === x.rs.length) { x.dead = true; got[k] = x.worst; if (x.worst > best) best = x.worst; } };
      st.forEach((x, k) => settle(k));
      const next = () => st.findIndex(x => !x.dead && x.at < x.rs.length && (x.at === 0 || x.done > 0));
      let sleepers = [];
      await Promise.all(Array.from({ length: lanes }, async (_, i) => {
        while (!late && !S.stop) {
          const k = next();
          if (k < 0) {
            if (!st.some(x => !x.dead && x.done < x.at)) break;            // nothing running that could open more work
            await new Promise(res => sleepers.push(res));
            continue;
          }
          const x = st[k], r = x.rs[x.at++];
          const v = await run(i, { fen, m: list[k].m, r, beta: x.worst, floor: best - slack, n, end, step: step() });
          x.done++;
          if (v === null) late = true;
          else if (!x.dead) {
            if (v < x.worst) { x.worst = v; note(x.key, r); }
            if (x.worst < best - slack) x.dead = true; else settle(k);
          }
          sleepers.splice(0).forEach(res => res());
        }
        sleepers.splice(0).forEach(res => res());
      }));
      return got;
    };
    let order = one.moves;
    if (order.length > 1) { const vals = await sweep(order, 1 + more, margin()); if (!late && !S.stop) order = screened(order, vals); }
    const stage = async (list, n) => { const got = await sweep(list, n, 0), best = Math.max(...got); return list.filter((m, k) => got[k] === best); };
    let top = order;
    if (order.length > 1) {                                // only one move left: nothing more to work out
      /* every move that comes within CLOSE of the best gets one more move of looking */
      const got = await sweep(order, 2 + more, CLOSE), most = Math.max(...got);
      top = order.filter((m, k) => got[k] === most);
      const near = order.filter((m, k) => got[k] >= most - CLOSE).sort((p, q) => got[order.indexOf(q)] - got[order.indexOf(p)]).slice(0, 8);
      if (!late && !S.stop && near.length > 1) {
        const v3 = await sweep(near, 3 + more, NEARER), b3 = Math.max(...v3);
        if (!late && !S.stop) {
          top = near.filter((m, k) => v3[k] === b3);
          const nearer = near.filter((m, k) => v3[k] >= b3 - NEARER).sort((p, q) => v3[near.indexOf(q)] - v3[near.indexOf(p)]).slice(0, 3);
          if (nearer.length > 1) { const deeper = await stage(nearer, 4 + more); if (!late && !S.stop) top = deeper; }
        }
        const two = m => got[order.indexOf(m)], first2 = Math.max(...top.map(two));     // still equal: better in the shorter look
        top = top.filter(m => two(m) === first2);
      }
      top.sort((p, q) => one.moves.indexOf(p) - one.moves.indexOf(q));
    }
    if (!S.stop) S.pre = { fen, step: step(), top: top.map(m => m.uci) };      // stopped half way: nothing to keep
  }

  /* quiet-move rules: stop their threat, control a square their defence uses, improve my worst piece, take squares
   * from their knights and bishops; plus a mate threat and a passed pawn push */
  function quietRules(pos) {
    const me = pos.stm, all = pos.legalMoves(true), takesOrChecks = m => !!pos.b[(m >> 6) & 63] || checked(pos, m) || !!promo(m);
    const theirGain = () => quiet(pos, -INF, INF, 1, [0, 0]) - pos.material(pos.stm);
    pos.makeNull(); const now = theirGain(); pos.unmakeNull();
    const defence = new Set(), count = new Map(), reach = new Set();
    for (const m of all) {
      count.set(m & 63, (count.get(m & 63) || 0) + 1);
      if (!takesOrChecks(m)) continue;
      const chk = checked(pos, m); pos.make(m);
      for (const r of pos.legalMoves(false)) if (chk || to(r) === to(m)) defence.add(to(r));
      pos.unmake();
    }
    pos.makeNull();
    for (const q of pos.legalMoves(false)) if ((pos.b[q & 63] & 7) === 2 || (pos.b[q & 63] & 7) === 3) reach.add(to(q));
    pos.unmakeNull();
    const low = Math.min(...[...count].filter(([sq]) => { const k = pos.b[sq] & 7; return k > 1 && k < 6; }).map(x => x[1]));
    return m => {
      if (takesOrChecks(m)) return 0;
      const from = m & 63, t = to(m), kind = pos.b[from] & 7;
      let n = threatensMate(pos, { m }) ? 3 : 0;
      const rank = me ? 7 - (t >> 3) : t >> 3, pawnSq = [];
      if (kind === 1) {
        if (rank >= 4) n += 1;
        const d = me ? -8 : 8;
        for (const df of [-1, 1]) if ((t & 7) + df >= 0 && (t & 7) + df < 8) pawnSq.push(t + d + df);
      }
      pos.make(m);
      if (now > 0 && !pos.inCheck(pos.stm) && theirGain() < now) n += 1;
      pos.makeNull();
      const next = pos.legalMoves(false).filter(q => (q & 63) === t);
      pos.unmakeNull();
      pos.unmake();
      const ctl = kind === 1 ? pawnSq : next.map(to);
      if (ctl.some(x => defence.has(x))) n += 1;
      if (kind > 1 && kind < 6 && (count.get(from) || 0) <= low + 1 && next.length > (count.get(from) || 0)) n += 1;
      if (kind === 1 && pawnSq.some(x => reach.has(x))) n += 1;
      return n;
    };
  }

  function tiePick(fen, chosen, opts = {}) {
    const ready = S.pre && S.pre.fen === fen && S.pre.step === step() ? S.pre : null;
    const one = analyse(fen, opts), pos = new Pos(fen), end = deadline();
    let top = [];
    if (ready) {
      top = ready.top.map(u => one.moves.find(m => m.uci === u)).filter(Boolean);
      if (!top.length) return chosen;
    } else {
      const more = extra(pos);
      const stage = (list, n, into) => {
        let best = -INF;
        for (const m of list) {
          const worst = worstOf(pos, m.m, best, n, end);
          if (worst > best) { best = worst; into.length = 0; into.push(m); } else if (worst === best) into.push(m);
        }
        S.stageBest = best;
        return into;
      };
      try {
        let order = one.moves;
        if (order.length > 1) {
          let best = -INF;
          const vals = order.map(m => { const w = worstOf(pos, m.m, best - margin(), 1 + more, end); if (w > best) best = w; return w; });
          order = screened(order, vals);
        }
        if (order.length === 1) top = order;                     // one move left: nothing more to work out
        else {                                                   // every move close to the best: one move deeper
          let best = -INF;
          const vals = order.map(m => { const w = worstOf(pos, m.m, best - CLOSE, 2 + more, end); if (w > best) best = w; return w; });
          top = order.filter((m, i) => vals[i] === best);
          const near = order.filter((m, i) => vals[i] >= best - CLOSE).sort((p, q) => vals[order.indexOf(q)] - vals[order.indexOf(p)]).slice(0, 8);
          if (near.length > 1) {
            let b3 = -INF;
            const v3 = near.map(q => { const w = worstOf(pos, q.m, b3 - NEARER, 3 + more, end); if (w > b3) b3 = w; return w; });
            top = near.filter((q, i) => v3[i] === b3);
            const nearer = near.filter((q, i) => v3[i] >= b3 - NEARER).sort((p, q) => v3[near.indexOf(q)] - v3[near.indexOf(p)]).slice(0, 3);
            if (near.length > 1) top = stage(near, 4 + more, []);
            if (near.length > 1 && top.length > 1) top = stage(top.slice(), 5 + more, []);
            const first2 = Math.max(...top.map(q => vals[order.indexOf(q)]));
            top = top.filter(q => vals[order.indexOf(q)] === first2);
            // no gain seen: take the moves that use the most signs, whatever they counted before
            if (S.stageBest < pos.material(pos.stm) + 100) { const rule = quietRules(pos); const sg = order.map(q => [q, rule(q.m)]).filter(x => x[1] > 0).sort((p, q) => q[1] - p[1] || order.indexOf(p[0]) - order.indexOf(q[0])).slice(0, 10).map(x => x[0]); top = stage([...new Set([...top, ...sg])], 4 + more, []); }
          }
        }
        top.sort((p, q) => one.moves.indexOf(p) - one.moves.indexOf(q));
      } catch (e) {
        if (e !== deep) throw e;
        if (!top.length) return chosen;                                // too long for this position: the one-move look stands
      }
    }
    /* moves that count the same: the one that attacks the squares around their king most, then the one that leaves the
     * fewest replies, then the one that goes farthest forward, then one
     * that threatens mate, then the better one-move count, the fewest good replies, the nearest to the centre */
    S.tied = top.map(m => m.uci);                      // the moves that count the same (the tests read this)
    const up = pos.stm ? -1 : 1, fromCentre = u => Math.max(Math.abs(u.charCodeAt(2) - 100.5), Math.abs(+u[3] - 4.5));
    for (const key of [m => ringAttackers(pos, m), m => -allReplies(pos, m), m => up * (+m.uci[3] - +m.uci[1]), m => threatensMate(pos, m),
      m => m.v, m => -m.replies.filter(r => r.v <= m.v).length, m => -fromCentre(m.uci)]) {
      if (top.length < 2) break;
      const k = new Map(top.map(m => [m, key(m)])), most = Math.max(...k.values());
      top = top.filter(m => k.get(m) === most);
    }
    return top.length ? top[0].uci : chosen;
  }

  function replies(fen, opts = {}) {
    const pos = new Pos(fen);
    return pos.legalMoves(true).map(m => { nodes = 0; pos.make(m); const v = -quiet(pos, -INF, INF, 1, checksNow()); pos.unmake(); return { uci: uciOf(m), v, nodes }; }).sort((p, q) => q.v - p.v);
  }

  const evaluate = pos => pos.material(pos.stm);
  const evalArray = (a, stm) => { let n = 0; const V = { p: 100, n: 300, b: 300, r: 500, q: 900, k: 0 }; for (const p of a) if (p) n += p.c === stm ? V[p.t] : -V[p.t]; return n; };
  /* a helper's job; null when the time ran out */
  function job(d) {
    S.step = d.step;
    const pos = new Pos(d.fen);
    try {
      if (d.r === undefined) return worstOf(pos, d.m, d.floor, d.n, d.end);
      pos.make(d.m); pos.make(d.r);                                   // one reply only
      return deep(pos, d.n, d.floor - 1, d.beta, 3, d.end);
    } catch (e) { if (e !== deep) throw e; return null; }
  }
  Object.assign(S, { deepAsync, job, analyse, analyseCourse, tiePick, replies, evaluate, evalArray });
})(typeof self !== 'undefined' ? self : this);
