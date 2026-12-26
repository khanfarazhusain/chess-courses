// Fast screening of an idea on fixed positions, judged by Stockfish. Games are still needed to confirm a winner.
//   SF=<stockfish> node pos.js gen <chess.js> <n> positions.json
//   node pos.js think <dir with app/> positions.json out.json [level]
//   SF=<stockfish> node pos.js judge <chess.js> positions.json base.json new.json
const fs = require('fs'), path = require('path'), { spawn, fork } = require('child_process');
function engine() {
  const p = spawn(process.env.SF); let buf = '', want = null;
  p.stdout.on('data', d => { buf += d; if (want && buf.includes('bestmove')) { const b = buf, w = want; buf = ''; want = null; w(b); } });
  return {
    go: (fen, args) => new Promise(res => { want = res; p.stdin.write(`position fen ${fen}\ngo ${args}\n`); }),
    opt: (n, v) => p.stdin.write(`setoption name ${n} value ${v}\n`), quit: () => p.stdin.end('quit\n'),
  };
}
const lines = out => { const m = {}; for (const l of out.split('\n')) { const x = l.match(/multipv (\d+) score (cp|mate) (-?\d+).* pv (\S+)/); if (x) m[x[1]] = { cp: x[2] === 'cp' ? +x[3] : (x[3] > 0 ? 3000 : -3000), u: x[4] }; } return Object.values(m); };
const [mode, ...a] = process.argv.slice(2);
(async () => {
  if (mode === 'gen') {
    global.window = global; require(path.resolve(a[0])); const n = +a[1], out = [], seen = new Set();
    const openings = JSON.parse(fs.readFileSync(path.join(path.dirname(a[0]), '../engines/adam2/tools/match_openings.json')));
    let seed = 1; const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
    await Promise.all([0, 1, 2, 3].map(async lane => {
      const sf = engine(); sf.opt('MultiPV', 4);
      for (let g = lane; out.length < n; g += 4) {
        const ch = new Chess(); for (const u of openings[g % openings.length].split(' ')) ch.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
        let next = 2 + Math.floor(rnd() * 6);
        for (let ply = 0; ply < 140 && !ch.game_over() && out.length < n; ply++) {
          const ls = lines(await sf.go(ch.fen(), 'depth 8')); if (!ls.length) break;
          if (ply === next) { next += 6 + Math.floor(rnd() * 7); const k = ch.fen().split(' ').slice(0, 2).join(' '); if (Math.abs(ls[0].cp) <= 250 && ch.moves().length > 3 && !seen.has(k)) { seen.add(k); out.push(ch.fen()); } }
          const ok = ls.filter(l => l.cp >= ls[0].cp - 90), u = ok[Math.floor(rnd() * ok.length)].u;       // small variety, so games differ
          ch.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
        }
      }
      sf.quit();
    }));
    fs.writeFileSync(a[2], JSON.stringify(out)); console.log('positions', out.length);
  } else if (mode === 'think') {
    const fens = JSON.parse(fs.readFileSync(a[1])), res = new Array(fens.length); let next = 0; const t = Date.now();
    await Promise.all([0, 1, 2, 3].map(() => new Promise(done => {
      const feed = () => {                                   // a fresh process per position: nothing is carried over
        if (next >= fens.length) return done(); const i = next++;
        const w = fork(__filename, ['child', path.resolve(a[0]), a[3] || '3']);
        w.on('message', u => { res[i] = u; w.kill(); feed(); }); w.send(fens[i]); };
      feed();
    })));
    fs.writeFileSync(a[2], JSON.stringify(res)); console.log('thought', fens.length, Math.round((Date.now() - t) / 1000) + 's');
  } else if (mode === 'child') {
    // TICK=<ms>: the clock moves only when Adam looks at it, so the same position always gets the same search
    if (process.env.TICK) { let t = 1e12; Date.now = () => (t += +process.env.TICK); }
    global.window = global; require(path.join(a[0], 'app/practice/chess.js')); const Adam = require(path.join(a[0], 'app/engines/adam2/adam.js'));
    process.on('message', fen => process.send(Adam.think(fen, { moves: [], fens: [], level: +a[1], method: 'course' }).bestmove || ''));
  } else if (mode === 'judge') {
    const fens = JSON.parse(fs.readFileSync(a[1])), B = JSON.parse(fs.readFileSync(a[2])), N = JSON.parse(fs.readFileSync(a[3]));
    const idx = fens.map((_, i) => i).filter(i => B[i] !== N[i] && B[i] && N[i]), d = []; let next = 0;
    const wp = cp => 1 / (1 + Math.pow(10, -cp / 400));
    await Promise.all([0, 1, 2, 3].map(async () => {
      const sf = engine();
      while (next < idx.length) { const i = idx[next++], v = [];
        for (const u of [B[i], N[i]]) { sf.opt('Clear Hash', ''); v.push(lines(await sf.go(fens[i], `depth 13 searchmoves ${u}`))[0].cp); }
        d.push(wp(v[1]) - wp(v[0])); }
      sf.quit();
    }));
    const sum = d.reduce((x, y) => x + y, 0), sq = Math.sqrt(d.reduce((x, y) => x + y * y, 0));
    console.log(JSON.stringify({ positions: fens.length, changed: idx.length, better: d.filter(x => x > 0.02).length, worse: d.filter(x => x < -0.02).length, gainPerMovePct: +(100 * sum / fens.length).toFixed(3), z: +(sum / (sq || 1)).toFixed(2) }));
  }
})();
