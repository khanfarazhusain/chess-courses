/* Opening Repertoire, the deep part: the repertoire 10 to 15 moves on, along the moves people really play (routes learn/repertoire/<ID>/deep, /play and /punish).
   learn/repertoire/tree/<ID>.json, made by tools/opening_replies/tree.py and tree_build.py:
     { id, root: [moves before the first node], n, deep, slips, why: [sentences], kids: [node], more: [[[moves], node]] }, index.json: { id: [positions, full moves, mistakes] }
     node: [move of the other side, % of games or null, your answer, why, eval for you, [nodes], [[move, why] after the answer when there are no nodes], better move or '', what their mistake costs or 0]
           or [move, %, [moves to the same position]] when another order of moves leads to a position that is already in the tree
   Explore: tap a move of the other side and see the answer. Whole line: the app plays, you answer until the line ends. Punish: their mistakes, find the answer.
   Saved as P.rep[id].deep = { n: lines played, ok: lines without a miss } and P.rep[id].p = { 'moves to the mistake': times right (2 = known, 0 = missed) }. */
window.RepDeep = (K => {
  const TREE = {}, ROUND = 10, KNOWN = 2;
  let INDEX = {}, W = null;
  const { START, page, board, no, other, words, redraw } = K;
  const has = id => !!INDEX[id];
  const loadIndex = () => fetch('learn/repertoire/tree/index.json').then(r => (r.ok ? r.json() : {})).then(j => { INDEX = j; }).catch(() => { INDEX = {}; });
  const load = id => fetch(`learn/repertoire/tree/${id}.json`).then(r => { if (!r.ok) throw new Error(id); return r.json(); }).then(d => { TREE[id] = d; });
  const top = id => ({ 5: TREE[id].kids });                    // what comes before the first node
  /* the node after these moves (the last one is a move of the other side) */
  function find(id, moves) { const t = TREE[id]; let n = top(id); for (let i = t.root.length; i < moves.length; i += 2) { n = n[5].find(x => x[0] === moves[i]); if (n && n.length === 3) n = find(id, n[2]); if (!n) return null; } return n; }
  const real = (id, n) => (n.length === 3 ? find(id, n[2]) : n);
  function put(list) { const c = new Chess(); let m = null; for (const s of list) m = c.move(s); W.c = c; W.last = m ? m.from + m.to : ''; W.n = K.next(); }
  const wait = (ms, f) => { const me = W, n = W.n; setTimeout(() => { if (W === me && W.n === n) { f(); redraw(); } }, ms); };
  const tree = id => K.data(id);

  /* ---------- the three ways in ---------- */
  function view(id, what, pick) {
    if (!W || W.id !== id || W.mode !== what || (pick && W.pick !== pick)) {
      W = { id, mode: what, pick, moves: [...TREE[id].root], at: top(id), steps: [], ready: what === 'deep', right: 0, missed: 0 }; put(W.moves);
      if (what === 'play') theirs(); else if (what === 'punish') { W.queue = mistakes(id); W.all = W.queue.length; ask(); }
    }
    (what === 'deep' ? explore : what === 'play' ? whole : punish)();
  }
  const say = (d, n) => `<p>${esc(d.why[n[3]])}</p><p class="repr">${words(n[4])}${n[7] ? ` The engine likes ${esc(n[7])} a little more.` : ''}</p>${n[8] ? `<p class="repl"><b>${esc(n[0])} was a mistake.</b> ${esc(n[8])}</p>` : ''}`;
  const history = (ms, from = 0) => `<p class="repr">${ms.slice(from).map((x, i) => ((i + from) % 2 ? (i ? '' : `${(i + from + 1) / 2}...`) : `${(i + from) / 2 + 1}.`) + esc(x)).join(' ')}</p>`;
  /* the moves that follow when the tree ends, with the reason of each */
  const tail = (d, n, ply) => (n[6].length ? `<section class="card repg"><p class="rept"><b>How the game can go on</b></p>${n[6].map(([m, y], i) => `<p class="repl"><b>${esc(no(ply + i, m))}</b> ${esc(d.why[y])}</p>`).join('')}</section>` : '');

  const labRow = (id, n) => { const u = window.GameLab && n && GameLab.treeLink(id, TREE[id], n); return u ? `<a class="card trow" href="#${u}"><span class="tpc">🧪</span><span class="tn"><b>Opening Lab from here</b><small>This line move by move: candidates, calculation, what is tempting but wrong, and the plan</small></span><span class="ttag">›</span></a>` : ''; };

  /* ---------- explore ---------- */
  function explore() {
    const d = TREE[W.id], n = W.node, o = tree(W.id), kids = W.at[5];
    main.innerHTML = page('Go deeper', `${START}/${W.id}`, `${board(W.c, o, { last: W.last, slide: W.slide, n: 'x' + W.n })}
      <section class="card tsay" aria-live="polite">${!n ? `<b>${d.n} positions, up to ${d.deep} moves deep</b><p>These are the moves people really play, with their share of the games. Tap a move of ${other(o.side)} and see your answer.</p>`
      : W.ready ? `<b>${esc(no(W.moves.length - 2, W.moves[W.moves.length - 2]))} → ${esc(no(W.moves.length - 1, n[2]))}</b>${W.swap ? '<p class="repl">Another order of moves, the same position. So the same answer.</p>' : ''}${say(d, n)}` : `<b>${esc(no(W.moves.length - 1, n[0]))}</b><p>What would you play?</p>`}</section>
      ${W.ready && kids.length ? `<section class="card repg"><p class="rept"><b>${other(o.side)} can play</b></p><div class="repm">${kids.map((k, i) => { const t = real(W.id, k); return `<button class="${k[1] >= 20 ? 'often' : ''}" data-rp="xgo" data-v="${i}">${esc(k[0])}${k[1] === null ? '' : ` <i>${Math.round(k[1])}%</i>`}${t && t[8] ? ' <i>✗</i>' : ''}</button>`; }).join('')}</div>${kids.some(k => (real(W.id, k) || [])[8]) ? '<p class="repr">✗ = a mistake. You can punish it.</p>' : ''}</section>` : ''}
      ${W.ready && n && !kids.length ? tail(d, n, W.moves.length) : ''}
      ${W.ready ? labRow(W.id, n) : ''}
      ${W.moves.length ? history(W.moves) : ''}
      <div class="tnav"><button class="btn ghost" data-rp="xback" ${W.steps.length ? '' : 'disabled'}>‹ Back</button><button class="btn ghost" data-rp="xnew" ${W.steps.length ? '' : 'disabled'}>From the start</button></div>
      ${W.steps.length ? '' : `<a class="btn main wide" href="#${START}/${W.id}/play">▶ Play a whole line</a>${d.slips ? `<a class="btn ghost wide" href="#${START}/${W.id}/punish">⚡ Punish their mistakes (${d.slips})</a>` : ''}`}`, 'trun');
    if (W.ready && n) K.takes(W.id, W.c, W.moves.length);
  }
  function go(i) {
    const k = W.at[5][i]; W.steps.push([W.moves.length, W.at, W.node, W.swap]); W.swap = k.length === 3; W.node = W.at = real(W.id, k); W.moves.push(k[0]); W.ready = false; W.slide = true; put(W.moves);
    wait(1000, () => { W.moves.push(W.node[2]); W.ready = true; put(W.moves); });
  }
  function back(all) { const s = all ? W.steps[0] : W.steps.pop(); if (all) W.steps = []; W.moves.length = s[0]; [, W.at, W.node, W.swap] = s; W.ready = true; W.slide = false; put(W.moves); }

  /* ---------- a whole line: you answer until it ends ---------- */
  function theirs() {
    const kids = W.at[5]; W.ready = false; W.say = W.say || null;
    if (!kids.length) { W.end = true; const T = K.state(W.id), x = T.deep || { n: 0, ok: 0 }; T.deep = { n: x.n + 1, ok: x.ok + (W.missed ? 0 : 1) }; K.save(); Progress.addXP(5); return; }
    const w = kids.map(k => Math.max(2, k[1] === null ? 10 : k[1]) ** .7); let r = Math.random() * w.reduce((a, b) => a + b, 0), i = 0; while (i < w.length - 1 && (r -= w[i]) > 0) i++;
    wait(W.node ? 1500 : 800, () => { const k = kids[i]; W.node = W.at = real(W.id, k); W.moves.push(k[0]); W.ready = true; W.fix = false; W.bad = W.sel = W.say = null; W.slide = true; put(W.moves); });
  }
  function whole() {
    const d = TREE[W.id], n = W.node, o = tree(W.id), hint = W.fix ? new Chess(W.c.fen()).move(n[2]) : null;
    main.innerHTML = page('A whole line', `${START}/${W.id}`, `<p class="trtop"><span><b>${W.moves.length ? esc(no(W.moves.length - 1, W.moves[W.moves.length - 1])) : 'Ready'}</b><small>${esc(o.t)} · you play ${K.sideName(o.side)}</small></span><em class="ttag">${W.right + W.missed} moves</em></p>
      ${board(W.c, o, { last: W.last, slide: W.slide, n: 'x' + W.n, sel: W.sel, bad: W.bad, hint })}
      <section class="card tsay" aria-live="polite">${W.end ? `<b>${W.missed ? 'The line is done' : '🏆 The whole line without a mistake'}</b><p>${W.right} right at once · ${W.missed} missed</p>${say(d, n)}` : W.say ? `<p class="tmsg ${W.say.k}">${esc(W.say.t)}</p>${W.ready || !n || !n[8] ? '' : `<p class="repl"><b>${esc(n[0])} was a mistake.</b> ${esc(n[8])}</p>`}` : `<b>${W.ready ? `${other(o.side)} played ${esc(n[0])}. Your move.` : `${other(o.side)} is moving…`}</b>`}</section>
      ${W.end ? `<button class="btn main wide" data-rp="xagain">Another line</button><a class="btn ghost wide" href="#${START}/${W.id}">Back to the opening</a>${labRow(W.id, n)}${tail(d, n, W.moves.length)}` : `<div class="tnav"><button class="btn ghost" data-rp="xtell" ${W.ready && !W.fix ? '' : 'disabled'}>💡 Show me</button></div>`}
      ${history(W.moves)}`, 'trun');
    if (W.end && n) K.takes(W.id, W.c, W.moves.length);
  }

  /* ---------- their mistakes ---------- */
  function mistakes(id) {
    const out = [], saved = (K.saved(id).p) || {};
    (function walk(kids, ms, reach) { for (const k of kids) if (k.length > 3) { const r = reach * (k[1] === null ? .5 : k[1] / 100), at = [...ms, k[0]]; if (k[8]) out.push({ n: k, ms: at, r, key: at.join(' ') }); walk(k[5], [...at, k[2]], r); } })(TREE[id].kids, TREE[id].root, 1);
    for (const [ms, k] of TREE[id].more) out.push({ n: k, ms: [...ms, k[0]], r: k[1] / 100 * .5, key: [...ms, k[0]].join(' ') });
    const w = x => Math.sqrt(x.r) * (saved[x.key] === 0 ? 8 : saved[x.key] >= KNOWN ? .05 : 2);
    return out.map(x => [Math.random() ** (1 / Math.max(1e-6, w(x))), x]).sort((a, b) => b[0] - a[0]).slice(0, ROUND).map(x => x[1]);
  }
  function ask() {
    const q = W.q = W.queue.shift(); W.sel = W.bad = W.say = null; W.fix = W.over = W.ready = W.slide = false; if (!q) { W.end = true; if (W.right + W.missed) Progress.addXP(5); return; }
    W.node = q.n; W.moves = q.ms.slice(0, -1); put(W.moves);
    wait(900, () => { W.moves = [...q.ms]; W.ready = W.slide = true; put(W.moves); });
  }
  function punish() {
    const d = TREE[W.id], o = tree(W.id), n = W.node, all = d.slips, kn = Object.values(K.saved(W.id).p || {}).filter(x => x >= KNOWN).length;
    if (W.end) {
      main.innerHTML = page('Punish their mistakes', `${START}/${W.id}`, `<section class="card tend"><span class="tbig">${W.missed ? '✅' : '🏆'}</span><h3>Round done</h3><p>${W.right} right at once · ${W.missed} missed</p><p class="repr">${kn} / ${all} mistakes known.</p><button class="btn main wide" data-rp="xagain">Another round</button><a class="btn ghost wide" href="#${START}/${W.id}">Back to the opening</a></section>`, 'trun'); return;
    }
    const hint = W.fix && !W.over ? new Chess(W.c.fen()).move(n[2]) : null, chain = []; let x = n;
    while (x[5].length && chain.length < 8) { const k = x[5].find(y => y.length > 3); if (!k) break; chain.push([k[0], null], [k[2], k[3]]); x = k; }
    const more = (x === n ? n[6] : [...chain, ...x[6]]).slice(0, 8), left = W.queue.length + (W.over ? 0 : 1);
    main.innerHTML = page('Punish their mistakes', `${START}/${W.id}`, `<p class="trtop"><span><b>${esc(no(W.moves.length - 1, W.moves[W.moves.length - 1]))}${W.ready && !W.over ? ' ✗' : ''}</b><small>${esc(o.t)} · you play ${K.sideName(o.side)}</small></span><em class="ttag">${W.right} right · ${left} left</em></p>
      ${board(W.c, o, { last: W.last, slide: W.slide, n: 'x' + W.n, sel: W.sel, bad: W.bad, hint })}
      <section class="card tsay" aria-live="polite">${W.say ? `<p class="tmsg ${W.say.k}">${esc(W.say.t)}</p>` : ''}${W.over ? `<p class="repl"><b>Why ${esc(n[0])} was wrong.</b> ${esc(n[8])}</p><p class="repr">${words(n[4])}</p>` : W.say ? '' : W.ready ? `<b>${esc(n[0])} is a mistake. Punish it.</b><p>What is not guarded now? Which check or capture is there?</p>` : `<b>${other(o.side)} is moving…</b>`}</section>
      ${W.over ? `<button class="btn main wide" data-rp="xnext">Next mistake →</button>${more.length ? `<section class="card repg"><p class="rept"><b>How it goes on</b></p>${more.map(([m, y], i) => `<p class="repl"><b>${esc(no(W.moves.length + i, m))}</b> ${y === null ? '' : esc(d.why[y])}</p>`).join('')}</section>` : ''}` : `<div class="tnav"><button class="btn ghost" data-rp="xtell" ${W.ready && !W.fix ? '' : 'disabled'}>💡 Show me</button></div>`}
      ${history(W.moves)}`, 'trun');
    if (W.over) K.takes(W.id, W.c, W.moves.length);
  }

  /* ---------- your move ---------- */
  const canMove = () => !!W && W.mode !== 'deep' && W.ready && !W.over && !W.end;
  function mark(right) { if (W.mode !== 'punish') return; const T = K.state(W.id); T.p = T.p || {}; T.p[W.q.key] = right ? (T.p[W.q.key] || 0) + 1 : 0; K.save(); }
  function miss() { if (W.fix) return; W.fix = true; W.missed++; mark(false); if (W.mode === 'punish') W.queue.splice(Math.min(3, W.queue.length), 0, W.q); }
  function answer(from, to) {
    const m = W.c.moves({ square: from, verbose: true }).find(x => x.to === to), n = W.node; if (!m) return false;
    W.sel = null;
    if (m.san === n[7] && !W.fix) { W.say = { k: 'info', t: `${m.san} is good too. Now find the move of this repertoire.` }; redraw(); return true; }
    if (m.san !== n[2]) { miss(); W.bad = to; W.say = { k: 'bad', t: `Not ${m.san}. Play ${n[2]}. ${TREE[W.id].why[n[3]]}` }; redraw(); return true; }
    if (!W.fix) { W.right++; mark(true); }
    W.fix = false; W.bad = null; W.moves.push(m.san); W.slide = true; put(W.moves); W.say = { k: 'good', t: `${m.san}: ${TREE[W.id].why[n[3]]}` };
    if (W.mode === 'punish') W.over = true; else theirs();
    redraw(); return true;
  }
  function tap(q) {
    if (!canMove()) return; const p = W.c.get(q), own = p && p.color === tree(W.id).side;
    if (W.sel && W.sel !== q && !own && answer(W.sel, q)) return;
    W.sel = own && W.sel !== q ? q : null; W.bad = null; W.slide = false; redraw();
  }
  function act(what, v) {
    if (what === 'xgo') go(+v); else if (what === 'xback') back(false); else if (what === 'xnew') back(true); else if (what === 'xnext') ask(); else if (what === 'xagain') W = null;
    else if (what === 'xtell' && canMove()) { miss(); W.say = { k: 'info', t: `Play ${W.node[2]}. ${TREE[W.id].why[W.node[3]]}` }; }
    redraw();
  }
  const links = id => { const x = INDEX[id]; if (!x) return ''; const T = K.saved(id), p = Object.values(T.p || {}).filter(v => v >= KNOWN).length;
    return `<h3 class="tgh">Go deeper</h3><section class="tsteps"><a class="card trow" href="#${START}/${id}/deep"><span class="tpc">🌳</span><span class="tn"><b>See all lines</b><small>${x[0]} positions, up to ${x[1]} moves deep, with the share of real games</small></span><span class="tst">›</span></a>
      <a class="card trow" href="#${START}/${id}/play"><span class="tpc">▶</span><span class="tn"><b>Play a whole line</b><small>${T.deep ? `${T.deep.n} lines played, ${T.deep.ok} without a mistake` : 'The app plays what people play, you answer until the line ends'}</small></span><span class="tst">›</span></a>
      ${x[2] ? `<a class="card trow" href="#${START}/${id}/punish"><span class="tpc">⚡</span><span class="tn"><b>Punish their mistakes</b><small>${p} / ${x[2]} known</small></span><span class="tst">›</span></a>` : ''}</section>`; };
  return { view, tap, act, links, has, loadIndex, load, TREE, leave: () => { W = null; }, on: () => !!W, canMove, answer, board: () => W.c, side: () => tree(W.id).side, pick: q => { W.sel = q; W.bad = null; W.slide = false; }, state: () => W, files: () => [...(Object.keys(INDEX).length ? ['learn/repertoire/tree/index.json'] : []), ...Object.keys(INDEX).map(x => `learn/repertoire/tree/${x}.json`)] };
});
