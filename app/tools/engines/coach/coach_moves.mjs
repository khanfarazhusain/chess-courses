/* Does a coach show its engine's best move? Positions from real games, with their history, asked the way play/coach.js asks.
 *   node coach_moves.mjs run ADDRESS ENGINE SHARD COUNT OUT.json     (.github/workflows/coach-moves.yml: all engines side by side)
 *   node coach_moves.mjs sum DIR
 * first = the quick look (yellow), coach = the final move, own = the engine's own best move without explanations; Stockfish is the judge. */
import fs from 'fs'; import path from 'path';
const [,, mode, a, eng, shard, count, file] = process.argv;
if (mode === 'sum') {
  const T = {}; for (const f of fs.readdirSync(a, { recursive: true }).filter(f => /\.json$/.test(f))) { const { eng, R } = JSON.parse(fs.readFileSync(path.join(a, f))); (T[eng] = T[eng] || []).push(...R); }
  for (const e in T) { const seen = new Set(), n = T[e].length; T[e] = T[e].filter(r => !seen.has(r.fen) && seen.add(r.fen)); console.log(e, n, 'positions,', T[e].length, 'different'); }
  for (const e in T) for (const k of Object.keys(T[e][0].m)) {
    const L = T[e].filter(r => r.m[k] && r.m[k].loss != null), l = L.map(r => r.m[k].loss), ms = L.map(r => r.m[k].ms).sort((x, y) => x - y);
    console.log(e.padEnd(8), k.padEnd(7), `n ${L.length}/${T[e].length}`, `average loss ${(l.reduce((x, y) => x + y, 0) / l.length).toFixed(0)} cp`, `mistakes (50+) ${(100 * l.filter(x => x >= 50).length / l.length).toFixed(0)}%`, `blunders (150+) ${(100 * l.filter(x => x >= 150).length / l.length).toFixed(0)}%`, `same as own ${(100 * L.filter(r => r.m.own && r.m.own.uci === r.m[k].uci).length / L.length).toFixed(0)}%`, `time ${ms[ms.length >> 1]} ms, slowest ${ms[ms.length - 1]}`);
  }
  process.exit(0);
}
const { chromium } = await import('playwright'), b = await chromium.launch(process.env.CHANNEL ? { channel: process.env.CHANNEL } : {}), p = await (await b.newContext({ serviceWorkers: 'block' })).newPage(); await p.goto(a); await p.evaluate(() => Engines.download('stockfish'));
const R = []; for (let i = 0; i < +count; i++) {
  const r = await p.evaluate(async ([eng, n]) => {
    window.GM = window.GM || await (await fetch('study/data/moves/00.json')).json();
    const g = GM[(n * 37 + 5) % GM.length], c = new Chess(), fens = [], moves = [], stop = 8 + (n * 13) % 50;
    for (const s of g[3].split(' ').slice(0, stop)) { fens.push(c.fen()); const m = c.move(s); if (!m) return null; moves.push(m.from + m.to + (m.promotion || '')); } if (c.game_over() || moves.length < stop) return null;
    const fen = c.fen(), h = { moves, fens }, dp = CoachPick.deep(eng), lv = Engines[eng].level(), J = 'stockfish', out = { fen, m: {} };
    const ask = async (k, o) => { const t = performance.now(); try { const x = await Engines.bestMove(eng, fen, { ...h, ...o }); out.m[k] = { uci: x.bestmove, san: x.san, ms: Math.round(performance.now() - t) }; } catch (e) { out.m[k] = { err: String(e) }; } };
    await ask('first', { lane: 'coach', level: 2, method: 'course', all: true, opening: '' }); await ask('coach', { lane: 'coach', level: lv, method: 'course', all: true, opening: '' });
    if (eng === 'adam2') await ask('strong', { lane: 'coach', level: lv, method: 'engine', all: true, opening: '' });
    await ask('own', dp ? { level: 5, moveOnly: true } : { level: 5, method: eng === 'adam2' ? 'engine' : 'course' });
    if (eng === 'horizon') for (const time of [300, 600, 1000, 1500, 2000, 3000]) { await Engines.horizon.newGame(); const t = performance.now(); const x = await Engines.horizon.analyze(fen, { ...h, time }); out.m['t' + time] = { uci: x.bestmove, san: x.san, ms: Math.round(performance.now() - t) }; }   // how much time it needs
    const cp = s => (s.mate != null ? Math.sign(s.mate || -1) * 1000 : Math.max(-1000, Math.min(1000, s.cp)));
    const top = await Engines.bestMove(J, fen, { movetime: 1500 }), val = {}; out.best = top.san;
    for (const u of new Set([top.bestmove, ...Object.values(out.m).map(x => x.uci).filter(Boolean)])) { const d = new Chess(fen); d.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); val[u] = d.in_checkmate() ? 1000 : d.game_over() ? 0 : -cp((await Engines.bestMove(J, d.fen(), { movetime: 800 })).score); }
    const best = Math.max(...Object.values(val)); for (const x of Object.values(out.m)) if (x.uci) x.loss = best - val[x.uci]; return out;
  }, [eng, +shard * +count + i]).catch(e => { console.log('BAD', String(e).slice(0, 200)); return null; });
  if (r) { R.push(r); console.log(r.best, JSON.stringify(r.m)); }
}
fs.writeFileSync(file, JSON.stringify({ eng, R })); await b.close();
