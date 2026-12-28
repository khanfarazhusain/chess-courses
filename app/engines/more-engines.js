/* Two more engines for the app, added on top of engines.js (load this file right after it):
 *
 *   Patricia 5.1 (Adam Kulju, MIT) - a strong, aggressive alpha-beta engine with NNUE, about 4.9 MB.
 *     Engines.bestMove('patricia', fen, {elo: 500-3000} | {skill: 1-21}, movetime: 800 | depth: 12 | nodes: N)
 *       -> {bestmove, san, score:{cp|mate}, depth, ms}
 *     Strength below full uses Patricia's own "human" mode, which picks slightly worse moves on purpose.
 *
 *   Leela Chess Zero (Lc0, GPL-3.0) with the T1-256x10 distilled network, about 56 MB with ONNX Runtime
 *   (about 41 MB if Maia-3 is already downloaded, since they share ONNX Runtime).
 *     Engines.bestMove('lc0', fen, {nodes: 1-10000, movetime, history:[earlier fens], temperature, multiPv})
 *       -> {bestmove, san, moves:[{uci,san,p,visits}], wdl:{win,draw,loss}, q, nodes, ms}
 *     nodes is the strength setting: 1 node plays the network's first instinct; more nodes search deeper.
 *     Lc0 is NOT a human-like engine: it plays like a very strong engine (in studies its top move matches
 *     what humans played only about 26-46% of the time). For human-like play use Maia-3.
 */
