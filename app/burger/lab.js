/* Burger Lab (burger-lab/): puzzles without end, each one asked and explained step by step (burger/burger.js).
   Level: by hand, or it follows the player. Mode: the full burger, targets and move, or the move alone. Pattern: all mixed, one pattern, or the ones missed lately.
   After a mistake the missed target is named and a puzzle with the same pattern comes next. #p=<pattern> opens one pattern. */
(() => {
  const Bu = window.Burger, { PATTERNS, FINGERS, LEVELS, byId, levelOf } = window.BurgerPatterns, { frames: F, make, st } = Bu, main = document.getElementById('main');
  const MODES = [['full', 'Full burger: every step'], ['short', 'Targets, then the move'], ['move', 'Only the move'], ['watch', 'Watch: everything explained']];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let queue = [];
  const lab = () => st().lab, set = () => { const L = lab(); L.auto = L.auto === undefined ? true : L.auto; L.weak = L.weak || {}; return L; };
  const opt = (v, t, on) => `<option value="${v}" ${on ? 'selected' : ''}>${esc(t)}</option>`;
  function top() {
    const L = set(), R = Bu.run, weak = Object.keys(L.weak).length, right = L.right || 0, n = L.n || 0;
    return `<details class="labtop" ${setOpen ? 'open' : ''}><summary><b>⚙ Settings</b><span>${esc(MODES.find(m => m[0] === L.mode)[1].split(':')[0])} · ${esc(L.pat === 'all' || L.pat === 'mixed' ? 'All mixed' : L.pat === 'weak' ? 'Missed patterns' : byId[L.pat] ? byId[L.pat].name : L.pat)} · ${LEVELS[L.lv][0]}</span></summary><div class="buctl"><label>Steps<select data-lab="mode">${MODES.map(m => opt(m[0], m[1], L.mode === m[0])).join('')}</select></label>
      <label>Pattern<select data-lab="pat">${opt('all', 'All mixed, no name', L.pat === 'all')}${opt('weak', `My missed patterns (${weak})`, L.pat === 'weak')}${FINGERS.map((f, i) => `<optgroup label="${f[0]}">${PATTERNS.filter(q => q.f === i).map(q => opt(q.id, q.name, L.pat === q.id)).join('')}</optgroup>`).join('')}${opt('mixed', 'No label at all', L.pat === 'mixed')}</select></label>
      <label>Level<select data-lab="lv">${opt('auto', `Follows me (now: ${LEVELS[L.lv][0]})`, L.auto)}${LEVELS.map((l, i) => opt(i, `${l[0]}, ${l[1]}`, !L.auto && L.lv === i)).join('')}</select></label></div>
      <div class="labstat"><span>${n} puzzles</span><span>${n ? Math.round(100 * right / n) : 0}% right at once</span><span>${L.run || 0} in a row</span>${R && R.items.length && R.items[R.i] && R.items[R.i].again ? '<span>🔁 The same pattern again</span>' : ''}</div></details>`;
  }
  /* The board, its buttons right under it, then the words. All of it fits the window: only the words scroll, and only when they are long (burger.css, .burgerlab). */
  let setOpen = false, seenHead = '';
  function draw() {
    const was = main.querySelector('.acpanel'), y = was ? was.scrollTop : 0;
    main.innerHTML = `<div class="stack trn acr acrun">${Bu.html()}${top()}</div>`;
    const left = main.querySelector('.acleft'), panel = main.querySelector('.acpanel'); if (!left || !panel) return;
    const box = document.createElement('div'); box.className = 'labbtn';
    const ask = panel.querySelector('.bustep, .topts'), h = panel.querySelector('h3'); if (ask && h) box.append(h);      // the question stays with its answers
    panel.querySelectorAll('.bustep, .topts, .tnav, .acsee').forEach(x => box.append(x)); if (box.querySelectorAll('.bustep').length === 1) box.classList.add('one');      // plus, minus and Check in one row
    left.append(box);
    const head = panel.textContent.slice(0, 80); if (head === seenHead) panel.scrollTop = y; seenHead = head;
  }
  document.addEventListener('click', e => { const d = main.querySelector('.labtop'); if (!d) return; if (e.target.closest('.labtop summary')) setOpen = !d.open; else if (!e.target.closest('.labtop')) setOpen = d.open = false; }, true);
  Bu.host = { root: () => main, draw, xp() {} };
  function choose(L) {
    if (L.pat === 'weak') { const w = Object.keys(L.weak); return w.length ? Bu.pick(w) : Bu.pick(PATTERNS).id; }
    return L.pat === 'all' ? (Math.random() < .08 ? 'mixed' : Bu.pick(PATTERNS).id) : L.pat;
  }
  /* one puzzle as tasks; what is right at once counts for the level and for the missed list */
  function tasks(p, mode, again) {
    const q = byId[p.pats[0]]; if (mode === 'watch') return [{ k: 'walk', p, title: `${q ? q.name : 'Puzzle'} · ${p.rating}`, frames: F.full(p) }];
    const T = make.burger(p, mode); T.forEach(x => { x.again = again; }); const last = T[T.length - 1]; if (lab().pat !== 'all' && q) last.hint = q.ask;
    last.on = ok => { const L = set(); L.n = (L.n || 0) + 1; if (ok) { L.right = (L.right || 0) + 1; L.run = (L.run || 0) + 1; } else L.run = 0;
      if (q) { if (ok && again) delete L.weak[q.id]; else if (!ok) L.weak[q.id] = 1; if (Bu.pat(q.id)) Bu.grade(q.id, ok); }
      if (L.auto) { L.up = ok ? Math.max(0, L.up || 0) + 1 : Math.min(0, L.up || 0) - 1; if (L.up >= 4 && L.lv < 4) { L.lv++; L.up = 0; } else if (L.up <= -3 && L.lv > 0) { L.lv--; L.up = 0; } }
      if (!ok && q && !again) queue.push(q.id); Bu.keep(ok ? 2 : 0); };
    return T;
  }
  async function more() {
    const L = set(), id = queue.shift(), p = await Bu.fetchOne(id || choose(L), L.lv); if (L.mode === 'watch') Bu.seen(p.id);
    return tasks(p, L.mode, !!id);
  }
  const start = () => { queue = []; Bu.start({ title: 'Burger Lab', items: [], lab: 1, more }); };
  document.addEventListener('click', e => { if (!e.target.closest('#main')) return; Bu.click(e); });
  main.addEventListener('change', e => { const s = e.target.closest('[data-lab]'); if (!s) return; const L = set(), k = s.dataset.lab; if (k === 'lv') { L.auto = s.value === 'auto'; if (!L.auto) L.lv = +s.value; L.up = 0; } else L[k] = s.value; Bu.keep(); start(); });
  const h = new URLSearchParams(location.hash.slice(1)).get('p'); if (h && (byId[h] || h === 'mixed')) { set().pat = h; Bu.keep(); }
  document.documentElement.classList.add('burgerlab'); if (window.Board) Board.apply(); start();
})();
