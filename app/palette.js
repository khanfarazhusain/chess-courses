/* The app's colour, chosen in Settings. Every shade in the styles is mixed from --p. */
(function () {
  const KEY = 'chesscourse.theme';
  const LIST = [['teal', 'Teal', '#0E8A83'], ['ocean', 'Ocean', '#1769D2'], ['emerald', 'Emerald', '#1F8A54'], ['crimson', 'Crimson', '#BE2F4C'],
    ['sunset', 'Sunset', '#C9580E'], ['rose', 'Rose', '#C2338A'], ['wood', 'Coffee', '#8A5A36'], ['slate', 'Graphite', '#46566B'], ['indigo', 'Indigo', '#5B45E0']];
  const get = () => { let k; try { k = localStorage.getItem(KEY); } catch (e) { /* no storage */ } return LIST.some(x => x[0] === k) ? k : 'teal'; };
  function apply() {
    const c = LIST.find(x => x[0] === get())[2];
    document.documentElement.style.setProperty('--p', c);
    const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = c;
  }
  const html = () => `<section class="card pal"><div class="chead"><h2>🎨 Theme colour</h2></div><div class="palrow">${LIST.map(([k, n, c]) =>
    `<button class="${k === get() ? 'on' : ''}" data-theme-pick="${k}" aria-pressed="${k === get()}" style="--c:${c}"><i></i>${n}</button>`).join('')}</div></section>`;
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-theme-pick]'); if (!b) return;
    try { localStorage.setItem(KEY, b.dataset.themePick); } catch (err) { /* storage full */ }
    apply();
    document.querySelectorAll('[data-theme-pick]').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
  });
  apply();
  window.Palette = { html };
})();
