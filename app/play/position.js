'use strict';
/* "Add position to play from" (play/position.js): one card for every way to play (you v computer, computer v computer, Lichess).
 * A pasted FEN is checked here; the next game starts from PlayFrom.fen (null = the normal start). A game (PGN or just its moves)
 * works too: its last position, or any earlier one with the arrows under the board.
 * parse(text) -> { fen } with the small things put right (missing fields, impossible castling or en passant), or { err } in plain words. */
(function () {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let raw = '', now = { fen: null, err: '' }, at = 0, open = false;       // at: which position of a pasted game

  function parse(text) {
    const t = String(text || '').trim(), tag = (t.match(/\[FEN\s+"([^"]*)"\]/i) || [])[1], first = t.split(/\s/)[0];
    const body = t.replace(/\[\s*\w+\s+"[^"]*"\s*\]/g, ' ').trim();
    if (!t || (tag && !body) || (!tag && (/\/.*\//.test(first) || /^\[?FEN\b/i.test(t)))) return parseFen(tag || t);
    const from = tag ? parseFen(tag) : { fen: new Chess().fen() };
    return from.err ? from : parseMoves(body, from.fen);
  }
  /* a game: { fens, sans } of every position with a move left in it, fen = the last one */
  function parseMoves(body, start) {
    body = body.replace(/\{[^}]*\}/g, ' ').replace(/;[^\n]*/g, ' ');
    for (let b = ''; b !== body;) { b = body; body = body.replace(/\([^()]*\)/g, ' '); }
    const c = new Chess(start), fens = [c.fen()], sans = [];
    for (let w of body.replace(/(^|\s)\d+\s*(\.+|…)/g, ' ').split(/\s+/)) {
      if (!w || /^(1-0|0-1|1\/2-1\/2|½-½|\*|\$\d+|[!?]+|e\.p\.?)$/.test(w)) continue;
      w = w.replace(/[!?]+$/, '').replace(/^0-0(-0)?/, (m, q) => (q ? 'O-O-O' : 'O-O'));
      const n = c.fen().split(' '), m = c.move(w, { sloppy: true });
      if (!m) return { err: sans.length ? `The move ${n[5]}${n[1] === 'w' ? '.' : '…'} ${w} is not possible there.` : 'This is not a FEN, and not a list of moves I can read.' };
      sans.push(m.san); fens.push(c.fen());
    }
    if (!sans.length) return { err: 'This is not a FEN, and not a list of moves I can read.' };
    if (c.game_over()) fens.pop();
    return { fen: fens[fens.length - 1], err: '', fens, sans };
  }
  function parseFen(text) {
    const t = String(text || '').trim().replace(/^\[?FEN\s*:?\s*"?/i, '').replace(/"?\]?$/, '').trim().split(/[\s_]+/);
    if (!t[0]) return { fen: null, err: '' };
    const rows = t[0].split('/');
    if (rows.length !== 8) return { err: 'This is not a complete FEN: the board needs 8 rows with / between them.' };
    const B = {};
    for (let r = 0; r < 8; r++) {
      let f = 0;
      for (const x of rows[r]) {
        if (/[1-8]/.test(x)) f += +x;
        else if (/[prnbqkPRNBQK]/.test(x)) B['abcdefgh'[f++] + (8 - r)] = x;
        else return { err: `"${x}" in the FEN is not a chess piece.` };
      }
      if (f !== 8) return { err: `Row ${8 - r} of the FEN does not have 8 squares.` };
    }
    const all = Object.values(B), n = p => all.filter(x => x === p).length, white = all.filter(x => x < 'a').length;
    if (n('K') !== 1 || n('k') !== 1) return { err: 'Each side needs exactly one king.' };
    if (/[pP]/.test(rows[0] + rows[7])) return { err: 'A pawn cannot stand on the first or the last row.' };
    if (n('P') > 8 || n('p') > 8 || white > 16 || all.length - white > 16) return { err: 'One side has too many pieces.' };
    const turn = (t[1] || 'w').toLowerCase();
    if (turn !== 'w' && turn !== 'b') return { err: 'After the board the FEN must say who moves: w or b.' };
    // castling only where king and rook still stand at home; en passant only where a pawn has just passed
    const home = { K: ['e1', 'h1', 'K', 'R'], Q: ['e1', 'a1', 'K', 'R'], k: ['e8', 'h8', 'k', 'r'], q: ['e8', 'a8', 'k', 'r'] };
    const castle = [...'KQkq'].filter(c => (t[2] || '').includes(c) && B[home[c][0]] === home[c][2] && B[home[c][1]] === home[c][3]).join('') || '-';
    let ep = t[3] || '-';
    const e = new RegExp(`^[a-h]${turn === 'w' ? 6 : 3}$`).test(ep), at = d => ep[0] + (+ep[1] + d), d = turn === 'w' ? -1 : 1;
    if (!e || B[ep] || B[at(-d)] || B[at(d)] !== (turn === 'w' ? 'p' : 'P')) ep = '-';
    const int = (x, least, most) => (/^\d+$/.test(x || '') ? Math.max(least, Math.min(most, +x)) : least);
    const board = rows.map(r => r.replace(/\d+/g, m => [...m].reduce((a, b) => a + +b, 0))).join('/'), fen = [board, turn, castle, ep, int(t[4], 0, 100), int(t[5], 1, 999)].join(' ');
    if (new Chess([board, turn === 'w' ? 'b' : 'w', '-', '-', 0, 1].join(' ')).in_check()) return { err: `${turn === 'w' ? 'Black' : 'White'} is in check, but it is ${turn === 'w' ? 'White' : 'Black'}'s move. This position is not possible.` };
    const c = new Chess(fen);
    if (c.game_over()) return { err: `The game is already over in this position: ${c.in_checkmate() ? 'checkmate' : c.in_stalemate() ? 'stalemate' : 'draw'}.` };
    return { fen: c.fen(), err: '' };
  }

  /* the card; more: extra lines of the page that shows it */
  function html(more = '') {
    const f = now.fen, L = now.fens, p = at && f ? L[at - 1].split(' ') : null;
    const nav = (to, text, label, off) => `<button class="btn ghost" data-pfat="${to}" aria-label="${label}" ${off ? 'disabled' : ''}>${text}</button>`;
    const game = !L ? '' : `<p class="small center"><b>${p ? `After ${p[5]}${p[1] === 'w' ? '.' : '…'} ${esc(now.sans[at - 1])}` : 'Before the first move'}</b></p>
      <div class="pnav">${nav(0, '⏮', 'First position', !at)}${nav(at - 1, '◀ Previous', 'Previous move', !at)}${nav(at + 1, 'Next ▶', 'Next move', at === L.length - 1)}${nav(L.length - 1, '⏭', 'Last position', at === L.length - 1)}</div>`;
    return `<details class="card pfold ppos" data-ppos ${open || raw ? 'open' : ''}><summary>📍 Add position to play from${f ? ' <small>✓ added</small>' : ''}</summary><div class="pfbody">
      <textarea class="linput" data-pfen rows="2" aria-label="Position as FEN, or the moves of a game" placeholder="Paste a FEN, or the moves of a game" autocomplete="off" autocapitalize="off" spellcheck="false">${esc(raw)}</textarea>
      ${now.err ? `<p class="perr" role="alert">${esc(now.err)}</p>` : ''}
      ${f ? `<div class="pprev">${boardHTML(f, { noswitch: true, nocm: true })}</div>${window.Calc ? `<p class="pfcm">${Calc.btn(f, false, 'btn ghost cmin')}</p>` : ''}${game}` : now.err ? '' : '<p class="muted small">The game starts from this position. Empty: the normal start.</p>'}
      ${more}${raw ? '<button class="btn ghost wide" data-pfenx>✕ Remove the position</button>' : ''}</div></details>`;
  }
  function set(text) { raw = text; now = Object.assign({ fen: null, err: '' }, parse(text)); at = now.fens ? now.fens.length - 1 : 0; }
  const redraw = () => { if (window.Play) Play.redraw(); };                  // also draws the Lichess lobby when that is open
  document.addEventListener('input', e => {
    if (!e.target.matches || !e.target.matches('[data-pfen]')) return;
    const cur = e.target.selectionStart; open = true; set(e.target.value); redraw();
    const i = document.querySelector('[data-pfen]'); if (i) { i.focus({ preventScroll: true }); i.setSelectionRange(cur, cur); }
  });
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('[data-pfenx]')) { set(''); open = true; redraw(); } });
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-pfat]'); if (b) { at = +b.dataset.pfat; now.fen = now.fens[at]; redraw(); } });
  document.addEventListener('toggle', e => { if (e.target.matches && e.target.matches('[data-ppos]')) open = e.target.open; }, true);
  window.PlayFrom = { parse, html, set, get fen() { return now.fen; }, get err() { return now.err; } };
})();
