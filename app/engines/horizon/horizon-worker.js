/* Horizon's Web Worker. The search is horizon-engine.js; the explanations are the coach layer FHK uses too
 * (engines/fhk/fhk-coach.js and the course rules), fed with Horizon's own moves, values and lines.
 *   in: {id, cmd:'think'|'coach'|'explain'|'newgame'|'core', fen, fens, moves, uci, time, depth, book}    out: {id, ok, result} */
importScripts('horizon-engine.js', '../fhk/me-engine.js', '../fhk/me-explain.js', 'horizon-core.js', '../fhk/fhk-analyze.js', '../adam2/adam-book.js', 'horizon-book.js');
function coachReady() {
  if (typeof FHKCoach !== 'undefined') return;
  self.window = self;                                      // chess.js puts Chess on window
  importScripts('../../practice/chess.js', ...['core', 'rules', 'motifs', 'search-wasm', 'search', 'weights', 'judgment'].map(f => '../adam2/adam-' + f + '.js'), '../adam2/adam.js',
    ...['more', 'openings', 'ideas', 'verified', 'coach'].map(f => '../fhk/fhk-' + f + '.js'));
}
/* The course's opening book, as in Horizon's own app: one of its two most frequent moves. The course also shows mistakes,
 * so a move is only taken when Horizon itself finds it less than half a pawn worse than its best move. That was checked
 * beforehand (horizon-book.js), so a book move is played at once. */
let bookAt = null;
function bookMove(d, any) {
  const L = AdamBook.pos[d.fen.split(' ').slice(0, 4).join(' ')]; if (!L) return null;
  if (HorizonBook.lines === AdamBook.lines) {
    if (!bookAt) bookAt = new Map(Object.keys(AdamBook.pos).map((k, i) => [k, HorizonBook.v[i]]));
    const v = bookAt.get(d.fen.split(' ').slice(0, 4).join(' ')), ok = L.slice(0, 2).map((x, i) => [x, v[i]]).filter(x => x[1] !== null); if (!ok.length) return null;
    const [[uci, times, lesson], score] = ok[any ? Math.floor(Math.random() * ok.length) : 0]; return { uci, times, lesson, score };
  }
  // another book than the one that was checked: check the moves now
  const pos = new MEEngine.Position(d.fen), prev = FHKAnalyze.before(d.fens), main = FHKAnalyze.go(pos, null, { time: 150, prev });
  const good = L.slice(0, 2).filter(([u]) => { const m = pos.parseUci(u); return m && (m === main.move || main.score - FHKAnalyze.go(pos, null, { time: 150, moves: [m], prev }).score < 50); });
  if (!good.length) return null;
  const [uci, times, lesson] = good[any ? Math.floor(Math.random() * good.length) : 0];
  return { uci, times, lesson, score: main.score };
}
/* How Horizon values a position, for the explanation: the pieces, and a bonus or a minus for the square each one stands on (its own tables).
 * It counts where its line ends, after the captures that still pay (its quiet search), so the sum is the value it gives the move. */
