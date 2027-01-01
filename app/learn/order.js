/* Opening Phase: what to learn first. learn/order.json (tools/study/gamelab/learnorder.py): { n: games in the library, l: { id: [place to learn, label 1-4, games, place by games, why] } }.
   Used by learn.js: the two orders of the list (to learn, or most played by grandmasters), the card "Start with these three", and the line at the top of a lesson. */
window.LearnOrder = (() => {
  const KEY = 'chesscourse.openorder', NAMES = ['', 'Learn first', 'Learn next', 'Later', 'Just for fun'], ICONS = ['', '🟢', '🔵', '🟡', '⚪'], KINDS = { O: 'openings', S: 'systems', G: 'gambits' };
  let D = null, mode = 'learn'; try { mode = localStorage.getItem(KEY) === 'games' ? 'games' : 'learn'; } catch (e) { /* no storage */ }
  const load = () => (D ? Promise.resolve(D) : fetch('learn/order.json').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(j => (D = j)).catch(() => null));
  const base = id => String(id).replace(/V\d+$/, ''), row = id => (D && D.l[base(id)]) || null, n0 = n => n.toLocaleString('en');
  const name = t => String(t).replace(/ \((Opening|System|Gambit|Variation)\)$/, '');
  const count = r => (r[2] ? `${n0(r[2])} grandmaster game${r[2] === 1 ? '' : 's'}` : 'No grandmaster game');
  const total = id => Object.keys(D.l).filter(x => x[0] === id[0]).length;
  const tag = id => { const r = row(id); return r ? `<small class="lotag">${ICONS[r[1]]} ${NAMES[r[1]]} · ${count(r)}</small>` : ''; };
  const sort = L => { if (!D || !L.length || !row(L[0].id)) return L; const k = mode === 'games' ? 3 : 0; return L.map((l, i) => [l, i]).sort((a, b) => row(a[0].id)[k] - row(b[0].id)[k] || a[1] - b[1]).map(x => x[0]); };
  const groups = (L, title) => { const lev = l => ({ id: l.id, title: /V/.test(l.id) ? l.title : `${name(l.title)} · ${n0(row(l.id)[2])} GM games` });
    if (mode === 'games') return [{ ic: '♞', title: `${title}: most played first`, sub: `Counted in ${n0(D.n)} grandmaster games`, levels: L.map(lev) }];
    return [1, 2, 3, 4].map(t => ({ ic: ICONS[t], cls: ['', '', 'c2', 'c3', 'c4'][t], title: NAMES[t], sub: '', levels: L.filter(l => row(l.id)[1] === t).map(lev) })).filter(g => g.levels.length).map(g => ({ ...g, sub: `${g.levels.filter(l => !/V/.test(l.id)).length} ${title.toLowerCase()} with their variations` })); };
  const toggle = () => (D ? `<div class="lotog" role="group" aria-label="Order of the lessons">${[['learn', '🎓 Order to learn'], ['games', '♞ Most played by GMs']].map(([v, t]) => `<button type="button" class="${mode === v ? 'on' : ''}" aria-pressed="${mode === v}" data-lorder="${v}">${t}</button>`).join('')}</div>` : '');
  const START = [['O01', 'You are White'], ['O15', 'You are Black, he plays 1.e4'], ['O22', 'You are Black, he plays 1.d4']];
  const card = (title, done) => (D ? `<section class="card locard"><h3>Start with these three</h3><p>These three give you a good start in most games. Learn the main line of each one, play some games, and only then learn more.</p>${START.map(([id, when], i) => `<button class="lrow" type="button" data-level="${id}"><span class="lid">${done(id) ? '✓' : i + 1}</span><span class="lt"><b>${title(id)}</b><small class="lotag">${when} · ${count(row(id))}</small></span><span aria-hidden="true">›</span></button>`).join('')}<p>Little time for theory? Take the <button type="button" class="lolink" data-level="S01">London System</button> as White. You play nearly the same moves against everything.</p></section>` : '');
  /* top of a lesson: when to learn it, why, and what comes next */
  const info = (id, title) => { const r = row(id); if (!r) return ''; const v = base(id) !== id, next = Object.keys(D.l).find(x => x[0] === id[0] && D.l[x][0] === r[0] + 1);
    return `<div class="loinfo"><p><b>${ICONS[r[1]]} ${NAMES[r[1]]}.</b> ${r[4]}</p><p>${v ? `${title(base(id))}: ` : ''}${r[2] ? `${count(r)} in our library, place ${r[3]} of ${total(id)} ${KINDS[id[0]]}.` : `No grandmaster played it in our ${n0(D.n)} games.`}</p>${v ? '<p>This is a variation. Learn the main lesson first.</p>' : next ? `<p>After this one: <a href="#learn/${next}/study">${title(next)}</a></p>` : ''}</div>`; };
  const set = v => { mode = v === 'games' ? 'games' : 'learn'; try { localStorage.setItem(KEY, mode); } catch (e) { /* no storage */ } };
  return { load, sort, groups, toggle, card, info, tag, name, set, row, get mode() { return mode; } };
})();
