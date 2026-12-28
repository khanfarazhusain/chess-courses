/* Builds learn/adam/*.json for the course "Learn like Adam". Run: node tools/build_adam_course.js
   Input (tools/adam_course/):
     rules.js        the 100 rules in plain words, in 20 lessons
     boards.json     for each rule real boards: { rule: [{ f, k, u, s, a, w, b, bs, x, n, m }] }, each one checked with Stockfish
     positions.json  positions of grandmaster games with Adam's own answer (AdamGen.pack), used by the other lessons
     quiet.json      quiet moves that win, sorted by what they do, and boards where force wins; checked with Stockfish
     lessons.js      which positions a lesson needs; games.json: the ten model games
     spots.json      where in the 31,000 grandmaster games (study/data/moves) a move did a job: (file * 1000 + game) * 200 + move; learn/adam-live.js makes new boards from them
     more.json       boards for Adam's tools (learn/adam-more.js, learn/adam-deep.js, learn/adam-plans.js, learn/adam-extra.js, learn/adam-round.js, learn/adam-games.js); open, noah, plans, zug, zugno and the new endings were checked with Stockfish
   Output: course.json (lessons + positions), rules.json, games.json, quiet.json, more.json. When Adam's rules or questions change, build the positions again. */
const fs = require('fs'), path = require('path');
global.window = global; require('../practice/chess.js'); global.AdamCore = require('../engines/adam2/adam-core.js');
const G = require('../learn/adam-gen.js'), { LESSONS, HAND } = require('./adam_course/rules.js'), PLAN = require('./adam_course/lessons.js'), MAP = require('../engines/adam2/adam-lessons.js').MAP, RULES = require('../engines/adam2/adam-rules.js').ALL;
const read = f => JSON.parse(fs.readFileSync(path.join(__dirname, 'adam_course', f))), OUT = path.join(__dirname, '..', 'learn', 'adam');
const write = (f, d) => { fs.mkdirSync(OUT, { recursive: true }); fs.writeFileSync(path.join(OUT, f), JSON.stringify(d)); console.log(f, Math.round(fs.statSync(path.join(OUT, f)).size / 1024) + ' KB'); };
const legal = (f, u) => new Chess(f).move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' });

/* rules */
const boards = read('boards.json'), r = {};
for (const [, , l] of LESSONS) for (const [id, t, w, h] of l) {
  const rule = RULES.find(x => x.id === id), ids = [];
  rule.lessons.forEach(c => { const m = MAP[c] || (/^[MBT]\d+$/.test(c) && [c, null]); if (m && !ids.some(x => x[0] === m[0])) ids.push([m[0], m[1] || (Object.values(MAP).find(x => x[0] === m[0]) || [0, 'Lesson ' + m[0]])[1]]); });
  const hand = HAND[id] ? [{ f: HAND[id][0], k: 'good', u: HAND[id][1], s: legal(HAND[id][0], HAND[id][1]).san, n: HAND[id][2], x: [HAND[id][3], legal(HAND[id][0], HAND[id][3]).san], a: [HAND[id][1]] }] : [];
  const ex = hand.concat(boards[id] || []).filter((e, i, a) => a.findIndex(y => y.f === e.f) === i);
  for (const e of ex) { const m = legal(e.f, e.u); if (!m || m.san !== e.s) throw new Error(`${id}: ${e.s} is not legal in ${e.f}`); if (e.b && !legal(e.f, e.b)) throw new Error(`${id}: ${e.b} ${e.f}`); }
  if (ex.length < 10) console.log(`${id}: only ${ex.length} boards`);
  r[id] = { t, w, h, l: ids, ex };
}
write('rules.json', { lessons: LESSONS.map(([t, phase, l], i) => ({ id: 'r' + (i + 1), t, phase, r: l.map(x => x[0]) })), r });

