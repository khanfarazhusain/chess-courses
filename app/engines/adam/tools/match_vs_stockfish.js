// Adam vs Stockfish (a native binary on PATH or $STOCKFISH). usage: node match_vs_stockfish.js games skill|elo:1320 adamLevel movetimeMs
global.window = global; require(require('path').join(__dirname, '../../../practice/chess.js'));
const Adam = require(require('path').join(__dirname, '../adam.js'));
const { spawn } = require('child_process');
const [games, sfset, lvl, mt] = [+process.argv[2] || 2, process.argv[3] || '0', +process.argv[4] || 3, +process.argv[5] || 100];
function sf() {
  const p = spawn(process.env.STOCKFISH || 'stockfish'); let buf = ''; const waits = [];
  p.stdout.on('data', d => { buf += d; let i; while ((i = buf.indexOf('\n')) >= 0) { const l = buf.slice(0, i).trim(); buf = buf.slice(i + 1); waits.slice().forEach(w => w(l)); } });
  const send = c => p.stdin.write(c + '\n');
  const wait = t => new Promise(r => { const w = l => { if (t(l)) { waits.splice(waits.indexOf(w), 1); r(l); } }; waits.push(w); });
  return { send, wait, p };
}
(async () => {
  const S = sf(); S.send('uci'); await S.wait(l => l === 'uciok');
  if (sfset.startsWith('elo:')) { S.send('setoption name UCI_LimitStrength value true'); S.send('setoption name UCI_Elo value ' + sfset.slice(4)); }
  else S.send('setoption name Skill Level value ' + sfset);
  let score = 0, res = [], totalMs = 0, adamMoves = 0;
  for (let g = 0; g < games; g++) {
    const adamWhite = g % 2 === 0; const ch = new Chess(); const moves = [], fens = [ch.fen()];
    S.send('ucinewgame'); S.send('isready'); await S.wait(l => l === 'readyok');
    while (!ch.game_over() && moves.length < 300) {
      let u;
      if ((ch.turn() === 'w') === adamWhite) { const r = Adam.think(ch.fen(), { moves, fens: fens.slice(0, -1), level: lvl }); u = r.bestmove; totalMs += r.ms; adamMoves++; }
      else { S.send('position startpos moves ' + moves.join(' ')); S.send('go movetime ' + mt); u = (await S.wait(l => l.startsWith('bestmove'))).split(' ')[1]; }
      const m = ch.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); if (!m) { console.log('ILLEGAL', u); break; }
      moves.push(u); fens.push(ch.fen());
    }
    let s = 0.5; if (ch.in_checkmate()) s = ((ch.turn() === 'w') !== adamWhite) ? 1 : 0;
    if (moves.length >= 300) s = 0.5;
    score += s; res.push(s);
    if (process.env.PGN) console.log(ch.pgn());
    console.error(`game ${g + 1}: Adam ${adamWhite ? 'W' : 'B'} ${s} (${moves.length} plies${ch.in_checkmate() ? ', mate' : ch.in_draw() ? ', draw' : ''})`);
  }
  console.log(JSON.stringify({ sf: sfset, level: lvl, games, score, pct: Math.round(100 * score / games), avgMs: Math.round(totalMs / adamMoves), res }));
  S.p.kill();
})();
