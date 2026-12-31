// Builds app/burger/data/ladder.json: the puzzles of the Burger Ladder, level by level, only with skills taught up to that level.
//   node app/tools/burger/ladder.mjs
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
const req = createRequire(import.meta.url), app = new URL('../../', import.meta.url).pathname;
global.window = {};
const S = req(app + 'burger/scan.js'); const Chess = window.Chess;
const { VAL, ix } = S, data = f => JSON.parse(readFileSync(`${app}burger/data/${f}.json`, 'utf8'));
const opp = c => (c === 'w' ? 'b' : 'w'), mv = (c, u) => c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' });
const files = readdirSync(app + 'burger/data').filter(f => /-[0-2]\.json$/.test(f)).map(f => f.slice(0, -5)).sort();
const rows = names => names.flatMap(f => data(f));
const facts = r => { const c = new Chess(r[2]), me = c.turn(), b = S.read(r[2]), line = r[3].split(' '), m = mv(c, line[0]), to = ix(line[0].slice(2, 4));
  return m && { c, me, m, line, mate: c.in_checkmate(), check: c.in_check(), def: S.hitters(b, to, opp(me)).length, att: S.hitters(b, to, me).length }; };
const one = r => [r[0], r[1], r[2], r[3].split(' ')[0], r[4], [r[5][0]]];
/* the position before the mating move of any line */
const mateOne = r => { const line = r[3].split(' '), n = line.length - 1, c = new Chess(r[2]); for (const u of line.slice(0, n)) mv(c, u);
  const fen = c.fen(); if (!r[5][n] || !mv(c, line[n]) || !c.in_checkmate()) return null; return [r[0] + '#', r[1], fen, line[n], r[4], [r[5][n]]]; };
const LEVELS = [
  [files.filter(f => /^hanging|^mixed/.test(f)), r => { const x = facts(r); return x && x.m.captured && x.m.captured !== 'p' && !x.def && !x.m.flags.includes('e') && x.line.length === 1 && one(r); }],
  [files, r => { const x = facts(r); return x && x.m.captured && x.def && !x.check && !x.mate && x.line.length <= 3 && x.att > x.def && r; }],
  [files, mateOne],
  [files.filter(f => /^(fork|pin|skewer)-[01]$/.test(f)), r => { const x = facts(r); return x && x.line.length <= 3 && S.does(r[2], x.line[0], x.line[1]).some(d => /fork|pin|skewer/.test(d.k)) && r; }],
  [files.filter(f => /^(deflection|remove|counter|backrank|discovered|attraction)-[01]$/.test(f)), r => r[3].split(' ').length === 3 && r],
  [files.filter(f => /^(quiet|net|promotion)-[01]$/.test(f)), r => r[3].split(' ').length >= 3 && r],
];
const used = new Set(), out = LEVELS.map(([names, f], n) => {
  const got = [];
  for (const r of rows(names).sort((a, b) => a[1] - b[1] || (a[0] < b[0] ? -1 : 1))) { if (used.has(r[0])) continue; const y = f(r); if (y) { used.add(r[0]); got.push(y); } }
  /* 60 spread from the easiest to the middle of what there is */
  const top = got.slice(0, Math.max(60, Math.ceil(got.length * .6))), pick = Array.from({ length: Math.min(60, top.length) }, (_, i) => top[Math.floor(i * top.length / Math.min(60, top.length))]);
  console.log('level', n + 1, 'found', got.length, 'kept', pick.length, 'rating', pick[0]?.[1], '-', pick.at(-1)?.[1]);
  return pick;
});
writeFileSync(app + 'burger/data/ladder.json', JSON.stringify(out));
