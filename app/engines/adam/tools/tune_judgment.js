// Fit the weights of Adam's judgement terms (adam-judgment.js) on the course's own worked examples.
//
//   node app/engines/adam/tools/tune_judgment.js [--workers 3] [--ms 400] [--fresh]
//
// 1. The training positions: every lesson example (app/course/U###.json) that the example check
//    (unified-course/data/example_check.json) verified with Stockfish. The answer is the lesson's own first move when
//    Stockfish agrees with it (it loses 0.6 pawn or less), and Stockfish's move when the lesson's move was corrected.
// 2. Adam calculates every position once (cached in tools/.judgment-cache.json): for each move it keeps, the
//    calculated value, the rules, and the measure of each judgement term.
// 3. The weights are fitted by coordinate search: each weight in turn tries 0 to 3x its start value, keeping the
//    value that solves the most positions of the training half (even-numbered lessons). The other half (odd
//    lessons) is only measured, so the report shows whether the fit carries over to positions it never saw.
// 4. adam-weights.js and tools/judgment-fit.json (the report) are written.
const path = require('path'), fs = require('fs'), { fork } = require('child_process');
const ROOT = path.join(__dirname, '../../../..');
const args = process.argv.slice(2), arg = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const CACHE = path.join(__dirname, '.judgment-cache.json');

if (process.env.ADAM_TUNE_CHILD) {                     // a worker: calculate the positions it is sent
  global.window = global; require(path.join(ROOT, 'app/practice/chess.js'));
  const Adam = require(path.join(__dirname, '../adam.js'));
  process.on('message', job => {
    if (!job) process.exit(0);
    let r = null;
    try { const t = Adam.think(job.fen, { level: 3, ms: job.ms, raw: true }); r = { raw: t.raw, pick: t.bestmove }; } catch (e) { r = { err: String(e) }; }
    process.send({ id: job.id, r });
  });
  return;
}

global.window = global; require(path.join(ROOT, 'app/practice/chess.js'));
const W = require(path.join(__dirname, '../adam-weights.js'));
const J = require(path.join(__dirname, '../adam-judgment.js'));

/* ---------- 1. the positions ---------- */
function coverage() {                                   // lesson -> status from COVERAGE.md
  const out = {};
  for (const l of fs.readFileSync(path.join(__dirname, '../COVERAGE.md'), 'utf8').split('\n')) {
    const m = l.match(/^\| (U\d{3}) \| [^|]+ \| \d+ \| (\w+) \|/); if (m) out[m[1]] = m[2];
  }
  return out;
}
function dataset() {
  const chk = new Map(JSON.parse(fs.readFileSync(path.join(ROOT, 'unified-course/data/example_check.json'), 'utf8')).map(e => [e.id, e]));
  const out = [];
  for (const f of fs.readdirSync(path.join(ROOT, 'app/course')).filter(f => /^U\d{3}\.json$/.test(f)).sort()) {
    const L = JSON.parse(fs.readFileSync(path.join(ROOT, 'app/course', f), 'utf8'));
    for (const e of L.ex || []) {
      const k = chk.get(e.id); if (!k || !k.eng || !k.main || !k.main.length || !e.fen) continue;
      let [place, side] = e.fen.split(' ');
      const at = (sq) => { const r = 8 - +sq[1], fl = sq.charCodeAt(0) - 97; let i = 0, col = 0; const row = place.split('/')[r]; for (const ch of row) { if (/\d/.test(ch)) { col += +ch; continue; } if (col === fl) return ch; col++; i++; } return null; };
      let cas = (at('e1') === 'K' && at('h1') === 'R' ? 'K' : '') + (at('e1') === 'K' && at('a1') === 'R' ? 'Q' : '') + (at('e8') === 'k' && at('h8') === 'r' ? 'k' : '') + (at('e8') === 'k' && at('a8') === 'r' ? 'q' : '');
      const fen = `${place} ${side || 'w'} ${cas || '-'} - 0 1`;
      let ch; try { ch = new Chess(fen); } catch (err) { continue; }
      if (!ch.moves().length) continue;
      const uci = san => { try { const c2 = new Chess(fen); const m = c2.move(san, { sloppy: true }); return m ? m.from + m.to + (m.promotion || '') : null; } catch (err) { return null; } };
      const course = uci(k.main[0]), best = uci(k.eng.best);
      if (!best && !course) continue;
      const answers = new Set([best].filter(Boolean));
      if (course && (k.eng.loss == null || k.eng.loss <= 60)) answers.add(course);
      out.push({ id: e.id, lesson: L.id || f.slice(0, 4), fen, answers: [...answers], course, best });
    }
  }
  return out;
}

/* ---------- 2. calculate every position once ---------- */
async function calculate(data, workers, ms) {
  const cache = !args.includes('--fresh') && fs.existsSync(CACHE) ? JSON.parse(fs.readFileSync(CACHE, 'utf8')) : {};
  const todo = data.filter(d => !cache[d.id] || cache[d.id].fen !== d.fen);
  console.error(`${data.length} positions, ${todo.length} to calculate with ${workers} workers at ${ms} ms`);
  let next = 0, done = 0;
  await Promise.all(Array.from({ length: workers }, () => new Promise(res => {
    const w = fork(__filename, [], { env: Object.assign({}, process.env, { ADAM_TUNE_CHILD: '1' }) });
    const send = () => { if (next >= todo.length) { w.send(null); res(); return; } const d = todo[next++]; w.send({ id: d.id, fen: d.fen, ms }); };
    w.on('message', m => { const d = data.find(x => x.id === m.id); cache[m.id] = Object.assign({ fen: d.fen }, m.r); if (++done % 100 === 0) { console.error(`  ${done}/${todo.length}`); fs.writeFileSync(CACHE, JSON.stringify(cache)); } send(); });
    send();
  })));
  fs.writeFileSync(CACHE, JSON.stringify(cache));
  return cache;
}

