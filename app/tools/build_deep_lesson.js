/* Builds course/M89B.json "Think Deeper" and lists it after M89. Run: node tools/build_deep_lesson.js <minds-eye-chess/packs/puz>
   Boards are Lichess puzzles (CC0), whose moves are engine checked. */
const fs = require('fs'), path = require('path');
global.window = global; require('../practice/chess.js');
const ROOT = path.join(__dirname, '..'), read = f => JSON.parse(fs.readFileSync(path.join(ROOT, f)));
const NAME = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' }, V = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 }, SIDE = { w: 'White', b: 'Black' };
const material = (g, me) => g.board().flat().reduce((n, p) => n + (p ? (p.color === me ? 1 : -1) * V[p.type] : 0), 0);
const count = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
// boards: Lichess puzzles (CC0, every move checked) from the puzzle packs of minds-eye-chess; 2 to 5 own moves deep
function boards(dir) {
  const all = fs.readdirSync(dir).filter(f => /^r\d+\.json$/.test(f)).sort().flatMap(f => JSON.parse(fs.readFileSync(path.join(dir, f))));
  const out = [], seen = new Set();
  for (const n of [2, 3, 3, 4, 4, 5, 5]) {
    for (const [f, line, rating] of all) {
      const us = line.split(' ');
      if (seen.has(f) || us.length !== 2 * n - 1 || rating < 1200 || rating > 1900) continue;
      const g = new Chess(f), me = g.turn(), before = material(g, me), moves = [], fens = new Set([f.split(' ')[0]]);
      let ok = true;
      for (const u of us) { const m = g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); const k = g.fen().split(' ')[0]; if (!m || m.flags.match(/[kqe]/) || m.promotion || fens.has(k)) { ok = false; break; } fens.add(k); moves.push(m); }
      if (!ok) continue;
      const mate = g.in_checkmate(), gain = material(g, me) - before;
      // a clear end: mate, or material won and nothing left to take back
      if (!mate && (gain < 2 || g.moves({ verbose: true }).some(x => x.captured && x.to === moves[moves.length - 1].to))) continue;
      seen.add(f); out.push({ f, me, moves, gain, mate, n }); break;
    }
  }
  return out;
}
function board(b) {
  const g = new Chess(b.f), a = [], steps = [];
  steps.push([`Before you move: plan to see ${b.n} moves`, '', [], 'mid', null, 'reset', `LOOK FIRST\n${SIDE[b.me]} to move. Do not touch a piece. Try to see the whole line in your head, then press Next step and compare.`]);
  b.moves.forEach((m, i) => {
    const mine = i % 2 === 0, no = Math.floor(i / 2) + 1;
    g.move(m.san);
    const reply = g.moves({ verbose: true }), checks = reply.filter(x => x.san.includes('+') || x.san.includes('#')).length, caps = reply.filter(x => x.captured).length;
    a.push([m.from, m.to, mine ? 'pick' : 'his', m.san, null, null, null]);
    const does = `${SIDE[m.color]}'s ${NAME[m.piece]} goes from ${m.from} to ${m.to}${m.captured ? ` and takes the ${NAME[m.captured]}` : ''}${m.san.includes('+') ? ', with check' : ''}.`;
    const ask = i === b.moves.length - 1 ? '' : `\nNow ${mine ? 'be him' : 'your turn'}: ${count(checks, 'check')} and ${count(caps, 'capture')} are possible. Look at them first.`;
    steps.push([`${no}${m.color === 'w' ? '.' : '...'} ${m.san}`, m.to, [i], 'mid', null, null, `${mine ? 'YOUR MOVE' : 'HIS REPLY'}\n${does}\n${m.from} is now empty.${ask}`]);
  });
  steps.push([b.mate ? 'Checkmate: the line is over' : 'Count and judge: winning material', '', [], 'mid', null, null, b.mate ? `STOP AND COUNT\nIt is checkmate. No count is needed.\nOne word: WINNING.` : `STOP AND COUNT\nYou won material: +${b.gain} points in this line.\nOne word for the end position: ${b.gain >= 3 ? 'WINNING' : 'BETTER'}.`]);
  return { h: `Press Next step. ${SIDE[b.me]} to move.`, fen: b.f, a, m: [], real: true, anim: { manual: true, ms: 1200, steps } };
}
const POINTS = [   // the order of the Puzzle Lab's calculation method (CALC), with seeing further added
  'Step 1: list the candidates\n- Targets first, then every check, capture, threat and a safe move\n- Many mistakes show only several moves later, so calculate, do not guess',
  'Step 2: for each one, find their best reply\n- Check, capture, threat: ask these for him first\n- Then your move, his reply, and again',
  'Step 3: follow checks and captures until the position is quiet\n- Finish one line before you start the next\n- This is where you see further: not more moves, the same line longer',
  'See the new board at every turn\n- Say it: this square is empty now, this piece stands there now\n- A taken piece is gone, and a line may have opened',
  'Step 4: say one word\n- Winning, better, equal, worse or losing\n- Count only when the position is quiet',
  'Step 5: second look (M158)\n- Is there a better move, a quiet one too? Spend most of your time here\n- A rule only chooses between moves that calculate about equal',
  'Step 6: two quiet moves about equal (M34)?\n- Toward the centre, or a piece nearer to their king\n- Practise: first 2 moves deep, then 3, then 4, then 5'];
const QUIZ = [
  ['What makes your calculation deeper?', ['Looking at every legal move', 'Following a line until the position is quiet', 'Moving faster', 'Counting only your own moves'], 1, 'Stop only at a quiet position.'],
  ['In the middle of a line you see another nice move. What now?', ['Jump to it', 'Finish this line first', 'Play it at once', 'Forget both'], 1, 'Jumping between lines loses the picture.'],
  ['When do you stop a line?', ['After your own move', 'After the first capture', 'When no check, capture or big threat is left', 'After two moves every time'], 2, 'Judge only a quiet position.'],
  ['At every turn in the line, what do you look at first?', ['Pawn moves', 'Checks, captures and threats', 'King moves', 'The clock'], 1, 'Forcing moves have few answers.']];
(() => {
  const bs = boards(process.argv[2]);
  if (bs.length < 7) throw new Error('only ' + bs.length + ' boards');
  const items = POINTS.map((x, i) => ({ k: 'pt', id: `M89B.p${i + 1}`, n: i + 1, x, ch: [x.length], bds: [board(bs[i])] }));
  const lesson = { id: 'M89B', title: 'Think Deeper: See Four and Five Moves', part: 9, head: [], simple: true, secs: [{ h: 'The method, step by step', items }], ex: [], refs: [], src: [], quiz: QUIZ.map(([q, opts, a, why]) => ({ q, opts, a, why })) };
  fs.writeFileSync(path.join(ROOT, 'course/M89B.json'), JSON.stringify(lesson));
  const idx = read('course/index.json');
  for (const p of idx.parts) { const i = p.lessons.findIndex(l => l.id === 'M89'); if (i >= 0 && !p.lessons.some(l => l.id === 'M89B')) { p.lessons.splice(i + 1, 0, { id: 'M89B', title: lesson.title, pts: 7, ex: 0, qz: 4 }); idx.totals.pt += 7; } }
  fs.writeFileSync(path.join(ROOT, 'course/index.json'), JSON.stringify(idx));
  console.log(bs.map(b => `${b.n} moves ${b.moves.map(m => m.san).join(' ')} ${b.mate ? 'mate' : '+' + b.gain}`).join('\n'));
})();
