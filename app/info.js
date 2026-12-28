/* Explanations stay out of the way: each one becomes a small (i) button beside its heading; tap it to read. */
(function () {
  const PICK = 'p.muted:not(.lhint), p.sp, p.pnote, p.pwarn, .srow small, .tgl small';
  const SKIP = '.cans, .cdrop, .lp, .walk, .rsay, .qctx, .readbox, .an, .stcard, .lwait, .lcon, #offmsg, [data-noinfo]';
  const BUSY = /loading|thinking|opening the game|could not|no games|nothing is due|no positions|type your/i;
  function fold(el) {
    if (el.dataset.info || el.closest(SKIP) || el.querySelector('button, input, select')) return;
    const t = el.textContent.trim();
    if (t.length < 40 || BUSY.test(t)) return;
    el.dataset.info = '1';
    const box = el.matches('small') ? el.parentElement : el.closest('.card, .sgrp');
    const head = el.matches('small') ? box.querySelector('b') || box : box && box.querySelector('.chead h2, .sgh b, h2, h3, b');
    el.classList.add('itext');
    const had = head && head !== el && head.querySelector(':scope > .ibtn');   // one (i) per heading
    if (had) { had.more.push(el); return; }
    // inside a label it is no real button: a label switches its first control, and that has to stay the checkbox
    const inLabel = !!el.closest('label'), b = document.createElement(inLabel ? 'span' : 'button');
    if (inLabel) { b.setAttribute('role', 'button'); b.tabIndex = 0; b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); b.click(); } }); } else b.type = 'button';
    b.className = 'ibtn'; b.textContent = 'i'; b.setAttribute('aria-label', 'Information'); b.setAttribute('aria-expanded', 'false');
    if (head && head !== el && !el.contains(head)) head.appendChild(b); else el.before(b);
    b.more = [el];
    b.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); const on = b.getAttribute('aria-expanded') !== 'true'; b.more.forEach(x => x.classList.toggle('open', on)); b.setAttribute('aria-expanded', on); });
  }
  const run = () => document.querySelectorAll(PICK).forEach(fold);
  new MutationObserver(run).observe(document.body, { childList: true, subtree: true });
  run();
})();
