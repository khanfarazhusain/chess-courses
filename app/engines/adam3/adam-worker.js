/* Adam 3.0 in its own Web Worker: the files of Adam 2.0, with the calculation replaced by adam-method.js.
 * Same messages as adam2/adam-worker.js. */
self.window = self;                                   // chess.js puts Chess on window
importScripts('../../practice/chess.js', '../adam2/adam-core.js', '../adam2/adam-rules.js', '../adam2/adam-book.js', '../adam2/adam-motifs.js',
  '../adam2/adam-search.js', 'adam-method-wasm.js', 'adam-method.js', '../adam2/adam-weights.js', '../adam2/adam-judgment.js', '../adam2/adam.js');
/* always the course method and no clock. The level says how many steps of the method are used (adam-method.js);
 * the course's rules are those of level 5 */
const fixed = o => { AdamSearch.step = Math.min(5, Math.max(1, (o && +o.level) || 5)); return Object.assign({}, o, { method: 'course', level: 5, clock: null, varied: false }); };
self.onmessage = e => {
  const d = e.data;
  try {
    const r = d.type === 'review' ? Adam.review(d.moves, fixed(d.opts))
      : d.type === 'explain' ? Adam.explainMove(d.fen, d.uci, fixed(d.opts))
      : d.type === 'value' ? (AdamSearch.step = 5, AdamSearch.analyse(d.fen).value)
      : Adam.think(d.fen, fixed(d.opts));
    self.postMessage({ id: d.id, ok: true, r });
  } catch (err) { self.postMessage({ id: d.id, ok: false, error: String((err && err.message) || err) }); }
};
