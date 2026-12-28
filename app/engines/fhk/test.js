/* FHK checks (test.html): the same page runs in the PC app, on GitHub Pages and on GitHub Actions
 * (app/tools/engines/fhk/run_test.mjs). Every engine runs through the app's own Engines, in its worker.
 *   FHKTest.files() | perft() | positions() | game({adam:'adam2'|'adam4', white:'fhk'|'adam2'|'adam4', fhkLevel, adamLevel, maxPlies, onMove}) */
window.FHKTest = (function () {
  const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  const hex = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(x => x.toString(16).padStart(2, '0')).join('');
  const norm = u => u && { from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] };

  // every file arrives, unchanged, and with the type and caching the server gives it
  async function files() {
    const v = await (await fetch('VERSION.json', { cache: 'no-cache' })).json(), rows = [];
    for (const [name, f] of Object.entries(v.files)) {
      const r = await fetch(name, { cache: 'no-cache' }), b = r.ok ? await r.arrayBuffer() : new ArrayBuffer(0);
      rows.push({ name, ok: r.ok && (await hex(b)) === (f.here_sha256 || f.upstream_sha256), status: r.status, bytes: b.byteLength,
        type: r.headers.get('content-type'), cache: r.headers.get('cache-control'), etag: !!r.headers.get('etag'), modified: !!r.headers.get('last-modified') });
    }
    return { ok: rows.every(r => r.ok), commit: v.commit, core: await Engines.fhk.core(), rows };
  }

  // move generator against the known numbers (chessprogramming.org/Perft_Results). This is the JavaScript core:
  // fhk.wasm has no way to ask it for a perft; its moves are checked in positions() and game() instead.
  const PERFT = [[START, 4, 197281], ['r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1', 3, 97862],
    ['8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1', 5, 674624], ['r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1', 4, 422333],
    ['rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1 8', 3, 62379]];
  function perft() {
    const count = (p, d) => { if (!d) return 1; const buf = new Int32Array(256), n = p.gen(buf, 0, false); let c = 0; for (let i = 0; i < n; i++) { if (!p.make(buf[i])) continue; c += count(p, d - 1); p.unmake(); } return c; };
    const rows = PERFT.map(([fen, depth, want]) => { const p = new MEEngine.Position(fen), t = performance.now(), got = count(p, depth); return { fen, depth, want, got, ok: got === want && p.fen() === fen, ms: Math.round(performance.now() - t) }; });
    return { ok: rows.every(r => r.ok), rows };
  }

  // Stockfish 19 (sf-worker.js) as the judge: how much worse is FHK's move than Stockfish's own?
  function judge() {
    const w = new Worker('sf-worker.js'); let on = () => {};
    w.onmessage = e => on(String(e.data));
    const ask = (cmds, end) => new Promise((res, rej) => { let score = null; const t = setTimeout(() => rej(new Error('Stockfish did not answer')), 60000);
      on = l => { const m = l.match(/ score (cp|mate) (-?\d+)/); if (m && !/bound/.test(l)) score = m[1] === 'cp' ? +m[2] : (+m[2] > 0 ? 30000 - m[2] : -30000 - m[2]); if (l.startsWith(end)) { clearTimeout(t); res({ line: l, score }); } };
      cmds.forEach(c => w.postMessage(c)); });
    return { ask, ready: ask(['uci', 'isready'], 'readyok'), stop: () => w.terminate() };
  }
  async function positions(onRow) {
    const all = (await (await fetch('positions.json')).json()).positions, sf = judge(), rows = []; await sf.ready;
    for (let i = 0; i < 20; i++) {                         // 20 fixed ones: every 14th of the 290
      const p = all[i * 14]; await Engines.fhk.newGame();
      const r = await Engines.fhk.analyze(p.fen, { depth: 12, time: 60000 });      // fixed depth, so a slow machine looks as far as a fast one
      const legal = !!new Chess(p.fen).move(norm(r.bestMove));
      const best = await sf.ask(['ucinewgame', `position fen ${p.fen}`, 'go depth 16'], 'bestmove'), sfMove = best.line.split(' ')[1];
      const mine = sfMove === r.bestMove ? best : await sf.ask([`position fen ${p.fen}`, `go depth 16 searchmoves ${r.bestMove}`], 'bestmove');
      const row = { n: i + 1, fen: p.fen, fhk: r.bestMove, san: r.san, eval: r.eval, reasons: r.reasons, saved: p.best, same: r.bestMove === p.best, legal, stockfish: sfMove, loss: Math.max(0, best.score - mine.score), ms: r.ms };
      rows.push(row); onRow && onRow(row);
    }
    sf.stop();
    return { ok: rows.every(r => r.legal && r.reasons.length), same: rows.filter(r => r.same).length, likeStockfish: rows.filter(r => r.fhk === r.stockfish).length, within50: rows.filter(r => r.loss <= 50).length, rows };
  }

  // a whole game through the same calls as the Play tab. gap = the longest time the page itself stood still.
  async function game(o = {}) {
    const adam = o.adam || 'adam2', white = o.white || 'fhk', side = { w: white, b: white === 'fhk' ? adam : 'fhk' }, c = new Chess(), fens = [c.fen()], moves = [], ms = { fhk: [], [adam]: [] };
    let illegal = 0, gap = 0, at = performance.now(); const tick = setInterval(() => { const n = performance.now(); gap = Math.max(gap, n - at); at = n; }, 20);
    while (!c.game_over() && moves.length < (o.maxPlies || 400)) {
      const id = side[c.turn()], t = performance.now();
      const r = await Engines.bestMove(id, c.fen(), { level: id === 'fhk' ? o.fhkLevel || 4 : o.adamLevel || 5, moves: moves.slice(), fens: fens.slice(0, -1), moveOnly: true });
      const m = c.move(norm(r.bestmove) || {}); if (!m) { illegal++; break; }
      ms[id].push(performance.now() - t); moves.push(r.bestmove); fens.push(c.fen()); o.onMove && o.onMove(c, m);
    }
    clearInterval(tick);
    const result = c.in_checkmate() ? (c.turn() === 'w' ? '0-1' : '1-0') : c.game_over() ? '1/2-1/2' : '*', avg = l => Math.round(l.reduce((a, b) => a + b, 0) / (l.length || 1));
    const why = c.in_checkmate() ? 'checkmate' : c.in_stalemate() ? 'stalemate' : c.insufficient_material() ? 'not enough pieces' : c.in_threefold_repetition() ? 'repetition' : c.in_draw() ? '50 moves' : illegal ? 'illegal move' : 'stopped';
    return { ok: !illegal && result !== '*', white: side.w, black: side.b, fhkLevel: o.fhkLevel || 4, adamLevel: o.adamLevel || 5, result, why, plies: moves.length, illegal,
      avgMs: { fhk: avg(ms.fhk), [adam]: avg(ms[adam]) }, longestPageStallMs: Math.round(gap), pgn: c.pgn(), fen: c.fen() };
  }
  return { files, perft, positions, game };
})();
