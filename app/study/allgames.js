/* All library games of one lab topic (route study/lab/<mid|end>/<topic>/games): the position where the topic begins on a board, one game after the other,
   and the whole list with search, result and opening. Data: study/<mid|end>/all/<topic>.json from tools/study/gamelab/topicgames.py
   {i: game numbers as steps, p: half move, f: digit, 1 = the player of the lab is on the other side of the topic, 2 = he has Black}. */
(() => {
  const h = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), n0 = n => n.toLocaleString('en'), RES = ['1-0', '½-½', '0-1'], DATA = {};
  let A = null, el = null, meta = null, job = 0, came = '';            // A: the open topic {key, kind, t, rows, two, q, res, op, list, at, shown}
  const on = () => A && location.hash.replace(/^#\/?/, '') === `study/lab/${A.key}/games`;
  const names = g => `${meta.players[g[2]]} – ${meta.players[g[3]]}`, moveNo = p => `${(p >> 1) + 1}`;
  async function rows(kind, id) {
    const k = `${kind}/${id}`; if (DATA[k]) return DATA[k]; const r = await fetch(`study/${kind}/all/${id}.json`); if (!r.ok) throw new Error(r.status);
    const j = await r.json(); let s = 0; return (DATA[k] = j.i.map((d, x) => { s += d; return { g: s, p: j.p[x], away: !!(j.f[x] & 1), black: !!(j.f[x] & 2) }; }));
  }
  function filter() {
    const words = A.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    A.list = A.rows.filter(r => { const g = meta.games[r.g]; if (A.op >= 0 && g[0] !== A.op) return false;
      if (A.res) { const won = g[4] === 1 ? 'draw' : A.two ? ((g[4] === 2) === (r.black !== r.away) ? 'with' : 'against') : g[4] === 0 ? 'white' : 'black'; if (won !== A.res) return false; }
      if (!words.length) return true; const text = `${names(g)} ${g[5]}`.toLowerCase(); return words.every(w => text.includes(w)); });
    A.at = 0; A.shown = 40;
  }
  const row = (r, k) => { const g = meta.games[r.g]; return `<button class="strow ${k === A.at ? 'on' : ''}" data-mid="ag" data-k="${k}"><span><b>${h(names(g))}</b><small>${h(meta.openings[g[0]])} · ${g[5] || '?'} · from move ${moveNo(r.p)}</small></span><em>${RES[g[4]]}</em></button>`; };
  const listHTML = () => `<small class="muted" role="status">${n0(A.list.length)} of ${n0(A.rows.length)} games. Tap a game to see its position.</small><div class="stlist">${A.list.slice(0, A.shown).map(row).join('') || '<p class="muted">No games with these filters.</p>'}</div>${A.list.length > A.shown ? '<button class="stbtn" data-mid="ag-more">Show 40 more</button>' : ''}`;
  async function board() {
    const box = document.getElementById('agboard'), r = A.list[A.at], me = ++job; if (!box) return; if (!r) { box.innerHTML = '<p class="muted">No position with these filters.</p>'; return; }
    try {
      const x = await Study.game(String(r.g)), c = new Chess(); let last = null; x.sans.slice(0, r.p).forEach(s => { last = c.move(s); }); if (me !== job || !on()) return;
      const g = meta.games[r.g], white = c.turn() === 'w';
      box.innerHTML = `<div class="agtop"><div>${boardHTML(c.fen(), { flip: r.black, noswitch: true, from: last && last.from, to: last && last.to })}</div><div class="annav midnav"><button class="btn ghost" data-mid="ag-back" ${A.at ? '' : 'disabled'}>◀ Back</button><button class="btn ghost" data-mid="ag-any">Random</button><button class="btn main" data-mid="ag-fwd" ${A.at < A.list.length - 1 ? '' : 'disabled'}>Next ▶</button></div></div>
        <p><b>${n0(A.at + 1)} of ${n0(A.list.length)}:</b> ${h(names(g))}, ${g[5] || '?'}, ${RES[g[4]]}. ${h(meta.openings[g[0]])}.</p><p>Move ${moveNo(r.p)}, ${white ? 'White' : 'Black'} to move. You have ${r.black ? 'Black' : 'White'}${A.two ? `, and ${r.away ? 'you play against it' : 'you have it'}` : ''}.</p>
        <button class="btn main" data-go="study/lab/${r.g}/${r.p}/${A.t.id}">Play this position in the Game Lab</button><button class="btn ghost" data-go="study/game/${r.g}">The whole game</button>`;
    } catch (e) { if (me === job && on()) box.innerHTML = `<p class="muted">This position could not be loaded. ${Net.text}</p><button class="btn main" type="button" data-netretry>Try again</button>`; }
  }
  const redo = () => { const l = document.getElementById('aglist'); if (l) l.innerHTML = listHTML(); };
  function paint() {
    came = A.key; GameLab.pin();
    const cnt = new Map(); A.rows.forEach(r => { const o = meta.games[r.g][0]; cnt.set(o, (cnt.get(o) || 0) + 1); });
    const chips = [['', 'All'], ...(A.two ? [['with', 'The side that has it won'], ['against', 'The other side won']] : [['white', 'White won'], ['black', 'Black won']]), ['draw', 'Draw']];
    el.innerHTML = `<div class="stack an mid allg"><div class="phead"><button class="btn ghost" data-go="study/lab/${A.key}" aria-label="Back">←</button><h2>${h(A.t.t)}: all games</h2></div>
      <div class="anleft" id="agboard"><p class="muted">Setting up the board…</p></div><div class="anright"><input class="stsel" id="agq" type="search" placeholder="Search a player or a year" aria-label="Search a player or a year" value="${h(A.q)}">
      <select class="stsel" id="agop" aria-label="Opening"><option value="-1">All openings (${n0(A.rows.length)})</option>${[...cnt].sort((a, b) => b[1] - a[1]).map(([o, n]) => `<option value="${o}" ${A.op === o ? 'selected' : ''}>${h(meta.openings[o])} (${n0(n)})</option>`).join('')}</select>
      <div class="stchips">${chips.map(([v, t]) => `<button class="${A.res === v ? 'on' : ''}" aria-pressed="${A.res === v}" data-mid="ag-res" data-v="${v}">${t}</button>`).join('')}</div><div id="aglist">${listHTML()}</div></div></div>`;
    board();
  }
  async function view(e, kind, t) {
    el = e; const key = `${kind}/${t.id}`; if (!A || A.key !== key) {
      el.innerHTML = '<p class="muted">Opening all games…</p>'; const [m, r] = await Promise.all([meta || fetch('study/data/meta.json').then(x => x.json()), rows(kind, t.id)]); meta = m;
      if (location.hash.replace(/^#\/?/, '') !== `study/lab/${key}/games`) return;
      A = { key, t, rows: r.slice().sort((a, b) => meta.games[b.g][5] - meta.games[a.g][5] || a.g - b.g), two: !!t.games['-'], q: '', res: '', op: -1 }; filter();
    }
    paint();
  }
  function to(k) { A.at = Math.max(0, Math.min(A.list.length - 1, k)); redo(); board(); }
  function click(t) {
    const m = t.dataset.mid; if (!on() || !/^ag/.test(m)) return false;
    if (m === 'ag') { to(+t.dataset.k); if (innerWidth < 900) scrollTo(0, 0); } else if (m === 'ag-fwd') to(A.at + 1); else if (m === 'ag-back') to(A.at - 1); else if (m === 'ag-any') to(Math.floor(Math.random() * A.list.length));
    else if (m === 'ag-more') { A.shown += 40; redo(); } else if (m === 'ag-res') { A.res = t.dataset.v; filter(); paint(); }
    return true;
  }
  document.addEventListener('input', e => { if (!on()) return; if (e.target.id === 'agq') { A.q = e.target.value; filter(); redo(); board(); } else if (e.target.id === 'agop') { A.op = +e.target.value; filter(); redo(); board(); } });
  document.addEventListener('keydown', e => { if (!on() || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return; if (e.key === 'ArrowRight') to(A.at + 1); else if (e.key === 'ArrowLeft') to(A.at - 1); });
  window.addEventListener('hashchange', e => { if (!/#\/?study\/lab\/\d+\//.test(e.newURL) && !/\/games$/.test(e.newURL)) came = ''; });
  window.AllGames = { view, click, back: topic => (came.split('/')[1] === topic ? '/games' : '') };      // back: a game opened from this list goes back to it
})();
