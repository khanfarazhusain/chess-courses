/* Horizon's Web Worker. The search is horizon-engine.js; the explanations are the coach layer FHK uses too
 * (engines/fhk/fhk-coach.js and the course rules), fed with Horizon's own moves, values and lines.
 *   in: {id, cmd:'think'|'coach'|'explain'|'newgame'|'core', fen, fens, moves, uci, time, depth, book}    out: {id, ok, result} */
importScripts('horizon-engine.js', '../fhk/me-engine.js', '../fhk/me-explain.js', 'horizon-core.js', '../fhk/fhk-analyze.js', '../adam2/adam-book.js');
function coachReady() {
  if (typeof FHKCoach !== 'undefined') return;
  self.window = self;                                      // chess.js puts Chess on window
  importScripts('../../practice/chess.js', ...['core', 'rules', 'motifs', 'search-wasm', 'search', 'weights', 'judgment'].map(f => '../adam2/adam-' + f + '.js'), '../adam2/adam.js',
    ...['more', 'openings', 'ideas', 'verified', 'coach'].map(f => '../fhk/fhk-' + f + '.js'));
}
/* The course's opening book, as in Horizon's own app: one of its two most frequent moves. The course also shows mistakes,
 * so a move is only taken when Horizon itself finds it less than half a pawn worse than its best move. */
function bookMove(d, any) {
  const L = AdamBook.pos[d.fen.split(' ').slice(0, 4).join(' ')]; if (!L) return null;
  const pos = new MEEngine.Position(d.fen), prev = FHKAnalyze.before(d.fens), main = FHKAnalyze.go(pos, null, { time: 150, prev });
  const good = L.slice(0, 2).filter(([u]) => { const m = pos.parseUci(u); return m && (m === main.move || main.score - FHKAnalyze.go(pos, null, { time: 150, moves: [m], prev }).score < 50); });
  if (!good.length) return null;
  const [uci, times, lesson] = good[any ? Math.floor(Math.random() * good.length) : 0];
  return { uci, times, lesson, score: main.score };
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
      if (hit && result.reasons) result.reasons.push(`It is a move from the course's opening book (lesson ${hit[2]}).`);
    }
    if (result && typeof result === 'object') { result.by = 'Horizon'; result.core = 'horizon'; }
    postMessage({ id: d.id, ok: true, result });
  } catch (err) { postMessage({ id: d.id, ok: false, error: String(err && err.message || err) }); }
};