/* the other lessons: every position is used once, except in the first whole move */
const all = read('positions.json'), used = new Set(), lists = new Set(), packs = [], lessons = [];
for (const L of PLAN.slice().sort((a, b) => (a.rank || 0) - (b.rank || 0))) {
  const items = [], mine = L.kind === 'list' ? lists : used;      // the lessons about the list may show a board of another lesson again
  if (L.fit) for (const [i, p] of all.entries()) { if (items.length >= L.want) break; if (mine.has(i) || !L.fit(p, G)) continue; if (L.each && items.filter(j => packs[j].centre === p.centre).length >= L.each) continue; mine.add(i); items.push(packs.push(p) - 1); }
  if (L.fit && items.length < L.want) console.log(`${L.id} ${L.t}: ${items.length} of ${L.want}`);
  const { fit, want, rank, each, ...rest } = L; if (!fit) rest.want = want; lessons.push(Object.assign(rest, { items }));
}
write('course.json', { lessons: PLAN.map(p => lessons.find(l => l.id === p.id)), packs });
write('games.json', read('games.json'));

/* quiet moves: only legal moves, and every question must have its answer */
const quiet = read('quiet.json');
for (const k in quiet) for (const e of quiet[k]) { const m = legal(e.f, e.u); if (!m || m.san !== e.s || (k !== 'force' && !G.isQuiet(m))) throw new Error(`quiet ${k}: ${e.s} ${e.f}`); }
write('quiet.json', quiet);

