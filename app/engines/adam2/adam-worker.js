/* Adam runs in its own Web Worker so the board never freezes while it thinks.
 * Messages: {id, type:'think', fen, opts} | {id, type:'explain', fen, uci, opts} | {id, type:'review', moves, opts} | {id, type:'value', fen, ms} */
self.window = self;                                   // chess.js puts Chess on window
importScripts('../../practice/chess.js', '../../burger/scan.js', 'adam-core.js', 'adam-rules.js', 'adam-book.js', 'adam-motifs.js', 'adam-search-wasm.js', 'adam-search.js', 'adam-weights.js', 'adam-judgment.js', 'adam.js');
/* Pondering (course mode): while the opponent thinks, look at the position after Adam's move, in short slices, so that
 * what it finds is already in memory when the next move is asked for. Any new message stops it. */
let pondering = 0;
function ponder(fen, uci) {
  const g = new Chess(fen);
  if (!g.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] }) || g.game_over()) return;
  const after = g.fen(), end = Date.now() + 10000;                        // at most 10 seconds a move (battery)
  const slice = () => { AdamSearch.analyse(after, { timeMs: 500, maxDepth: 64, minDepth: 1, gate: 1 }); if (Date.now() < end) pondering = setTimeout(slice, 0); };
  pondering = setTimeout(slice, 30);
}
self.onmessage = e => {
  const d = e.data;
  clearTimeout(pondering);
  try {
    const r = d.type === 'review' ? Adam.review(d.moves, d.opts || {})
      : d.type === 'explain' ? Adam.explainMove(d.fen, d.uci, d.opts || {})
      : d.type === 'replies' ? AdamSearch.analyse(d.fen, { timeMs: 2000, minDepth: 4, gate: 150, history: d.history || [] }).moves.slice(0, 3).map(m => m.uci)
      : d.type === 'value' ? AdamSearch.analyse(d.fen, { timeMs: d.ms || 250 }).value
      : Adam.think(d.fen, d.opts || {});
    self.postMessage({ id: d.id, ok: true, r });
    if (d.type === 'think' && d.opts && d.opts.method === 'course' && !d.opts.deep && r.bestmove) ponder(d.fen, r.bestmove);
  } catch (err) { self.postMessage({ id: d.id, ok: false, error: String((err && err.message) || err) }); }
};
