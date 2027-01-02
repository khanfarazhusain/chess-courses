#!/usr/bin/env node
/* What a coach plays when an opening is chosen for it: every answer of the Opening Repertoire as one small table per opening.
 *   node follow.js [scan.json] [G29 O48 ...: only these]      writes app/learn/repertoire/follow/<ID>.json and index.json. Run it after build_all.py or tree_build.py.
 * <ID>.json: { t: title, side: 'w' | 'b', m: {hash of the position: move} } for the side of the repertoire, and o: the same for the other side.
 * m: the main line, its variations, the answers to every move of the other side, the deep tree and the lines after the answers; the first one that knows a position wins.
 * o: the course's line of the same opening (adam-book.js), without the moves that cost 0.8 pawn or more (scan.json: [["position|move", , centipawns lost], ...]).
 *    Without scan.json the old o is kept. An opening that is not in adam-book.js has no o.
 * The hash is OpeningLine.hash (play/opening-line.js). */
const fs = require('fs'), path = require('path'), app = path.join(__dirname, '../..'), rep = path.join(app, 'learn/repertoire'), out = path.join(rep, 'follow');
global.window = global;
require(path.join(app, 'practice/chess.js')); const Chess = window.Chess;
const { hash } = require(path.join(app, 'play/opening-line.js')), Book = require(path.join(app, 'engines/adam2/adam-book.js'));
const J = f => JSON.parse(fs.readFileSync(f, 'utf8')), file = id => path.join(rep, id + '.json');
const from = process.argv.slice(2).find(x => x.endsWith('.json')), scan = from ? new Map(J(from).map(x => [x[0], x[2]])) : null;
const only = process.argv.slice(2).filter(x => /^[OSG]\d\d$/.test(x)), list = path.join(out, 'index.json');
const bad = [], index = only.length ? J(list) : {}, evals = [];

function build(id) {
  const d = J(file(id)), side = d.side, m = {}, seen = new Map();
  const put = (c, san) => {                                  // plays san on c; an own move is kept when the position is new
    const own = c.turn() === side, h = own && hash(c.fen()), fen = own && c.fen().split(' ').slice(0, 3).join(' '), q = c.move(san);
    if (!q) { bad.push(`${id}: ${san} in ${c.fen()}`); return false; }
    if (!own) return true;
    if (seen.has(h) && seen.get(h) !== fen) throw new Error('two positions with one hash: ' + fen);
    if (!seen.has(h)) { seen.set(h, fen); m[h] = q.from + q.to + (q.promotion || ''); }
    return true;
  };
  const play = (list, from = []) => { const c = new Chess(); for (const s of from) if (!c.move(s)) { bad.push(`${id}: ${s}`); return; } for (const s of list) if (!put(c, s)) return; };
  const later = [], words = s => (Array.isArray(s) ? s : String(s || '').split(' ').filter(Boolean));
  const files = [d, ...d.vars.map(v => J(file(v[0])))];
  for (const f of files) play(f.line);                       // every line of the course first
  for (const f of files) for (const s of f.steps) for (const g of s.groups) for (const a of g.m) {
    const at = f.line.slice(0, s.ply).concat(words(a[0])); play([a[1]], at); later.push([at.concat(a[1]), words(a[6])]); evals.push([id, a[4], a[8]]);
  }
  const tree = path.join(rep, 'tree', id + '.json');
  if (fs.existsSync(tree)) {
    const t = J(tree), walk = (n, at) => { if (n.length === 3) return; const q = at.concat(n[0]); play([n[2]], q); const now = q.concat(n[2]); n[5].forEach(k => walk(k, now)); if (n[6] && n[6].length) later.push([now, n[6].map(x => x[0])]); };
    t.kids.forEach(k => walk(k, t.root)); t.more.forEach(([at, k]) => walk(k, at));
  }
  later.forEach(([at, l]) => play(l, at));
  let o = {}; const old = path.join(out, id + '.json');
  if (scan) for (const [f, u] of Object.entries((Book.reps[id] || { pos: {} }).pos)) { if (f.split(' ')[1] === side) continue; const lost = scan.get(f + '|' + u); if (typeof lost === 'number' && lost < 80) o[hash(f)] = u; }
  else if (fs.existsSync(old)) o = J(old).o;
  fs.writeFileSync(old, JSON.stringify({ t: d.t, side, m, o }));
  index[id] = [d.t, side];
  return [Object.keys(m).length, Object.keys(o).length];
}
fs.mkdirSync(out, { recursive: true });
let n = 0, k = 0; for (const [id] of J(file('index'))) { if (only.length && !only.includes(id)) continue; const [a, b] = build(id); n += a; k += b; }
fs.writeFileSync(list, JSON.stringify(Object.fromEntries(Object.entries(index).sort(([a], [b]) => (a < b ? -1 : 1)))));
console.log(Object.keys(index).length, 'openings;', n, 'positions for the side of the repertoire,', k, 'for the other side;', bad.length, 'moves that could not be played', bad.slice(0, 5));
if (process.env.EVALS) fs.writeFileSync(process.env.EVALS, JSON.stringify(evals));