/* Adam's tools: boards of the seven structures, attacks from grandmaster games, endings to play out (made with Stockfish) */
const more = read('more.json');
for (const k in more.structures) for (const f of more.structures[k]) if (!new Chess(f).moves().length) throw new Error(`structure ${k}: ${f}`);
for (const a of more.attacks) for (const [f, u, also] of a.l) for (const x of [u, ...also]) if (!legal(f, x)) throw new Error(`attack ${a.g[0]}: ${x} ${f}`);
for (const k of ['won', 'shield', 'save']) for (const [f, u, , ok, bad] of more[k]) for (const x of [u, ...ok, ...bad.map(b => b[0])]) if (!legal(f, x)) throw new Error(`${k}: ${x} ${f}`);
for (const [f, u] of more.nosac) if (!legal(f, u)) throw new Error(`nosac: ${u} ${f}`);
for (const k in more.ends) for (const f of more.ends[k]) if (!new Chess(f).moves().length) throw new Error(`ending ${k}: ${f}`);
for (const [f, u, , good, bad] of more.open) for (const x of [u, ...good, ...bad.map(b => b[0])]) if (!legal(f, x)) throw new Error(`open: ${x} ${f}`);
for (const [f, u, line] of more.noah) { const g = new Chess(f); if (line[0] !== u) throw new Error(`noah: ${f}`); for (const x of line) if (!g.move({ from: x.slice(0, 2), to: x.slice(2, 4), promotion: x[4] || 'q' })) throw new Error(`noah: ${x} ${f}`); }
for (const [f, u, good, his] of more.zug) { for (const x of good) if (!legal(f, x)) throw new Error(`zug: ${x} ${f}`); const g = new Chess(f); g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: 'q' }); for (const [x] of his) if (!legal(g.fen(), x)) throw new Error(`zug: ${x} ${f}`); }
for (const [f, , plan] of more.boards) for (const [, san] of plan) if (san && !new Chess(f).move(san)) throw new Error(`plan ${san}: ${f}`);
const X = require('../learn/adam-games.js');
for (const job in X.plans.JOBS) for (const [f, kind, u, good, also, bad] of more.plans[job] || []) {      // the plans: the move must really do its job, and nothing is listed twice
  if (!good.includes(u) || !X.plans.jobs(f, job).some(q => q.kind === kind && q.m.from + q.m.to === u.slice(0, 4))) throw new Error(`plan ${job}.${kind}: ${u} ${f}`); const all = [...good, ...also, ...bad.map(b => b[0])];
  if (new Set(all).size !== all.length) throw new Error(`plan ${job}: a move twice, ${f}`); for (const x of all) if (!legal(f, x)) throw new Error(`plan ${job}: ${x} ${f}`);
}
for (const [f, w, u, good, bad] of more.plans.stop) for (const x of [...(u ? [u] : []), ...good, ...bad.map(b => b[0])]) if (!legal(f, x) || !legal(f.replace(/ ([wb]) (\S+) \S+ /, (_, c, k) => ` ${c === 'w' ? 'b' : 'w'} ${k} - `), w)) throw new Error(`stop: ${x} ${f}`);
const at = (f, u) => { const g = new Chess(f); g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' }); return g.fen(); };
for (const [f, sq, u, good, bad] of more.plans.back) { for (const x of [u, ...good, ...bad.map(b => b[0])]) if (!legal(f, x) || x.slice(2, 4) !== sq) throw new Error(`take back: ${x} ${f}`); for (const [x, y] of bad) if (!legal(at(f, x), y)) throw new Error(`take back: ${x} ${y} ${f}`); }
for (const [f, sq, , , , last] of more.plans.twop) if (new Chess(f).moves({ verbose: true }).filter(m => m.to === sq && m.piece === 'p').length !== 2 || last.slice(2, 4) !== sq) throw new Error(`two pawns: ${f}`);
for (const [f, sq, u, his, back] of more.plans.mid) if (!legal(f, u) || !legal(at(f, u), his) || !legal(f, back) || back.slice(2, 4) !== sq || u.slice(2, 4) === sq) throw new Error(`in between: ${u} ${f}`);
for (const [f, u, , better] of more.plans.qt) if (!legal(f, u) || !legal(f, better)) throw new Error(`queen trade: ${u} ${f}`);
for (const [f, u, good, bad] of more.plans.shoulder) for (const x of [u, ...good, ...bad.map(b => b[0])]) if (!legal(f, x)) throw new Error(`shoulder: ${x} ${f}`);
for (const [f, kind, u, rest] of more.plans.who) { const l = X.plans.jobs(f, 'wake'); for (const [k, x] of [[kind, u], ...rest]) if (!l.some(q => q.kind === k && q.m.from + q.m.to === x.slice(0, 4))) throw new Error(`who: ${k} ${x} ${f}`); }
for (const k in more.plans.look) for (const f of more.plans.look[k]) if (!new Chess(f).moves().length) throw new Error(`look ${k}: ${f}`);
for (const k of ['keep', 'go']) for (const [f, u] of more.plans[k]) if (!legal(f, u)) throw new Error(`${k}: ${u} ${f}`);
for (const [f, u, , better, his] of more.plans.giveno) if (!legal(f, u) || !legal(f, better) || !legal(at(f, u), his)) throw new Error(`no gift: ${u} ${f}`);
for (const [f, , , u, good, bad] of more.plans.single) { for (const x of [u, ...good]) if (!legal(f, x)) throw new Error(`one pawn: ${x} ${f}`); for (const [x, y] of bad) if (good.includes(x) || !legal(f, x) || !legal(at(f, x), y)) throw new Error(`one pawn: ${x} ${y} ${f}`); }
for (const k in more.plans.rare) for (const [id, f, line] of more.plans.rare[k]) { let x = f; for (const u of line.split(' ')) { if (!legal(x, u)) throw new Error(`${k} ${id}: ${u}`); x = at(x, u); } }
{ const l = X.DRILLS.map(d => d.id), two = l.filter((id, i) => l.indexOf(id) !== i); if (two.length) throw new Error(`two drills with one id: ${two}`); }
for (const [f, u, , l] of more.plans.only) for (const x of [u, ...l]) if (!legal(f, x)) throw new Error(`only: ${x} ${f}`);
for (const [f, , , u, good, bad] of more.plans.heavy) { for (const x of [u, ...good]) if (!legal(f, x)) throw new Error(`heavy: ${x} ${f}`); for (const [x, y] of bad) if (good.includes(x) || !legal(at(f, x), y)) throw new Error(`heavy: ${x} ${y} ${f}`); }
for (const e of X.ENDS) if (!e.open && !(more.ends[e.board || e.id] || []).length) throw new Error(`no board to play out: ${e.id}`);
/* the lists of adam-extra.js */
for (const k in more.plans.best) for (const [f, , u, good, bad] of more.plans.best[k]) { if (!good.includes(u) || bad.length < 2) throw new Error(`best ${k}: ${f}`); for (const x of good) if (!legal(f, x)) throw new Error(`best ${k}: ${x} ${f}`); for (const [x, y] of bad) if (good.includes(x) || !legal(f, x) || !legal(at(f, x), y)) throw new Error(`best ${k}: ${x} ${y} ${f}`); }
for (const k in more.plans.ask) for (const [f, u, yes, v] of more.plans.ask[k]) if (!legal(f, u) || (v && !legal(k === 'shift' && !yes ? f : at(f, u), v))) throw new Error(`ask ${k}: ${u} ${v} ${f}`);
for (const [f, u, line, good] of more.plans.tri) { const g = new Chess(f); if (line[0] !== u || !good.includes(u)) throw new Error(`triangle: ${f}`); for (const x of line.slice(0, 5)) if (!g.move({ from: x.slice(0, 2), to: x.slice(2, 4), promotion: 'q' })) throw new Error(`triangle: ${x} ${f}`); if (g.fen().split(' ')[0] !== f.split(' ')[0]) throw new Error(`triangle does not come back: ${f}`); }
for (const [f, , v, u, good, bad] of more.plans.dash) for (const x of [u, ...good, ...bad.map(b => b[0])]) if (v < 0 || !legal(f, x)) throw new Error(`race: ${x} ${f}`);
for (const k of ['rep', 'greater']) for (const [f, u, , v] of more.plans[k]) if (!legal(f, u) || (k === 'rep' && !legal(f, v))) throw new Error(`${k}: ${u} ${f}`);
for (const [f, u, b, a] of more.plans.greater) if (!legal(f, b) || (a && !legal(at(f, b), a))) throw new Error(`better: ${b} ${u} ${f}`);
for (const [f, v, u] of more.plans.deal) if (!legal(f, u) || Math.abs(v) < 110) throw new Error(`draw offer: ${f}`);
for (const [f, w, u] of more.plans.minor) if (!legal(f, u) || !'bn'.includes(w)) throw new Error(`bishop or knight: ${f}`);
/* the lists of adam-round.js */
for (const [f, v, u] of more.plans.judge) if (!legal(f, u) || !(Math.abs(v) <= 30 || Math.abs(v) >= 130)) throw new Error(`who is better: ${f}`);
for (const [f, , v, u, good, bad] of more.plans.pairs) { if (!good.includes(u) || (v >= 0 && bad.length < 2)) throw new Error(`rook and two pawns: ${f}`); for (const x of good) if (!legal(f, x)) throw new Error(`rook and two pawns: ${x} ${f}`); for (const [x, y] of bad) if (good.includes(x) || !legal(at(f, x), y)) throw new Error(`rook and two pawns: ${x} ${y} ${f}`); }
for (const [f, u, good, bad] of more.plans.reti) if (!good.includes(u) || bad.length < 3 || good.some(x => !legal(f, x)) || bad.some(([x, y]) => good.includes(x) || !legal(at(f, x), y))) throw new Error(`king with two goals: ${f}`);
for (const [f, u, c, a, rest] of more.plans.bait) if (!legal(f, u) || !legal(at(f, u), c) || !legal(at(at(f, u), c), a) || rest.length !== 2 || rest.some(x => x === u || !legal(f, x))) throw new Error(`trap: ${f}`);
for (const [f, mine, his, u, v] of more.plans.both) { const p = f.split(' '); p[1] = p[1] === 'w' ? 'b' : 'w'; if (his < mine || !legal(f, u) || !legal(p.join(' '), v)) throw new Error(`zugzwang for both: ${f}`); }
for (const [f, v, u, good, bad] of more.plans.rook) if (![0, 1].includes(v) || !good.includes(u) || good.some(x => !legal(f, x)) || bad.some(([x, y]) => good.includes(x) || !legal(at(f, x), y))) throw new Error(`rook and pawn against rook: ${f}`);
for (const [f, v, u, good, bad] of more.plans.rbr) if (![0, 1].includes(v) || !good.includes(u) || good.some(x => !legal(f, x)) || bad.some(([x, y]) => good.includes(x) || !legal(at(f, x), y))) throw new Error(`rook and bishop against rook: ${f}`);
for (const [f, k, u] of more.plans.under) { const q = new Chess(at(f, u + 'q')), r = new Chess(at(f, u + 'r')); if (!'qr'.includes(k) || (k === 'q') === q.in_stalemate() && !f.includes('r') || r.in_stalemate()) throw new Error(`queen or rook: ${f}`); }
for (const [f, u, good, bad] of more.plans.prun) if (good.length !== 1 || good[0] !== u || !legal(f, u) || !bad.length || bad.some(([x, y]) => good.includes(x) || !legal(at(f, x), y))) throw new Error(`pawn against rook: ${f}`);
for (const [f, k, u, good, bad] of more.plans.touch) { if (!['take', 'push', 'keep'].includes(k) || !good.includes(u) || !bad.length || good.some(x => !legal(f, x)) || bad.some(([x, y]) => good.includes(x) || !legal(at(f, x), y))) throw new Error(`pawns that touch: ${f}`); }
for (const [f, , v, u, good, bad] of more.plans.fort) { if (!good.includes(u) || (!good.length)) throw new Error(`bishop and edge pawn: ${f}`); for (const x of good) if (!legal(f, x)) throw new Error(`bishop and edge pawn: ${x} ${f}`); for (const [x, y] of bad) if (good.includes(x) || !legal(at(f, x), y)) throw new Error(`bishop and edge pawn: ${x} ${y} ${f}`); }
for (const k of ['rookend', 'pawnend', 'queenend', 'bishend', 'knightend']) for (const [f] of more.plans.best[k]) if (!X.pure(require('../engines/adam2/adam-core.js').fromChess(new Chess(f)), k)) throw new Error(`${k}: ${f}`);
for (const [f, kind, v, u, good, bad] of more.plans.verdict) { if (!['qp', 'bp', 'pp'].includes(kind) || !good.includes(u)) throw new Error(`win or draw: ${f}`); for (const x of good) if (!legal(f, x)) throw new Error(`win or draw: ${x} ${f}`); for (const [x, y] of bad) if (good.includes(x) || !legal(at(f, x), y)) throw new Error(`win or draw: ${x} ${y} ${f}`); }
/* the big packs of Lichess puzzles, one for each skill: learn/adam/puz/<skill>-<number>.json */
const PUZ = path.join(OUT, 'puz'), pz = {}; for (const f of fs.readdirSync(PUZ)) { const m = f.match(/^(.+)-(\d+)\.json$/); if (!X.DRILLS.some(d => d.id === m[1] && d.src === 'puz')) throw new Error(`pack without a skill: ${f}`); pz[m[1]] = Math.max(pz[m[1]] || 0, +m[2] + 1); for (const [id, fen, line] of JSON.parse(fs.readFileSync(path.join(PUZ, f)))) if (!legal(fen, line.split(' ')[0])) throw new Error(`puzzle ${id}`); }
for (const k in pz) for (let i = 0; i < pz[k]; i++) if (!fs.existsSync(path.join(PUZ, `${k}-${i}.json`))) throw new Error(`pack ${k}-${i} is missing`);
for (const d of X.DRILLS) if (d.src === 'puz' && !pz[d.id]) throw new Error(`no puzzles for ${d.id}`);
more.packs = pz;
const JOB = Object.entries(X.plans.JOBS).flatMap(([j, v]) => Object.keys(v.kinds).map(k => `${j}.${k}`)), spots = read('spots.json'); for (const k in spots) if (!JOB.includes(k) && !['ask.gift', 'best.queenodd', 'best.three', 'minor', 'rep', 'best.rookend', 'best.pawnend', 'best.queenend', 'best.bishend', 'best.knightend'].includes(k)) throw new Error(`spots: ${k}`); write('spots.json', spots);
write('more.json', more);
