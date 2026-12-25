// Which kinds of move are mistakes more often than usual? node lab/mine2.js <games dir> <part 0-3>
const fs = require('fs'), path = require('path'), zlib = require('zlib');
global.window = global; require(path.resolve('app/practice/chess.js'));
const dir = process.argv[2], part = +process.argv[3], V = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
const files = [];
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p); else if (/^games.*gz$/.test(f)) files.push(p); } })(dir);
const F = 'abcdefgh', xy = s => [F.indexOf(s[0]), +s[1] - 1], sq = (x, y) => F[x] + (y + 1);
function features(g, m, mat) {
  const c = m.color, [fx, fy] = xy(m.from), [tx, ty] = xy(m.to), up = c === 'w' ? 1 : -1, out = ['all'];
  const b = g.board(), at = (x, y) => (x < 0 || x > 7 || y < 0 || y > 7) ? undefined : b[7 - y][x];
  let kx = 0, ky = 0, queens = 0, men = 0;
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const p = at(x, y); if (!p) continue; if (p.type === 'k' && p.color === c) { kx = x; ky = y; } if (p.type === 'q') queens++; if (p.type !== 'p' && p.type !== 'k') men++; }
  const phase = men <= 4 ? 'endgame' : +g.fen().split(' ')[5] <= 10 ? 'opening' : 'middlegame';
  out.push(phase, 'piece ' + m.piece);
  if (m.captured) { out.push(V[m.captured] === V[m.piece] ? 'even trade' : 'capture'); if (V[m.captured] === V[m.piece] && mat < 0) out.push('trade while behind'); if (V[m.captured] === V[m.piece] && mat > 0) out.push('trade while ahead'); }
  else {
    if (m.piece !== 'p' && m.piece !== 'k' && (ty - fy) * up < 0) out.push('piece goes back');
    if ((tx === 0 || tx === 7) && m.piece === 'n') out.push('knight to the rim');
    if (m.piece === 'p' && queens && Math.abs(fx - kx) <= 1 && Math.abs(fy - ky) <= 2 && ((c === 'w') === (ky < 2))) out.push('pawn in front of own king');
    if (m.piece === 'p' && (ty - (c === 'w' ? 0 : 7)) * up >= 4) out.push('pawn crosses the middle');
  }
  if (m.piece === 'k' && queens && phase !== 'endgame' && !m.flags.includes('k') && !m.flags.includes('q')) out.push('king walks with queens on');
  if (g.in_check()) out.push('answering check');
  // did the piece leave one of its own that it was guarding?
  if (m.piece !== 'p') {
    const dirs = { n: [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]], b: [[1, 1], [1, -1], [-1, 1], [-1, -1]], r: [[1, 0], [-1, 0], [0, 1], [0, -1]] };
    dirs.q = dirs.k = dirs.b.concat(dirs.r);
    let guarded = false;
    for (const [dx, dy] of dirs[m.piece]) for (let i = 1; i < 8; i++) { const p = at(fx + dx * i, fy + dy * i); if (p === undefined) break; if (p) { if (p.color === c && p.type !== 'k') guarded = true; break; } if (m.piece === 'n' || m.piece === 'k') break; }
    if (guarded) out.push('the moved piece was a guard');
  }
  // the user's course rules: targets and loose pieces, before and after the move
  const count = (o) => { // pieces of colour o that can be won: no defender, or a cheaper attacker
    const f = g.fen().split(' '); f[1] = o === 'w' ? 'b' : 'w'; f[3] = '-'; const h = new Chess(), t = new Set();
    if (!h.load(f.join(' '))) return t;
    for (const x of h.moves({ verbose: true })) { if (!x.captured || x.captured === 'k') continue; h.move(x); const back = h.moves({ verbose: true }).some(z => z.to === x.to); h.undo(); if (V[x.captured] > (back ? V[x.piece] : 0)) t.add(x.to); }
    return t;
  };
  if (!g.in_check()) {
    const them = c === 'w' ? 'b' : 'w', mineBefore = count(c), hisBefore = count(them);
    if (mineBefore.size) out.push('I already had a piece that could be won');
    if (hisBefore.size) out.push('he had a piece that could be won');
    if (hisBefore.size && !hisBefore.has(m.to)) out.push('he had one and I did not take it');
    g.move(m);
    if (!g.in_check()) {
      const mine = count(c), his = count(them);
      if ([...mine].some(q => !mineBefore.has(q))) out.push('my move leaves a new piece that can be won');
      else if (mine.size) out.push('my move ignores a piece that can be won'); else out.push('after my move nothing of mine can be won');
      if (his.size > hisBefore.size) out.push('my move makes a new target');
    }
    g.undo();
  }
  return out;
}
const n = {}, bad = {}; let t0 = Date.now();
for (const f of files.sort().filter((_, i) => i % 4 === part)) {
  if (Date.now() - t0 > 8 * 60e3) break;
  for (const line of zlib.gunzipSync(fs.readFileSync(f)).toString().split('\n')) {
    if (Date.now() - t0 > 8 * 60e3) break;
    const a = line.split(' '); if (a.length < 4) continue;
    const first = +a[1], mv = a.slice(2).map(s => s.split(','));
    const g = new Chess(); let mat = 0;   // material, White's side
    for (let i = 0; i < mv.length; i++) {
      const u = mv[i][0], turn = g.turn();
      let feat = null;
      if (i >= first && i + 1 < mv.length) {
        const v = +mv[i][1], drop = (turn === 'w' ? 1 : -1) * (v - +mv[i + 1][1]);
        if (Math.abs(v) < 300 && (drop >= 100 || drop < 30)) {
          const q = g.moves({ square: u.slice(0, 2), verbose: true }).find(z => z.to === u.slice(2, 4));
          if (q) { feat = features(g, q, turn === 'w' ? mat : -mat); for (const k of feat.concat(feat.map(x => feat[1] + ' | ' + x))) { n[k] = (n[k] || 0) + 1; if (drop >= 100) bad[k] = (bad[k] || 0) + 1; } }
        }
      }
      const r = g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
      if (!r) break;
      if (r.captured) mat += (r.color === 'w' ? 1 : -1) * V[r.captured];
    }
  }
}
console.log(JSON.stringify({ n, bad }));
