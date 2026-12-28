/* FHK in this app: one command for the worker (me-worker.js, cmd 'think') that gives the move, the evaluation and the reasons.
 *   {fen, fens:[the positions before, for repetition], time, depth, reasons:true}
 *     -> {bestmove, san, eval, score:{cp|mate}, evalText, depth, nodes, pv, line, core, ms, reasons:[...]}
 * eval is in centipawns for the side to move. The reasons come from me-explain.js (rule texts in Hinglish), but every
 * search they need is done by the strong core (fhk.wasm + FHK-Net), so they are about the move that is really played. */
var FHKAnalyze = (function () {
  const E = MEEngine, X = MEExplain;
  let last = null;                                         // the last search, so the reasons asked for next need no second one
  const before = fens => (fens || []).map(f => { const p = new E.Position(f); return { b: p.b, side: p.side, castle: p.castle, ep: p.ep, half: p.half }; });
  const raw = (pos, S, o) => FHKW.go(pos, o) || S.go(pos, { time: o.time, depth: o.depth, moves: o.moves });
  /* The value of one single move. The core stops at depth 4 when only one move is allowed at the root, which is far too shallow
   * to judge a move. So the move is played and the position after it is searched, for the full time. */
  function go(pos, S, o, deep = 0) {
    const m = o.moves && o.moves.length === 1 ? o.moves[0] : null;
    if (!m || deep > 6 || o.depth === 1) return raw(pos, S, o);
    const c = new E.Position(pos.fen()); if (!c.make(m)) return raw(pos, S, o);
    const p = new E.Position(c.fen()), l = p.legalMoves(), up = s => (s > E.MATE_BOUND ? 1 - s : s < -E.MATE_BOUND ? -s - 1 : -s);
    if (!l.length) return raw(pos, S, o);                   // mate or stalemate: depth 4 is enough
    const turn = r => Object.assign({}, r, { move: m, score: up(r.score), depth: r.depth + 1, pv: [m, ...r.pv] });
    const prev = (o.prev || []).concat({ b: pos.b.slice(), side: pos.side, castle: pos.castle, ep: pos.ep, half: pos.half });
    return turn(go(p, S, { time: o.time, depth: o.depth ? o.depth - 1 : 0, prev, moves: l.length === 1 ? l : undefined, onIter: o.onIter && (z => o.onIter(turn(z))) }, deep + 1));
  }
  // the main search of a position; asked again (for the reasons, for the coach) it is not repeated
  function search(d, S, pos, prev) {
    const key = JSON.stringify([d.fen, d.fens || [], d.time || 0, d.depth || 0]);
    if (last && last.key === key) return last.main;
    const deep = [], main = go(pos, S, { time: d.time || 1000, depth: d.depth || 0, prev, onIter: x => deep.push(x) });
    last = { key, main: Object.assign({ deep }, main) };
    return last.main;
  }
  const scoreOf = s => (Math.abs(s) > E.MATE_BOUND ? { mate: s > 0 ? Math.ceil((E.MATE - s) / 2) : -Math.ceil((E.MATE + s) / 2) } : { cp: s });

  function reasonsFor(pos, S, main, prev) {
    const root = pos.fen(); let first = true;
    const core = { go(p, o) {                              // stands in for the JavaScript searcher inside explain()
      if (first && !o.moves && p.fen() === root) { first = false; return main; }
      return go(p, S, { time: o.time, depth: o.depth, moves: o.moves, prev });
    } };
    const step = {}; X.explain(pos, core, { time: 1000, altTime: 120, multi: 2 }).steps.forEach(s => { step[s.id] = s.data; });
    const best = step.best, { cands, alts } = step.candidates, out = [best.reason];
    if (step.threat.kind) out.push(step.threat.text);
    if (cands[0].rule) out.push(cands[0].ruleText);
    if (best.tags.length) out.push('Ye chaal: ' + best.tags.join(', '));
    if (best.line.length > 1) out.push('Line: ' + best.line.join(' '));
    alts.filter(a => a.loss >= 50).slice(0, 2).forEach(a => out.push(a.text));
    return [...new Set(out)];
  }

  function think(d, S) {
    const t0 = Date.now(), pos = new E.Position(d.fen), prev = before(d.fens);
    const core = FHKW.ok() ? 'wasm-net' : 'js';
    if (!pos.legalMoves().length) {
      const mated = pos.inCheck();
      return { bestmove: null, san: null, eval: mated ? -E.MATE : 0, score: mated ? { mate: 0 } : { cp: 0 }, evalText: mated ? 'checkmate' : 'stalemate',
        depth: 0, nodes: 0, pv: [], line: [], core, ms: 0, reasons: [mated ? 'Checkmate: koi chaal nahi bachi.' : 'Stalemate: koi chaal nahi bachi, game draw hai.'] };
    }
    const main = search(d, S, pos, prev);
    const r = { bestmove: pos.uci(main.move), san: pos.san(main.move), eval: main.score, score: scoreOf(main.score), evalText: X.scoreText(main.score),
      depth: main.depth, nodes: main.nodes, pv: main.pv.map(m => pos.uci(m)), line: X.sanLine(pos, main.pv.slice(0, 8)), core };
    if (d.reasons) r.reasons = reasonsFor(pos, S, main, prev);
    r.ms = Date.now() - t0;
    return r;
  }
  return { think, search, go, before, scoreOf };
})();
