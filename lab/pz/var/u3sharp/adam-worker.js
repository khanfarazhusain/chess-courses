/* Adam 3.0 in its own Web Worker: the files of Adam 2.0, with the calculation replaced by adam-method.js.
 * Same messages as adam2/adam-worker.js. */
self.window = self;                                   // chess.js puts Chess on window
importScripts('../../practice/chess.js', '../adam2/adam-core.js', '../adam2/adam-rules.js', '../adam2/adam-book.js', '../adam2/adam-motifs.js',
  '../adam2/adam-search.js', 'adam-method-wasm.js', 'adam-method.js', '../adam2/adam-weights.js', '../adam2/adam-judgment.js', '../adam2/adam.js');
/* always the course method and no clock. The level says how many steps of the method are used (adam-method.js);
 * the course's rules are those of level 5 */
const fixed = o => { AdamSearch.step = Math.min(5, Math.max(1, (o && +o.level) || 5)); return Object.assign({}, o, { method: 'course', level: 5, clock: null, varied: false }); };
/* The deep look is shared out over up to four processors: helpers are copies of this worker that only get 'job'
 * messages. Where that is not possible everything is worked out here, with the same result. */
const LANES = Math.min(4, (self.navigator && self.navigator.hardwareConcurrency) || 1);
let helpers = null, broken = false, jobs = 0;
const waiting = {};
function run(i, d) {
  return new Promise((res, rej) => { const id = ++jobs; waiting[id] = { res, rej }; helpers[i].postMessage({ type: 'job', id, d }); });
}
function canShare() {
  if (broken || LANES < 2 || typeof Worker !== 'function') return false;
  if (helpers) return true;
  try {
    helpers = Array.from({ length: LANES }, () => {
      const w = new Worker('adam-worker.js');
      w.onmessage = e => { const p = waiting[e.data.id]; if (!p) return; delete waiting[e.data.id]; e.data.ok ? p.res(e.data.r) : p.rej(new Error(e.data.error)); };
      w.onerror = e => { if (e.preventDefault) e.preventDefault(); broken = true; Object.keys(waiting).forEach(k => { waiting[k].rej(new Error('helper stopped')); delete waiting[k]; }); };
      return w;
    });
    return true;
  } catch (e) { broken = true; return false; }
}
/* the move alone (opts.moveOnly): the deep look decides it, so the words about it are left for a second request.
 * null where the method decides otherwise (lower levels, a chosen opening) */
function moveAlone(d) {
  const o = d.type === 'think' && d.opts && d.opts.moveOnly ? fixed(d.opts) : null;
  if (!o || AdamSearch.step < 5 || o.opening || o.only) return null;
  const t = Date.now();
  if (!(AdamSearch.pre && AdamSearch.pre.fen === d.fen)) AdamSearch.pre = null;
  const best = AdamSearch.tiePick(d.fen, null, { history: [] });
  if (!best) return null;
  if (!AdamSearch.pre && AdamSearch.tied) AdamSearch.pre = { fen: d.fen, step: AdamSearch.step, top: AdamSearch.tied };   // for the second request
  return { bestmove: best, ms: Date.now() - t };
}
const answer = d => moveAlone(d) || (d.type === 'review' ? Adam.review(d.moves, fixed(d.opts))
  : d.type === 'explain' ? Adam.explainMove(d.fen, d.uci, fixed(d.opts))
  : d.type === 'value' ? (AdamSearch.step = 5, AdamSearch.analyse(d.fen).value)
  : Adam.think(d.fen, fixed(d.opts)));
async function think(d) {                              // a move to find: the deep look first, shared out, then the rest
  const o = fixed(d.opts), had = AdamSearch.pre;
  if (!(had && had.fen === d.fen)) AdamSearch.pre = null;          // already worked out while they were thinking
  if (AdamSearch.step >= 5 && !o.only && !AdamSearch.pre) try { await AdamSearch.deepAsync(d.fen, { history: [] }, run, LANES); } catch (x) { broken = true; AdamSearch.pre = null; }
  return answer(d);
}
/* while they think: work out the answer to the reply Adam expects. Any new request stops it. */
let pondering = Promise.resolve();
function ponder(d, r) {
  const line = r && r.candidates && r.candidates[0] && r.candidates[0].pv;
  if (AdamSearch.step < 5 || !line || line.length < 2 || line[0].slice(0, 4) !== String(r.bestmove).slice(0, 4)) return;
  const c = new Chess(d.fen), play = u => c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
  if (!play(line[0]) || !play(line[1]) || c.game_over()) return;
  pondering = AdamSearch.deepAsync(c.fen(), { history: [] }, run, LANES).catch(() => { AdamSearch.pre = null; });
}
const reply = (id, work) => work.then(r => self.postMessage({ id, ok: true, r }), err => self.postMessage({ id, ok: false, error: String((err && err.message) || err) }));
let queue = Promise.resolve();                         // one request at a time (the level is shared)
self.onmessage = e => {
  const d = e.data;
  const now = f => { try { self.postMessage({ id: d.id, ok: true, r: f() }); } catch (err) { self.postMessage({ id: d.id, ok: false, error: String((err && err.message) || err) }); } };
  if (d.type === 'job') return now(() => AdamSearch.job(d.d));
  if (d.type !== 'think' || !canShare()) { if (jobs === 0) return now(() => answer(d)); return void (queue = queue.then(() => reply(d.id, Promise.resolve().then(() => answer(d))))); }
  AdamSearch.stop = true;
  queue = queue.then(() => pondering).then(() => { AdamSearch.stop = false; return reply(d.id, think(d).then(r => { setTimeout(() => { if (!AdamSearch.stop) ponder(d, r); }, 0); return r; })); });
};
