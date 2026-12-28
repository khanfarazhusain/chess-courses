/* Adds up the files of verify.js and writes app/engines/fhk/fhk-verified.js:  node verify_merge.js <folder with v-*.json>
 * An idea is a rule when at least 100 moves showed it and Stockfish called 90% or more of them good, in each half of the files
 * by itself (so a lucky half is not enough). Everything else is a pattern. */
const fs = require('fs'), path = require('path');
const files = fs.readdirSync(process.argv[2], { recursive: true }).filter(f => /v-\d+\.json$/.test(f)).sort((a, b) => a.match(/v-(\d+)/)[1] - b.match(/v-(\d+)/)[1]);
const sum = { positions: 0, all: {}, ideas: {}, pairs: {}, line: {}, coach: { threat: {}, noThreat: {}, labels: {} } }, half = [{}, {}];
const add = (o, x) => { for (const k of ['n', 'good', 'best', 'ok']) if (x[k] != null) o[k] = (o[k] || 0) + x[k]; };
files.forEach((f, i) => {
  const r = JSON.parse(fs.readFileSync(path.join(process.argv[2], f))); sum.positions += r.positions; add(sum.all, r.all); add(sum.coach, r.coach); add(sum.coach.threat, r.coach.threat); add(sum.coach.noThreat, r.coach.noThreat);
  for (const k in r.coach.labels) add(sum.coach.labels[k] = sum.coach.labels[k] || {}, r.coach.labels[k]);
  for (const k in r.line || {}) add(sum.line[k] = sum.line[k] || {}, r.line[k]);
  for (const s of ['ideas', 'pairs']) for (const k in r[s]) { add(sum[s][k] = sum[s][k] || {}, r[s][k]); add(half[i % 2][k] = half[i % 2][k] || {}, r[s][k]); }
});
const p = x => (x && x.n ? 100 * x.good / x.n : 0), rule = (k, x) => x.n >= 100 && p(half[0][k]) >= 90 && p(half[1][k]) >= 90;
const out = {}; for (const k of Object.keys(sum.ideas).sort()) { const x = sum.ideas[k]; if (x.n >= 30) out[k] = { n: x.n, pct: Math.floor(p(x)), best: Math.round(100 * x.best / x.n), ...(rule(k, x) ? { rule: true } : {}) }; }
// two ideas in one move: only three pairs that a student can check at the board, and only with 300 moves or more (many pairs were counted, so luck needs a higher bar)
const pairs = {}; for (const k of ['R:big-win + R:only-safe', 'R:big-win + X1', 'R:only-safe + X1']) { const x = sum.pairs[k]; if (x && x.n >= 300 && rule(k, x)) pairs[k] = { n: x.n, pct: Math.floor(p(x)), best: Math.round(100 * x.best / x.n), rule: true }; }
const about = { positions: sum.positions, moves: sum.all.n, anyMove: Math.round(p(sum.all)), engine: 'Stockfish 19 lite, depth 12', good: 'at most half a pawn worse than the best move' };
fs.writeFileSync(path.join(__dirname, '../../../engines/fhk/fhk-verified.js'), `/* How often Stockfish agreed with each idea. Written by app/tools/engines/fhk/verify_merge.js; do not edit by hand.\n * pct = moves with the idea (after which he can take nothing and has no mate in one) that were good; best = that were Stockfish's first choice; rule = 90% or more in both halves of the test */\n(function (root) { const V = ${JSON.stringify({ about, pairs, ideas: out }).replace(/("[^"]+":\{"n")/g, '\n$1')};\n if (typeof module !== 'undefined' && module.exports) module.exports = V; else root.FHKVerified = V; })(typeof self !== 'undefined' ? self : this);\n`);
const line = ([k, x]) => `${k}  n ${x.n}  good ${p(x).toFixed(1)}%  best ${(100 * x.best / x.n).toFixed(1)}%${rule(k, x) ? '  RULE' : ''}`;
console.log(files.length, 'files', JSON.stringify(about)); console.log(Object.entries(sum.ideas).filter(e => e[1].n >= 30).sort((a, b) => p(b[1]) - p(a[1])).map(line).join('\n'));
console.log('\nPAIRS\n' + Object.entries(sum.pairs).filter(([k, x]) => rule(k, x) && !k.split(' + ').some(i => rule(i, sum.ideas[i]))).sort((a, b) => b[1].n - a[1].n).slice(0, 40).map(line).join('\n')); console.log('\nFHK PLAYS\n' + Object.entries(sum.line).filter(([k, x]) => x.n >= 20).sort((a, b) => p(b[1]) - p(a[1])).map(([k, x]) => `${k}  n ${x.n}  good ${p(x).toFixed(1)}%`).join('\n')); console.log('\nCOACH', JSON.stringify(sum.coach));
