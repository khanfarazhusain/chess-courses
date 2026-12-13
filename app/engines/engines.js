/* Chess engines for the app: Stockfish 19 (lite, single thread) and Maia-3 23M (human-like, by rating).
 *
 * Nothing is downloaded until the player agrees. Each engine runs in its own Web Worker, started the
 * first time it is asked for a move. Its files are kept in the Cache API ('chess-engines-v1'), and sw.js
 * serves them from there, so both engines work offline after the first download.
 *
 *   Engines.info()                         -> {stockfish:{label,mb,cached}, maia:{...}}
 *   Engines.download('maia', onProgress)   -> fetch and save the files (onProgress(doneBytes, totalBytes))
 *   Engines.remove('maia')                 -> delete the saved files and stop the worker
 *   Engines.bestMove('stockfish', fen, {elo:1800} | {skill:10}, movetime:800 | depth:12)
 *        -> {bestmove:'e2e4', san, score:{cp|mate}, depth, ms}
 *   Engines.bestMove('maia', fen, {elo:1500, oppElo:1500, temperature:0, multiPv:5})
 *        -> {bestmove, san, moves:[{uci,san,p}], wdl:{win,draw,loss}, ms}
 * A call for an engine that is not downloaded yet throws an Error with code 'NEEDS_DOWNLOAD'.
 */