(function () {
  const E = window.Engines, { abs, W, CACHE } = E.internals;
  const LC0_NET = 'lc0/t1-256x10-distilled-swa-2432500.onnx';
  // Patricia's own Elo for each Skill_Level 1-20 (from its uci.h); 21 = full strength
  const PATRICIA_ELO = [500, 800, 1000, 1200, 1300, 1400, 1500, 1600, 1700, 1800, 1900, 2000, 2100, 2200, 2300, 2400, 2500, 2650, 2800, 3000];

  function sanOf(fen, uci) {
    if (!window.Chess || !uci) return null;
    const mv = new Chess(fen).move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
    return mv && mv.san;
  }

  /* ---------- Patricia (UCI in a worker, like Stockfish) ---------- */
  function patStart() {
    const w = new Worker(abs('patricia-worker.js'));
    const s = { worker: w, listeners: [], queue: Promise.resolve() };
    w.onmessage = e => { const line = String(e.data); s.listeners.slice().forEach(f => f(line)); };
    s.send = cmd => w.postMessage(cmd);
    s.wait = test => new Promise((res, rej) => {
      const f = line => {
        if (line.startsWith('error ')) { s.listeners.splice(s.listeners.indexOf(f), 1); rej(new Error('Patricia could not start on this browser (it needs WebAssembly SIMD): ' + line.slice(6))); }
        else if (test(line)) { s.listeners.splice(s.listeners.indexOf(f), 1); res(line); }
      };
      s.listeners.push(f);
    });
    s.ready = (async () => { s.send('uci'); await s.wait(l => l === 'uciok'); s.send('isready'); await s.wait(l => l === 'readyok'); })();
    s.ready.catch(() => E.stop('patricia'));
    return s;
  }

  async function patMove(fen, o = {}) {
    const s = W.patricia || (W.patricia = patStart());
    await s.ready;
    const job = s.queue.then(async () => {
      let skill = 21;
      if (o.elo) {                        // nearest of Patricia's levels; above 3000 = full strength
        skill = o.elo > 3000 ? 21 : 1 + PATRICIA_ELO.reduce((b, e, i) => Math.abs(e - o.elo) < Math.abs(PATRICIA_ELO[b] - o.elo) ? i : b, 0);
      } else if (o.skill != null) skill = Math.max(1, Math.min(21, Math.round(o.skill)));
      s.send(`setoption name Skill_Level value ${skill}`);
      s.send(`position fen ${fen}`);
      let score = null, depth = 0;
      const info = line => {
        const m = line.match(/^info multipv 1 depth (\d+).*?\bscore (cp|mate) (-?\d+)/);
        if (m && !/ lowerbound| upperbound/.test(line)) { depth = +m[1]; score = { [m[2]]: +m[3] }; }
      };
      s.listeners.push(info);
      const t0 = performance.now();
      const done = s.wait(l => l.startsWith('bestmove'));
      s.send(o.depth ? `go depth ${o.depth}` : o.nodes ? `go nodes ${o.nodes}` : `go movetime ${o.movetime || 1000}`);
      const best = await done;
      s.listeners.splice(s.listeners.indexOf(info), 1);
      const uci = best.split(' ')[1];
      const none = !uci || uci === '(none)' || uci === 'a1a1';
      return { bestmove: none ? null : uci, san: none ? null : sanOf(fen, uci), score, depth, skill,
        elo: skill === 21 ? null : PATRICIA_ELO[skill - 1], ms: Math.round(performance.now() - t0) };
    });
    s.queue = job.catch(() => {});
    return job;
  }

  /* ---------- Lc0 (network + small tree search in a worker, like Maia-3) ---------- */
  function lc0Start() {
    const w = new Worker(abs('lc0-worker.js'));
    const s = { worker: w, n: 0, wait: {} };
    w.onmessage = e => { const d = e.data, p = s.wait[d.id]; if (!p) return; delete s.wait[d.id]; d.ok ? p.res(d) : p.rej(new Error(d.error)); };
    s.call = msg => new Promise((res, rej) => { const id = ++s.n; s.wait[id] = { res, rej }; w.postMessage({ ...msg, id }); });
    s.ready = s.call({ type: 'init', modelUrl: abs(LC0_NET), cacheName: CACHE });
    s.ready.catch(() => E.stop('lc0'));
    return s;
  }

  async function lc0Move(fen, o = {}) {
    const s = W.lc0 || (W.lc0 = lc0Start());
    const init = await s.ready;
    const r = await s.call({ type: 'move', fen, history: o.history || [], nodes: o.nodes || 1, movetime: o.movetime || 0,
      temperature: o.temperature || 0, multiPv: o.multiPv || 5 });
    r.backend = init.backend; delete r.id; delete r.ok;
    return r;
  }

  E.register('patricia', {
    label: 'Patricia 5.1 (aggressive)',
    note: 'Strong attacking engine; set any rating from 500 to 3000.',
    files: [['patricia-worker.js', 1000], ['patricia/patricia.js', 12922], ['patricia/patricia.wasm', 4909302]],
    move: patMove,
  });
  E.register('lc0', {
    label: 'Leela Chess Zero (Lc0)',
    note: 'Very strong neural-network engine. Not human-like: its moves match human moves only about 26-46% of the time. For human-like play use Maia-3.',
    files: [['lc0-worker.js', 10448], ['../practice/chess.js', 60000],
      ['ort/ort.wasm.min.js', 53796], ['ort/ort-wasm-simd-threaded.mjs', 24738], ['ort/ort-wasm-simd-threaded.wasm', 14848852],
      [LC0_NET, 40521747]],
    sha: { [LC0_NET]: '7e0b1de7f3f6cf1c4becc8b9151cddf0ccec0ca9799999e40ac45b80d5dc9e7a' },
    move: lc0Move,
  });

  E.sources.patricia = 'https://github.com/Adam-Kulju/Patricia';
  E.sources.lc0 = 'https://github.com/LeelaChessZero/lc0';
  E.licences.push(prefix => `<b>Patricia 5.1</b> by Adam Kulju, MIT licence, compiled to WebAssembly for this app.
      Source: <a href="${E.sources.patricia}" target="_blank" rel="noopener">Adam-Kulju/Patricia</a> ·
      <a href="${prefix}engines/patricia/LICENSE.txt" target="_blank">MIT licence</a>.<br>
      <b>Leela Chess Zero</b> network T1-256x10-distilled-swa-2432500 by the LCZero project, GPL v3, converted to ONNX
      with lc0's own leela2onnx. Source: <a href="${E.sources.lc0}" target="_blank" rel="noopener">LeelaChessZero/lc0</a>,
      <a href="https://lczero.org/play/networks/bestnets/" target="_blank" rel="noopener">lczero.org networks</a> ·
      <a href="${prefix}engines/lc0/COPYING.txt" target="_blank">GPL v3</a>.`);
})();
