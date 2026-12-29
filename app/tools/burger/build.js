#!/usr/bin/env node
/* Burger Technique: puzzles.tsv.gz + the Stockfish reports (engine.py, made by the workflow burger-check) -> app/burger/data.
     node app/tools/burger/build.js FOLDER_WITH_part-*.json
   <pattern>-<level>.json: [[id, rating, fen, "line", [patterns], [report of each half-move]]], easy first.
     A report is "move value reply next,...": a square is one character from "?" (a1) to "~" (h8), a promotion adds ! # $ % (queen, rook, bishop, knight).
     Values are tenths of a pawn for the solver, 1000 - n is mate in n. The solver's half-moves list every legal move, the others his four best answers.
   examples.json: the same rows, short and clear, for the lessons: { pattern: [rows] }.   index.json: { pattern: [puzzles per level] }.   positions.json: boards for the counting trainer. depth.json, games.json, dreams.json: see below.
   A puzzle whose move Stockfish does not confirm is left out. */
const fs = require('fs'), path = require('path'), zlib = require('zlib'), S = require('../../burger/scan.js');
const { PATTERNS, patternsOf, levelOf } = require('../../burger/patterns.js');
const dir = process.argv[2], out = path.join(__dirname, '../../burger/data');
const ck = {}; for (const f of fs.readdirSync(dir).filter(x => /^part-\d+\.json$/.test(x))) for (const x of JSON.parse(fs.readFileSync(path.join(dir, f)))) ck[x.id] = x;
const mv = u => (u ? [u.slice(0, 2), u.slice(2, 4)].map(q => String.fromCharCode(63 + S.ix(q))).join('') + (u[4] ? '!#$%'['qrbn'.indexOf(u[4])] : '') : '');
const pack = (L, n) => L.map(([u, v, r]) => mv(u) + v + (r || '').split(' ').slice(0, n).map(mv).join('')).join(',');
const rows = zlib.gunzipSync(fs.readFileSync(path.join(__dirname, 'puzzles.tsv.gz'))).toString().split('\n').map(l => l.split('\t'));
// the reports the app already has (engine.py does not check those puzzles again)
const had = {}; for (const f of fs.existsSync(out) ? fs.readdirSync(out) : []) if (/-[0-4]\.json$/.test(f)) for (const r of JSON.parse(fs.readFileSync(path.join(out, f)))) had[r[0]] = r;
const old = n => { const f = path.join(out, n + '.json'); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f)) : null; };
const oldDreams = old('dreams'), oldQuiet = old('quiet') || [];
let bad = 0; const P = [], total = {};
for (const [id, rating, th, fen, line] of rows) {
  const c = ck[id], h = had[id]; if (!c && !(h && h[2] === fen && h[3] === line)) throw new Error('no report for ' + id); if (c && !c.ok) { bad++; continue; }
  const geo = th.split(',').filter(t => t.startsWith('geo_')).map(t => t.slice(4)), themes = th.split(',').filter(t => t.startsWith('t_')).map(t => t.slice(2));
  const pats = patternsOf(th.split(',')); pats.forEach(p => { total[p] = (total[p] || 0) + 1; });
  P.push({ id, rating: +rating, fen, line, pats, pos: c ? c.pos.map((x, i) => pack(x, i ? 1 : 2)) : h[5], geo, themes });
}
// a puzzle goes to its rarest pattern, so that every pattern has enough of its own
const packs = {}, index = {};
for (const p of P) { p.main = p.pats.slice().sort((a, b) => total[a] - total[b])[0] || 'mixed'; const l = levelOf(p.rating); ((packs[p.main] = packs[p.main] || [[], [], [], [], []])[l]).push(p); }
const row = p => [p.id, p.rating, p.fen, p.line, p.pats.slice().sort((a, b) => (b === p.main) - (a === p.main)), p.pos];
// geo.json: the micro-geometry of the upgrade puzzles: { geometry: [five levels of [pattern pack, place in it]] }
const themes = {}; for (const [k, L] of Object.entries(packs)) L.forEach((x, l) => x.forEach((p, i) => p.themes.forEach(t => (themes[t] = themes[t] || [[], [], [], [], []])[l].push([k, i]))));
const geo = {}; for (const [k, L] of Object.entries(packs)) L.forEach((x, l) => x.forEach((p, i) => p.geo.forEach(g => (geo[g] = geo[g] || [[], [], [], [], []])[l].push([k, i]))));
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true }); let bytes = 0;
const write = (n, x) => { const t = JSON.stringify(x); bytes += t.length; fs.writeFileSync(path.join(out, n + '.json'), t); };
for (const [k, L] of Object.entries(packs)) { index[k] = L.map(x => x.length); L.forEach((x, i) => { if (x.length) write(`${k}-${i}`, x.map(row)); }); }
// lesson examples: easy, short, not too many pieces and not too few, and the pattern's own sign is on the board
const ex = {};
for (const q of PATTERNS) {
  const cheap = p => p.rating + Math.abs(p.fen.split(' ')[0].replace(/[\d/]/g, '').length - (q.f === 4 && q.id !== 'quiet' && q.id !== 'trapped' ? 9 : 19)) * 45 + Math.abs(p.line.split(' ').length - (q.len || 3)) * 150 + p.pats.length * 60;
  const L = P.filter(p => p.main === q.id).sort((a, b) => cheap(a) - cheap(b)).slice(0, 45).map(p => { const does = S.does(p.fen, p.line.split(' ')[0], p.line.split(' ')[1]).map(x => x.k), scan = S.scan(p.fen).his;
    const sign = (q.sign || []).some(k => does.includes(k) || scan.some(t => t.k === k)); return { p, s: cheap(p) + (sign ? 0 : 700) + (does.length ? 0 : 300) }; });
  ex[q.id] = L.sort((a, b) => a.s - b.s).slice(0, 14).map(x => row(x.p)); }
