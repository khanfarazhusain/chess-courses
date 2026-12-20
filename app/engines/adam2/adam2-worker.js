self.window = self;          // chess.js expects a window
importScripts('../../practice/chess.js?v=1', '../adam/adam-core.js?v=2', '../adam/adam-motifs.js?v=2', 'book.js?v=1', 'adam2.js?v=4');
onmessage = e => {
  const d = e.data;
  try { postMessage({ id: d.id, ok: true, r: self.Adam2.think(d.fen, d.opts) }); }
  catch (err) { postMessage({ id: d.id, ok: false, error: String((err && err.message) || err) }); }
};
