/* The app's colour, chosen in Settings. Every shade in the styles is mixed from --p. */
(function () {
  // the PC app is served from this computer: pc.css applies there only
  if (/^(127\.0\.0\.1|localhost)$/.test(location.hostname)) document.documentElement.classList.add('pcapp');
  const KEY = 'chesscourse.theme', MKEY = 'chesscourse.mode';
  const LIST = [['teal', 'Teal', '#0E8A83'], ['ocean', 'Ocean', '#1769D2'], ['emerald', 'Emerald', '#1F8A54'], ['crimson', 'Crimson', '#BE2F4C'],
    ['sunset', 'Sunset', '#C9580E'], ['rose', 'Rose', '#C2338A'], ['wood', 'Coffee', '#8A5A36'], ['slate', 'Graphite', '#46566B'], ['indigo', 'Indigo', '#5B45E0']];
  const get = () => { let k; try { k = localStorage.getItem(KEY); } catch (e) { /* no storage */ } return LIST.some(x => x[0] === k) ? k : 'teal'; };
  const mode = () => { try { const m = localStorage.getItem(MKEY); if (m === 'dark' || m === 'light') return m; } catch (e) { /* no storage */ } return 'light'; };
  function apply() {
    document.documentElement.dataset.mode = mode();
    const c = LIST.find(x => x[0] === get())[2];
    document.documentElement.style.setProperty('--p', c);
    const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = mode() === 'dark' ? '#101116' : c;
  }
  const html = () => `<section class="card pal"><div class="chead"><h2>🎨 Theme</h2></div><div class="palmode">${[['light', '☀️ Light'], ['dark', '🌙 Dark']].map(([k, n]) =>
    `<button class="${k === mode() ? 'on' : ''}" data-mode-pick="${k}" aria-pressed="${k === mode()}">${n}</button>`).join('')}</div><div class="palrow">${LIST.map(([k, n, c]) =>
    `<button class="${k === get() ? 'on' : ''}" data-theme-pick="${k}" aria-pressed="${k === get()}" style="--c:${c}"><i></i>${n}</button>`).join('')}</div></section>`;
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-theme-pick], [data-mode-pick]'); if (!b) return;
    const m = b.dataset.modePick;
    try { localStorage.setItem(m ? MKEY : KEY, m || b.dataset.themePick); } catch (err) { /* storage full */ }
    apply();
    document.querySelectorAll(m ? '[data-mode-pick]' : '[data-theme-pick]').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
  });
  apply();
  window.Palette = { html };
})();
