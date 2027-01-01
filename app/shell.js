/* The app frame: one top bar (back + page name), a phone bar with five places, a PC side menu with groups. */
(function () {
  const main = document.getElementById('main'), top = document.querySelector('.top .wrap'), chips = document.getElementById('chips');
  const I = { home: '🏠', learn: '🎓', practice: '🎯', play: '♞', more: '☰', analyze: '🔍', games: '📚', gm: '📖', board: '♟', lab: '🧪', glab: '♜', burger: '🔬', calc: '🧮', olab: '📗', mlab: '⚔️', elab: '👑', settings: '⚙' };
  /* id, name, where it goes, shown on the phone bar */
  const GROUPS = [
    ['Train', [['home', 'Home', 'home', 1], ['learn', 'Learn', 'learn', 1], ['practice', 'Practice', 'practice', 1], ['lab', 'Puzzle Lab', 'puzzle-lab/'], ['burger', 'Burger Lab', 'burger-lab/'], ['calc', 'Calc Lab', 'learn/calc/lab']]],
    ['Game labs', [['glab', 'Game Lab', 'study/games'], ['olab', 'Opening Lab', 'study/lab/open'], ['mlab', 'Middlegame Lab', 'study/lab/mid'], ['elab', 'Endgame Lab', 'study/lab/end']]],
    ['Play', [['play', 'Play', 'play', 1], ['games', 'My games', 'games']]],
    ['Study', [['analyze', 'Analyze', 'study/analyze/now'], ['board', 'Free board', 'study/board'], ['gm', 'Library', 'study']]],
    ['', [['settings', 'Settings', 'settings']]],
  ];
  const item = ([id, name, to, phone], k) => `<button data-sh="${to}" data-id="${id}" class="${phone ? 'p' : 'x'}"><span>${I[id]}</span><em>${name}</em></button>`;
  const nav = document.createElement('nav');
  nav.id = 'shnav'; nav.setAttribute('aria-label', 'Main');
  nav.innerHTML = GROUPS.map(([g, l]) => (g ? `<h4>${g}</h4>` : '') + l.map(item).join('')).join('') + `<button class="p more" data-id="more" aria-expanded="false"><span>${I.more}</span><em>More</em></button>`;
  const back = document.createElement('button'); back.id = 'shback'; back.type = 'button'; back.textContent = '‹'; back.setAttribute('aria-label', 'Back'); back.hidden = true;
  const title = document.createElement('h1'); title.id = 'shtitle';
  top.prepend(back, title); document.body.append(nav); document.body.classList.add('shell');

  let target = null;
  back.addEventListener('click', () => { if (target && target.isConnected) target.click(); else window.history.back(); });
  const click = s => { const e = main.querySelector(s); if (e) e.click(); return !!e; };
  function open(to) {
    if (to === 'puzzle-lab/' || to === 'burger-lab/') { location.href = to; return; }
    if (to === 'games' || to === 'play') { if (window.Lichess) Lichess.leave(); Play.menu(); }
    if (to === 'games') { go('play'); if (!click('[data-pmodesel=games]')) { click('.pmodes'); click('[data-pmodesel=games]'); } return; }
    if (to === 'play') { go('play'); click('.pmodes'); return; }
    if (to === 'learn/calc/lab') { location.hash = '#' + to; return; }
    go(to);
  }
  const more = on => { nav.classList.toggle('open', on); nav.querySelector('.more').setAttribute('aria-expanded', on); };
  nav.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.classList.contains('more')) return more(!nav.classList.contains('open'));
    more(false); open(b.dataset.sh); sync();
  });
  main.addEventListener('pointerdown', () => more(false));
  document.addEventListener('keydown', e => {                       // PC: number keys change the page
    if (e.ctrlKey || e.altKey || e.metaKey || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName) || !/^[1-9]$/.test(e.key) || innerWidth < 900) return;
    const b = nav.querySelectorAll('button:not(.more)')[+e.key - 1]; if (b) b.click();
  });

  const NAMES = { home: 'Home', learn: 'Learn', practice: 'Practice', study: 'Library', play: 'Play', settings: 'Settings' };
  const BACK = '.stback, .btn.back, button.pmodes, .lhead [data-l=back], .phead > .btn:first-child';
  function sync() {
    const [t = 'home', sub, lab = '', , topic] = location.hash.slice(1).split('/'), page = NAMES[t] ? t : 'home';
    document.body.dataset.page = page;
    const games = !!main.querySelector('.gtabs');
    const h = main.querySelector('.lhead h2, .phead h2') || main.querySelector('.pltitle, .thero h1');
    const name = games ? 'My games' : page === 'study' && sub === 'games' ? 'Game Lab' : h && h.textContent.trim() ? h.textContent.trim() : NAMES[page];
    if (title.textContent !== name) title.textContent = name;
    target = main.querySelector(BACK);
    if (target) target.classList.add('sh-gone');
    back.hidden = !target;
    const dup = main.querySelector('.stack > h2');
    if (dup && /^Study/.test(dup.textContent)) dup.classList.add('sh-gone');
    const at = games ? 'games' : page === 'study' ? (sub === 'lab' && /^(open$|o[OSG]\d)/.test(lab) ? 'olab' : sub === 'lab' && (/^(end$|t[a-z])/.test(lab) || (topic && window.MidLab && MidLab.home(topic) === 'end')) ? 'elab' : sub === 'lab' && (lab === 'mid' || topic) ? 'mlab' : sub === 'games' || sub === 'lab' ? 'glab' : sub === 'analyze' ? 'analyze' : sub === 'board' ? 'board' : 'gm') : page;
    nav.querySelectorAll('button[data-id]').forEach(b => b.classList.toggle('on', b.dataset.id === at));
    const m = nav.querySelector('.more'); m.classList.toggle('on', !nav.querySelector('button.p.on:not(.more)'));
  }
  new MutationObserver(sync).observe(main, { childList: true, subtree: true });
  addEventListener('hashchange', sync); addEventListener('popstate', sync);
  sync();
})();
