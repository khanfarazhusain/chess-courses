/* The app's FHK worker in Node: the same files, read from disk.  const call = require('./node_worker.js')(); call({cmd:'coach', fen, time}) */
const fs = require('fs'), path = require('path'), vm = require('vm'), dir = path.join(__dirname, '../../../engines/fhk');
module.exports = () => {
  let answer = null; const run = f => vm.runInThisContext(fs.readFileSync(path.join(dir, f), 'utf8'), path.join(dir, f));
  global.self = global; global.importScripts = (...l) => l.forEach(run); global.postMessage = d => { answer = d; };
  global.XMLHttpRequest = class { open(m, f) { this.f = f; } send() { const b = fs.readFileSync(path.join(dir, this.f)); this.response = b.buffer.slice(b.byteOffset, b.byteOffset + b.length); this.status = 200; } };
  run('me-worker.js');
  return msg => { global.onmessage({ data: msg }); if (!answer.ok) throw new Error(answer.error); return answer.result; };
};