const PIECE = ['', 'pawn', 'knight', 'bishop', 'rook', 'queen', 'king'], bonus = (p, q) => PST[Math.abs(p)][p > 0 ? q : q ^ 56], sqOf = q => 'abcdefgh'[q & 7] + (8 - (q >> 3));
function sums(h, me) {
  const s = { mat: 0, sq: 0 };
  h.board.forEach((p, q) => { if (p) { const k = Math.sign(p) === me ? 1 : -1; s.mat += k * (Math.abs(p) === 6 ? 0 : PIECE_VALUES[Math.abs(p)]); s.sq += k * bonus(p, q); } });
  return s;
}
function counting(r, fen) {
  const pos = new MEEngine.Position(fen), h = FHKW.convert(pos), me = h.side, legal = pos.legalMoves(), out = { now: sums(h, me) };
  // the order in which it tries the captures: the biggest piece first, taken by the smallest
  const L = generatePseudoMoves(h.board, h.side, h.castle, h.ep, true).filter(m => h.board[(m >> 6) & 63]), sc = scoreMoves(h.board, L, 0);
  out.order = L.map((m, i) => ({ q: legal.find(x => pos.uci(x) === FHKW.uciOf(m)), v: sc[i], takes: PIECE[Math.abs(h.board[(m >> 6) & 63])], by: PIECE[Math.abs(h.board[m & 63])] })).filter(x => x.q).sort((a, b) => b.v - a.v).slice(0, 5).map(x => ({ uci: pos.uci(x.q), san: pos.san(x.q), takes: x.takes, by: x.by }));
  // my worst-placed piece now (no pawn, no king), and the best square it can go to by its table
  let w = null; h.board.forEach((p, q) => { const t = Math.abs(p); if (p && Math.sign(p) === me && t > 1 && t < 6 && (!w || bonus(p, q) < w.v)) w = { q, p, v: bonus(p, q) }; });
  if (w && w.v < 0) { const to = legal.map(m => ({ m, u: pos.uci(m) })).filter(x => x.u.slice(0, 2) === sqOf(w.q)).map(x => ({ san: pos.san(x.m), uci: x.u, v: bonus(w.p, (8 - x.u[3]) * 8 + x.u.charCodeAt(2) - 97) })).sort((a, b) => b.v - a.v)[0]; out.worst = { piece: PIECE[Math.abs(w.p)], sq: sqOf(w.q), v: w.v, to: to && to.v > w.v ? to : null }; }
  const p = new MEEngine.Position(fen); for (const u of r.pv) { const m = p.parseUci(u); if (!m) break; p.make(m); }
  if (!p.legalMoves().length) return Object.assign(out, { mate: p.inCheck() });
  out.extra = [];
  for (let n = 0; n < 12; n++) {
    const z = FHKW.convert(p); FHKW.limit(200); const rest = quiesce(z.board, z.side, z.castle, z.ep, -100000, 100000); if (rest === evaluate(z.board, z.side)) break;
    const next = p.legalMoves().find(m => { const c = new MEEngine.Position(p.fen()); c.make(m); if (c.b.filter(x => x && x !== 7).length === p.b.filter(x => x && x !== 7).length) return false; const y = FHKW.convert(c); FHKW.limit(200); return -quiesce(y.board, y.side, y.castle, y.ep, -100000, 100000) === rest; });
    if (!next) break; out.extra.push(p.san(next)); p.make(next);
  }
  out.end = sums(FHKW.convert(p), me); return out;
}
onmessage = function (e) {
  const d = e.data || {}; let result;
  try {
    if (d.cmd === 'newgame') { FHKW.clear(); result = true; }
    else if (d.cmd === 'core') result = 'horizon';
    else if (d.cmd === 'think') {
      const t = Date.now(), b = d.book ? bookMove(d, true) : null, pos = b && new MEEngine.Position(d.fen);
      result = b ? { bestmove: b.uci, san: pos.san(pos.parseUci(b.uci)), eval: b.score, score: FHKAnalyze.scoreOf(b.score), evalText: MEExplain.scoreText(b.score), depth: 0, nodes: 0, pv: [b.uci], line: [], book: b, ms: Date.now() - t }
        : FHKAnalyze.think(Object.assign({}, d, { reasons: false }), null);
    } else if (d.cmd === 'coach' || d.cmd === 'explain') {
      coachReady();
      const b = d.cmd === 'coach' ? bookMove(d) : null, uci = d.uci || (b && b.uci) || null;
      result = FHKCoach[d.cmd](d.cmd === 'coach' ? Object.assign({}, d, { uci }) : d, null);
      const at = AdamBook.pos[d.fen.split(' ').slice(0, 4).join(' ')], hit = d.cmd === 'coach' && at && at.find(x => x[0] === uci);
      if (d.cmd === 'coach' && result.coach) { result.coach.count = counting(result, d.fen); result.coach.book = (at || []).slice(0, 4).map(([u, n, l]) => { const q = new Chess(d.fen), m = q.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); return m && { uci: u, san: m.san, times: n, lesson: l, played: u === result.bestmove }; }).filter(Boolean); }
      if (hit && result.reasons) result.reasons.push(`It is a move from the course's opening book (lesson ${hit[2]}).`);
    }
    if (result && typeof result === 'object') { result.by = 'Horizon'; result.core = 'horizon'; }
    postMessage({ id: d.id, ok: true, result });
  } catch (err) { postMessage({ id: d.id, ok: false, error: String(err && err.message || err) }); }
};
