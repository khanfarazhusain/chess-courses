'use strict';
/* Calculation mode, "CM" (board/calc.js): a copy of any board in the app, to try moves on for both sides.
   Nothing done here reaches the game, the puzzle or its score. No engine names a move here: it is for calculating yourself. Only the
   winning strip (play/strip.js) above the board says who is better in the position shown; its button here is the app's one on/off switch.
   A board gets it with Calc.btn(fen, flipped): the button carries the position, a click on it is caught here before the page sees it.
   Lines are a tree: going back and playing another move starts a new line and keeps the old one. */
(() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 }, NAME = { k: 'king', q: 'queen', r: 'rook', b: 'bishop', n: 'knight', p: 'pawn' }, SIDE = { w: 'White', b: 'Black' };
  const kept = new Map();                                    // position -> its lines, so closing and opening again keeps them
  let T = null, box = null, sel = null, promo = null, drag = null, src = 0, moved = null, watch = null, back = null;

  /* course positions can leave out the last fields: castling is then allowed where king and rook stand at home */
  function full(fen) {
    const f = String(fen).trim().split(/\s+/), rows = f[0].split('/').map(r => r.replace(/\d/g, n => ' '.repeat(+n)));
    const home = (r, k, a, h, s) => ((rows[r] || '')[4] === k ? ((rows[r][7] === h ? s[0] : '') + (rows[r][0] === a ? s[1] : '')) : '');
    if (!f[2]) f[2] = home(7, 'K', 'R', 'R', 'KQ') + home(0, 'k', 'r', 'r', 'kq') || '-';
    return [f[0], f[1] === 'b' ? 'b' : 'w', f[2], f[3] || '-', f[4] || '0', f[5] || '1'].join(' ');
  }
  const load = fen => { const c = new Chess(); return c.load(fen) ? c : null; };
  const hasKings = fen => /K/.test(fen.split(' ')[0]) && /k/.test(fen.split(' ')[0]);
  const strip = () => (window.EvalStrip && window.Engines ? EvalStrip : null);
  // no strip for a diagram without kings, or where the side that just moved is still in check: an engine cannot value those
  const real = fen => { if (!hasKings(fen)) return false; const f = fen.split(' '); f[1] = f[1] === 'w' ? 'b' : 'w'; f[3] = '-'; const c = load(f.join(' ')); return !!c && !c.in_check(); };
  const same = fen => fen.split(' ').slice(0, 2).join(' ');
  const btn = (fen, flip, cls = 'cmbtn') => (window.Chess && /[a-z]/i.test(String(fen).split(' ')[0]) ? `<button type="button" class="${cls}" data-cm="${esc(fen)}"${flip ? ' data-cmflip="1"' : ''} aria-label="Calculation mode: try moves on a copy of this board" title="Calculation mode">🧮 CM</button>` : '');

  const node = (parent, m, fen) => ({ parent, m, fen, kids: [] });
  const depth = n => { let d = 0; while (n.parent) { d++; n = n.parent; } return d; };
  const path = n => { const l = []; for (; n.parent; n = n.parent) l.unshift(n); return l; };
  const leaves = n => (n.kids.length ? [].concat(...n.kids.map(leaves)) : n.parent ? [n] : []);
  const inLine = (n, leaf) => { for (; leaf; leaf = leaf.parent) if (leaf === n) return true; return false; };

  function balance(fen) { let v = 0; for (const x of fen.split(' ')[0]) { const p = VAL[x.toLowerCase()]; if (p) v += x === x.toUpperCase() ? p : -p; } return v; }
  const matText = v => (v ? `${SIDE[v > 0 ? 'w' : 'b']} +${Math.abs(v)}` : 'equal');
  function endOf(n) {
    const c = load(n.fen); if (!c || !hasKings(n.fen)) return '';
    return c.in_checkmate() ? `${SIDE[c.turn() === 'w' ? 'b' : 'w']} mates` : c.in_stalemate() ? 'stalemate' : c.insufficient_material() ? 'draw' : '';
  }

  function start(fen, flip) {
    fen = full(fen); if (!load(fen)) return false;
    const old = kept.get(fen);
    if (old) { T = old; T.at = T.root; T.flip = flip; } else { const root = node(null, null, fen); T = { root, at: root, line: null, flip }; kept.set(fen, T); if (kept.size > 30) kept.delete(kept.keys().next().value); }
    sel = promo = drag = moved = null; return true;
  }
  function open(b) {
    if (!start(b.dataset.cm, !!b.dataset.cmflip)) return;
    src = [...document.querySelectorAll('[data-cm]')].indexOf(b); back = b;
    if (!box) {
      box = document.createElement('div'); box.className = 'cmov'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Calculation mode');
      for (const t of ['click', 'mousedown', 'mouseup', 'touchstart', 'touchend', 'pointerdown', 'pointerup', 'change', 'input']) box.addEventListener(t, e => e.stopPropagation());   // the page behind never hears it
      box.addEventListener('click', click); box.addEventListener('pointerdown', down); box.addEventListener('pointermove', move);
      box.addEventListener('pointerup', up); box.addEventListener('pointercancel', () => { drop(); });
    }
    let look = {}; try { look = JSON.parse(localStorage.getItem('chesscourse.board.v1')) || {}; } catch (e) { /* the usual look */ }
    if (window.Board) look = Board.get();
    box.className = `cmov bt-${look.theme || 'green'} ps-${look.pieces || 'classic'}`;
    document.body.classList.remove('b3d');                    // always the flat board
    document.body.appendChild(box); document.documentElement.classList.add('cmopen');
    draw(); box.querySelector('[data-cmdo="close"]').focus({ preventScroll: true });
    clearInterval(watch); watch = setInterval(look2, 700);
  }
  function close() {
    if (!T) return;
    clearInterval(watch); drop(); T = null; box.remove(); document.documentElement.classList.remove('cmopen');
    if (window.Board) Board.apply();
    const b = back && back.isConnected ? back : document.querySelectorAll('[data-cm]')[src]; if (b) b.focus({ preventScroll: true });
  }
  /* the real board can go on while this is open (the computer answers): say so, never change the copy by itself */
  function look2() {
    if (!T) return;
    const b = document.querySelectorAll('[data-cm]')[src], now = b && load(full(b.dataset.cm)) ? full(b.dataset.cm) : null;
    const m = now && same(now) !== same(T.root.fen) ? { fen: now, flip: !!b.dataset.cmflip } : null;
    if ((m && m.fen) !== (moved && moved.fen)) { moved = m; draw(); }
  }

  /* ---------- moves ---------- */
  function targets(sq) { const c = load(T.at.fen); return c.moves({ square: sq, verbose: true }); }
  /* training (the Calculation Lab): the same board, but only the moves of a checked line are taken, both sides played by hand */
  function train(fen, flip, line, done) {
    kept.delete(full(fen)); open({ dataset: { cm: fen, cmflip: flip ? '1' : '' } }); if (!T) return;
    T.hook = { line, done, wrong: 0, msg: '' }; draw();
  }
  function play(from, to, p) {
    const c = load(T.at.fen), all = c.moves({ square: from, verbose: true }).filter(m => m.to === to);
    sel = promo = null;
    if (!all.length) return draw();
    if (all.some(m => m.promotion) && !p) { promo = { from, to }; return draw(); }
    const m = c.move({ from, to, promotion: p }); if (!m) return draw();
    const u = from + to + (m.promotion || ''), H = T.hook;
    if (H) {
      const d = depth(T.at), want = H.line[d], mine = d % 2 === 0;
      if (!want) return draw();
      if (u !== want && !(d === H.line.length - 1 && c.in_checkmate())) {
        H.wrong++; H.msg = mine ? `❌ ${m.san} is not your best. Look at your checks, captures and threats again.` : `❌ ${m.san} is not his best reply. He can do better: think as him.`; return draw();
      }
      H.msg = d === H.line.length - 1 ? '✅ The line is complete.' : mine ? `✅ ${m.san}. Now play his best reply.` : `✅ ${m.san}. Now your move.`; H.wrong = 0;
    }
    let n = T.at.kids.find(k => k.u === u);
    if (!n) { n = node(T.at, m, c.fen()); n.u = u; n.san = m.san; T.at.kids.push(n); }
    if (!T.line || !inLine(n, T.line)) T.line = leaves(n)[0] || n;
    T.at = n;
    if (window.Board) Board.moveSound(m, c.in_check());
    draw(m);
    if (H && depth(n) === H.line.length) { const t = T; setTimeout(() => { if (T !== t) return; close(); H.done(); }, 1400); }
  }
  function go(n) { T.at = n; sel = promo = null; if (!T.line || !inLine(n, T.line)) T.line = leaves(n)[0] || null; draw(); }
  const next = () => T.at.kids.find(k => T.line && inLine(k, T.line)) || T.at.kids[0];
  function tap(q) {
    if (promo) { promo = null; return draw(); }
    if (sel && sel !== q && targets(sel).some(m => m.to === q)) return play(sel, q);
    const c = load(T.at.fen), p = c.get(q);
    sel = p && p.color === c.turn() && sel !== q ? q : null; draw();
  }
  function removeLine(i) {
    let n = leaves(T.root)[i]; if (!n) return;
    while (n.parent.parent && n.parent.kids.length === 1) n = n.parent;
    n.parent.kids = n.parent.kids.filter(k => k !== n);
    if (inLine(n, T.at)) T.at = n.parent;
    T.line = leaves(T.at)[0] || null; sel = promo = null; draw();
  }

  /* ---------- drawing ---------- */
  function squares(c) {
    const F = 'abcdefgh', dots = sel && (!window.Board || Board.get().legal) ? targets(sel).map(m => m.to) : [], last = T.at.m; let h = '', king = null;
    if (hasKings(T.at.fen) && c.in_check()) for (const f of F) for (let r = 1; r < 9; r++) { const p = c.get(f + r); if (p && p.type === 'k' && p.color === c.turn()) king = f + r; }
    for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
      const file = F[T.flip ? 7 - f : f], rank = T.flip ? r + 1 : 8 - r, q = file + rank, p = c.get(q), k = ['sq', (f + r) % 2 ? 'dk' : 'lt'];
      if (last && last.from === q) k.push('hfrom'); if (last && last.to === q) k.push('hto');
      if (sel === q) k.push('sel'); if (king === q) k.push('chk'); if (dots.includes(q)) k.push(p ? 'tcap' : 'tdot');
      h += `<button type="button" class="${k.join(' ')}" data-cmq="${q}" aria-label="${q}${p ? ` ${SIDE[p.color].toLowerCase()} ${NAME[p.type]}` : ''}">${f ? '' : `<em class="rk">${rank}</em>`}${r < 7 ? '' : `<em class="fl">${file}</em>`}${p ? `<span class="pc ${p.color} p-${p.type.toUpperCase()}" aria-hidden="true"></span>` : ''}</button>`;
    }
    return h;
  }
  function linesHTML() {
    const L = leaves(T.root), f = T.root.fen.split(' '), black = f[1] === 'b' ? 1 : 0, num = +f[5] || 1;
    if (!L.length) return '<p class="cmhint">Move the pieces for both sides, in turn. To compare a second idea, go back and play another move: the first line stays.</p>';
    return L.map((leaf, i) => {
      const ms = path(leaf).map((n, j) => { const k = j + black, no = num + (k >> 1); return `<span>${k % 2 ? (j ? '' : `<i>${no}…</i>`) : `<i>${no}.</i>`}<button type="button" class="${n === T.at ? 'on' : ''}" data-cmgo="${i},${j}">${esc(n.san)}</button></span>`; }).join(' ');
      return `<div class="cmline ${leaf === T.line ? 'on' : ''}"><b>${i < 26 ? String.fromCharCode(65 + i) : i + 1}</b><div>${ms}<small>${endOf(leaf) || 'Material: ' + matText(balance(leaf.fen))}</small></div><button type="button" class="cmx" data-cmdel="${i}" aria-label="Remove this line">✕</button></div>`;
    }).join('');
  }
  function draw(m) {
    const c = load(T.at.fen), kings = hasKings(T.at.fen), end = endOf(T.at), was = balance(T.root.fen), v = balance(T.at.fen), n = depth(T.at);
    const y = (box.querySelector('.cmside') || {}).scrollTop, foc = document.activeElement && box.contains(document.activeElement) ? document.activeElement : null;
    const key = foc && ['cmdo', 'cmq', 'cmgo'].map(k => foc.dataset[k] && `[data-${k}="${foc.dataset[k]}"]`).find(Boolean);
    const b = (a, t, off, l) => `<button type="button" class="cmb" data-cmdo="${a}" ${off ? 'disabled' : ''}${l ? ` aria-label="${l}"` : ''}>${t}</button>`;
    box.innerHTML = `<div class="cmwin">
      <div class="cmhead"><div><b>🧮 Calculation mode</b><small>A copy of the board. Nothing here is played in your game or puzzle.</small></div>${b('close', '✕ Close')}</div>
      <div class="cmmain"><div class="cmbd">${strip() && real(T.at.fen) ? strip().calc.html(T.at.fen, T.root.fen) : ''}<div class="board tap" role="grid" aria-label="Calculation board">${squares(c)}</div>${promo ? `<div class="cmpromo" role="dialog" aria-label="Promote to">${['q', 'r', 'b', 'n'].map(x => `<button type="button" class="pc ${c.turn()} p-${x.toUpperCase()}" data-cmpromo="${x}" aria-label="${NAME[x]}"></button>`).join('')}</div>` : ''}</div>
      <div class="cmside">
        ${moved ? `<div class="cmnew"><span>The real board has moved on.</span>${b('sync', 'Use the new position')}</div>` : ''}
        <div class="cmbtns">${b('reset', '↺ Reset', !n, 'Reset: back to the starting position')}${b('prev', '◀', !n, 'One move back')}${b('next', '▶', !T.at.kids.length, 'One move forward')}${b('flip', '⇅ Flip')}</div>
        ${T.hook ? `<div class="cmnew"><span role="status">${esc(T.hook.msg || 'Play your best move. Then play his best reply yourself.')}</span>${T.hook.wrong > 1 ? b('hint', '💡 Show the move') : ''}</div>` : ''}
        <p class="cmst"><b>${end ? end[0].toUpperCase() + end.slice(1) : `${SIDE[c.turn()]} to move${kings && c.in_check() ? ' · check!' : ''}`}</b><span>Material: <b>${matText(v)}</b>${v !== was ? ` <small>(at the start: ${matText(was)})</small>` : ''}</span></p>
        <div class="cmlines">${linesHTML()}</div>
        <div class="cmend">${T.root.kids.length ? b('clear', '🗑 Clear all lines') : ''}${strip() && real(T.at.fen) ? b('strip', `◧ Winning strip: ${strip().on ? 'on' : 'off'}`) : ''}</div>
      </div></div></div>`;
    const s = box.querySelector('.cmside'); if (y) s.scrollTop = y;
    if (key) { const e = box.querySelector(key); if (e && !e.disabled) e.focus({ preventScroll: true }); else box.querySelector('[data-cmdo="close"]').focus({ preventScroll: true }); }
    if (m) slide(m);
  }
  function slide(m) {
    if ((window.Board && !Board.get().anim) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const one = (a, z) => { const x = box.querySelector(`[data-cmq="${a}"]`), y = box.querySelector(`[data-cmq="${z}"]`), pc = y && y.querySelector('.pc'); if (!pc) return; pc.classList.add('pmv'); pc.style.transition = 'none'; pc.style.translate = `${x.offsetLeft - y.offsetLeft}px ${x.offsetTop - y.offsetTop}px`; pc.getBoundingClientRect(); pc.style.transition = ''; pc.style.translate = '0 0'; };
    if (!slide.off) { one(m.from, m.to); if (/[kq]/.test(m.flags)) { const r = m.to[1]; m.flags.includes('k') ? one('h' + r, 'f' + r) : one('a' + r, 'd' + r); } }
  }

  /* ---------- input ---------- */
  function click(e) {
    const t = e.target.closest('button'); if (!t || !T) return;
    const d = t.dataset;
    if (d.cmq) { if (!e.detail) tap(d.cmq); return; }          // keyboard only: a finger or the mouse is handled by the pointer events
    if (d.cmpromo) return play(promo.from, promo.to, d.cmpromo);
    if (d.cmgo) { const [i, j] = d.cmgo.split(',').map(Number), leaf = leaves(T.root)[i]; T.line = leaf; return go(path(leaf)[j]); }
    if (d.cmdel) return removeLine(+d.cmdel);
    if (d.cmdo) act(d.cmdo);
  }
  function act(a) {
    if (a === 'hint' && T.hook) { const u = T.hook.line[depth(T.at)]; if (u) { const c = load(T.at.fen), m = c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' }); T.hook.msg = `💡 The move is ${m.san}. Play it.`; draw(); } return; }
    if (a === 'close') close();
    else if (a === 'reset') go(T.root);
    else if (a === 'prev') { if (T.at.parent) go(T.at.parent); }
    else if (a === 'next') { const n = next(); if (n) go(n); }
    else if (a === 'strip') { strip().set(!strip().on); draw(); }
    else if (a === 'flip') { T.flip = !T.flip; draw(); }
    else if (a === 'clear') { T.root.kids = []; T.line = null; go(T.root); }
    else if (a === 'sync' && moved) { start(moved.fen, moved.flip); draw(); }
  }
  const at = e => { const x = document.elementFromPoint(e.clientX, e.clientY), q = x && x.closest('[data-cmq]'); return q && q.dataset.cmq; };
  function drop() { if (drag && drag.g) drag.g.remove(); drag = null; }
  function down(e) { const q = e.target.closest('[data-cmq]'); if (!q || e.button) return; drag = { q: q.dataset.cmq, x: e.clientX, y: e.clientY, g: null }; }
  function move(e) {
    if (!drag || promo) return;
    if (!drag.g) {
      if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 7) return;
      const c = load(T.at.fen), p = c.get(drag.q); if (!p || p.color !== c.turn()) { drag = null; return; }
      sel = drag.q; draw();
      const pc = box.querySelector(`[data-cmq="${drag.q}"] .pc`), s = pc.getBoundingClientRect().width;
      drag.g = pc.cloneNode(); drag.g.classList.add('cmghost'); drag.g.style.width = drag.g.style.height = s + 'px'; box.appendChild(drag.g); pc.style.opacity = '.25';
    }
    drag.g.style.left = e.clientX + 'px'; drag.g.style.top = e.clientY + 'px';
  }
  function up(e) {
    if (!drag) return;
    const from = drag.q, was = !!drag.g, q = at(e); drop();
    if (!was) { if (q === from) tap(q); return; }
    slide.off = true; if (q && q !== from) play(from, q); else { sel = null; draw(); } slide.off = false;
  }
  addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-cm]'); if (!b) return; e.preventDefault(); e.stopImmediatePropagation(); open(b); }, true);
  addEventListener('keydown', e => {                          // keys belong to this board while it is open
    if (!T) return;
    e.stopImmediatePropagation();
    if (e.key === 'Escape') { e.preventDefault(); if (promo) { promo = null; draw(); } else close(); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); act(e.key === 'ArrowLeft' ? 'prev' : 'next'); }
    else if (e.key === 'Tab') { const l = [...box.querySelectorAll('button:not(:disabled)')], i = l.indexOf(document.activeElement); if (i < 0 || (e.shiftKey ? i === 0 : i === l.length - 1)) { e.preventDefault(); l[e.shiftKey ? l.length - 1 : 0].focus(); } }
  }, true);
  addEventListener('hashchange', close); addEventListener('popstate', close);
  window.Calc = { btn, train, close, get open() { return !!T; } };
})();
