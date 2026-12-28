/* Reads the opening lessons (app/course/O*.json) and writes app/engines/fhk/fhk-openings.js: position -> opening.
 * Run it again when an opening lesson changes:  node app/tools/engines/fhk/build_openings.js */
const fs = require('fs'), path = require('path'), APP = path.join(__dirname, '../../..'), pos = {}, names = {};
const key = fen => { let h = 2166136261; for (const c of fen.split(' ').slice(0, 2).join(' ')) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return (h >>> 0).toString(36); };
const seen = {};
for (const f of fs.readdirSync(path.join(APP, 'course')).sort()) {
  const m = f.match(/^((O\d+)(V\d+)?)\.json$/); if (!m) continue;
  const j = JSON.parse(fs.readFileSync(path.join(APP, 'course', f), 'utf8')); names[m[1]] = j.title.replace(/ \((Opening|Variation)\)$/, '');
  const walk = o => { if (!o || typeof o !== 'object') return; if (Array.isArray(o)) return o.forEach(walk);
    for (const q of ['fen', 'fen0']) if (typeof o[q] === 'string') { const k = key(o[q]), p = o[q].split(' ').slice(0, 2).join(' '); if (seen[k] && seen[k] !== p) throw new Error('two positions with one key'); seen[k] = p; pos[k] = pos[k] || {}; pos[k][m[1]] = (pos[k][m[1]] || 0) + 1; }
    for (const q in o) if (q !== 'anim') walk(o[q]); };
  walk(j);
}
// a position belongs to a variation when only that one has it, to an opening when all its lessons are of that opening;
// one that two or three openings share names them all (Italian Game or Two Knights Defence); an opening that
// shows it in passing (under 15% of the boards) does not count, but
// the named ones must have 70% of the boards; the others are left out
const out = {}; for (const k in pos) { const sum = {}; let all = 0; for (const x in pos[k]) { sum[x.slice(0, 3)] = (sum[x.slice(0, 3)] || 0) + pos[k][x]; all += pos[k][x]; }
  const b = new Set(Object.keys(sum).filter(x => sum[x] >= all * 0.15).sort()), l = Object.keys(pos[k]).filter(x => b.has(x.slice(0, 3))); if (b.size && b.size <= 3 && [...b].reduce((n, x) => n + sum[x], 0) >= all * 0.7) out[k] = l.length === 1 ? l[0] : [...b].join('+'); }
out[key('rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b')] = 'O21';   // 1.d4 d5 2.c4: five openings start here, and its name is the Queen's Gambit
fs.writeFileSync(path.join(APP, 'engines/fhk/fhk-openings.js'), `/* Which opening a position belongs to. Written by app/tools/engines/fhk/build_openings.js from the opening lessons; do not edit by hand. */
(function (root) {
  const POS = ${JSON.stringify(out)};
  const NAMES = ${JSON.stringify(names)};
  const key = fen => { let h = 2166136261; for (const c of fen.split(' ').slice(0, 2).join(' ')) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return (h >>> 0).toString(36); };
  // the positions of the game, oldest first -> {ids, name, now: this very position is in the lesson}
  function find(fens) { for (let i = fens.length - 1; i >= 0; i--) { const id = POS[key(fens[i])]; if (id) { const ids = id.split('+'); return { ids, name: ids.map(x => NAMES[x]).join(' or '), now: i === fens.length - 1 }; } } return null; }
  const API = { find, NAMES };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.FHKOpenings = API;
})(typeof self !== 'undefined' ? self : this);
`);
console.log(Object.keys(out).length, 'positions', Object.keys(names).length, 'lessons');
