// Independent check of the answers the drills and the ladder give, on every position of the puzzle files.
// It uses only chess.js move generation as the judge.   node app/tools/burger/audit.mjs part/parts
import { readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
const req = createRequire(import.meta.url), app = new URL('../../', import.meta.url).pathname;
const S = req(app + 'burger/scan.js'), Chess = window.Chess;
const [k, n] = (process.argv[2] || '0/1').split('/').map(Number), dir = app + 'burger/data/';
const rows = readdirSync(dir).filter(f => /-\d\.json$/.test(f)).sort().flatMap(f => JSON.parse(readFileSync(dir + f)));
const sqs = []; for (const r of '87654321') for (const f of 'abcdefgh') sqs.push(f + r);
const opp = c => (c === 'w' ? 'b' : 'w'), bad = {}, note = (t, x) => { (bad[t] = bad[t] || []).push(x); };
const turn = (fen, c) => { const p = fen.split(' '); p[1] = c; p[3] = '-'; return p.join(' '); };
/* who hits square q: pseudo legal captures onto a dummy enemy piece */
function hit(fen, q, by, legal) {
  const c = new Chess(turn(fen, by)); const old = c.get(q); if (old && old.type === 'k') return null; c.remove(q); c.put({ type: 'n', color: opp(by) }, q);
  return [...new Set(c.moves({ verbose: true, legal }).filter(m => m.to === q && m.captured).map(m => m.from))].sort();
}
let seen = 0;
for (let i = k; i < rows.length; i += n) {
  const r = rows[i], fen = r[2], line = r[3].split(' '); seen++;
  const g = new Chess(fen); if (!line.every(u => g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' }))) { note('illegal line', r[0]); continue; }
  const b = S.read(fen), c0 = new Chess(fen), me = c0.turn(), inCheck = c0.in_check();
  for (const q of sqs) {
    const p = c0.get(q); if (!p || p.type === 'k') continue;
    for (const by of ['w', 'b']) {
      const want = hit(fen, q, by, false), got = S.hitters(b, S.ix(q), by).map(S.sq).sort();
      if (want && want.join() !== got.join()) note('attacker count', `${fen} ${q} ${by}: ${got} should be ${want}`);
    }
  }
  /* free pieces: capture is legal, nothing legal takes back, no mate in reply */
  const free = new Set();
  for (const m of c0.moves({ verbose: true })) { if (!m.captured || m.captured === 'p') continue; const c = new Chess(fen); c.move(m); const re = c.moves({ verbose: true }); let ok = true; for (const x of re) { if (x.to === m.to && x.captured) ok = false; const d = new Chess(c.fen()); d.move(x); if (d.in_checkmate()) ok = false; } if (ok) free.add(m.to); }
  const got = S.freeSquares(fen); if (got.sort().join() !== [...free].sort().join()) note('free piece', `${fen}: ${got} should be ${[...free]}`);
  if (!inCheck) for (const x of S.scan(fen).his) if (x.k === 'free') { const i2 = S.ix(x.sq), L = c0.moves({ verbose: true }).filter(m => m.to === x.sq && m.captured); if (!L.length && S.hitters(b, i2, me).every(j => b[j].t !== 'k')) note('called free, no legal capture', `${fen} ${x.sq}`); }
}
console.log(`positions ${seen}`);
/* the ladder */
if (k === 0) JSON.parse(readFileSync(dir + 'ladder.json')).forEach((L, lv) => L.forEach(r => {
  const c = new Chess(r[2]), line = r[3].split(' '), u = line[0], m = c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' });
  if (!m) return note('ladder illegal', r[0]);
  if (lv === 0 && (!m.captured || c.moves({ verbose: true }).some(x => x.to === m.to && x.captured))) note('level 1 not free', r[0]);
  if (lv === 1 && !m.captured) note('level 2 not a capture', r[0]);
  if (lv === 2 && !c.in_checkmate()) note('level 3 not mate', r[0]);
  if (!r[5] || !r[5][0]) note('ladder without engine values', r[0]);
}));
const kinds = Object.entries(bad); for (const [t, l] of kinds) console.log(`${t}: ${l.length}\n  ${l.slice(0, 5).join('\n  ')}`);
console.log(kinds.length ? 'FAILED' : 'ALL CORRECT'); process.exit(kinds.length ? 1 : 0);