/* ---------- 3. the fit ---------- */
function pick(raw, w) {
  const kept = raw.filter(c => !c.out);
  const mate = kept.find(c => c.mate); if (mate) return mate.uci;
  let best = null, bv = -Infinity;
  for (const c of kept) { let v = c.base; for (const [id, f] of c.judg) v += (w[id] || 0) * f; if (v > bv) { bv = v; best = c.uci; } }
  return best;
}
function score(set, cache, w) { let n = 0; for (const d of set) { const r = cache[d.id]; if (r && r.raw && d.answers.includes(pick(r.raw, w))) n++; } return n; }

(async () => {
  const cov = coverage();
  const data = dataset();
  const cache = await calculate(data, +arg('--workers', 3), +arg('--ms', 400));
  const usable = data.filter(d => cache[d.id] && cache[d.id].raw);
  const lessonNo = d => +d.lesson.slice(1);
  const train = usable.filter(d => lessonNo(d) % 2 === 0), test = usable.filter(d => lessonNo(d) % 2 === 1);
  // the lessons of the judgement rules (status "judged" in COVERAGE.md: the drill banks, the sacrifices, the model endings)
  const judgedLessons = new Set(Object.keys(cov).filter(k => cov[k] === 'judged'));
  const partialLessons = new Set(Object.keys(cov).filter(k => cov[k] === 'partial' || cov[k] === 'calc'));
  const zero = Object.fromEntries(Object.keys(W.weights).map(k => [k, 0]));
  const start = Object.assign({}, W.weights);
  const w = Object.assign({}, start);
  let cur = score(train, cache, w);
  for (let pass = 0; pass < 3; pass++) {
    let changed = false;
    for (const id of Object.keys(w)) {
      const base = Math.max(10, start[id]);
      let bestV = w[id], bestS = cur;
      for (const mult of [0, 0.25, 0.5, 0.75, 1, 1.5, 2, 2.5, 3]) {
        const v = Math.round(base * mult); if (v === w[id]) continue;
        const s = score(train, cache, Object.assign({}, w, { [id]: v }));
        if (s > bestS || (s === bestS && Math.abs(v - start[id]) < Math.abs(bestV - start[id]))) { bestS = s; bestV = v; }
      }
      if (bestV !== w[id]) { w[id] = bestV; cur = bestS; changed = true; }
    }
    if (!changed) break;
  }
  const rate = (set, ww) => ({ solved: score(set, cache, ww), of: set.length, pct: Math.round(1000 * score(set, cache, ww) / Math.max(1, set.length)) / 10 });
  const groups = { all: usable, train, test, judgedLessons: usable.filter(d => judgedLessons.has(d.lesson)), partialLessons: usable.filter(d => partialLessons.has(d.lesson)) };
  const report = { date: new Date().toISOString().slice(0, 10), positions: usable.length, ms: +arg('--ms', 400), weights: { start, fitted: w }, groups: {} };
  for (const [k, set] of Object.entries(groups)) report.groups[k] = { withoutJudgement: rate(set, zero), startWeights: rate(set, start), fitted: rate(set, w) };
  const perTerm = {};
  for (const t of J.TERMS) { let fired = 0; for (const d of usable) if (cache[d.id].raw.some(c => !c.out && c.judg.some(q => q[0] === t.id))) fired++; perTerm[t.id] = { title: t.title, lessons: t.lessons, firesIn: fired, weight: w[t.id] }; }
  report.terms = perTerm;
  // the lessons of the judgement rules, one by one
  report.byLesson = {};
  for (const L of [...judgedLessons].sort()) { const set = usable.filter(d => d.lesson === L); if (set.length) report.byLesson[L] = { without: rate(set, zero).solved, fitted: rate(set, w).solved, of: set.length }; }
  fs.writeFileSync(path.join(__dirname, 'judgment-fit.json'), JSON.stringify(report, null, 1));
  const file = `/* Adam: the weights of the judgement terms (adam-judgment.js), in centipawns per unit of the term's measure.
 * Written by tools/tune_judgment.js from the course's worked examples (${usable.length} positions, report in tools/judgment-fit.json);
 * edit by hand only to experiment. */
(function (root) {
  'use strict';
  const AdamWeights = {
    fitted: ${JSON.stringify({ date: report.date, positions: usable.length, solvedBefore: report.groups.all.withoutJudgement.pct, solvedAfter: report.groups.all.fitted.pct, heldOut: report.groups.test.fitted.pct })},
    weights: ${JSON.stringify(w).replace(/,/g, ', ').replace(/:/g, ': ')},
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = AdamWeights; else root.AdamWeights = AdamWeights;
})(typeof self !== 'undefined' ? self : this);
`;
  fs.writeFileSync(path.join(__dirname, '../adam-weights.js'), file);
  console.log(JSON.stringify(report.groups, null, 1));
  console.log(JSON.stringify(w));
})();
