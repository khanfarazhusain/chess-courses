/* Game Lab (route study/lab/<game id>): a grandmaster game, played from his chair. Before each of his moves: what the board says, the candidate
   moves, every candidate calculated on the board move by move, the choice, then the purpose of the move, what it attacks, the plan, what was missed
   and a rule to take home. The other side's moves are explained too. Text and lines: study/labs/<id>.json, made and checked by tools/study/build_lab.mjs. */
(() => {
  const KEY = 'chesscourse.lab.v1', COL = { hit: '#d62828', guard: '#1565c0', line: '#8a3fc2', move: '#1a8f3c', his: '#555', own: '#e07b00', ok: '#1a8f3c' };
  const WORD = { hit: 'red: attacked', guard: 'blue: guarded', line: 'purple: a way or a line', move: 'green: your move', his: 'grey: his move or idea', own: 'orange: not yet in play', ok: 'green: a good square' };
  const h = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let ids = [], main = null, L = null, id = '', F = [], i = 0, sel = null, said = null, auto = false, timer = 0, ready = () => {};
  let S = { me: true, at: {}, ok: {}, no: {} }; try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY))); } catch (e) { /* first time */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage full */ } };
  fetch('study/labs/index.json').then(r => r.json()).then(j => { ids = j; ready(); }).catch(() => {});
  const on = () => /^#?\/?study\/lab\//.test(location.hash);
  const mk = u => ({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }), arrow = (u, k, n) => [u.slice(0, 2), u.slice(2, 4), k, n];
  const num = p => `${(p >> 1) + 1}${p % 2 ? '…' : '.'}`;
  const words = v => { const a = Math.abs(v), who = v > 0 === (L.hero === 'w') ? 'You are' : 'He is'; return a >= 9000 ? (who === 'You are' ? 'You mate' : 'He mates') : a < 30 ? 'Equal' : `${who} ${a < 70 ? 'a little better' : a < 200 ? 'clearly better' : 'winning'} (${v > 0 ? '+' : '−'}${(a / 100).toFixed(1)})`; };

  /* ---------- the game as one row of pictures ---------- */
  const HIS = t => (window.Burger ? Burger.hisWords(t) : t);
  const PN = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
  function quiet(fen, u) {                                   // a move that takes and attacks nothing new: say what it is for, only from what is on the board
    const c = new Chess(fen), m = c.move(mk(u)); if (!m) return '';
    const file = m.to[0], rank = +m.to[1], up = m.color === 'w' ? 1 : -1, home = m.color === 'w' ? '1' : '8', at = (f, r) => (f >= 'a' && f <= 'h' && r > 0 && r < 9 ? c.get(f + r) : null), side = d => String.fromCharCode(file.charCodeAt(0) + d);
    if (/[kq]/.test(m.flags)) return 'The king goes to safety and the rook joins the game.';
    if (m.piece === 'p') {
      const hit = [side(-1), side(1)].filter(f => f >= 'a' && f <= 'h').map(f => f + (rank + up)), face = hit.filter(q => { const x = c.get(q); return x && x.type === 'p' && x.color !== m.color; });
      if (face.length) return `The pawn meets the pawn on ${face.join(' and ')}: now they can take each other.`;
      return 'de'.includes(file) && (rank === 4 || rank === 5) ? `The pawn takes space in the centre and controls ${hit.join(' and ')}.` : `The pawn controls ${hit.join(' and ')}: an enemy piece there can be taken.`;
    }
    const pawns = [1, 2, 3, 4, 5, 6, 7, 8].map(r => at(file, r)).filter(x => x && x.type === 'p');
    if (m.piece === 'r' && m.from[0] !== file && !pawns.length) return `The rook takes the open ${file}-file.`;
    if (m.piece === 'r' && m.from[0] !== file && !pawns.some(p => p.color === m.color)) return `The rook looks down the ${file}-file: no pawn of its own stands in the way.`;
    if (m.piece === 'k') return 'The king steps to a different square.';
    const t = c.fen().split(' '); t[1] = m.color; t[3] = '-';
    let to = []; try { to = new Chess(t.join(' ')).moves({ square: m.to, verbose: true }).map(x => x.to); } catch (e) { }
    const mid = to.filter(q => ['d4', 'e4', 'd5', 'e5'].includes(q)), fwd = to.filter(q => (+q[1] - rank) * up > 0);
    const dev = 'nb'.includes(m.piece) && m.from[1] === home ? `The ${PN[m.piece]} comes off the back rank` : `The ${PN[m.piece]} moves to ${m.to}`, q = (mid.length ? mid : fwd).slice(0, 3);
    return q.length ? `${dev}. From there it can go to ${q.join(', ')}.` : `${dev}.`;
  }
  function does(fen, u, next, mine) {                         // what a move of a line does, in the words and arrows of the Burger Lab
    try { const D = BurgerScan.does(fen, u, next).filter(d => !['bait', 'push', 'quiet'].includes(d.k)).slice(0, 2); if (!D.length) return { t: quiet(fen, u), ar: [] }; return { t: D.map(d => (mine ? d.t : HIS(d.t))).join(' ').replace(/^It also /, 'It '), ar: D.flatMap(d => d.ar).slice(0, 4) }; } catch (e) { return { t: '', ar: [] }; }
  }
  function line(o) {                                          // a calculation: one picture for each half-move
    const c = new Chess(o.fen), sans = [], out = []; o.u.forEach(u => sans.push(c.move(mk(u)).san)); c.load(o.fen);
    o.u.forEach((u, k) => { const mine = c.turn() === L.hero, w = does(c.fen(), u, o.u[k + 1], mine), say = `<b>${mine ? 'You play' : 'He plays'} ${h(sans[k])}.</b> ${w.t}`; c.move(mk(u)); const last = k === o.u.length - 1;
      out.push({ ply: o.ply, kind: o.kind, head: o.head, fen: c.fen(), last: u, ar: [arrow(u, mine ? 'move' : 'his'), ...w.ar], calc: { sans, k, start: o.ply + (o.after ? 1 : 0) }, cp: last ? o.e : null, t: [!k && o.t && `<b>The idea:</b> ${o.t}`, say, last && o.end].filter(Boolean) }); });
    return out;
  }
  function build() {
    const c = new Chess(); F = []; L.fens = [c.fen()]; L.sans = [];
    const chapter = p => L.chapters.filter(x => x.at === p).forEach(x => F.push({ ply: p, kind: 'Plan', head: x.h, fen: c.fen(), last: L.ucis[p - 1], m: x.m, ar: x.ar, t: x.t, cp: L.ev[p] }));
    L.ucis = [];
    L.moves.forEach((m, p) => {
      chapter(p);
      const fen = c.fen(), mine = c.turn() === L.hero, prev = L.ucis[p - 1];
      if (m.c) {
        F.push({ ply: p, kind: 'Your move', head: `${num(p)} You are to move`, fen, last: prev, ask: true, t: [m.see], cp: L.ev[p] });
        F.push({ ply: p, kind: 'Candidates', head: 'Which moves come into question?', fen, last: prev, ar: m.c.map((x, k) => arrow(x.u[0], 'line', k + 1)), list: m.c.map(x => [x.s, x.t]), t: [], cp: L.ev[p] });
        m.c.forEach((x, k) => { if (x.u.length > 1) F.push(...line({ ply: p, kind: 'Calculation', head: `Candidate ${k + 1}: ${x.s}`, fen, u: x.u, t: x.t, e: x.e, end: `<b>End of the line.</b> ${full(x.v)}` })); });
        const pick = m.c.findIndex(x => x.s === L.names[p]);
        F.push({ ply: p, kind: 'The choice', head: `He plays ${L.names[p]}`, fen, last: prev, ar: m.c.map((x, k) => arrow(x.u[0], k === pick ? 'move' : 'his', k + 1)), list: m.c.map(x => [x.s, x.u.length > 1 ? full(x.v) : x.t]), pick, t: [m.d], cp: L.ev[p] });
      }
      const mv = c.move(L.names[p]), u = mv.from + mv.to + (mv.promotion || ''); L.ucis.push(u); L.fens.push(c.fen());
      F.push({ ply: p, played: true, kind: mine ? 'Played' : 'His move', head: `${num(p)} ${mv.san}`, fen: c.fen(), last: u, m: m.m, ar: m.ar, cp: L.ev[p + 1],
        t: [`<b>Purpose:</b> ${m.p}`, m.a && `<b>${mine ? 'What it attacks and guards' : 'What it does'}:</b> ${m.a}`, m.g && `<b>${mine ? 'Your plan' : 'His plan'}:</b> ${m.g}`, m.x && `<b>${mine ? 'What was missed' : 'His mistake'}:</b> ${m.x}`].filter(Boolean), rule: m.r });
      if (m.t) F.push(...line({ ply: p, after: !m.t.back, kind: 'Calculation', head: m.t.h, fen: m.t.fen, u: m.t.u, e: m.t.e, end: m.t.n }));
    });
    chapter(L.moves.length);
  }
  const full = v => { const t = v[0].toUpperCase() + v.slice(1); return /[.!]$/.test(t) ? t : t + '.'; };

  /* ---------- page ---------- */
  function overlay(ar = [], m = [], flip) {
    const xy = q => { const f = q.charCodeAt(0) - 97, r = +q[1]; return flip ? [7.5 - f, r - .5] : [f + .5, 8.5 - r]; };
    return `<svg class="lbov" viewBox="0 0 8 8" aria-hidden="true">${m.map(([q, k]) => { const [x, y] = xy(q); return `<rect x="${x - .46}" y="${y - .46}" width=".92" height=".92" rx=".12" fill="${COL[k]}" fill-opacity=".16" stroke="${COL[k]}" stroke-width=".08"/>`; }).join('')}${ar.map(([a, b, k, n]) => {
      const [x1, y1] = xy(a), [x2, y2] = xy(b), t = Math.atan2(y2 - y1, x2 - x1), p = d => `${x2 - .42 * Math.cos(t + d)},${y2 - .42 * Math.sin(t + d)}`, mx = x2 - .85 * Math.cos(t), my = y2 - .85 * Math.sin(t);   // near the end: two arrows can share a line
      return `<g opacity=".86"><line x1="${x1}" y1="${y1}" x2="${x2 - .25 * Math.cos(t)}" y2="${y2 - .25 * Math.sin(t)}" stroke="${COL[k]}" stroke-width=".12" stroke-linecap="round"/><polygon points="${x2},${y2} ${p(.5)} ${p(-.5)}" fill="${COL[k]}"/>${n ? `<circle cx="${mx}" cy="${my}" r=".22" fill="${COL[k]}" stroke="#fff" stroke-width=".04"/><text x="${mx}" y="${my + .1}" font-size=".28" font-weight="700" text-anchor="middle" fill="#fff">${n}</text>` : ''}</g>`; }).join('')}</svg>`;
  }
  const asks = f => f.ask && S.me && !auto && !said;
  function panel(f) {
    const calc = f.calc && `<p class="lbln">${f.calc.sans.map((s, k) => { const p = f.calc.start + k; return `${k === 0 || p % 2 === 0 ? num(p) : ''}<b class="${k === f.calc.k ? 'on' : ''}">${h(s)}</b>`; }).join(' ')}</p>`;
    const keys = [...new Set([...(f.ar || []).map(a => a[2]), ...(f.m || []).map(a => a[1])])];
    return `<div class="lbh"><span class="lbk">${f.kind}</span><span>${Math.round(100 * i / (F.length - 1))}%</span></div><h3>${f.head}</h3>${calc || ''}${f.t.map(t => `<p>${t}</p>`).join('')}
      ${f.list ? `<div class="lbl">${f.list.map(([s, t], k) => `<div class="${f.pick === k ? 'on' : ''}"><b>${k + 1}. ${h(s)}</b><small>${t}</small></div>`).join('')}</div>` : ''}
      ${f.calc && f.cp != null ? `<p><b>Stockfish:</b> ${Math.abs(f.cp) >= 9000 ? words(f.cp) : `${f.cp > 0 ? '+' : f.cp < 0 ? '−' : ''}${(Math.abs(f.cp) / 100).toFixed(1)}`} <span class="lbkey">(plus: White is better)</span></p>` : ''}${f.rule ? `<p class="lbrule"><b>Rule for your games:</b> ${f.rule}</p>` : ''}
      ${asks(f) ? '<p><b>What would you play?</b> Make your move on the board, or look at the candidates.</p>' : ''}${f.ask && said ? `<p class="lbrule" role="status">${said}</p>` : ''}
      ${keys.length ? `<p class="lbkey">${keys.map(k => WORD[k]).join(' · ')}</p>` : ''}`;
  }
  function html() {
    const f = F[i], flip = L.hero === 'b', live = asks(f), done = S.ok[id] || [], miss = S.no[id] || [], n = new Set(done.concat(miss)).size;
    const b = (v, t, x = '') => `<button class="btn ghost" data-lab="${v}" ${x}>${t}</button>`;
    return `<div class="stack an"><div class="phead"><button class="btn ghost" data-go="study/game/${id}" aria-label="Back to the game">←</button><h2>🧪 ${h(L.title)}</h2></div>
      <div class="anleft"><div>${boardHTML(f.fen, { above: window.EvalStrip ? EvalStrip.bar('lab' + id, f.cp) : '', inside: overlay(f.ar, f.m, flip), flip, noswitch: true, tap: live, sel: live ? sel : null, from: f.last && f.last.slice(0, 2), to: f.last && f.last.slice(2, 4), label: f.calc ? 'Calculation, not played' : '' })}</div>
        <div class="annav lbnav">${b('pm', '⏮', `aria-label="Previous move" ${i ? '' : 'disabled'}`)}${b('back', '◀', `aria-label="Back" ${i ? '' : 'disabled'}`)}<button class="btn main" data-lab="next" ${i < F.length - 1 ? '' : 'disabled'}>${live ? 'Show me ▶' : 'Next ▶'}</button>${b('nm', '⏭', `aria-label="Next move" ${i < F.length - 1 ? '' : 'disabled'}`)}</div></div>
      <div class="anright"><section class="card lbp" aria-live="polite">${panel(f)}</section>
        <section class="card"><div class="stchips"><button data-lab="auto" class="${auto ? 'on' : ''}">${auto ? '⏸ Stop' : '▶ Auto play'}</button><button data-lab="me" class="${S.me ? 'on' : ''}">🎯 I choose first: ${S.me ? 'on' : 'off'}</button></div>${n ? `<p class="muted">You found his move ${done.length} of ${n} times.</p>` : ''}
        <div class="stmoves">${L.names.map((s, p) => `${p % 2 ? '' : `<i>${p / 2 + 1}.</i>`}<button data-lab="ply" data-p="${p}" class="${f.ply === p ? 'on' : ''}">${h(s)}</button>`).join('')}</div>
        <small class="muted">${L.note}</small></section></div></div>`;
  }
  function paint() {
    if (!on() || !main || !L) return;
    main.innerHTML = html(); const cur = main.querySelector('.stmoves .on'); if (cur) cur.parentNode.scrollTop = cur.offsetTop - cur.parentNode.offsetTop - 30;
    clearTimeout(timer);
    if (auto) { const f = F[i], n = [f.head, ...f.t, f.rule || '', ...(f.list || []).flat()].join(' ').replace(/<[^>]+>/g, '').length, was = i;
      timer = setTimeout(() => { if (!auto || i !== was || !on()) return; if (i < F.length - 1) go2(i + 1); else { auto = false; paint(); } }, Math.min(18000, 1800 + n * 50)); }
  }
  function go2(k) { i = Math.max(0, Math.min(F.length - 1, k)); sel = null; said = null; S.at[id] = i; save(); paint(); }
  const first = p => { const k = F.findIndex(f => f.ply === p); return k < 0 ? F.length - 1 : k; };
  async function mine(from, to) {                             // the player's own choice, compared with the game
    const f = F[i], p = f.ply, m = L.moves[p], c = new Chess(f.fen), mv = c.move({ from, to, promotion: 'q' }); if (!mv) return false;
    const good = mv.san === L.names[p], x = m.c.find(y => y.s === mv.san), key = good ? 'ok' : 'no', other = good ? 'no' : 'ok'; sel = null;
    if (!(S.ok[id] || []).concat(S.no[id] || []).includes(p)) S[key][id] = (S[key][id] || []).concat(p); save();
    if (good) said = `<b>${h(mv.san)}: his move too.</b> Now see if your reasons were the same.`;
    else if (x) said = `<b>${h(mv.san)}</b> is one of the candidates. ${x.t} He played something else. Go on and compare the calculations.`;
    else {
      said = `<b>${h(mv.san)}</b>: Stockfish is looking…`; paint(); const at = i;
      let t; try { const v = await Study.value(c.fen()), lost = (L.ev[p] - v) * (L.hero === 'w' ? 1 : -1); t = `${words(v)} after it; before it: ${words(L.ev[p])}. ${lost < 40 ? 'A good move as well.' : lost < 120 ? 'It gives away a part of the advantage.' : 'It is a mistake. Look for his best answer.'}`; } catch (e) { t = 'It is not one of the main candidates.'; }
      if (i !== at) return true; said = `<b>${h(mv.san)}</b>: ${t} Go on and compare it with the candidates.`;
    }
    paint(); return true;
  }
  function view(el, r) {
    main = el; const want = r[0];
    if (L && id === want) return paint();
    L = null; id = want; auto = false; el.innerHTML = '<p class="muted">Opening the lab…</p>';
    fetch(`study/labs/${encodeURIComponent(want)}.json`).then(x => { if (!x.ok) throw new Error(x.status); return x.json(); }).then(j => { if (id !== want) return; L = j; build(); i = Math.min(S.at[id] || 0, F.length - 1); paint(); })
      .catch(() => { if (on()) el.innerHTML = '<div class="stack"><button class="stback" data-go="study">‹ Study</button><p class="muted">This lab could not be loaded.</p></div>'; });
  }
  function click(e) {
    const t = e.target.closest('button'); if (!t) return; const d = t.dataset;
    if (d.go) { auto = false; go(d.go); return; }
    if (!L) return;
    if (d.sq) { const f = F[i]; if (!asks(f)) return; if (sel && sel !== d.sq && Board.legalTargets(f.fen, sel).includes(d.sq)) { mine(sel, d.sq); return; } const p = new Chess(f.fen).get(d.sq); sel = p && p.color === L.hero && sel !== d.sq ? d.sq : null; paint(); }
    else if (d.lab === 'next') go2(i + 1); else if (d.lab === 'back') go2(i - 1);
    else if (d.lab === 'nm') go2(first(F[i].ply + 1)); else if (d.lab === 'pm') go2(first(i > first(F[i].ply) ? F[i].ply : F[i].ply - 1 < 0 ? 0 : F[i].ply - 1));
    else if (d.lab === 'ply') { go2(first(+d.p)); if (innerWidth < 900) scrollTo(0, 0); } else if (d.lab === 'auto') { auto = !auto; paint(); } else if (d.lab === 'me') { S.me = !S.me; save(); paint(); }
  }
  document.addEventListener('keydown', e => { if (!on() || !L || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return; if (e.key === 'ArrowRight') go2(i + 1); else if (e.key === 'ArrowLeft') go2(i - 1); });
  window.addEventListener('hashchange', () => { if (!on()) { auto = false; clearTimeout(timer); } });
  window.GameLab = { view, click, has: x => ids.includes(x), row: () => (ids.length ? `<button class="strow big" data-go="study/lab/${ids[0]}"><span><b>🧪 Game Lab</b><small>Sit in Carlsen's chair: candidates, calculation and the purpose of each move</small></span><em>›</em></button>` : ''), onReady: f => { ready = f; if (ids.length) f(); } };
})();
