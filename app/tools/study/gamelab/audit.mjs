// Are the steps right? Runs the app's own study/walk.js on library positions and writes down every move the steps suggest, for audit.py (Stockfish).
//   node audit.mjs <part>/<of> <positions per part> <out.json>
import fs from 'fs'; import path from 'path'; import zlib from 'zlib'; import { fileURLToPath } from 'url';
const A = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../..'), [k, n] = process.argv[2].split('/').map(Number), want = +process.argv[3];
Object.assign(globalThis, { window: globalThis, location: { hash: '' }, document: { addEventListener() {}, getElementById: () => null }, localStorage: { getItem: () => null, setItem() {} }, addEventListener() {} });
for (const f of ['practice/chess.js', 'burger/scan.js', 'burger/patterns.js', 'study/walk.js']) (0, eval)(fs.readFileSync(path.join(A, f), 'utf8') + (f.includes('chess.js') ? '\n;globalThis.Chess = typeof Chess !== "undefined" ? Chess : exports.Chess;' : f.includes('scan') ? '\n;if (typeof BurgerScan !== "undefined") globalThis.BurgerScan = BurgerScan;' : ''));
let s = 1000 + k; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648, meta = JSON.parse(fs.readFileSync(path.join(A, 'study/data/meta.json'))), ch = {}, out = []; let miss = 0;
while (out.length < want) {
  const i = Math.floor(rnd() * meta.games.length), c = Math.floor(i / meta.chunk); ch[c] = ch[c] || JSON.parse(fs.readFileSync(path.join(A, `study/data/moves/${String(c).padStart(2, '0')}.json`)));
  const E = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(A, `study/labs/all/${Math.floor(i / 50)}.gz`))))[i], sans = ch[c][i - c * meta.chunk][3].split(' '); if (!E) continue;
  const qs = sans.map((_, q) => q).filter(q => q >= 18 && (q % 2 === 0) === (E.h === 'w') && Math.abs(E.ev[q]) <= 300); if (!qs.length) continue; const q = qs[Math.floor(rnd() * qs.length)], b = new Chess(); sans.slice(0, q).forEach(x => b.move(x));
  const fen = b.fen(), me = b.turn(); if (b.in_check()) continue; const big = (fen.split(' ')[0].match(/[nbrq]/gi) || []).length, end = big <= 6, S = [], legal = new Set(b.moves({ verbose: true }).map(m => m.from + m.to)), add = (tag, a, z, x) => { if (a && z && legal.has(a + z)) S.push([tag, a + z, x]); };
  const S64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', dec = x => x && [x[0], x[1]].map(y => S64.indexOf(y)).map(y => 'abcdefgh'[y & 7] + ((y >> 3) + 1)), ms = (E.cl[q] || '').split(' ').map(dec).filter(Boolean), ce = (E.ce[q] || []).map(v => v * (me === 'w' ? 1 : -1));
  const last = b.history({ verbose: true }).pop();
  try {
    const B = Walk.burger(fen, me, {}).pop(); (B.ar || []).forEach(([a, z], j) => add('burger' + (j + 1), a, z, Walk.power(fen, a + z).n));
    Walk.cct(fen, me, {}).forEach(f => f.ar.forEach(([a, z, col], j) => { if (/captures/.test(f.kind) && col === 'move') add('capture', a, z, Walk.worth(Walk.read(fen), a + z)); if (/threats/.test(f.kind) && !j) add('threat', a, z, 0); }));
    const st = Walk.strategy(fen, me), txt = JSON.stringify(st), yes = /Yes, attack\./.test(txt) ? 2 : /Yes, but/.test(txt) ? 1 : 0, L = (end ? Walk.ending : Walk.middle)(fen, me, { air: [] }), aim = /go for his king/.test(txt) ? 'king' : /push the pawn on/.test(txt) ? 'pass' : /improve your pieces/.test(txt) ? 'worst' : /and prepare/.test(txt) ? 'break' : 'weak';
    const P = L.find(f => /your plan/.test(f.head)); if (P) P.ar.slice(0, 1).forEach(([a, z]) => add('plan:' + aim, a, z, yes));
    const br = L.find(f => /pawn breaks/.test(f.head)); if (br) br.ar.filter(x => x[2] === 'move').slice(0, 1).forEach(([a, z]) => add('break', a, z, 0)); const wp = L.find(f => /worst piece|your piece/.test(f.head)); if (wp && wp.ar[0]) add('worst', wp.ar[0][0], wp.ar[0][1], 0);
    Walk.each(fen, me).forEach(x => { if (x.idea) add('home:' + x.type, x.idea[0], x.idea[1], /The way is free/.test(Walk.timing(fen, me, x.idea[0], x.idea[1])) ? 1 : 0); }); (Walk.choose(fen, me, 2)[0].ar || []).forEach(([a, z]) => add('pawn', a, z, 0));
    const bm = ms[0] && b.moves({ verbose: true }).find(m => m.from === ms[0][0] && m.to === ms[0][1]), gap = ce.length > 1 ? ce[0] - ce[1] : 300, pw = bm ? Walk.power(fen, ms[0].join('')).n : 0, back = bm && last && last.captured && last.to === bm.to && bm.captured;
    const k = back ? 3 : pw >= 3 || (pw >= 2 && gap >= 25) ? 1 : bm && (/[+#]/.test(bm.san) || bm.captured) && gap >= 50 ? 0 : 2, good = ms.filter((m, j) => ce[0] - ce[j] < 35).map(m => m.join(''));   // the same choice as tool() in study/lab.js
    const G = (end ? Walk.ending : Walk.middle)(fen, me, { air: [], good }).find(f => /your plan/.test(f.head)); if (G && G.ar[0]) add('planlab', G.ar[0][0], G.ar[0][1], 0);
    const sf = Walk.safety(fen, me, {})[0]; out.push({ k, g: i, q, fen, end, gm: sans[q], back: !!(last && last.captured), last: last.to, safe: !sf.m.length, aim, yes, S });
  } catch (e) { if (!miss++) console.log(e.stack.slice(0, 400)); }
}
fs.writeFileSync(process.argv[4], JSON.stringify(out)); console.log(out.length, 'positions, errors', miss);
