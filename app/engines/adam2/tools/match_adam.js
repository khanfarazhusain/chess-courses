// Two versions of Adam against each other, every opening played twice with colours swapped.
//   node app/engines/adam2/tools/match_adam.js <dirA> <dirB> <games> [level] [workers] [OUT=file.json]
//   for example: node app/engines/adam2/tools/match_adam.js app/engines/adam2 app/engines/adam 200 3 3
// Each engine runs in its own thread with its own globals, and only one of the two thinks at a time.
// METHOD=course plays the course method (default: the deep engine method). TSCALE=0.25 gives both sides a quarter of the time.
// The second one can also be another engine of the app, for example: ... app/engines/adam2 stockfish 200 (see opponents.js).
// Prints A's wins, draws and losses, the Elo difference with its 95% range, and the average time per move.
const { Worker, isMainThread, parentPort, workerData } = require('worker_threads');
const path = require('path'), fs = require('fs');
const OPP = require('./opponents.js');
const CHESS = path.join(__dirname, '../../../practice/chess.js');

if (!isMainThread && OPP.is(workerData.dir)) {                      // another engine of the app
  const move = OPP.open(workerData.dir);
  parentPort.on('message', async q => { const t = Date.now(); parentPort.postMessage({ u: await move(q), ms: Date.now() - t }); });
} else if (!isMainThread && workerData.dir.includes('search:')) {   // Adam's calculation alone, without the course's rules: search:<dir>
  const S = require(path.resolve(workerData.dir.split('search:')[1], 'adam-search.js')), ms = (+process.env.SEARCH_MS || 8000) * (+process.env.TSCALE || 1);
  parentPort.on('message', ({ fen, opts }) => { const t = Date.now(), mine = +process.env.MINE || 0, r = mine ? S.analyseCourse(fen, { timeMs: 2000, maxMine: mine, history: opts.fens }) : S.analyse(fen, { timeMs: ms, minDepth: 4, gate: 0, history: opts.fens }); /* MINE=2: only the course lines, as a student calculates */ parentPort.postMessage({ u: r.best, ms: Date.now() - t, calc: r.value }); });
} else if (!isMainThread) {                                         // one Adam
  global.window = global; require(CHESS);
  const Adam = require(path.join(workerData.dir, 'adam.js'));
  const S = require(path.join(workerData.dir, 'adam-search.js')), scale = +process.env.TSCALE || 1;
  if (scale !== 1) for (const k of ['analyse', 'analyseCourse']) { const f = S[k]; S[k] = (fen, o = {}) => f(fen, { ...o, timeMs: Math.max(10, (o.timeMs || 400) * scale) }); }
  parentPort.on('message', ({ fen, opts }) => { const t = Date.now(), r = Adam.think(fen, opts); parentPort.postMessage({ u: r.bestmove, ms: Date.now() - t, calc: r.candidates && r.candidates[0] && r.candidates[0].calc }); });
} else {
  global.window = global; require(CHESS);
  const [dirA, dirB, nGames, lvl, nWork] = [path.resolve(process.argv[2]), OPP.is(process.argv[3]) || process.argv[3].startsWith('search:') ? process.argv[3] : path.resolve(process.argv[3]), +process.argv[4] || 200, +process.argv[5] || 3, +process.argv[6] || 3];
  const openings = JSON.parse(fs.readFileSync(path.join(__dirname, 'match_openings.json'), 'utf8'));
  const tot = { w: 0, d: 0, l: 0, illegal: 0, msA: 0, nA: 0, msB: 0, nB: 0 }, log = [];
  const first = +process.env.FIRST || (+process.env.SHARD || 0) * nGames;                // a match can be split over several machines
  let next = 0;
  const elo = p => (p <= 0 ? -999 : p >= 1 ? 999 : -400 * Math.log10(1 / p - 1));
  const summary = () => {
    const n = tot.w + tot.d + tot.l, p = (tot.w + tot.d / 2) / n;
    const se = Math.sqrt((tot.w * (1 - p) ** 2 + tot.d * (0.5 - p) ** 2 + tot.l * p ** 2) / n / n);
    return { games: n, wins: tot.w, draws: tot.d, losses: tot.l, pct: +(100 * p).toFixed(1), elo: Math.round(elo(p)), range: [Math.round(elo(p - 1.96 * se)), Math.round(elo(p + 1.96 * se))], illegal: tot.illegal, msA: Math.round(tot.msA / tot.nA), msB: Math.round(tot.msB / tot.nB), level: lvl, method: process.env.METHOD || 'engine', scale: +process.env.TSCALE || 1 };
  };
  async function lane() {
    const eng = [dirA, dirB].map(dir => new Worker(__filename, { workerData: { dir } }));
    const ask = (w, msg) => new Promise((res, rej) => { w.removeAllListeners('error'); w.once('message', res); w.once('error', rej); w.postMessage(msg); });
    while (next < nGames) {
      const g = first + next++, aWhite = g % 2 === 0, ch = new Chess(), moves = [], fens = [ch.fen()], calc = [];
      for (const u of openings[(g >> 1) % openings.length].split(' ')) { ch.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); moves.push(u); fens.push(ch.fen()); }
      let bad = false;
      while (!ch.game_over() && moves.length < 300) {
        const isA = (ch.turn() === 'w') === aWhite;
        const r = await ask(eng[isA ? 0 : 1], { fen: ch.fen(), opts: { moves, fens: fens.slice(0, -1), level: lvl, method: process.env.METHOD || 'engine' } });
        if (isA) { tot.msA += r.ms; tot.nA++; } else { tot.msB += r.ms; tot.nB++; }
        const m = r.u && ch.move({ from: r.u.slice(0, 2), to: r.u.slice(2, 4), promotion: r.u[4] });
        if (!m) { bad = true; tot.illegal++; break; }
        moves.push(r.u); fens.push(ch.fen()); calc.push(r.calc);
      }
      let s = 0.5; if (!bad && ch.in_checkmate()) s = (ch.turn() === 'w') !== aWhite ? 1 : 0;
      if (s === 1) tot.w++; else if (s === 0) tot.l++; else tot.d++;
      log.push({ g, aWhite, s, end: ch.in_checkmate() ? 'mate' : ch.in_stalemate() ? 'stalemate' : ch.in_threefold_repetition() ? 'repetition' : ch.insufficient_material() ? 'material' : moves.length >= 300 ? 'length' : bad ? 'illegal' : '50 moves', plies: moves.length, moves: moves.join(' '), calc });
      if (process.env.OUT) fs.writeFileSync(process.env.OUT, JSON.stringify({ res: summary(), log }));
      console.error(`${JSON.stringify(summary())}`);
    }
    eng.forEach(w => w.terminate());
  }
  Promise.all(Array.from({ length: nWork }, lane)).then(() => console.log(JSON.stringify(summary())));
}
