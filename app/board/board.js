/* Board look (board/board.js): 2D or 3D board, board colours, piece style, coordinates,
   legal-move dots and move animation. Used by every board in the app (Learn, Practice, Play, Settings preview).
   The look is set with classes on <body>, so switching 2D/3D or a theme never re-draws a board or loses a game.
   Saved on the phone in localStorage under "chesscourse.board.v1".
   Piece art and 3D piece sprites: the 64 Squares app (minds-eye-chess), same owner. */
(() => {
  const KEY = 'chesscourse.board.v1';
  const DEF = { mode: '2d', theme: 'green', pieces: 'classic', coords: true, anim: true, legal: true, tilt: 30 };
  // id, name, light square, dark square, frame (3D edge)
  const THEMES = [
    ['green', 'Green', '#E7DFC4', '#789560'], ['wood', 'Wood', '#ECD0A4', '#A9744B'], ['brown', 'Brown', '#F0D9B5', '#B58863'],
    ['blue', 'Blue', '#DEE3E6', '#8CA2AD'], ['marble', 'Marble', '#F2F1EE', '#9AA4AE'], ['mughal', 'Mughal', '#F4E2B8', '#1F6F5C'],
    ['space', 'Space', '#3A4A80', '#121A3D'], ['neon', 'Neon', '#2A2440', '#16122A'],
  ];
  const SETS = [['classic', 'Classic'], ['heavy', 'Bold'], ['flat', 'Flat'], ['royal', 'Royal'], ['glass', 'Glass']];
  const NAME = { k: 'king', q: 'queen', r: 'rook', b: 'bishop', n: 'knight', p: 'pawn' };

  let S = Object.assign({}, DEF);
  try { Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { /* first run */ }
  if (!THEMES.some(t => t[0] === S.theme)) S.theme = DEF.theme;
  if (!SETS.some(t => t[0] === S.pieces)) S.pieces = DEF.pieces;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage full */ } };

  function apply() {
    const b = document.body; if (!b) return;
    [...b.classList].forEach(c => { if (/^(bt|ps)-/.test(c)) b.classList.remove(c); });
    b.classList.add('bt-' + S.theme, 'ps-' + S.pieces);
    b.classList.toggle('b3d', S.mode === '3d');
    b.classList.toggle('bnocoord', !S.coords);
    const t = Math.max(10, Math.min(55, +S.tilt || 30));
    b.style.setProperty('--tilt', t + 'deg');
    b.style.setProperty('--tiltn', t);
    b.style.setProperty('--tcos', Math.max(.5, Math.cos(t * Math.PI / 180)).toFixed(3));
    document.querySelectorAll('[data-bmode]').forEach(x => { x.textContent = S.mode === '3d' ? '2D' : '3D'; x.setAttribute('aria-label', S.mode === '3d' ? 'Show the board flat (2D)' : 'Show the board in 3D'); });
  }

  /* one piece: white is "w", black is "b"; type is k q r b n p */
  const piece = (color, type) => `<span class="pc ${color} p-${type.toUpperCase()}" aria-hidden="true"></span>`;
  const pieceName = (color, type) => `${color === 'w' ? 'white' : 'black'} ${NAME[type]}`;

  /* squares a piece on "sq" can move to in this FEN (empty when the FEN is only a diagram) */
  function legalTargets(fen, sq) {
    if (!S.legal || !window.Chess || !sq) return [];
    try {
      const c = new Chess(), f = String(fen).trim().split(/\s+/), d = ['', 'w', '-', '-', '0', '1'];
      fen = d.map((x, i) => f[i] || x).join(' ');                  // course FENs can leave out the last fields
      if (c.validate_fen && !c.validate_fen(fen).valid) return [];
      if (!c.load(fen)) return [];
      return c.moves({ square: sq, verbose: true }).map(m => m.to);
    } catch (e) { return []; }
  }

  /* the small 2D/3D switch shown beside a board */
  const switchHTML = () => `<button type="button" class="b3dsw" data-bmode aria-label="${S.mode === '3d' ? 'Show the board flat (2D)' : 'Show the board in 3D'}">${S.mode === '3d' ? '2D' : '3D'}</button>`;

  /* ---------- move animation ----------
     A board that shows a move carries data-mv="e2e4" and data-pos (the position after it).
     The first time a (position, move) pair is drawn, the piece slides from its old square. */
  const seen = new Set();
  let skipNext = false;
  function animateBoards() {
    document.querySelectorAll('.board[data-mv]').forEach(bd => {
      const mv = bd.dataset.mv, key = (bd.dataset.pos || '') + '|' + mv;
      if (!mv || seen.has(key)) return;
      seen.add(key); if (seen.size > 400) seen.delete(seen.values().next().value);
      if (skipNext) { skipNext = false; return; }
      if (!S.anim || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const from = mv.slice(0, 2), to = mv.slice(2, 4);
      slide(bd, from, to);
      const pc = bd.querySelector(`[data-sq="${to}"] .pc`);
      if (pc && pc.classList.contains('p-K') && Math.abs(from.charCodeAt(0) - to.charCodeAt(0)) === 2) {   // castling: the rook moves too
        const r = to[1], [rf, rt] = to[0] === 'g' ? ['h', 'f'] : ['a', 'd']; slide(bd, rf + r, rt + r);
      }
    });
  }
  function slide(bd, from, to) {
    const a = bd.querySelector(`[data-sq="${from}"]`), b = bd.querySelector(`[data-sq="${to}"]`), pc = b && b.querySelector('.pc');
    if (!a || !pc) return;
    const dx = a.offsetLeft - b.offsetLeft, dy = a.offsetTop - b.offsetTop;   // layout offsets: right in 2D and inside the tilted 3D board
    if (!dx && !dy) return;
    pc.classList.add('pmv');
    pc.style.transition = 'none'; pc.style.translate = `${dx}px ${dy}px`;
    pc.getBoundingClientRect();
    pc.style.transition = ''; pc.style.translate = '0 0';
    const done = () => { pc.classList.remove('pmv'); pc.style.translate = ''; pc.removeEventListener('transitionend', done); };
    pc.addEventListener('transitionend', done); setTimeout(done, 450);
  }
  let queued = false;
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; animateBoards(); }); } };
  new MutationObserver(queue).observe(document.documentElement, { childList: true, subtree: true });

  /* ---------- settings card (Settings tab) ---------- */
  function settingsHTML() {
    const prev = '<div class="bprev">' + (window.boardHTML ? boardHTML('r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3', { label: 'Preview', from: 'f1', to: 'c4', sel: 'g8', dots: ['f6', 'h6', 'e7'], noswitch: true }) : '') + '</div>';
    const seg = (k, opts) => `<div class="seg bseg">${opts.map(([v, t]) => `<button class="${S[k] === v ? 'on' : ''}" data-bset="${k}" data-v="${v}">${t}</button>`).join('')}</div>`;
    const tg = (k, t, sub) => `<label class="tgl"><span><b>${t}</b><small>${sub}</small></span><input type="checkbox" data-bopt="${k}" ${S[k] ? 'checked' : ''}><i aria-hidden="true"></i></label>`;
    return `<section class="card bset"><div class="chead"><h2>♞ Board</h2></div>
      ${prev}
      <p class="blab">View</p>${seg('mode', [['2d', '2D flat'], ['3d', '3D']])}
      <div class="btilt ${S.mode === '3d' ? '' : 'off'}"><label class="pslider"><span>3D tilt <b id="btiltv">${S.tilt}°</b></span>
        <input type="range" min="15" max="50" step="1" value="${S.tilt}" id="btilt" aria-label="3D tilt"></label></div>
      <p class="blab">Board colours</p><div class="bthemes">${THEMES.map(([id, n, l, d]) => `<button class="bth ${S.theme === id ? 'on' : ''}" data-bset="theme" data-v="${id}" aria-label="${n}"><i style="background:linear-gradient(135deg,${l} 0 50%,${d} 50% 100%)"></i><span>${n}</span></button>`).join('')}</div>
      <p class="blab">Pieces</p><div class="bsets">${SETS.map(([id, n]) => `<button class="bps ps-${id} ${S.pieces === id ? 'on' : ''}" data-bset="pieces" data-v="${id}"><span class="pv"><i class="pc w p-N"></i><i class="pc b p-Q"></i></span><span>${n}</span></button>`).join('')}</div>
      ${tg('coords', 'Coordinates', 'Letters and numbers on the board edge.')}
      ${tg('legal', 'Show legal moves', 'Dots on the squares the chosen piece can go to.')}
      ${tg('anim', 'Move animation', 'Pieces slide to their new square.')}
    </section>`;
  }
  function set(k, v) {
    S[k] = v; save(); apply();
    if (k === 'mode') document.querySelectorAll('.bseg [data-bset="mode"]').forEach(b => b.classList.toggle('on', b.dataset.v === v));
    document.querySelectorAll(`.bset [data-bset="${k}"]`).forEach(b => b.classList.toggle('on', b.dataset.v === String(v)));
    const t = document.querySelector('.bset .btilt'); if (t) t.classList.toggle('off', S.mode !== '3d');
  }

  document.addEventListener('click', e => {
    const sw = e.target.closest('[data-bmode]');
    if (sw) { e.preventDefault(); e.stopPropagation(); set('mode', S.mode === '3d' ? '2d' : '3d'); return; }
    const b = e.target.closest('[data-bset]'); if (b) set(b.dataset.bset, b.dataset.v);
  }, true);
  document.addEventListener('change', e => { const o = e.target.closest && e.target.closest('[data-bopt]'); if (o) set(o.dataset.bopt, o.checked); });
  document.addEventListener('input', e => {
    if (e.target.id !== 'btilt') return;
    S.tilt = +e.target.value; apply(); save(); const v = document.getElementById('btiltv'); if (v) v.textContent = S.tilt + '°';
  });

  if (document.body) apply(); else document.addEventListener('DOMContentLoaded', apply);
  window.Board = { get: () => Object.assign({}, S), set, apply, piece, pieceName, legalTargets, switchHTML, settingsHTML, skipAnim(on = true) { skipNext = on; }, THEMES, SETS };
})();
