'use strict';
/* Which coach analyses: Adam 2.0, Adam 4.0 or FHK. One choice for the whole app (game analysis, the review after a game, Puzzle Lab,
 * the deep calculation of an example ...). A page puts CoachPick.select() on the screen and listens to CoachPick.onChange. */
(function () {
  const KEY = 'chesscourse.adamver', NAMES = { adam2: 'Adam 2.0', adam4: 'Adam 4.0', fhk: 'FHK' }, subs = [];
  const get = (ids = ['adam2', 'adam4', 'fhk']) => { let v = null; try { v = localStorage.getItem(KEY); } catch (e) { /* no storage */ } return ids.includes(v) ? v : 'adam2'; };
  const select = (ids = ['adam2', 'adam4', 'fhk'], now = get(ids)) => `<label class="cpick"><span>Coach</span><select data-coachpick aria-label="Which coach">${ids.map(i => `<option value="${i}" ${i === now ? 'selected' : ''}>${NAMES[i]}</option>`).join('')}</select></label>`;
  document.addEventListener('change', e => {
    if (!e.target.matches || !e.target.matches('[data-coachpick]')) return;
    try { localStorage.setItem(KEY, e.target.value); } catch (x) { /* storage full */ }
    subs.forEach(f => f(e.target.value, e.target));
  });
  window.CoachPick = { get, select, name: id => NAMES[id] || id, onChange: f => subs.push(f) };
})();
