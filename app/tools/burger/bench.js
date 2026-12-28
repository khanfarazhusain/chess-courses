#!/usr/bin/env node
/* How often does a coach find the first move of a Burger puzzle? Any move that Stockfish calls as good as the best one counts (app/burger/data).
     node app/tools/burger/bench.js <adam2|adam4|fhk> <shard>/<shards> <every nth puzzle> <out.json> */
const fs = require('fs'), path = require('path'), APP = path.join(__dirname, '../..'), S = require('../../burger/scan.js');
const [who, sh, nth, out] = process.argv.slice(2), [k, n] = sh.split('/').map(Number), dir = path.join(APP, 'burger/data');
const sq = c => S.sq(c.charCodeAt(0) - 63), mv = s => sq(s[0]) + sq(s[1]) + (s[2] ? 'qrbn'['!#$%'.indexOf(s[2])] : '');
const all = fs.readdirSync(dir).filter(f => /^[a-z]+-\d\.json$/.test(f)).sort().flatMap(f => JSON.parse(fs.readFileSync(path.join(dir, f))).map(r => ({ pack: f.slice(0, -5), id: r[0], rating: r[1], fen: r[2], best: r[3].split(' ')[0], pats: r[4], raw: r[5][0] }))).sort((a, b) => (a.id < b.id ? -1 : 1));
const L = all.filter((p, i) => i % +nth === 0).filter((p, i) => i % n === k);
let think;
if (who === 'fhk') { const call = require('../engines/fhk/node_worker.js')(); think = fen => call({ cmd: 'coach', fen, time: 3000 }).bestmove; }
else { global.window = global; global.self = global; const Adam = require(`../../engines/adam2/adam.js`); let M = null; if (who === 'adam4') { require('../../engines/adam4/adam-method-wasm.js'); M = require('../../engines/adam4/adam-method.js'); }
  think = fen => Adam.think(fen, who === 'adam4' ? { level: 5, method: 'course', search: M.AdamMethod || M } : { level: 5, method: 'course', all: true }).bestmove; }
const R = []; let t = Date.now();
for (const p of L) {
  let u = '', err = ''; try { u = think(p.fen); } catch (e) { err = String(e).slice(0, 200); }
  const V = {}; p.raw.split(',').forEach(x => { const m = x.match(/^([?-~]{2}[!#$%]?)(-?\d+)/); V[mv(m[1])] = +m[2]; }); const best = Math.max(...Object.values(V)), v = V[u], ok = v !== undefined && (best >= 900 ? v >= 500 : v >= best - 6 || (v >= 40 && v >= best * .6));
  R.push({ id: p.id, pack: p.pack, rating: p.rating, pats: p.pats, u, best: p.best, v, top: best, ok, err });
}
fs.writeFileSync(out, JSON.stringify(R)); console.log(who, R.filter(x => x.ok).length + '/' + R.length, Math.round((Date.now() - t) / L.length) + ' ms each', R.filter(x => x.err).slice(0, 2).map(x => x.err).join());
