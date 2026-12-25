// What kind of reply punishes Adam's mistakes in the self-play games? node lab/mine.js <dir with games-*.txt.gz> <shard 0-3>
const fs = require('fs'), path = require('path'), zlib = require('zlib');
global.window = global; require(path.resolve('app/practice/chess.js'));
const dir = process.argv[2], part = +process.argv[3], V = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 };
const U = u => ({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
const files = [];
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p); else if (/^games.*gz$/.test(f)) files.push(p); } })(dir);
// squares that `color` could win material on if it were its turn
function hits(fen, color) {
  const f = fen.split(' '); f[1] = color; f[3] = '-'; const g = new Chess(), out = new Map();
  if (!g.load(f.join(' '))) return out;
  for (const m of g.moves({ verbose: true })) {
    if (!m.captured) continue;
    g.move(m); const back = g.moves({ verbose: true }).some(z => z.to === m.to); g.undo();
    if (V[m.captured] > (back ? V[m.piece] : 0)) out.set(m.to, m.from);
  }
  return out;
}
function kind(g, uci) {
  const before = hits(g.fen(), g.turn()), m = g.move(U(uci));
  if (!m) return null;
  if (g.in_check()) { g.undo(); return 'check'; }   // never flip the turn while a king is in check: it could be "captured"
  let k;
  const after = hits(g.fen(), m.color), fresh = [...after].filter(([t]) => !before.has(t));
  if (m.captured) k = 'capture';
  else if (m.piece === 'p' && fresh.some(([, from]) => from === m.to)) k = 'pawn hits a piece';
  else if ('nb'.includes(m.piece) && [...after].filter(([, from]) => from === m.to).length >= 2) k = 'knight/bishop hits two';
  else if (fresh.some(([, from]) => from !== m.to)) k = 'line opens behind';
  else if (fresh.length) k = 'other new threat';
  else k = 'no new material threat';
  g.undo(); return k;
}
const bad = {}, all = {}; let games = 0, positions = 0, mistakes = 0, seen = 0, t0 = Date.now();
for (const f of files.sort().filter((_, i) => i % 4 === part)) {
  for (const line of zlib.gunzipSync(fs.readFileSync(f)).toString().split('\n')) {
    const a = line.split(' '); if (a.length < 4) continue;
    const first = +a[1], mv = a.slice(2).map(s => s.split(','));
    games++; positions += mv.length - first;
    if (Date.now() - t0 > (+process.env.MINE_MIN || 8) * 60e3) continue;
    const g = new Chess();
    for (let i = 0; i < mv.length - 1; i++) {
      if (i >= first) {
        const v = +mv[i][1], w = +mv[i + 1][1], drop = (g.turn() === 'w' ? 1 : -1) * (v - w);
        const isBad = Math.abs(v) < 500 && drop >= 100, isBase = Math.abs(v) < 500 && drop < 20 && ++seen % 20 === 0;
        if (isBad || isBase) {
          g.move(U(mv[i][0])); const k = kind(g, mv[i + 1][0]); g.undo();
          if (k) { const t = isBad ? bad : all; t[k] = (t[k] || 0) + 1; if (isBad) mistakes++; }
        }
      }
      if (!g.move(U(mv[i][0]))) break;
    }
  }
}
console.log(JSON.stringify({ part, games, positions, mistakes, bad, goodMoves: all }));
