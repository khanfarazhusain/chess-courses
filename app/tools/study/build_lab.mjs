// Game Lab: checks the text of a game (tools/study/labs/<id>.mjs) and writes study/labs/<id>.json for the app.
//   node tools/study/build_lab.mjs 18215 [seconds per position, 1.5]
// Every line must be legal. Stockfish (the app's own, engines/stockfish) gives each position of the game and the end of each line
// a number for White; a table at the end shows the words next to the numbers, to be read by a person.
import { spawn } from 'child_process'; import fs from 'fs'; import os from 'os'; import path from 'path'; import { fileURLToPath, pathToFileURL } from 'url';
const APP = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..'), id = process.argv[2], MS = 1000 * (process.argv[3] || 1.5), N = 4;
globalThis.window = globalThis; (0, eval)(fs.readFileSync(path.join(APP, 'practice/chess.js'), 'utf8')); const Chess = globalThis.Chess;
const lab = (await import(pathToFileURL(path.join(APP, 'tools/study/labs', id + '.mjs')))).default;
const meta = JSON.parse(fs.readFileSync(path.join(APP, 'study/data/meta.json'))), n = Math.floor(id / meta.chunk);
const sans = JSON.parse(fs.readFileSync(path.join(APP, `study/data/moves/${String(n).padStart(2, '0')}.json`)))[id - n * meta.chunk][3].split(' ');
const die = t => { console.error('STOP: ' + t); process.exit(1); }, num = i => `${(i >> 1) + 1}${i % 2 ? '...' : '.'}`;
if (lab.moves.length !== sans.length) die(`${lab.moves.length} texts for ${sans.length} moves`);
const pass = f => { const d = f.split(' '); d[1] = d[1] === 'w' ? 'b' : 'w'; d[3] = '-'; return d.join(' '); };
const c = new Chess(), fens = [c.fen()]; for (const s of sans) { if (!c.move(s)) die('move ' + s); fens.push(c.fen()); }
const jobs = new Map(), ask = f => { if (!jobs.has(f)) jobs.set(f, null); return f; };
const run = (fen, line, where) => { const x = new Chess(); if (!x.load(fen)) die(where + ': position'); const out = []; for (const s of line.split(' ')) { const m = x.move(s); if (!m || m.san !== s) die(`${where}: ${s} in "${line}" (${m ? m.san : 'not legal'}) at ${x.fen()}`); out.push(m.from + m.to + (m.promotion || '')); } return { u: out, end: ask(x.fen()) }; };
const SQ = /^[a-h][1-8]$/, KIND = ['hit', 'guard', 'line', 'move', 'his', 'own', 'ok'];
const marks = (o, w) => { for (const [q, k] of o.m || []) if (!SQ.test(q) || !KIND.includes(k)) die(w + ' square ' + q); for (const [a, b, k] of o.ar || []) if (!SQ.test(a) || !SQ.test(b) || !KIND.includes(k)) die(w + ' arrow ' + a + b); };
lab.chapters.forEach(x => marks(x, 'chapter ' + x.at));
fens.forEach(ask);
lab.moves.forEach((m, i) => {
  const w = num(i) + sans[i]; marks(m, w); if (!m.p) die(w + ': no purpose');
  if (m.c) { if (!m.c.some(x => x[0] === sans[i])) die(w + ': the move is not a candidate'); m.c = m.c.map(x => { const r = run(fens[i], `${x[0]} ${x[2]}`.trim(), w); return { s: x[0], t: x[1], u: r.u, v: x[3], end: r.end }; }); }
  if (m.t) { const from = m.t.back ? fens[i] : m.t.pass ? pass(fens[i + 1]) : fens[i + 1], r = run(from, m.t.line, w + ' threat'); m.t = { h: m.t.h, n: m.t.n, u: r.u, fen: from, end: r.end }; }
});
/* Stockfish */
const CACHE = path.join(os.tmpdir(), `lab-${id}-${MS}.json`), old = fs.existsSync(CACHE) ? JSON.parse(fs.readFileSync(CACHE)) : {};   // after a change of the text only new positions are searched
const list = [...jobs.keys()].filter(f => !(f in old)); let at = 0; for (const f of jobs.keys()) if (f in old) jobs.set(f, old[f]);
const engine = async () => {
  const e = spawn(process.execPath, [path.join(APP, 'engines/stockfish/stockfish-19-lite-single.js')]); let buf = '', L = [], wake = () => {};
  e.stdout.on('data', d => { buf += d; const a = buf.split('\n'); buf = a.pop(); for (const l of a) { L.push(l); if (/^(uciok|bestmove)/.test(l)) wake(); } });
  const go = s => new Promise(r => { L = []; wake = r; e.stdin.write(s + '\n'); }); await go('uci');
  while (at < list.length) {
    const f = list[at++], x = new Chess(f), sg = f.split(' ')[1] === 'w' ? 1 : -1;
    if (x.in_checkmate()) { jobs.set(f, -sg * 1e6); continue; } if (x.game_over()) { jobs.set(f, 0); continue; }
    await go(`position fen ${f}\ngo movetime ${MS}`); const l = L.filter(y => / score (cp|mate) /.test(y) && !/bound/.test(y)).pop(), m = l.match(/score (cp|mate) (-?\d+)/);
    jobs.set(f, sg * (m[1] === 'cp' ? +m[2] : (m[2] > 0 ? 1 : -1) * (10000 - Math.abs(m[2]))));
  }
  e.kill();
};
await Promise.all(Array.from({ length: N }, engine));
fs.writeFileSync(CACHE, JSON.stringify(Object.fromEntries(jobs)));
const val = f => jobs.get(f), sh = v => (v / 100).toFixed(1);
lab.ev = fens.map(val); lab.names = sans;
lab.moves.forEach((m, i) => {
  console.log(`${num(i)}${sans[i]}  ${sh(lab.ev[i])} -> ${sh(lab.ev[i + 1])}`);
  (m.c || []).forEach(x => { x.e = val(x.end); delete x.end; console.log(`     ${x.s.padEnd(6)} ${sh(x.e).padStart(6)}  ${x.v}`); });
  if (m.t) { m.t.e = val(m.t.end); delete m.t.end; console.log(`     (${m.t.h}) ${sh(m.t.e)}  ${m.t.n}`); }
});
fs.mkdirSync(path.join(APP, 'study/labs'), { recursive: true }); fs.writeFileSync(path.join(APP, `study/labs/${id}.json`), JSON.stringify(lab));
fs.writeFileSync(path.join(APP, 'study/labs/index.json'), JSON.stringify(fs.readdirSync(path.join(APP, 'study/labs')).filter(f => /^\d+\.json$/.test(f)).map(f => parseInt(f))));
process.exit(0);