(function () {
  const CACHE = 'chess-engines-v1';
  const base = new URL('.', document.currentScript.src).href;           // .../app/engines/
  const abs = p => new URL(p, base).href;
  // Maia-3 23M converted to ONNX (fp16 weights, fp32 inputs/outputs) by bqrio, pinned to one commit and
  // checked by SHA-256 so the file can never change under us. Weights: UofTCSSLab/Maia3-23M (AGPL-3.0).
  const MAIA_REV = '923df9a2e9396b54a09b168bb858ebbd5e5b76bc';
  const MAIA_URL = `https://huggingface.co/bqrio/maia3-onnx/resolve/${MAIA_REV}/maia3-23m.fp16.onnx`;
  const MAIA_SHA = 'c093e4c54ead1ca51a4a52135c0f21f64b8639a0469d128fea0d0cdeb6fac1c7';

  const DEF = {
    stockfish: { label: 'Stockfish 19 (lite)', files: [
      ['stockfish/stockfish-19-lite-single.js', 28360], ['stockfish/stockfish-19-lite-single.wasm', 1845971]] },
    maia: { label: 'Maia-3 (human-like)', files: [
      ['maia-worker.js', 7000], ['../practice/chess.js', 60000],
      ['ort/ort.wasm.min.js', 53796], ['ort/ort-wasm-simd-threaded.mjs', 24738], ['ort/ort-wasm-simd-threaded.wasm', 14848852],
      [MAIA_URL, 45790054]] },
  };
  const urls = name => DEF[name].files.map(f => abs(f[0]));
  const bytes = name => DEF[name].files.reduce((s, f) => s + f[1], 0);
  const mb = name => Math.round(bytes(name) / 1e5) / 10;

  async function isCached(name) {
    if (!('caches' in self)) return false;
    const c = await caches.open(CACHE);
    for (const u of urls(name)) if (!(await c.match(u))) return false;
    return true;
  }

  async function info() {
    const out = {};
    for (const n of Object.keys(DEF)) out[n] = { label: DEF[n].label, note: DEF[n].note || '', mb: mb(n), cached: await isCached(n) };
    return out;
  }

  async function download(name, onProgress) {
    const c = await caches.open(CACHE), total = bytes(name);
    let done = 0;
    for (const [p, size] of DEF[name].files) {
      const u = abs(p);
      if (await c.match(u)) { done += size; onProgress && onProgress(done, total); continue; }
      const r = await fetch(u, { cache: 'no-store' });
      if (!r.ok) throw new Error(`Download failed (${r.status}) for ${p.split('/').pop()}`);
      // read it in pieces so the screen can show progress
      const reader = r.body.getReader(), parts = []; let got = 0;
      for (;;) {
        const { done: end, value } = await reader.read(); if (end) break;
        parts.push(value); got += value.length; onProgress && onProgress(done + Math.min(got, size), total);
      }
      const blob = new Blob(parts, { type: r.headers.get('content-type') || '' });
      const want = u === MAIA_URL ? MAIA_SHA : (DEF[name].sha || {})[p];
      if (want) {
        const d = await crypto.subtle.digest('SHA-256', await blob.arrayBuffer());
        const hex = [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('');
        if (hex !== want) throw new Error(`The ${DEF[name].label} file did not match its checksum. Try again.`);
      }
      await c.put(u, new Response(blob, { headers: { 'content-type': r.headers.get('content-type') || '' } }));
      done += size; onProgress && onProgress(done, total);
    }
    return true;
  }

  async function remove(name) {
    stop(name);
    const c = await caches.open(CACHE);
    // chess.js is shared with the Practice tab; it lives in the app cache too, so removing it here is harmless.
    // Files another downloaded engine also uses (ONNX Runtime: Maia-3 and Lc0) are kept.
    const others = new Set();
    for (const n of Object.keys(DEF)) if (n !== name && await isCached(n)) urls(n).forEach(u => others.add(u));
    for (const u of urls(name)) if (!others.has(u)) await c.delete(u);
  }

  /* ---------- workers ---------- */
  const W = {};                                             // name -> {worker, ready:Promise, ...}
  function stop(name) { if (W[name]) { W[name].worker.terminate(); delete W[name]; } }

  function needDownload(name) {
    const e = new Error(`${DEF[name].label} needs a one-time download of about ${mb(name)} MB`);
    e.code = 'NEEDS_DOWNLOAD'; e.engine = name; e.mb = mb(name); return e;
  }

  // Stockfish speaks UCI over postMessage. One search at a time; calls queue up.
  function sfStart() {
    const w = new Worker(abs('stockfish/stockfish-19-lite-single.js'));
    const s = { worker: w, listeners: [], queue: Promise.resolve() };
    w.onmessage = e => { const line = String(e.data); s.listeners.slice().forEach(f => f(line)); };
    s.send = cmd => w.postMessage(cmd);
    s.wait = test => new Promise(res => { const f = line => { if (test(line)) { s.listeners.splice(s.listeners.indexOf(f), 1); res(line); } }; s.listeners.push(f); });
    s.ready = (async () => { s.send('uci'); await s.wait(l => l === 'uciok'); s.send('isready'); await s.wait(l => l === 'readyok'); })();
    return s;
  }

  async function sfMove(fen, o) {
    const s = W.stockfish || (W.stockfish = sfStart());
    await s.ready;
    const job = s.queue.then(async () => {
      if (o.elo) {
        s.send('setoption name Skill Level value 20');
        s.send('setoption name UCI_LimitStrength value true');
        s.send(`setoption name UCI_Elo value ${Math.max(1320, Math.min(3190, Math.round(o.elo)))}`);
      } else {
        s.send('setoption name UCI_LimitStrength value false');
        s.send(`setoption name Skill Level value ${o.skill == null ? 20 : Math.max(0, Math.min(20, o.skill))}`);
      }
      s.send('isready'); await s.wait(l => l === 'readyok');
      s.send(`position fen ${fen}`);
      let score = null, depth = 0;
      const info = line => {
        const m = line.match(/^info .*?\bdepth (\d+).*?\bscore (cp|mate) (-?\d+)/);
        if (m && !/ lowerbound| upperbound/.test(line)) { depth = +m[1]; score = { [m[2]]: +m[3] }; }
      };
      s.listeners.push(info);
      const t0 = performance.now();
      s.send(o.depth ? `go depth ${o.depth}` : `go movetime ${o.movetime || 1000}`);
      const best = await s.wait(l => l.startsWith('bestmove'));
      s.listeners.splice(s.listeners.indexOf(info), 1);
      const uci = best.split(' ')[1];
      let san = null;
      if (window.Chess && uci && uci !== '(none)') {
        const ch = new Chess(fen), mv = ch.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
        san = mv && mv.san;
      }
      return { bestmove: uci === '(none)' ? null : uci, san, score, depth, ms: Math.round(performance.now() - t0) };
    });
    s.queue = job.catch(() => {});
    return job;
  }

  function maiaStart() {
    const w = new Worker(abs('maia-worker.js'));
    const s = { worker: w, n: 0, wait: {} };
    w.onmessage = e => { const d = e.data, p = s.wait[d.id]; if (!p) return; delete s.wait[d.id]; d.ok ? p.res(d) : p.rej(new Error(d.error)); };
    s.call = msg => new Promise((res, rej) => { const id = ++s.n; s.wait[id] = { res, rej }; w.postMessage({ ...msg, id }); });
    s.ready = s.call({ type: 'init', modelUrl: MAIA_URL, sha256: MAIA_SHA, cacheName: CACHE });
    s.ready.catch(() => stop('maia'));
    return s;
  }

  async function maiaMove(fen, o) {
    const s = W.maia || (W.maia = maiaStart());
    const init = await s.ready;
    const r = await s.call({ type: 'move', fen, elo: o.elo || 1500, oppElo: o.oppElo, temperature: o.temperature || 0, topP: o.topP || 1, multiPv: o.multiPv || 5 });
    r.backend = init.backend; delete r.id; delete r.ok;
    return r;
  }

  async function bestMove(name, fen, opts = {}) {
    if (!DEF[name]) throw new Error('Unknown engine ' + name);
    if (!W[name] && !(await isCached(name))) throw needDownload(name);
    if (DEF[name].move) return DEF[name].move(fen, opts);
    return name === 'stockfish' ? sfMove(fen, opts) : maiaMove(fen, opts);
  }

  // More engines (engines/more-engines.js) plug in here: def = {label, files:[[path, bytes]], sha:{path: hex},
  // move(fen, opts)}. Their worker goes in W[name] so stop() and remove() work for them too.
  function register(name, def) { DEF[name] = def; }
  const internals = { abs, W, CACHE };

  window.Engines = { info, isCached, download, remove, bestMove, stop, CACHE, register, internals, licences: [],
    sources: {
      stockfish: 'https://github.com/nmrugg/stockfish.js/tree/v19.0.2',
      maia: 'https://github.com/CSSLab/maia3',
      maiaOnnx: `https://huggingface.co/bqrio/maia3-onnx/tree/${MAIA_REV}`,
      app: 'https://github.com/khanfarazhusain/chess-courses',
    } };
})();
