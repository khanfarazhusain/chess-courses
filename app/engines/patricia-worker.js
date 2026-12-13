/* Patricia worker: runs Patricia 5.1 by Adam Kulju (MIT), compiled to WebAssembly (with SIMD) for this app.
 * Build: tools/engines/patricia/build.sh. The wasm file has Patricia's three NNUE nets inside it.
 * Speaks UCI: post a command string, get every output line back as a string message
 * ("uciok", "readyok", "info ...", "bestmove e2e4"). A search runs to its limit before the next command.
 */
let ready = null, engine = null;
const queue = [];

function start() {
  importScripts('patricia/patricia.js');
  ready = Patricia({
    locateFile: f => new URL('patricia/' + f, self.location.href).href,
    print: line => self.postMessage(String(line)),
    printErr: () => {},
  }).then(m => { engine = m; });
  ready.catch(e => self.postMessage('error ' + (e && e.message || e)));
}

self.onmessage = async e => {
  if (!ready) start();
  queue.push(String(e.data));
  await ready;
  while (queue.length) engine.ccall('patricia_cmd', null, ['string'], [queue.shift()]);
};
