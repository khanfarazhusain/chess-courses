/* Free board (route study/board): you move both sides, from the start, a random position or a FEN.
   Adam 2.0, Adam 4.0, FHK or Horizon can coach White, Black or both, with the same card and arrows as Play with coach. */
(() => {
  const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', KEY = 'free_board';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let main = null, B = null, sel = null, promo = null, msg = '', pool = null;
  const fresh = (fen, old) => ({ id: Date.now() + Math.random(), start: fen, moves: [], coach: old ? old.coach : { w: true, b: true }, flip: fen.split(' ')[1] === 'b' });
  function load() { try { B = JSON.parse(sessionStorage.getItem(KEY)); } catch (e) { B = null; } if (!B || !B.start) B = fresh(START); }
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(B)); } catch (e) { /* storage full */ } };
  const mk = u => ({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
  function game() {                                          // the board now, and every position on the way
    const c = new Chess(B.start), fens = [c.fen()];
    for (const u of B.moves) { if (!c.move(mk(u))) break; fens.push(c.fen()); }
    return { c, fens };
  }
  const here = () => main && main.querySelector('#freeboard');

  function squares(c) {
    const files = 'abcdefgh', last = B.moves[B.moves.length - 1] || '', tg = sel ? c.moves({ square: sel, verbose: true }).map(m => m.to) : [];
    let out = '';
    for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
      const file = files[B.flip ? 7 - f : f], rank = B.flip ? r + 1 : 8 - r, q = file + rank, p = c.get(q), cls = ['sq', (f + r) % 2 ? 'dk' : 'lt'];
      if (last.slice(0, 2) === q) cls.push('hfrom');
      if (last.slice(2, 4) === q) cls.push('hto');
      if (sel === q) cls.push('sel');
      if (tg.includes(q)) cls.push(p ? 'tcap' : 'tdot');
      out += `<button class="${cls.join(' ')}" data-sq="${q}" aria-label="${q}">${f === 0 ? `<em class="rk">${rank}</em>` : ''}${r === 7 ? `<em class="fl">${file}</em>` : ''}${p ? `<span class="pc ${p.color} p-${p.type.toUpperCase()}" aria-hidden="true"></span>` : ''}</button>`;
    }
    return out;
  }
  function draw() {
    if (!here()) return;
    const { c, fens } = game(), turn = c.turn(), any = B.coach.w || B.coach.b;
    if (window.Coach) Coach.update(any ? { key: 'free:' + B.id, fens, moves: B.moves.slice(), me: B.coach[turn] ? turn : turn === 'w' ? 'b' : 'w', sides: B.coach, force: true, source: 'free', over: false, clock: false, flip: B.flip, redraw: draw } : null);
    const over = c.game_over() ? (c.in_checkmate() ? `Checkmate. ${turn === 'w' ? 'Black' : 'White'} wins.` : 'Draw.') : '';
    const y = scrollY;
    here().innerHTML = `<div class="pgame">
        <div class="fsides">${[['w', '♔ White coach'], ['b', '♚ Black coach']].map(([k, t]) => `<button class="${B.coach[k] ? 'on' : ''}" aria-pressed="${B.coach[k]}" data-fb="coach" data-v="${k}">${t}</button>`).join('')}</div>
        <div class="pbwrap"><div class="board tap pboard live" role="grid" aria-label="Chess board">${squares(c)}</div>${promo ? `<div class="ppromo" role="dialog" aria-label="Promote to">${['q', 'r', 'b', 'n'].map(x => `<button class="pc ${turn} p-${x.toUpperCase()}" data-fb="promo" data-v="${x}" aria-label="${x}"></button>`).join('')}</div>` : ''}</div>
        <p class="pst">${esc(over || `${turn === 'w' ? 'White' : 'Black'} to move${c.in_check() ? ' · check!' : ''}`)} ${window.Calc ? Calc.btn(c.fen(), B.flip) : ''}</p>
        <div class="pbtns"><button class="btn ghost" data-fb="undo" ${B.moves.length ? '' : 'disabled'}>↶ Undo</button><button class="btn ghost" data-fb="flip">⇅ Flip</button><button class="btn ghost" data-fb="start">♟ Start</button><button class="btn main" data-fb="random">🎲 Random</button></div>
        ${any && window.Coach ? Coach.html() : ''}
        <details class="card pfold" data-fbfen><summary>Load a position (FEN)</summary><div class="pfbody"><input data-fb-fen aria-label="FEN" value="${esc(c.fen())}"><button class="btn main" data-fb="fen">Load</button>${msg ? `<p class="perr">${esc(msg)}</p>` : ''}</div></details>
      </div>`;
    if (window.Coach && any) Coach.paint();
    scrollTo(0, y);
  }
  function play(from, to, p) {
    const { c } = game(), m = c.move({ from, to, promotion: p });
    if (m) { B.moves.push(from + to + (m.promotion || '')); save(); }
    sel = promo = null; draw();
  }
  async function random() {                                  // a real position from the practice puzzles
    if (!pool) { try { pool = (await (await fetch('puzzle-lab/tune.json')).json()).map(x => x.fen).filter(f => new Chess().validate_fen(f || '').valid); } catch (e) { pool = null; } }
    let fen = pool && pool.length ? pool[Math.floor(Math.random() * pool.length)] : null;
    if (!fen) {                                              // offline and not saved yet: play some random moves
      const c = new Chess(); for (let i = 0; i < 16; i++) { const l = c.moves(); c.move(l[Math.floor(Math.random() * l.length)]); if (c.game_over()) c.undo(); }
      fen = c.fen();
    }
    B = fresh(fen, B); sel = promo = null; msg = ''; save(); draw();
  }
  function click(e) {
    if (!here()) return false;
    const a = e.target.closest('[data-fb]');
    if (a) {
      const k = a.dataset.fb, v = a.dataset.v;
      if (k === 'coach') { B.coach[v] = !B.coach[v]; B.id = Date.now() + Math.random(); }
      else if (k === 'undo') { B.moves.pop(); sel = promo = null; }
      else if (k === 'flip') B.flip = !B.flip;
      else if (k === 'start') { B = fresh(START, B); sel = promo = null; }
      else if (k === 'random') { random(); return true; }
      else if (k === 'promo') { play(promo.from, promo.to, v); return true; }
      else if (k === 'fen') {
        const f = main.querySelector('[data-fb-fen]').value.trim();
        if (new Chess().validate_fen(f).valid) { B = fresh(f, B); sel = promo = null; msg = ''; } else msg = 'This FEN is not valid.';
      }
      save(); draw(); return true;
    }
    const q = e.target.closest('.pboard [data-sq]'); if (!q) return false;
    const s = q.dataset.sq, { c } = game(), pc = c.get(s);
    if (sel && sel !== s) {
      const m = c.moves({ square: sel, verbose: true }).filter(x => x.to === s);
      if (m.length) { if (m[0].promotion) { promo = { from: sel, to: s }; draw(); } else play(sel, s); return true; }
    }
    sel = pc && pc.color === c.turn() && sel !== s ? s : null;
    draw(); return true;
  }
  function view(el) {
    main = el; if (!B) load();
    sel = promo = null; msg = '';
    main.innerHTML = '<div class="phead"><button class="btn ghost back" data-go="study">‹</button><h2>Free board</h2></div><div class="stack play free" id="freeboard"></div>';
    draw();
  }
  // leaving the page: the coach stops
  addEventListener('hashchange', () => { if (!/study\/board/.test(location.hash) && window.Coach) Coach.release('free:'); });
  window.FreeBoard = { view, click };
})();
