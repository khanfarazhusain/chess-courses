// Which quiet move is better when the calculation says "about equal"? Adam plays itself, and in every game each side gets
// its own random taste: for each kind of position and each feature of a quiet move it likes it, dislikes it or does not care.
// The taste only chooses among quiet moves within GATE centipawns of the best. The results of many games then show which
// tastes win (quiet_result.py). One game tests every feature at once.
//   node quiet_study.js <adam dir> <minutes> <workers> <seed> <out.json>
const { Worker, isMainThread, parentPort, workerData: w } = require('worker_threads');
const fs = require('fs'), path = require('path');
const SIT = ['bothK', 'bothQ', 'meKheQ', 'meQheK', 'unsettled', 'noQueens'];
const FEAT = ['kingside', 'attackArea', 'nearHisMen', 'nearMyMen', 'toHisKing', 'toMyKing', 'pawn', 'forward', 'centre', 'lazyPiece', 'defended', 'threat', 'shelterPawn', 'rookFile', 'kingMove'];
const GATE = 40, TASTE = 10, MS = 20;
if (!isMainThread) {
  const S = require(path.join(w.dir, 'adam-search.js')), OPS = JSON.parse(fs.readFileSync(path.join(__dirname, 'match_openings.json')));
  let x = w.seed >>> 0 || 1; const rnd = () => { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; };
  const D = (a, b) => Math.max(Math.abs((a & 7) - (b & 7)), Math.abs((a >> 3) - (b >> 3)));
  const cdist = s => Math.max(3 - Math.min(s & 7, 7 - (s & 7)), 3 - Math.min(s >> 3, 7 - (s >> 3)));
  const DIR = { 3: [9, 7, -7, -9], 4: [8, -8, 1, -1], 5: [9, 7, -7, -9, 8, -8, 1, -1] }, VAL = [0, 1, 3, 3, 5, 9, 99];
  const on = (s, d) => { const t = s + d; return t >= 0 && t < 64 && D(s, t) <= 2 ? t : -1; };
  function hits(b, s) {                                             // squares the man on s attacks
    const t = b[s] & 7, c = b[s] >> 3, out = [], add = d => { const q = on(s, d); if (q >= 0) out.push(q); };
    if (t === 1) (c ? [-7, -9] : [7, 9]).forEach(d => { const q = on(s, d); if (q >= 0 && D(s, q) === 1) out.push(q); });
    else if (t === 2) [17, 15, 10, 6, -17, -15, -10, -6].forEach(add);
    else if (t === 6) DIR[5].forEach(d => { const q = on(s, d); if (q >= 0 && D(s, q) === 1) out.push(q); });
    else for (const d of DIR[t]) { let p = s; for (;;) { const q = p + d; if (q < 0 || q > 63 || D(p, q) !== 1) break; out.push(q); if (b[q]) break; p = q; } }
    return out;
  }
  const side = s => ((s & 7) >= 5 ? 'K' : (s & 7) <= 2 ? 'Q' : '-');
  function situation(b, me) {
    let q = 0, k = [0, 0]; for (let s = 0; s < 64; s++) { if ((b[s] & 7) === 5) q++; if ((b[s] & 7) === 6) k[b[s] >> 3] = s; }
    const home = c => (c ? k[1] >> 3 >= 6 : k[0] >> 3 <= 1), a = home(me) ? side(k[me]) : '-', h = home(1 - me) ? side(k[1 - me]) : '-';
    return [q === 0 ? 5 : a === '-' || h === '-' ? 4 : a === h ? (a === 'K' ? 0 : 1) : a === 'K' ? 2 : 3, k];
  }
  function features(b, me, k, f, t, lazy) {                         // of a quiet move, each -1, 0 or 1
    const p = b[f], ty = p & 7, up = me ? -1 : 1, B = b.slice(); B[t] = p; B[f] = 0;
    let his = 0, mine = 0, def = false, threat = 0;
    for (let s = 0; s < 64; s++) if (B[s] && s !== t) { if (D(s, t) <= 2 && (B[s] & 7) !== 6) (B[s] >> 3) === me ? mine++ : his++; if ((B[s] >> 3) === me && !def) def = hits(B, s).includes(t); }
    for (const s of hits(B, t)) if (B[s] && (B[s] >> 3) !== me && (B[s] & 7) !== 6) {
      if (VAL[B[s] & 7] > VAL[ty]) threat = 1; else { let g = false; for (let z = 0; z < 64 && !g; z++) if (B[z] && (B[z] >> 3) !== me && z !== s) g = hits(B, z).includes(s); if (!g) threat = 1; }
    }
    const far = me ? t >> 3 <= 3 : t >> 3 >= 4, sg = Math.sign;
    let own = false; if (ty === 4 && (f & 7) !== (t & 7)) { own = true; for (let r = 0; r < 8; r++) if (B[r * 8 + (t & 7)] === (1 | me << 3)) own = false; }
    return [(t & 7) >= 4 ? 1 : -1, far ? 1 : -1, his >= 2 ? 1 : his ? 0 : -1, mine >= 3 ? 1 : mine === 2 ? 0 : -1, sg(D(f, k[1 - me]) - D(t, k[1 - me])), ty === 6 ? 0 : sg(D(f, k[me]) - D(t, k[me])),
      ty === 1 ? 1 : -1, sg(((t >> 3) - (f >> 3)) * up), sg(cdist(f) - cdist(t)), f === lazy ? 1 : 0, def ? 1 : -1, threat, ty === 1 && Math.abs((f & 7) - (k[me] & 7)) <= 1 && Math.abs((f >> 3) - (k[me] >> 3)) <= 2 ? 1 : 0, own ? 1 : 0, ty === 6 ? 1 : 0];
  }
  const sqs = u => [u.charCodeAt(0) - 97 + (u.charCodeAt(1) - 49) * 8, u.charCodeAt(2) - 97 + (u.charCodeAt(3) - 49) * 8];
  const fenOf = p => { let f = ''; for (let r = 7; r >= 0; r--) { let e = 0; for (let y = 0; y < 8; y++) { const q = p.b[r * 8 + y]; if (!q) { e++; continue; } if (e) { f += e; e = 0; } const c = ' pnbrqk'[q & 7]; f += q & 8 ? c : c.toUpperCase(); } if (e) f += e; if (r) f += '/'; }
    return f + ' ' + (p.stm ? 'b' : 'w') + ' ' + ((p.castle & 1 ? 'K' : '') + (p.castle & 2 ? 'Q' : '') + (p.castle & 4 ? 'k' : '') + (p.castle & 8 ? 'q' : '') || '-') + ' ' + (p.ep >= 0 ? 'abcdefgh'[p.ep & 7] + ((p.ep >> 3) + 1) : '-') + ' ' + p.half + ' 1'; };
  function game(op, taste) {                                        // taste[colour][situation][feature]; returns White's score and the use of each taste
    const p = new S.Pos('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'), hist = [], seen = {};
    const use = [0, 1].map(() => SIT.map(() => 0)); let resign = 0;
    for (let i = 0; i < 300; i++) {
      const L = p.legalMoves(true), me = p.stm;
      if (!L.length) return [p.inCheck(me) ? me : 0.5, use];         // White mated = 0, Black mated = 1
      const f = fenOf(p), key = f.split(' ').slice(0, 4).join(' ');
      if ((seen[key] = (seen[key] || 0) + 1) >= 3 || p.half >= 100) return [0.5, use];
      let men = 0, strong = false; for (const q of p.b) if (q) { men++; if ([1, 4, 5].includes(q & 7)) strong = true; }
      if (men <= 4 && !strong) return [0.5, use];
      let u = op[i];
      if (!u) {
        const r = S.analyse(f, { timeMs: MS, speed: 1, gate: GATE, minDepth: 2, history: hist }); u = r.best;
        const bad = r.value <= -900; resign = bad ? resign + 1 : Math.abs(r.value) >= 900 ? resign : 0;
        if (resign >= 4) return [me ? 1 : 0, use];
        const quiet = r.moves.filter(m => m.exact && m.v >= r.value - GATE && Math.abs(m.v) < 900 && m.uci.length === 4).map(m => ({ m, s: sqs(m.uci) })).filter(({ s: [a, t] }) => !p.b[t] && !((p.b[a] & 7) === 6 && D(a, t) > 1) && !((p.b[a] & 7) === 1 && (a & 7) !== (t & 7)));
        if (quiet.length > 1 && quiet.some(z => z.m.uci === r.best)) {
          const [st, k] = situation(p.b, me); let lazy = -1, lo = 99;
          for (let s = 0; s < 64; s++) if (p.b[s] && (p.b[s] >> 3) === me && (p.b[s] & 7) >= 2 && (p.b[s] & 7) <= 4) { const n = hits(p.b, s).filter(t => !p.b[t] || (p.b[t] >> 3) !== me).length; if (n < lo) { lo = n; lazy = s; } }
          const T = taste[me][st]; let bv = -1e9; use[me][st]++;
          for (const z of quiet) { const F = features([...p.b], me, k, z.s[0], z.s[1], lazy); let v = z.m.v; for (let j = 0; j < T.length; j++) v += T[j] * F[j] * TASTE; if (v > bv) { bv = v; u = z.m.uci; } }
        }
      }
      hist.push(f); p.make(L.find(m => S.uciOf(m) === u));
    }
    return [0.5, use];
  }
  const end = Date.now() + w.minutes * 60000;
  while (Date.now() < end) {
    const op = OPS[Math.floor(rnd() * OPS.length)].split(' '), taste = [0, 1].map(() => SIT.map(() => FEAT.map(() => Math.floor(rnd() * 3) - 1)));
    for (const swap of [0, 1]) { const [s, use] = game(op, swap ? [taste[1], taste[0]] : taste); parentPort.postMessage({ s, t: swap ? [taste[1], taste[0]] : taste, use }); }
  }
} else {
  const [, , dir, minutes, nw, seed, out] = process.argv, rows = []; let live = +nw;
  for (let i = 0; i < +nw; i++) {
    const k = new Worker(__filename, { workerData: { dir: path.resolve(dir), minutes: +minutes, seed: (+seed + 1) * 7919 + i * 104729 } });
    k.on('message', r => rows.push(r)); k.on('error', e => { console.error(e); process.exit(1); });
    k.on('exit', () => { if (!--live) { fs.writeFileSync(out, JSON.stringify({ SIT, FEAT, rows })); console.log(rows.length, 'games', rows.reduce((a, r) => a + (r.s === 1), 0), rows.reduce((a, r) => a + (r.s === 0.5), 0), rows.reduce((a, r) => a + (r.s === 0), 0)); } });
  }
}
