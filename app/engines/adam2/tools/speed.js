// How many own moves until development is complete? Adam 2.0 against itself. usage: node speed.js
global.self = global; global.window = global;
require('../../../practice/chess.js'); require('../book.js'); const Adam2 = require('../adam2.js');
for (const opening of ['', 'O01']) {
  const g = new Chess(), moves = [], done = {}, n = { w: 0, b: 0 };
  while (moves.length < 30 && !(done.w && done.b) && !g.game_over()) {
    const c = g.turn(), r = Adam2.think(g.fen(), { moves, opening }); n[c]++;
    const m = g.move(r.san); moves.push(m.from + m.to + (m.promotion || ''));
    const d = Adam2.dev(g, c); if (!done[c] && d.minors === 4 && d.castled && d.connected) done[c] = n[c];
  }
  console.log(opening || 'no opening', '| complete after: white', done.w || '-', 'black', done.b || '-', '|', g.history().join(' '));
}
