'use strict';
/* The white/black strip above the board (play/strip.js): who is winning, as in the "64 Squares" app.
 * White's share grows from the left: half and half is equal, all white = White wins. The orange tick is the middle.
 * It sits in the gap between the player's bar and the board, so it takes no room. On / off: the switch on the Play page.
 * The value comes from Adam 2.0's search (built in, works offline) in its own worker, so the opponent and the coach never wait for it.
 * FAIR PLAY: lichess.js shows it only against the Lichess computer or after the game, never during a game against a person. */
(function () {
  const KEY = 'chesscourse.strip.v1', LANE = 'adam2strip', MS = 250;
  let on = true, want = null, busy = false, cur = '', doing = '', shown = { fen: '', pc: 50, cp: 0 };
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
  function show(fen, cp) {
    shown = { fen, cp, pc: width(cp) };
    const el = document.getElementById('evstrip'); if (!el) return;
    el.firstElementChild.style.width = shown.pc + '%'; el.title = label(cp); el.setAttribute('aria-label', 'Who is winning: ' + label(cp));
  }
  async function run() {
    if (busy) return;
    busy = true;
    while (want) {                                             // only the newest position is worth calculating
      const fen = doing = want; want = null;
      try {
        const v = await Engines.adam2.value(fen, MS);
        const cp = fen.split(' ')[1] === 'w' ? v : -v;
        if (memo.size > 400) memo.clear();
        memo.set(fen, cp);
        if (fen === cur && on) show(fen, cp);
      } catch (e) { /* the strip keeps its last value */ }
      doing = '';
    }
    busy = false;
  }
  /* the strip for this position; put it inside .pbwrap. It starts at the last known value and moves when the new one is ready */
  function html(fen) {
    if (!on) return '';
    cur = fen;
    let cp = memo.get(fen); if (cp == null) cp = ended(fen);
    if (cp != null) { want = null; if (shown.fen !== fen) requestAnimationFrame(() => show(fen, cp)); }
    else if (doing !== fen) { want = fen; run(); } else want = null;
    return `<div id="evstrip" class="evstrip" role="img" title="${label(shown.cp)}" aria-label="Who is winning: ${label(shown.cp)}"><i style="width:${shown.pc}%"></i></div>`;
  }
  const switchHTML = () => `<label class="tgl ptgl"><span><b>◧ Winning strip</b><small>The thin white and black strip above the board shows who is winning: more white means White is better, more black means Black is better. The orange mark is the middle. In a Lichess game against a person it only shows after the game.</small></span><input type="checkbox" data-stripsw ${on ? 'checked' : ''}><i aria-hidden="true"></i></label>`;
  document.addEventListener('change', e => {
    if (!e.target.matches || !e.target.matches('[data-stripsw]')) return;
    on = e.target.checked; try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch (x) { /* storage full */ }
    if (!on) { want = null; Engines.stop(LANE); busy = false; doing = ''; }
    if (window.Play) Play.redraw();
  });
  window.EvalStrip = { html, switchHTML, get on() { return on; }, state: () => ({ ...shown, busy }) };
})();
