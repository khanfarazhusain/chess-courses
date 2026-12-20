// Builds engines/adam2/book.js from the opening, system and gambit lessons. usage: node build_lines.js
const fs = require('fs'), path = require('path');
global.window = global; require(path.join(__dirname, '../../../practice/chess.js'));
const C = path.join(__dirname, '../../../course/');
const load = k => JSON.parse(fs.readFileSync(C + k + '.json', 'utf8'));
const book = {}; let total = 0, cut = 0;
for (const p of load('index').parts) {
  if (!['Openings', 'Opening Systems', 'Gambits'].includes(p.title)) continue;
  for (const l of p.lessons) {
    const d = load(l.id), lines = [], seen = new Set();
    for (const s of d.secs) for (const it of s.items) for (const row of String(it.x || '').split('\n')) {
      const i = row.search(/(^|[\s:])1\.\s?[a-hNBRQKO]/); if (i < 0) continue;
      const g = new Chess(), m = [];
      for (let t of row.slice(i).replace(/^[\s:]+/, '').split(/\s+/)) {
        t = t.replace(/^\d+\.+/, '').replace(/[!?,;]+$/, '').replace(/\.$/, ''); if (!t) continue;
        const mv = g.move(t, { sloppy: true }); if (!mv) { if (/^[a-hNBRQKO][a-h1-8xO=+#-]+$/.test(t)) cut++; break; }
        m.push(mv.san);
      }
      if (m.length >= 2 && !seen.has(m.join(' '))) { seen.add(m.join(' ')); lines.push(m); }
    }
    let take = '';
    for (const w of d.walk || []) if (/^Takeaway/.test(w.h || '')) take = w.notes;
    if (lines.length) { book[l.id] = { name: d.title || l.title, kind: p.title, lines, take }; total += lines.length; }
    else console.log('no lines:', l.id);
  }
}
const points = {};
for (const [k, id] of [['opening', 'B13'], ['middlegame', 'B14'], ['endgame', 'B15']]) {
  let notes = '';
  (function find(x) { if (Array.isArray(x)) x.forEach(find); else if (x && typeof x === 'object') { if (x.h === 'Takeaway' && x.notes) notes = x.notes; else Object.values(x).forEach(find); } })(load(id).walk);
  points[k] = notes.split('\n').map(t => t.trim()).filter(Boolean).map(t => ({ src: id, text: t.replace(/^(- |\d+[.-] )/, '') }));
}
for (const [k, ids] of [['middlegame', ['M160', 'M161']], ['endgame', ['M184', 'M185', 'M186']]])
  for (const id of ids) for (const s of load(id).secs) for (const it of s.items) for (const t of String(it.x).split('\n').slice(1)) if (t.trim()) points[k].push({ src: id, text: t.trim().replace(/^- /, '') });
fs.writeFileSync(path.join(__dirname, '../book.js'), '/* Built by tools/build_lines.js from the course lessons. Do not edit. */\n(typeof self !== "undefined" ? self : global).Adam2Book = ' + JSON.stringify(book) + ';\n(typeof self !== "undefined" ? self : global).Adam2Points = ' + JSON.stringify(points) + ';\n');
console.log(Object.keys(book).length, 'lessons,', total, 'lines,', cut, 'lines cut at an illegal move');