write('examples', ex); write('index', index); write('geo', geo); write('themes', themes);
// quiet.json: [[id, kind (mg/eg), lesson of the app, type, fen, Stockfish's move, [report]]]
const was = {}; for (const r of oldQuiet) was[r[0]] = r;
write('quiet', zlib.gunzipSync(fs.readFileSync(path.join(__dirname, 'quiet.tsv.gz'))).toString().split('\n').map(l => l.split('\t')).map(([id, kind, les, typ, fen]) => {
  const c = ck[id]; if (c) return [id, kind, les, typ, fen, c.best, c.pos.map(x => pack(x, 3))]; if (was[id] && was[id][4] === fen) return was[id]; throw new Error('no report for ' + id); }));
// boards for the depth trainer: long lines. Key moves of the last lessons (games.json, same report). Dream states (dreams.py, the parts <kind>.json in the folder "dreams" beside the reports)
write('depth', P.filter(p => p.line.split(' ').length >= 7).filter((p, i) => i % 2 === 0).map(p => [p.fen, p.line]));
write('games', Object.fromEntries(JSON.parse(fs.readFileSync(path.join(__dirname, 'games.json'))).map(g => [g.id, [g.id, 0, g.fen, g.line.join(' '), [], g.pos.map((x, i) => pack(x, i ? 1 : 2))]])));
const dd = path.join(dir, 'dreams'), sets = {}, cards = {};
if (!fs.existsSync(dd)) write('dreams', oldDreams); else {
for (const f of fs.readdirSync(dd).filter(x => x.endsWith('.json'))) { const j = JSON.parse(fs.readFileSync(path.join(dd, f))); if (f !== 'cards.json') { sets[f.slice(0, -5)] = j; continue; }
  for (const [id, fen, w, v, pv] of j) { const n = v.startsWith('#') ? (v[1] === '+' ? 1 : -1) : +v / 100, won = w === null ? (n > 2.5 || v.startsWith('#+') ? 1 : Math.abs(n) < 1 ? 0 : null) : w === 2 ? 1 : w === 0 ? 0 : null; if (won === null) throw new Error(`${id}: no clear verdict ${w} ${v}`); cards[id] = [fen, won, pv]; } }
write('dreams', { sets, cards }); }
write('positions', P.filter((p, i) => i % 6 === 0).map(p => p.fen.split(' ').slice(0, 2).join(' ')));
console.log(P.length, 'puzzles,', bad, 'left out,', (bytes / 1e6).toFixed(1), 'MB', JSON.stringify(index));
