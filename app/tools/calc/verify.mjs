// Checks with Stockfish that the first solution move of every calculation puzzle is the best one, and that the line is legal.
//   node app/tools/calc/verify.mjs part/parts out.json
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
const req = createRequire(import.meta.url), app = new URL('../../', import.meta.url).pathname;
req(app + 'burger/scan.js'); const Chess = window.Chess;
const [k, n] = (process.argv[2] || '0/1').split('/').map(Number), out = process.argv[3] || 'bad.json';
const rows = [1, 3, 5, 7, 9, 11, 13, 15].flatMap(p => JSON.parse(readFileSync(`${app}calc/data/p${p}.json`))).filter((r, i) => i % n === k);
const sf = spawn('node', ['stockfish-19-lite-single.js'], { cwd: app + 'engines/stockfish' });
let buf = '', wait = null;
sf.stdout.on('data', d => { buf += d; const i = buf.indexOf('bestmove'); if (i >= 0 && buf.indexOf('\n', i) >= 0 && wait) { const text = buf; buf = ''; const w = wait; wait = null; w(text); } });
const go = (fen, extra = '') => new Promise(res => { wait = res; sf.stdin.write(`position fen ${fen}\ngo nodes 600000${extra}\n`); });
const mateOf = t => { const m = [...t.matchAll(/score mate (-?\d+)/g)].pop(); return m ? +m[1] : null; };
const cpOf = t => { const m = [...t.matchAll(/score (cp|mate) (-?\d+)/g)].pop(); return !m ? 0 : m[1] === 'mate' ? (+m[2] > 0 ? 10000 - +m[2] : -10000 - +m[2]) : +m[2]; };
const bad = [];
for (const [id, , fen, moves] of rows) {
  const c = new Chess(fen), L = moves.split(' '), mv = u => c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
  if (!mv(L[0])) { bad.push([id, 'illegal']); continue; }
  const start = c.fen();
  if (!L.slice(1).every(mv)) { bad.push([id, 'illegal']); continue; }
  const t = await go(start), best = t.match(/bestmove (\S+)/)[1];
  if (best === L[1]) continue;
  const top = cpOf(t), mine = await go(start, ` searchmoves ${L[1]}`), v = cpOf(mine);
  if ((mateOf(mine) > 0 && mateOf(t) > 0) || v >= top - 60 || (v > 600 && top < 9000)) continue;
  bad.push([id, `best ${best} ${top}, solution ${L[1]} ${v}`]);
}
sf.stdin.write('quit\n');
writeFileSync(out, JSON.stringify(bad));
console.log(`checked ${rows.length}, rejected ${bad.length}`);
for (const b of bad.slice(0, 10)) console.log(b.join(' '));
process.exit(0);
