/* Web Worker wrapper for the ME engine. Messages in: {id, cmd:'analyze'|'judge'|'play', fen, time, uci, best}
 * Messages out: {id, ok, result} */
importScripts('me-engine.js', 'me-explain.js', 'me-rules.js', 'fhk-wasm.js', 'fhk-analyze.js');
const S = new MEEngine.Searcher(19);
// chess-courses: the coach (fhk-coach.js) and the course files it reads, loaded the first time they are asked for
function coachReady() {
  if (typeof FHKCoach !== 'undefined') return;
  self.window = self;                                // chess.js puts Chess on window
  importScripts('../../practice/chess.js', ...['core', 'rules', 'book', 'motifs', 'search-wasm', 'search', 'weights', 'judgment'].map(f => '../adam2/adam-' + f + '.js'), '../adam2/adam.js', 'fhk-more.js', 'fhk-openings.js', 'fhk-ideas.js', 'fhk-verified.js', 'fhk-coach.js');
}
onmessage = function (e) {
  const d = e.data || {};
  try {
    const pos = new MEEngine.Position(d.fen);
    let result;
    if (d.cmd === 'analyze') result = MEExplain.explain(pos, S, { time: d.time || 1500, multi: d.multi || 3 });
    else if (d.cmd === 'judge') result = MEExplain.judge(pos, S, d.uci, d.best, d.time || 700);
    else if (d.cmd === 'play') { const o = { time: d.time || 1000, depth: d.depth || 0 }; const r = (d.js ? null : FHKW.go(pos, o)) || S.go(pos, o); result = { uci: pos.uci(r.move), san: pos.san(r.move), score: r.score, depth: r.depth, nodes: r.nodes, line: MEExplain.sanLine(pos, r.pv.slice(0, 6)) }; }
    else if (d.cmd === 'legal') result = pos.legalMoves().map(m => ({ uci: pos.uci(m), san: pos.san(m) }));
    else if (d.cmd === 'mode') result = MERules.modeData(pos, S, { best: d.best, rules: d.rules, K: d.K, depth: d.depth, human: d.human });
    else if (d.cmd === 'newgame') { S.clear(); FHKW.clear(); result = true; }
    else if (d.cmd === 'core') result = FHKW.ok() ? 'wasm-net' : 'js';
    else if (d.cmd === 'think') result = FHKAnalyze.think(d, S); // chess-courses: fhk-analyze.js
    else if (d.cmd === 'coach') { coachReady(); result = FHKCoach.coach(d, S); }
    else if (d.cmd === 'explain') { coachReady(); result = FHKCoach.explain(d, S); }
    postMessage({ id: d.id, ok: true, result });
  } catch (err) { postMessage({ id: d.id, ok: false, error: String(err && err.message || err) }); }
};
