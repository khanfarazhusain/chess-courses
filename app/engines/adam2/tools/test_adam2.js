// usage: node test_adam2.js
global.self = global; global.window = global;
const path = require('path'), at = f => require(path.join(__dirname, f));
global.Chess = at('../../../practice/chess.js').Chess || global.Chess; at('../book.js');
const Adam2 = at('../adam2.js');
const play = (sans, opening) => { const g = new Chess(), moves = []; for (const s of sans.split(' ').filter(Boolean)) { const m = g.move(s); if (!m) throw new Error('bad ' + s); moves.push(m.from + m.to + (m.promotion || '')); } return Adam2.think(g.fen(), { moves, opening }); };
let bad = 0;
const t = (name, r, ok) => { if (!ok(r)) bad++; console.log(ok(r) ? 'ok  ' : 'FAIL', name.padEnd(44), r.san, '|', r.mode, '|', r.ms + ' ms'); };
t('Italian: follows the line', play('e4 e5 Nf3 Nc6', 'O01'), r => r.san === 'Bc4');
t('Italian chosen, 1...c5: another course line', play('e4 c5', 'O01'), r => /course line/.test(r.mode));
t('takes a free knight', play('e4 Nc6 c3 Nb4', 'O01'), r => r.san === 'cxb4' && r.mode.includes('pawn takes'));
t('takes a free queen', play('e4 e5 Nf3 Qg5', 'O01'), r => r.san === 'Nxg5');
t('stops the Scholar mate', play('e4 e5 Qh5 Nc6 Bc4', ''), r => ['g6', 'Qe7', 'Qf6', 'Nh6'].includes(r.san));
t('odd move: still safe', play('e4 h6 d4 a6', 'O01'), r => r.loop.length >= 4);
t('34 opening points reported', play('e4 e5', 'O01'), r => r.points.length === 34);
t('middlegame points checked', Adam2.think('r2q1rk1/pp2bppp/2n1bn2/3p4/3P4/2NBBN2/PP3PPP/R2Q1RK1 w - - 0 25'), r => r.points.length > 80 && r.points.filter(p => p.status === 'followed').length > 8);
t('pawn takes the piece (middlegame)', Adam2.think('r2q1rk1/pp2bppp/2n5/3p4/3n4/2P1P3/PP3PPP/R1BQ1RK1 w - - 0 22'), r => /^(c|e)xd4$/.test(r.san) && r.mode.includes('pawn takes'));
t('pawn takes piece in an endgame', Adam2.think('6k1/5ppp/8/3r4/4P3/8/5PPP/6K1 w - - 0 40'), r => r.san === 'exd5');
process.exit(bad ? 1 : 0);
