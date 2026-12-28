/* Chess engines and bots for the app: Stockfish 19 (lite, single thread), Maia-3 23M (human-like, by rating),
 * ChessDS DSC-23M-FEN (human-like, master level) and chess-autocomplete 91M / 350M (human-like, reads the game's moves).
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
 *   Engines.bestMove('dsc', fen, {whiteElo:2500, blackElo:2500, timeControl:'classical', history:[fens before], temperature:0})
 *        -> {bestmove, san, moves:[{uci,san,p}], wdl:{win,draw,loss}, ms}
 *   Engines.bestMove('ac91', fen, {moves:['e2e4',...from the start], whiteElo:1500, blackElo:1500, timeControl:'rapid'})
 *        -> {bestmove, san, moves:[{uci,san,p}], ms, backend:'webgpu'|'wasm'}   ('ac350' is the same, bigger)
 *   Engines.check('ac350')                 -> {ok, warn:[...]} storage / memory / WebGPU notes before a download
 * A call for an engine that is not downloaded yet throws an Error with code 'NEEDS_DOWNLOAD'.
 * chess-autocomplete reads the whole game, so it needs opts.moves; a position given only as a FEN is refused.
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

  // ChessDS DSC-23M-FEN: weights by Albert W. Hamood / ChessDS (CC BY 4.0), converted to ONNX for this app
  // (fp16 weights, fp32 compute) by engines/tools/dsc_to_onnx.py and served from this site.
  const DSC_FILE = 'dsc/dsc-23m-fen.fp16.onnx';
  const DSC_SHA = '958f0259050e2f8da21798daa4baaa47f8794c0391bd385c8bd58c2651de2aee';
  // chess-autocomplete by Alfredvc (Apache-2.0): the official int8 ONNX files, pinned to one commit, checked by SHA-256.
  const AC = {
    ac91: { rev: '681beddd0d10d1d8838416e91b682ae18c25291b', repo: 'Alfredvc/chess-autocomplete-v1-91m', size: 115602893,
      sha: '7776cd67fef61fb5718cadf906af12d25edc2c2223651a8747fd9b6101dbe1fb' },
    ac350: { rev: 'c57ff191881114ab60021031c903a7a93b056aaf', repo: 'Alfredvc/chess-autocomplete-v1-350m', size: 357434586,
      sha: '2640beea0d8d517f7b101f1317f219588cbddf68fac202655e9e5ae2e4c21fe9' },
  };
  const acUrl = n => `https://huggingface.co/${AC[n].repo}/resolve/${AC[n].rev}/model-int8-blk128-last.onnx`;
  // the WebGPU build of ONNX Runtime Web (also runs on WASM when a phone has no WebGPU)
  const ORT_GPU = [['ort/ort.webgpu.min.js', 70811], ['ort/ort-wasm-simd-threaded.asyncify.mjs', 53457],
    ['ort/ort-wasm-simd-threaded.asyncify.wasm', 28747738]];
  const ORT_WASM = [['ort/ort.wasm.min.js', 53796], ['ort/ort-wasm-simd-threaded.mjs', 24738], ['ort/ort-wasm-simd-threaded.wasm', 14848852]];

  // files: [path or URL, size in bytes, SHA-256 (checked for the model files)]
  const DEF = {
    stockfish: { label: 'Stockfish 19 (lite)', files: [
      ['stockfish/stockfish-19-lite-single.js', 28360], ['stockfish/stockfish-19-lite-single.wasm', 1845971]] },
    maia: { label: 'Maia-3 (human-like)', files: [
      ['maia-worker.js', 7000], ['../practice/chess.js', 60000], ...ORT_WASM, [MAIA_URL, 45790054, MAIA_SHA]] },
    dsc: { label: 'DSC (human-like, master level)', files: [
      ['dsc-worker.js', 7000], ['../practice/chess.js', 60000], ...ORT_WASM, [DSC_FILE, 45298649, DSC_SHA]] },
    ac91: { label: 'chess-autocomplete 91M (human-like)', gpu: true, files: [
      ['autocomplete-worker.js', 7000], ['../practice/chess.js', 60000], ...ORT_GPU, [acUrl('ac91'), AC.ac91.size, AC.ac91.sha]] },
    ac350: { label: 'chess-autocomplete 350M (bigger, for computers)', gpu: true, big: true, files: [
      ['autocomplete-worker.js', 7000], ['../practice/chess.js', 60000], ...ORT_GPU, [acUrl('ac350'), AC.ac350.size, AC.ac350.sha]] },
  };
  const modelFile = name => DEF[name].files.find(f => f[2]);
  const urls = name => DEF[name].files.map(f => abs(f[0]));
  const bytes = name => DEF[name].files.reduce((s, f) => s + f[1], 0);
  const mb = name => Math.round(bytes(name) / 1e5) / 10;
  async function isCached(name) {
    if (DEF[name] && DEF[name].builtin) return true;          // built into the app (Adam): nothing to download
    if (!('caches' in self)) return false;
    const c = await caches.open(CACHE);
    for (const u of urls(name)) if (!(await c.match(u))) return false;
    return true;
  }

  async function info() {
    const out = {};
    for (const n of Object.keys(DEF)) out[n] = { label: DEF[n].label, note: DEF[n].note || '', mb: mb(n), cached: await isCached(n), gpu: !!DEF[n].gpu, big: !!DEF[n].big, builtin: !!DEF[n].builtin };
    return out;
  }

  const hex = async buf => [...new Uint8Array(await crypto.subtle.digest('SHA-256', buf))].map(b => b.toString(16).padStart(2, '0')).join('');

  // Before a download: is there room, and will it run here? Warnings only; the player decides.
  async function check(name) {
    const warn = [], need = bytes(name);
    try {
      const e = await navigator.storage.estimate();
      if (e && e.quota && e.quota - e.usage < need * 1.2) warn.push(`This phone may not have room: it needs about ${mb(name)} MB free for the app.`);
    } catch (_) {}
    if (DEF[name].gpu) {
      let gpu = false;
      try { gpu = !!(navigator.gpu && await navigator.gpu.requestAdapter()); } catch (_) {}
      if (!gpu) warn.push('This browser has no WebGPU, so this bot will run on the processor and can take a few seconds per move.');
    }
    const mem = navigator.deviceMemory;                    // Chrome only, rounded GB
    if (DEF[name].big && mem && mem < 8) warn.push(`This device reports about ${mem} GB of memory. The 350M model needs a lot of memory and may not load; the 91M model is the safer choice.`);
    return { ok: true, warn };
  }

  async function download(name, onProgress) {
    const c = await caches.open(CACHE), total = bytes(name);
    let done = 0;
    for (const [p, size, sha] of DEF[name].files) {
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
      // SHA-256: the third item of a files entry, or def.sha[path] (engines added by more-engines.js)
      const want = sha || (DEF[name].sha || {})[p];
      if (want && (await hex(await blob.arrayBuffer())) !== want) throw new Error(`The ${DEF[name].label} file did not match its checksum. Try again.`);
      try { await c.put(u, new Response(blob, { headers: { 'content-type': r.headers.get('content-type') || '' } })); }
      catch (e) { throw new Error('The browser could not save the file (' + (e.message || e) + '). There may not be enough storage space, or this is a private window'); }
      done += size; onProgress && onProgress(done, total);
    }
    return true;
  }

  async function remove(name) {
    stop(name);
    const c = await caches.open(CACHE);
    // keep files another downloaded engine still uses (ONNX Runtime, chess.js, the worker)
    const keep = new Set();
    for (const n of Object.keys(DEF)) if (n !== name && (await isCached(n))) urls(n).forEach(u => keep.add(u));
    for (const u of urls(name)) if (!keep.has(u)) await c.delete(u);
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
      let score = null, depth = 0, pv = [];
      const info = line => {
        const m = line.match(/^info .*?\bdepth (\d+).*?\bscore (cp|mate) (-?\d+)/);
        if (m && !/ lowerbound| upperbound/.test(line)) { depth = +m[1]; score = { [m[2]]: +m[3] }; const p = line.match(/ pv (.+)$/); if (p) pv = p[1].trim().split(' '); }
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
      return { bestmove: uci === '(none)' ? null : uci, san, score, depth, pv, ms: Math.round(performance.now() - t0) };
    });
    s.queue = job.catch(() => {});
    return job;
  }

  const WORKER = { maia: 'maia-worker.js', dsc: 'dsc-worker.js', ac91: 'autocomplete-worker.js', ac350: 'autocomplete-worker.js' };
  function nnStart(name, extra) {
    const w = new Worker(abs(WORKER[name])), [file, , sha] = modelFile(name);
    const s = { worker: w, n: 0, wait: {} };
    w.onmessage = e => {
      const d = e.data, p = s.wait[d.id]; if (!p) return; delete s.wait[d.id];
      if (d.ok) p.res(d); else { const err = new Error(d.error); if (d.code) err.code = d.code; p.rej(err); }
    };
    w.onerror = e => Object.values(s.wait).forEach(p => p.rej(new Error(e.message || 'The engine stopped')));
    s.call = msg => new Promise((res, rej) => { const id = ++s.n; s.wait[id] = { res, rej }; w.postMessage({ ...msg, id }); });
    s.ready = s.call({ type: 'init', modelUrl: abs(file), sha256: sha, cacheName: CACHE, ...extra });
    s.ready.catch(() => stop(name));
    return s;
  }

  async function nnMove(name, msg, extra) {
    const s = W[name] || (W[name] = nnStart(name, extra));
    const init = await s.ready;
    const r = await s.call({ type: 'move', ...msg });
    r.backend = init.backend; delete r.id; delete r.ok;
    return r;
  }

  const maiaMove = (fen, o) => nnMove('maia', { fen, elo: o.elo || 1500, oppElo: o.oppElo, temperature: o.temperature || 0, topP: o.topP || 1, multiPv: o.multiPv || 5 });
  const dscMove = (fen, o) => nnMove('dsc', { fen, whiteElo: o.whiteElo || o.elo || 2500, blackElo: o.blackElo || o.oppElo || o.whiteElo || o.elo || 2500,
    timeControl: o.timeControl || 'classical', history: o.history || [], temperature: o.temperature || 0, topP: o.topP || 1, multiPv: o.multiPv || 5 });
  function acMove(name, fen, o) {
    if (!Array.isArray(o.moves)) { const e = new Error('chess-autocomplete needs the game\'s moves from the start (opts.moves)'); e.code = 'NEEDS_MOVES'; throw e; }
    if (window.Chess && fen) {                    // the move list must lead to the position asked about
      const c = new Chess(); for (const u of o.moves) c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
      if (c.fen().split(' ').slice(0, 4).join(' ') !== fen.split(' ').slice(0, 4).join(' ')) throw new Error('The move list does not lead to this position');
    }
    return nnMove(name, { moves: o.moves, whiteElo: o.whiteElo || o.elo || 1500, blackElo: o.blackElo || o.oppElo || o.whiteElo || o.elo || 1500,
      timeControl: o.timeControl || 'rapid', temperature: o.temperature || 0, topP: o.topP || 1, multiPv: o.multiPv || 5, debug: !!o.debug },
      { backend: o.backend || 'auto' });
  }

  async function bestMove(name, fen, opts = {}) {
    if (!DEF[name]) throw new Error('Unknown engine ' + name);
    if (!W[name] && !(await isCached(name))) throw needDownload(name);
    if (DEF[name].move) return DEF[name].move(fen, opts);
    if (name === 'stockfish') return sfMove(fen, opts);
    if (name === 'maia') return maiaMove(fen, opts);
    if (name === 'dsc') return dscMove(fen, opts);
    return acMove(name, fen, opts);
  }

  // More engines (engines/more-engines.js) plug in here: def = {label, files:[[path, bytes]], sha:{path: hex},
  // move(fen, opts)}. Their worker goes in W[name] so stop() and remove() work for them too.
  function register(name, def) { DEF[name] = def; }
  const internals = { abs, W, CACHE };

  window.Engines = { info, isCached, check, download, remove, bestMove, stop, CACHE, register, internals, licences: [],
    sources: {
      stockfish: 'https://github.com/nmrugg/stockfish.js/tree/v19.0.2',
      maia: 'https://github.com/CSSLab/maia3',
      maiaOnnx: `https://huggingface.co/bqrio/maia3-onnx/tree/${MAIA_REV}`,
      dsc: 'https://github.com/ChessDS/chessds-dsc',
      dscWeights: 'https://huggingface.co/ChessDS/DSC-23M-FEN',
      ac: 'https://github.com/Alfredvc/chess-autocomplete',
      ac91: `https://huggingface.co/${AC.ac91.repo}/tree/${AC.ac91.rev}`,
      ac350: `https://huggingface.co/${AC.ac350.repo}/tree/${AC.ac350.rev}`,
      app: 'https://github.com/khanfarazhusain/chess-courses',
    } };
})();
