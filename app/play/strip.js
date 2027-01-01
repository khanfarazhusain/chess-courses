'use strict';
/* The white/black strip above the board (play/strip.js): who is winning, as in the "64 Squares" app.
 * White's share grows from the left: half and half is equal, all white = White wins. The orange tick is the middle.
 * It sits in the gap between the player's bar and the board, so it takes no room. On / off: the switch on the Play page.
 * The value comes from Adam 2.0's search or from FHK (the player chooses; all built in, all work offline) in its own worker, so the opponent and the coach never wait for it.
 * FAIR PLAY: lichess.js shows it only against the Lichess computer or after the game, never during a game against a person. */
(function () {
  const KEY = 'chesscourse.strip.v1', EKEY = 'chesscourse.strip.eng', LANES = { adam2: 'adam2strip', fhk: 'fhkstrip' }, MS = 250;
  let eng = 'adam2'; try { if (LANES[localStorage.getItem(EKEY)]) eng = localStorage.getItem(EKEY); } catch (e) { /* no storage */ }
  let on = true;
  try { on = localStorage.getItem(KEY) !== 'off'; } catch (e) { /* no storage */ }
  const memo = new Map();                                      // fen -> centipawns for White

  // 64 Squares' own curve from centipawns to the width; only a finished game fills the strip completely
  const width = cp => (Math.abs(cp) >= 1e6 ? (cp > 0 ? 100 : 0) : Math.round(Math.max(.03, Math.min(.97, 1 / (1 + Math.exp(-0.00368208 * cp)))) * 100));
  const label = cp => (Math.abs(cp) >= 1e6 ? (cp > 0 ? 'White has won' : 'Black has won')
    : Math.abs(cp) > 9000 ? (cp > 0 ? 'White mates' : 'Black mates')
    : Math.abs(cp) < 30 ? 'About equal' : `${cp > 0 ? 'White' : 'Black'} is better by ${(Math.abs(cp) / 100).toFixed(1)}`);
  function ended(fen) {                                        // mate, stalemate and dead draws need no engine
    const c = new Chess(fen);
    if (c.in_checkmate()) return c.turn() === 'w' ? -1e6 : 1e6;
    return c.in_stalemate() || c.insufficient_material() ? 0 : null;
  }
  /* one strip on the screen (the game, the calculation board): it values the position that it was last given */
  function make(id) {
    let want = null, busy = null, cur = '', doing = '', key = null, shown = { fen: '', pc: 50, cp: 0 };
    function show(fen, cp) {
      shown = { fen, cp, pc: width(cp) };
      const el = document.getElementById(id); if (!el) return;
      el.firstElementChild.style.width = shown.pc + '%'; el.title = label(cp); el.setAttribute('aria-label', 'Who is winning: ' + label(cp));
    }
    async function run() {
      if (busy) return;
      const me = busy = {};
      while (want) {                                           // only the newest position is worth calculating
        const fen = doing = want; want = null;
        try {
          const by = eng, v = await Engines[by].value(fen, MS); if (busy !== me) return;
          if (by !== eng) { if (!want) want = fen; continue; }
          const cp = fen.split(' ')[1] === 'w' ? v : -v;
          if (memo.size > 400) memo.clear();
          memo.set(fen, cp);
          if (fen === cur && on) show(fen, cp);
        } catch (e) { /* the strip keeps its last value */ }
        if (busy !== me) return;
        doing = '';
      }
      busy = null;
    }
    /* the strip for this position. It starts at the last known value and moves when the new one is ready;
       another k (another board) starts at equal */
    function html(fen, k = null) {
      if (!on) return '';
      if (k !== key) { key = k; shown = { fen: '', pc: 50, cp: 0 }; }
      cur = fen;
      let cp = memo.get(fen); if (cp == null) cp = ended(fen);
      if (cp != null) { want = null; if (shown.fen !== fen) requestAnimationFrame(() => { if (cur === fen) show(fen, cp); }); }
      else if (doing !== fen) { want = fen; run(); } else want = null;
      return `<div id="${id}" class="evstrip" role="img" title="${label(shown.cp)}" aria-label="Who is winning: ${label(shown.cp)}"><i style="width:${shown.pc}%"></i></div>`;
    }
    return { html, stop() { want = busy = null; doing = ''; }, state: () => ({ ...shown, busy: !!busy }) };
  }
  const game = make('evstrip'), calc = make('cmstrip'), html = fen => game.html(fen);   // html: put it inside .pbwrap
  function set(v) {
    on = v; try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch (x) { /* storage full */ }
    if (!on) { Object.values(LANES).forEach(l => Engines.stop(l)); game.stop(); calc.stop(); }
    if (window.Play) Play.redraw();
  }
  /* the same strip for a page that has its own values (the game library: Stockfish). cp = centipawns for White, null while it is
   * being calculated; key = what is shown (a game), so that a new one starts at equal and not at the value of the last one */
  let own = { key: null, cp: 0, pc: 50 };
  function put(key, cp) {
    if (own.key !== key) return;
    own = { key, cp, pc: width(cp) };
    const el = document.getElementById('ownstrip'); if (!el) return;
    el.firstElementChild.style.width = own.pc + '%'; el.title = label(cp); el.setAttribute('aria-label', 'Who is winning: ' + label(cp));
  }
  function bar(key, cp) {
    if (!on) return '';
    if (own.key !== key) own = { key, cp: 0, pc: 50 };
    if (cp != null) requestAnimationFrame(() => put(key, cp));
    return `<div id="ownstrip" class="evstrip" role="img" title="${label(own.cp)}" aria-label="Who is winning: ${label(own.cp)}"><i style="width:${own.pc}%"></i></div>`;
  }
  const switchHTML = () => `<label class="tgl ptgl"><span><b>◧ Winning strip</b><small>The thin white and black strip above the board shows who is winning: more white means White is better, more black means Black is better. The orange mark is the middle. In a Lichess game against a person it only shows after the game.</small></span><input type="checkbox" data-stripsw ${on ? 'checked' : ''}><i aria-hidden="true"></i></label>${on ? `<label class="cpick"><span>Valued by</span><select data-stripeng aria-label="Which engine values the position">${Object.keys(LANES).map(k => `<option value="${k}" ${eng === k ? 'selected' : ''}>${CoachPick.name(k)}</option>`).join('')}</select></label>` : ''}`;
  document.addEventListener('change', e => {
    if (e.target.matches && e.target.matches('[data-stripeng]')) { eng = e.target.value; try { localStorage.setItem(EKEY, eng); } catch (x) { /* storage full */ } memo.clear(); if (window.Play) Play.redraw(); return; }
    if (!e.target.matches || !e.target.matches('[data-stripsw]')) return;
    set(e.target.checked);
  });
  window.EvalStrip = { html, bar, put, switchHTML, calc, set, get on() { return on; }, state: game.state };
})();
