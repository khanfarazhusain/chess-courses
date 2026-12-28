/* Reads the opening lessons (app/course/O*.json) and writes app/engines/fhk/fhk-openings.js: position -> opening.
 * Run it again when an opening lesson changes:  node app/tools/engines/fhk/build_openings.js */
const fs = require('fs'), path = require('path'), APP = path.join(__dirname, '../../..'), pos = {}, names = {};
const key = fen => { let h = 2166136261; for (const c of fen.split(' ').slice(0, 2).join(' ')) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return (h >>> 0).toString(36); };
const seen = {};
for (const f of fs.readdirSync(path.join(APP, 'course')).sort()) {
  const m = f.match(/^((O\d+)(V\d+)?)\.json$/); if (!m) continue;
  const j = JSON.parse(fs.readFileSync(path.join(APP, 'course', f), 'utf8')); names[m[1]] = j.title.replace(/ \((Opening|Variation)\)$/, '');
  const walk = o => { if (!o || typeof o !== 'object') return; if (Array.isArray(o)) return o.forEach(walk);
    for (const q of ['fen', 'fen0']) if (typeof o[q] === 'string') { const k = key(o[q]), p = o[q].split(' ').slice(0, 2).join(' '); if (seen[k] && seen[k] !== p) throw new Error('two positions with one key'); seen[k] = p; (pos[k] = pos[k] || new Set()).add(m[1]); }
    for (const q in o) if (q !== 'anim') walk(o[q]); };
  walk(j);
}
// a position belongs to a variation when only that one has it, to an opening when all its lessons are of that opening; the others are left out
const out = {}; for (const k in pos) { const l = [...pos[k]], b = new Set(l.map(x => x.slice(0, 3))); if (b.size === 1) out[k] = l.length === 1 ? l[0] : [...b][0]; }
fs.writeFileSync(path.join(APP, 'engines/fhk/fhk-openings.js'), `/* Which opening a position belongs to. Written by app/tools/engines/fhk/build_openings.js from the opening lessons; do not edit by hand. */
(function (root) {
  const POS = ${JSON.stringify(out)};
  const NAMES = ${JSON.stringify(names)};
  const key = fen => { let h = 2166136261; for (const c of fen.split(' ').slice(0, 2).join(' ')) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return (h >>> 0).toString(36); };
  // the positions of the game, oldest first -> {id, name, now: this very position is in the lesson}
  function find(fens) { for (let i = fens.length - 1; i >= 0; i--) { const id = POS[key(fens[i])]; if (id) return { id, name: NAMES[id], now: i === fens.length - 1 }; } return null; }
  const API = { find, NAMES };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.FHKOpenings = API;
})(typeof self !== 'undefined' ? self : this);
`);
console.log(Object.keys(out).length, 'positions', Object.keys(names).length, 'lessons');
