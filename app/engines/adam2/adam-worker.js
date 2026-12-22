/* Adam runs in its own Web Worker so the board never freezes while it thinks.
 * Messages: {id, type:'think', fen, opts} | {id, type:'explain', fen, uci, opts} | {id, type:'review', moves, opts} */
self.window = self;                                   // chess.js puts Chess on window
importScripts('../../practice/chess.js', 'adam-core.js', 'adam-rules.js', 'adam-book.js', 'adam-motifs.js', 'adam-search-wasm.js', 'adam-search.js', 'adam-weights.js', 'adam-judgment.js', 'adam.js');
self.onmessage = e => {
  const d = e.data;
  try {
    const r = d.type === 'review' ? Adam.review(d.moves, d.opts || {})
      : d.type === 'explain' ? Adam.explainMove(d.fen, d.uci, d.opts || {})
      : Adam.think(d.fen, d.opts || {});
    self.postMessage({ id: d.id, ok: true, r });
  } catch (err) { self.postMessage({ id: d.id, ok: false, error: String((err && err.message) || err) }); }
};
