'use strict';
/* The opening chosen for a coach (Adam 2.0 or FHK): its moves are those of the Opening Repertoire, learn/repertoire/follow/<ID>.json, made by
 * tools/opening_replies/follow.js. OpeningLine.at(id, fen) -> {uci, id, name} while the position is in the opening, else null: then the coach thinks for itself.
 * Both engines ask here (fhk-engine.js, adam-engine.js), so every page that gives them {opening: id} gets the same moves. */
(function (root) {
  // 53 bits of the board, the side to move and the castling rights; the en passant square is left out (programs write it in different ways)
  function hash(fen) {
    const s = fen.split(' ').slice(0, 3).join(' '); let a = 0xdeadbeef, b = 0x41c6ce57;
    for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
    a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
    return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
  }
  if (typeof module !== 'undefined' && module.exports) { module.exports = { hash }; return; }
  const DATA = {}, SIDE = { w: 'White', b: 'Black' }, KINDS = [['O', 'Openings'], ['S', 'Systems'], ['G', 'Gambits']];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let INDEX = {};
  const get = f => fetch(`learn/repertoire/follow/${f}.json`).then(r => { if (!r.ok) throw new Error(f); return r.json(); });
  const ready = get('index').then(j => { INDEX = j; if (document.querySelector('.play') && root.Play) root.Play.redraw(); }).catch(() => { /* no list: the coaches decide */ });
  const load = id => (DATA[id] = DATA[id] || get(id).catch(() => { delete DATA[id]; return null; }));
  async function at(id, fen) {
    if (!id) return null;
    const d = await load(id); if (!d) return null;
    const h = hash(fen), u = d.m[h] || d.o[h]; if (!u) return null;
    return new Chess(fen).moves({ verbose: true }).some(m => m.from + m.to + (m.promotion || '') === u) ? { uci: u, id, name: d.t } : null;
  }
  // the player's own move was the move of the chosen opening: it is right, whatever the engine likes better
  const kept = (t, line) => (t && t.ok ? { ...t, lost: 0, step: null, note: '', costs: null, broke: [], missed: [], bad: [], adam: { san: t.move.san, uci: line.uci }, opening: line.name } : t);
  const options = now => KINDS.map(([l, t]) => `<optgroup label="${t}">${Object.entries(INDEX).filter(([k]) => k[0] === l).map(([k, [n, s]]) => `<option value="${k}" ${now === k ? 'selected' : ''}>${esc(n)} (${SIDE[s]})</option>`).join('')}</optgroup>`).join('');
  root.OpeningLine = { hash, at, load, kept, options, ready, get list() { return INDEX; } };
})(typeof self !== 'undefined' ? self : this);
