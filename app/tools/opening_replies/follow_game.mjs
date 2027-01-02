// One whole game in the real app (Chromium): a coach with a chosen opening plays White against the other engine, which plays freely.
//   node follow_game.mjs <app address> <opening id> <coach adam2|fhk> <free|main> <out.json> [half-moves]
// main: the other side first plays the moves of the opening's main line. Each coach move is saved with: did the table of the opening know the position, was that
// move played, the coach's reasons, and Stockfish's value before and after it (centipawns for the coach).
import { createRequire } from 'node:module'; import { writeFileSync } from 'node:fs';
const { chromium } = createRequire(process.cwd() + '/')('playwright');
const [base, id, coach, mode, out, max = '200'] = process.argv.slice(2);
const b = await chromium.launch(), p = await (await b.newContext({ serviceWorkers: 'block' })).newPage(), errors = [];
p.on('pageerror', e => errors.push(String(e))); p.on('console', m => { if (m.text().startsWith('ply ')) console.log(m.text()); });
await p.goto(new URL('#play', base).href); await p.waitForFunction(() => window.OpeningLine && Object.keys(OpeningLine.list).length);
const r = await p.evaluate(async ([id, coach, mode, max]) => {
  const d = await (await fetch(`learn/repertoire/${id}.json`)).json(), other = coach === 'fhk' ? 'adam2' : 'fhk', c = new Chess(), fens = [], moves = [], rows = [];
  const w = new Worker('engines/fhk/sf-worker.js'); let on = () => {}; w.onmessage = e => on(String(e.data));
  const ask = (cmds, end) => new Promise((res, rej) => { let s = null; const t = setTimeout(() => rej(new Error('Stockfish did not answer')), 60000);
    on = l => { const m = l.match(/ score (cp|mate) (-?\d+)/); if (m && !/bound/.test(l)) s = m[1] === 'cp' ? +m[2] : +m[2] > 0 ? 10000 - m[2] : -10000 - m[2]; if (l.startsWith(end)) { clearTimeout(t); res({ s, best: l.split(' ')[1] }); } }; cmds.forEach(x => w.postMessage(x)); });
  await ask(['uci', 'isready'], 'readyok');
  const sf = async fen => ask([`position fen ${fen}`, 'go depth 15'], 'bestmove');
  let main = mode === 'main';
  while (!c.game_over() && moves.length < max) {
    const fen = c.fen(), mine = c.turn() === d.side, ply = moves.length, o = { moves: moves.slice(), fens: fens.slice() };
    let uci, row = { ply, by: mine ? coach : other };
    if (mine) {
      const line = await OpeningLine.at(id, fen), before = await sf(fen), t = performance.now();
      const r = await Engines.bestMove(coach, fen, { ...o, lane: 'coach', level: 5, method: 'course', all: true, opening: id });
      uci = r.bestmove; Object.assign(row, { known: line && line.uci, followed: !!line && line.uci === uci, said: /your chosen opening/i.test((r.reasons || []).join(' ')), reasons: (r.reasons || []).slice(0, 4), ms: Math.round(performance.now() - t), best: before.best, before: before.s });
    } else {
      const s = main && d.line[ply]; if (s) { const q = new Chess(fen).move(s); uci = q && q.from + q.to + (q.promotion || ''); row.scripted = true; }
      if (!uci) uci = (await Engines.bestMove(other, fen, { ...o, level: 3, method: 'engine' })).bestmove;
    }
    const m = c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] }); if (!m) throw new Error('illegal ' + uci + ' ' + fen);
    if (main && m.san !== d.line[ply]) main = false;
    row.san = m.san; fens.push(fen); moves.push(uci);
    if (mine) { row.after = c.in_checkmate() ? 10000 : c.game_over() ? 0 : -(await sf(c.fen())).s; if (row.best !== uci) { const q = new Chess(fen), z = row.best; row.bestSan = (q.move({ from: z.slice(0, 2), to: z.slice(2, 4), promotion: z[4] }) || {}).san; } else row.after = Math.max(row.after, row.before); }
    rows.push(row); console.log(`ply ${ply} ${row.by} ${m.san} ${mine ? (row.followed ? 'BOOK' : row.known ? 'NOT FOLLOWED' : 'free') + ' ' + row.before + '>' + row.after : ''}`);
  }
  return { id, name: d.t, coach, other, mode, line: d.line.join(' '), result: c.in_checkmate() ? (c.turn() === d.side ? 'lost' : 'won') : c.game_over() ? 'draw' : 'stopped', pgn: c.pgn(), fen: c.fen(), rows };
}, [id, coach, mode, +max]);
writeFileSync(out, JSON.stringify({ ...r, errors }, null, 1)); await b.close();
