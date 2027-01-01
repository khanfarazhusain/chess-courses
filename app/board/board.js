/* Board look (board/board.js): 2D or 3D board, board colours, piece style, coordinates,
   legal-move dots and move animation. Used by every board in the app (Learn, Practice, Play, Settings preview).
   The look is set with classes on <body>, so switching 2D/3D or a theme never re-draws a board or loses a game.
   Saved on the phone in localStorage under "chesscourse.board.v1".
   Piece art and 3D piece sprites: the 64 Squares app (minds-eye-chess), same owner. */
(() => {
  const KEY = 'chesscourse.board.v1';
  const DEF = { mode: '2d', theme: 'green', pieces: 'classic', psize: 'm', coords: true, anim: true, legal: true, tilt: 30,
    sound: true, vib: true, vol: 1, speak: false };
  // id, name, light square, dark square, frame (3D edge)
  const THEMES = [
    ['green', 'Classic', '#E7DFC4', '#789560'], ['wood', 'Wood', '#ECD0A4', '#A9744B'], ['marble', 'Marble', '#F2F1EE', '#9AA4AE'],
    ['neon', 'Neon', '#2A2440', '#16122A'], ['space', 'Space', '#3A4A80', '#121A3D'], ['mughal', 'Mughal darbaar', '#F4E2B8', '#1F6F5C'],
    ['brown', 'Brown', '#F0D9B5', '#B58863'], ['blue', 'Blue', '#DEE3E6', '#8CA2AD'],
  ];
  const SETS = [['classic', 'Classic'], ['heavy', 'Bold'], ['flat', 'Flat'], ['royal', 'Royal'], ['glass', 'Glass'], ['font', 'System']];
  const NAME = { k: 'king', q: 'queen', r: 'rook', b: 'bishop', n: 'knight', p: 'pawn' };

  let S = Object.assign({}, DEF);
  try { Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { /* first run */ }
  if (!THEMES.some(t => t[0] === S.theme)) S.theme = DEF.theme;
  if (!SETS.some(t => t[0] === S.pieces)) S.pieces = DEF.pieces;
  if (!['s', 'm', 'l'].includes(S.psize)) S.psize = 'm';
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage full */ } };
  /* the 3D board is allowed only in Play (and the Settings preview); lessons and courses always stay flat 2D */
  const allow3D = () => /^(play|settings)(\/|$)/.test(location.hash.replace(/^#\/?/, ''));

  function apply() {
    const b = document.body; if (!b) return;
    [...b.classList].forEach(c => { if (/^(bt|ps|pz)-/.test(c)) b.classList.remove(c); });
    b.classList.add('bt-' + S.theme, 'ps-' + S.pieces, 'pz-' + S.psize);
    b.classList.toggle('b3d', S.mode === '3d' && allow3D());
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
  const switchHTML = () => !/^play(\/|$)/.test(location.hash.replace(/^#\/?/, '')) ? ''
    : `<button type="button" class="b3dsw" data-bmode aria-label="${S.mode === '3d' ? 'Show the board flat (2D)' : 'Show the board in 3D'}">${S.mode === '3d' ? '2D' : '3D'}</button>`;

  /* ---------- move animation ----------
     A board that shows a move carries data-mv="e2e4" and data-pos (the position after it).
     The first time a (position, move) pair is drawn, the piece slides from its old square. */
  const seen = new Set();
  let skipNext = false;
  function animateBoards() {
    let played = false;                                // at most one sound per redraw
    oneByOne();
    document.querySelectorAll('.board[data-mv]').forEach(bd => {
      const mv = bd.dataset.mv, key = (bd.dataset.pos || '') + '|' + mv;
      if (!mv || seen.has(key)) return;
      seen.add(key); if (seen.size > 400) seen.delete(seen.values().next().value);
      if (!played && bd.id !== 'pboard' && bd.offsetParent) {    // Learn and Practice boards; Play makes its own sounds
        played = true; const pc = bd.querySelector(`[data-sq="${mv.slice(2, 4)}"] .pc`), t = pc && (pc.className.match(/p-([KQRBNP])/) || [])[1]; if (t) sound(t);
      }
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
  /* One move at a time. When a page goes two or more moves further (or back) in one step, the pieces do not run together:
     the board that was there is compared with the new one and the pieces go one after the other. Another position altogether is just shown. */
  const men = bd => { const g = {}; bd.querySelectorAll('[data-sq]').forEach(q => { const e = q.querySelector('.pc'), k = e && e.className.match(/p-([KQRBNP])/); if (k) g[q.dataset.sq] = (/(^| )w( |$)/.test(e.className) ? 'w' : 'b') + k[1]; }); return g; };
  function movers(a, b) {
    const gone = Object.keys(a).filter(q => a[q] !== b[q]), came = Object.keys(b).filter(q => a[q] !== b[q]), far = (x, y) => Math.max(Math.abs(x.charCodeAt(0) - y.charCodeAt(0)), Math.abs(x[1] - y[1])), M = [];
    if (!came.length || gone.length + came.length > 18) return null;
    const take = (ok, lim) => { for (const t of came.slice()) { const f = gone.filter(q => ok(a[q], b[t]) && far(q, t) <= lim).sort((x, y) => far(x, t) - far(y, t))[0]; if (f) { M.push([f, t, b[t]]); gone.splice(gone.indexOf(f), 1); came.splice(came.indexOf(t), 1); } } };
    take((x, y) => x === y, 8); take((x, y) => x[0] === y[0] && (x[1] === 'P') !== (y[1] === 'P'), 1);      // the same piece; then a pawn that became a piece, or the way back
    if (gone.length + came.length > 6) return null;
    const col = q => (q.charCodeAt(0) + +q[1]) % 2;                // a bishop that changed its colour, a pawn or king far away: this is another position, not the same game a little later
    if (M.some(([f, t, p]) => (p[1] === 'B' && a[f] === b[t] && col(f) !== col(t)) || (p[1] === 'P' && a[f] === b[t] && Math.abs(f.charCodeAt(0) - t.charCodeAt(0)) > 1) || (p[1] === 'K' && far(f, t) > 3))) return null;
    const out = []; for (const m of M) { const k = m[2][1] === 'R' && M.find(x => x[2] === m[2][0] + 'K' && x[0][0] === 'e' && 'gc'.includes(x[1][0]) && x[0][1] === m[0][1] && x[1][1] === m[1][1] || x[2] === m[2][0] + 'K' && x[1][0] === 'e' && 'gc'.includes(x[0][0]) && x[0][1] === m[0][1] && x[1][1] === m[1][1]); if (!k) out.push([m, ...M.filter(x => x !== m && m[2][1] === 'K' && x[2] === m[2][0] + 'R' && (m[0][0] === 'e' && 'gc'.includes(m[1][0]) || m[1][0] === 'e' && 'gc'.includes(m[0][0])) && x[0][1] === m[0][1])]); }
    return out;
  }
  let was = null;
  function oneByOne() {
    const bd = [...document.querySelectorAll('.board')].find(x => x.offsetParent && x.id !== 'pboard'); if (!bd || bd.dataset.wkanim) { was = null; return; }
    if (was && was.bd === bd) return; const now = men(bd), old = was; was = { bd, now, page: location.hash };
    if (!old || old.page !== location.hash || !S.anim || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const G = movers(old.now, now); if (!G || G.length < 2 || G.length > 6) return;
    const mv = bd.dataset.mv || '', last = G.findIndex(g => g[0][1] === mv.slice(2)), L = last < 0 ? G : [...G.filter((g, i) => i !== last), G[last]], W = L.filter(g => g[0][2][0] === 'w'), B = L.filter(g => g[0][2][0] === 'b');
    const end = L[L.length - 1][0][2][0], order = []; for (let c = end; W.length || B.length; c = c === 'w' ? 'b' : 'w') { const x = (c === 'w' ? W : B).pop(); if (x) order.unshift(x); }
    const gap = Math.min(420, 1800 / order.length), own = skipNext; skipNext = false; if (mv) seen.add((bd.dataset.pos || '') + '|' + mv);
    bd.dataset.walk = order.map(g => g[0][0] + g[0][1]).join(' ');
    order.forEach((g, i) => { if (!(own && !i)) g.forEach(([f, t]) => slide(bd, f, t, Math.round((own ? i - 1 : i) * gap))); if (i && g[0][2]) setTimeout(() => { if (bd.isConnected) sound(g[0][2][1]); }, Math.round(i * gap)); });
  }
  function slide(bd, from, to, wait = 0) {
    const a = bd.querySelector(`[data-sq="${from}"]`), b = bd.querySelector(`[data-sq="${to}"]`), pc = b && b.querySelector('.pc');
    if (!a || !pc) return;
    const dx = a.offsetLeft - b.offsetLeft, dy = a.offsetTop - b.offsetTop;   // layout offsets: right in 2D and inside the tilted 3D board
    if (!dx && !dy) return;
    pc.classList.add('pmv');
    pc.style.transition = 'none'; pc.style.translate = `${dx}px ${dy}px`;
    pc.getBoundingClientRect();
    const run = () => { pc.style.transition = ''; pc.style.translate = '0 0'; }; if (wait) setTimeout(run, wait); else run();
    const done = () => { pc.classList.remove('pmv'); pc.style.translate = ''; pc.removeEventListener('transitionend', done); };
    pc.addEventListener('transitionend', done); setTimeout(done, 450 + wait);
  }
  let queued = false;
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; animateBoards(); }); } };
  new MutationObserver(queue).observe(document.documentElement, { childList: true, subtree: true });

  /* ---------- sounds (the 64 Squares move sounds), vibration and reading moves aloud ---------- */
  const SOUNDS = ['P', 'N', 'B', 'R', 'Q', 'K', 'cap1', 'castle', 'promo', 'check', 'win', 'lose', 'stale'];
  const pool = []; let pi = 0, unlocked = false;
  function audio() { if (!pool.length) for (let i = 0; i < 4; i++) { const a = new Audio(); a.preload = 'auto'; a.setAttribute('playsinline', ''); pool.push(a); } return pool[pi++ % pool.length]; }
  // phones allow sound only after a tap: start each player once, muted, on the first tap
  addEventListener('pointerdown', () => {
    if (unlocked) return; unlocked = true; audio();
    pool.forEach(a => { try { a.muted = true; a.src = 'board/sounds/P.mp3'; const p = a.play(); const un = () => { a.pause(); a.muted = false; }; if (p && p.then) p.then(un, un); else un(); } catch (e) { a.muted = false; } });
  }, { capture: true, passive: true });
  function sound(k, force) {
    if ((!S.sound && !force) || !SOUNDS.includes(k)) return;
    const a = audio();
    try { a.pause(); a.muted = false; a.src = `board/sounds/${k}.mp3`; a.volume = [.45, .8, 1][S.vol] != null ? [.45, .8, 1][S.vol] : .8; const p = a.play(); if (p && p.catch) p.catch(() => {}); } catch (e) { /* no audio here */ }
    if (S.vib && !force && navigator.vibrate && !['win', 'lose', 'stale'].includes(k)) try { navigator.vibrate(k === 'check' ? 40 : 15); } catch (e) { /* not allowed */ }
  }
  /* m is a chess.js move; check is true when the move gives check */
  const moveSound = (m, check) => sound(check ? 'check' : /[kq]/.test(m.flags) ? 'castle' : m.promotion ? 'promo' : m.captured ? 'cap1' : m.piece.toUpperCase());
  const WORD = { k: 'King', q: 'Queen', r: 'Rook', b: 'Bishop', n: 'Knight', p: '' };
  function say(m, check, mate) {
    if (!S.speak || !window.speechSynthesis) return;
    let t = /k/.test(m.flags) ? 'castles short' : /q/.test(m.flags) ? 'castles long'
      : `${WORD[m.piece]} ${m.captured ? (m.piece === 'p' ? m.from[0] + ' takes ' : 'takes ') : ''}${m.to}${m.promotion ? ', promotes to ' + WORD[m.promotion] : ''}`;
    if (mate) t += ', checkmate'; else if (check) t += ', check';
    try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t.trim()); u.lang = 'en-US'; speechSynthesis.speak(u); } catch (e) { /* no voice */ }
  }

  /* ---------- Settings cards, laid out like 64 Squares ---------- */
  const head = (ic, t, sub, id, c) => `<div class="sgh" id="${id}"><span class="sgi" style="background:${c}">${ic}</span><div><b>${t}</b><small>${sub}</small></div></div>`;
  const seg = (k, opts) => `<div class="sseg">${opts.map(([v, t]) => `<button class="${String(S[k]) === String(v) ? 'on' : ''}" data-bset="${k}" data-v="${v}">${t}</button>`).join('')}</div>`;
  const row = (label, right) => `<div class="srow"><span>${label}</span>${right}</div>`;
  const tg = (k, t, sub) => `<label class="srow stog"><span>${t}${sub ? `<small>${sub}</small>` : ''}</span><input type="checkbox" data-bopt="${k}" ${S[k] ? 'checked' : ''}><i aria-hidden="true"></i></label>`;
  function settingsHTML() {
    const prev = window.boardHTML ? boardHTML('r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3', { label: 'Preview', from: 'f1', to: 'c4', sel: 'g8', dots: ['f6', 'h6', 'e7'], noswitch: true, nocm: true }) : '';
    return `<section class="sgrp sg-blue">${head('🎨', 'Look and board', '2D/3D board, pieces and themes', 'sg-look', '#E07A5F')}
      ${row('♟ Board style', seg('mode', [['2d', '2D'], ['3d', '3D']]))}
      <p class="small muted">The 3D board is used in Play only. Lessons, courses and the walkthrough animations always use the flat 2D board.</p>
      <div class="btilt ${S.mode === '3d' ? '' : 'off'}"><label class="pslider"><span>3D tilt <b id="btiltv">${S.tilt}°</b></span>
        <input type="range" min="15" max="50" step="1" value="${S.tilt}" id="btilt" aria-label="3D tilt"></label></div>
      <div class="bprev">${prev}</div>
      <p class="slab">♞ Piece style</p><div class="bsets">${SETS.map(([id, n]) => `<button class="bps ps-${id} ${S.pieces === id ? 'on' : ''}" data-bset="pieces" data-v="${id}"><span class="pv"><i class="pc w p-N"></i><i class="pc b p-K"></i></span><span>${n}</span></button>`).join('')}</div>
      ${row('🔎 Piece size', seg('psize', [['s', 'Small'], ['m', 'Medium'], ['l', 'Large']]))}
      <p class="slab">🎨 Board theme</p><div class="bthemes">${THEMES.map(([id, n, l, d]) => `<button class="bth ${S.theme === id ? 'on' : ''}" data-bset="theme" data-v="${id}"><i style="background:linear-gradient(135deg,${l} 0 50%,${d} 50% 100%)"></i><span>${n}</span></button>`).join('')}</div>
      ${tg('coords', 'Coordinates', 'Letters and numbers on the board edge')}
      ${tg('legal', 'Show legal moves', 'Dots where the chosen piece can go')}
      ${tg('anim', 'Move animation', 'Pieces slide to their new square. Turn off on older phones.')}
    </section>
    <section class="sgrp sg-lilac">${head('🔊', 'Sound and voice', 'Move sounds, vibration, read aloud', 'sg-sound', '#2A9D6E')}
      ${row('🔊 Sounds and effects', seg('sound', [[true, 'On'], [false, 'Off']]))}
      ${row('📳 Vibrate on every move', seg('vib', [[true, 'On'], [false, 'Off']]))}
      ${row('Volume', seg('vol', [[0, 'Low'], [1, 'Medium'], [2, 'High']]))}
      <button class="btn ghost wide" data-btest>🔊 Test sound</button>
      ${tg('speak', 'Read moves aloud', "Hear the computer's moves in Play")}
    </section>`;
  }
  function set(k, v) {
    if (v === 'true' || v === 'false') v = v === 'true'; else if (k === 'vol') v = +v;
    S[k] = v; save(); apply();
    if (k === 'mode') document.querySelectorAll('.bseg [data-bset="mode"]').forEach(b => b.classList.toggle('on', b.dataset.v === v));
    document.querySelectorAll(`.sgrp [data-bset="${k}"]`).forEach(b => b.classList.toggle('on', b.dataset.v === String(v)));
    const t = document.querySelector('.sgrp .btilt'); if (t) t.classList.toggle('off', S.mode !== '3d');
  }

  document.addEventListener('click', e => {
    const sw = e.target.closest('[data-bmode]');
    if (sw) { e.preventDefault(); e.stopPropagation(); set('mode', S.mode === '3d' ? '2d' : '3d'); return; }
    const b = e.target.closest('[data-bset]'); if (b) { set(b.dataset.bset, b.dataset.v); if (b.dataset.bset === 'vol' || (b.dataset.bset === 'sound' && S.sound)) sound('N', true); }
    if (e.target.closest('[data-btest]')) ['P', 'N', 'cap1', 'check'].forEach((k, i) => setTimeout(() => sound(k, true), i * 700));
  }, true);
  document.addEventListener('change', e => { const o = e.target.closest && e.target.closest('[data-bopt]'); if (o) set(o.dataset.bopt, o.checked); });
  document.addEventListener('input', e => {
    if (e.target.id !== 'btilt') return;
    S.tilt = +e.target.value; apply(); save(); const v = document.getElementById('btiltv'); if (v) v.textContent = S.tilt + '°';
  });

  addEventListener('hashchange', apply); addEventListener('popstate', apply);
  if (document.body) apply(); else document.addEventListener('DOMContentLoaded', apply);
  window.Board = { get: () => Object.assign({}, S), set, apply, piece, pieceName, legalTargets, switchHTML, settingsHTML, skipAnim(on = true) { skipNext = on; }, sound, moveSound, say, THEMES, SETS };
})();
