// The app's other engines, playable from Node, so that Adam can be matched against them (see match_adam.js).
// They are the app's own files and settings, at full strength:
//   stockfish  Stockfish 19 lite, 0.7 s a move          patricia  Patricia 5.1, full strength, 0.8 s a move
//   lc0        Leela, 50 nodes a move                   dsc       DSC-23M, copying players of 2800
//   ac91       chess-autocomplete 91M, copying 2500 (AC91_MODEL = path of its .onnx file)
//   fhk        FHK, 0.7 s a move; fhk:5000 = 5 s
//   horizon    Horizon with its opening book, 0.7 s a move; horizon:3000 = 3 s
// A number after a colon weakens it: stockfish:2500 and patricia:2500 (Elo), lc0:10 (nodes), dsc:2400, ac91:1500.
// The three networks need the package onnxruntime-node (same moves as the app's ONNX Runtime Web, faster).
const path = require('path'), fs = require('fs'), vm = require('vm');
const ENG = path.join(__dirname, '../..');
const NAMES = ['stockfish', 'patricia', 'lc0', 'dsc', 'ac91', 'fhk', 'horizon'];

function uci(send, onLine, setup, go) {                              // a UCI engine: one search at a time
  let test = null, done = null;
  onLine(l => { if (test && test(l)) { const f = done; test = null; f(l); } });
  const wait = t => new Promise(r => { test = t; done = r; });
  const ready = (async () => { let w = wait(l => l === 'uciok'); send('uci'); await w; setup.forEach(send); w = wait(l => l === 'readyok'); send('isready'); await w; })();
  return async ({ fen, opts }) => {
    await ready;
    const w = wait(l => l.startsWith('bestmove'));
    // the moves too, so that the engine sees repetitions
    send(opts.moves ? 'position startpos moves ' + opts.moves.join(' ') : 'position fen ' + fen); send(go);
    return (await w).split(' ')[1];
  };
}

function network(file, model, args) {                                // the app's own worker file, with ONNX Runtime from Node
  const ort = require('onnxruntime-node'), here = path.join(ENG, file), jobs = {};
  let n = 0;
  global.self = global; global.window = global;
  if (!global.navigator) global.navigator = {};
  global.location = { href: 'file://' + here };
  global.ort = { Tensor: ort.Tensor, env: { wasm: {} }, InferenceSession: { create: buf => ort.InferenceSession.create(buf, { intraOpNumThreads: 1, interOpNumThreads: 1 }) } };
  global.importScripts = (...l) => l.filter(f => !f.includes('ort/')).forEach(f => vm.runInThisContext(fs.readFileSync(path.join(ENG, f), 'utf8'), f));
  global.caches = { open: async () => ({ match: async p => ({ arrayBuffer: async () => { const b = fs.readFileSync(p); return b.buffer.slice(b.byteOffset, b.byteOffset + b.length); } }), delete: async () => {} }) };
  global.postMessage = d => { const j = jobs[d.id]; delete jobs[d.id]; d.ok ? j[0](d) : j[1](new Error(d.error)); };
  vm.runInThisContext(fs.readFileSync(here, 'utf8'), here);
  const call = msg => new Promise((a, b) => { const id = ++n; jobs[id] = [a, b]; global.onmessage({ data: { ...msg, id } }); });
  const ready = call({ type: 'init', modelUrl: model, cacheName: '', backend: 'wasm' });
  return async q => { await ready; return (await call({ type: 'move', ...args(q) })).bestmove; };
}

function own(folder, file, core, time) {                               // one of the app's own workers, its files read from disk
  const dir = path.join(ENG, folder);
  let answer = null;
  global.self = global;
  global.importScripts = (...l) => l.forEach(f => vm.runInThisContext(fs.readFileSync(path.join(dir, f), 'utf8'), f));
  global.XMLHttpRequest = class { open(m, f) { this.f = f; } send() { const b = fs.readFileSync(path.join(dir, this.f)); this.response = b.buffer.slice(b.byteOffset, b.byteOffset + b.length); this.status = 200; } };
  global.postMessage = d => { answer = d; };
  vm.runInThisContext(fs.readFileSync(path.join(dir, file), 'utf8'), file);
  const call = msg => { global.onmessage({ data: msg }); if (!answer.ok) throw new Error(answer.error); return answer.result; };
  if (call({ cmd: 'core' }) !== core) throw new Error(folder + ' does not run with its own core');
  return async ({ fen, opts }) => call({ cmd: 'think', fen, fens: opts.fens, time, book: true }).bestmove;
}

function open(spec) {
  const [name, v] = spec.split(':');
  if (name === 'stockfish') {
    const p = require('child_process').spawn(process.execPath, [path.join(ENG, 'stockfish/stockfish-19-lite-single.js')], { stdio: ['pipe', 'pipe', 'ignore'] });
    process.on('exit', () => p.kill());
    const on = f => { let rest = ''; p.stdout.on('data', d => { const l = (rest + d).split(/\r?\n/); rest = l.pop(); l.forEach(f); }); };
    return uci(s => p.stdin.write(s + '\n'), on, v ? ['setoption name UCI_LimitStrength value true', 'setoption name UCI_Elo value ' + v] : ['setoption name Skill Level value 20'], 'go movetime 700');
  }
  if (name === 'patricia') {
    const ELO = [500, 800, 1000, 1200, 1300, 1400, 1500, 1600, 1700, 1800, 1900, 2000, 2100, 2200, 2300, 2400, 2500, 2650, 2800, 3000];
    global.self = { location: { href: 'file://' + path.join(ENG, 'patricia/') } };
    let line = null; const mod = require(path.join(ENG, 'patricia/patricia.js'))({ locateFile: f => path.join(ENG, 'patricia', f), print: l => line(String(l)), printErr: () => {}, instantiateWasm: (im, ok) => { WebAssembly.instantiate(fs.readFileSync(path.join(ENG, 'patricia/patricia.wasm')), im).then(r => ok(r.instance, r.module)); return {}; } });
    const send = s => mod.then(m => m.ccall('patricia_cmd', null, ['string'], [s]));
    return uci(send, f => { line = f; }, ['setoption name Skill_Level value ' + (v ? ELO.indexOf(+v) + 1 : 21)], 'go movetime 800');
  }
  if (name === 'lc0') return network('lc0-worker.js', path.join(ENG, 'lc0/t1-256x10-distilled-swa-2432500.onnx'), q => ({ fen: q.fen, history: q.opts.fens, nodes: +v || 50 }));
  if (name === 'dsc') return network('dsc-worker.js', path.join(ENG, 'dsc/dsc-23m-fen.fp16.onnx'), q => ({ fen: q.fen, history: q.opts.fens, whiteElo: +v || 2800, timeControl: 'classical' }));
  if (name === 'fhk') return own('fhk', 'me-worker.js', 'wasm-net', +v || 700);
  if (name === 'horizon') return own('horizon', 'horizon-worker.js', 'horizon', +v || 700);
  if (name === 'ac91') return network('autocomplete-worker.js', process.env.AC91_MODEL, q => ({ moves: q.opts.moves, whiteElo: +v || 2500, timeControl: 'rapid' }));
  throw new Error('Unknown engine ' + spec);
}
module.exports = { open, is: s => NAMES.includes(s.split(':')[0]) };
