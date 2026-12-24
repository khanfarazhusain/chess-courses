/* Learn like Adam: new boards without end for the practice whose boards must be checked first (AdamLive).
   The practice begins with the checked boards of more.json. While the player thinks, this file takes positions from the 31,000 grandmaster games,
   looks for a job of Adam on them (JOBS in adam-plans.js), lets Stockfish check every answer, and adds the board to the same lists.
   A row has the same form as in more.json, so the drills do not know where a board comes from. For endings the board is drawn at random.
     AdamLive.keys(drill)              -> the lists that this drill reads, or [] when it needs none
     AdamLive.add(key, more, tools)    -> looks at one position; true when a new board was added to `more`
   tools: { ask(fen, depth) -> Promise<[best move, value for the side to move, line]>, game() -> Promise<{ moves: [uci] }>, spot(key) -> Promise<{ moves } or null> (a place where a master did this job) } */
(function (root) {
  const node = typeof module !== 'undefined' && module.exports, X = node ? require('./adam-words.js') : root.AdamMore, K = node ? require('../engines/adam2/adam-core.js') : root.AdamCore, C = () => (node ? global.Chess : root.Chess);
  const Y = X.plans, { after, load, men, any, uci } = X.deep.kit, idx = K.sqIdx, n = K.sqName, F = K.fileOf, rnd = k => Math.floor(Math.random() * k), other = c => (c === 'w' ? 'b' : 'w'), rel = K.relRank, up = c => (c === 'w' ? 8 : -8);
  const mix = l => l.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]), quiet = m => !m.captured && !m.promotion && !/[+#O]/.test(m.san), legal = f => load(f).g.moves({ verbose: true });
  /* how the side to move may stand on a board for this job, in hundredths of a pawn */
  const BAND = { hold: [-330, -60], squash: [150, 700], 'swap.ahead': [150, 900], give: [-60, 380], press: [-40, 380] }, LOUD = ['swap', 'chk', 'give', 'pair', 'spoil', 'cramped', 'big', 'duohis'];

  /* the value of a move for the side that plays it, and his best answer */
  async function value(T, f, u, depth) {
    const g = after(f, u).g; if (g.in_checkmate()) return [30000, '', []]; if (g.game_over()) return [0, '', []];
    const [a, v, line] = await T.ask(g.fen(), depth); return [-v, a, line || []];
  }
  async function values(T, f, l, depth) { const o = []; for (const u of l) { const [v, a, line] = await value(T, f, u, depth); o.push({ u, v, a, line }); } return o.sort((p, q) => q.v - p.v); }

  /* a job of Adam: [fen, kind, move, moves that do the job, good moves that do something else, [[bad move, his answer]]] */
  async function job(T, f, j, kind) {
    const all = Y.jobs(f, j).filter(o => !o.m.promotion), L = all.filter(o => o.kind === kind).map(o => uci(o.m)), [lo, hi] = BAND[`${j}.${kind}`] || BAND[j] || [-200, 500]; if (!L.length || L.length > 7) return null;
    const [, a0] = await T.ask(f, 9); if (a0 < lo - 60 || a0 > hi + 60) return null; const q = await values(T, f, L, 9); if (q[0].v < a0 - 50) return null;
    const [b0, a1] = await T.ask(f, 15), w = await values(T, f, q.filter(o => o.v > q[0].v - 70).slice(0, 4).map(o => o.u), 14), best = Math.max(a1, w[0].v); if (w[0].v < best - 25 || best < lo || best > hi) return null;
    const good = w.filter(o => o.v >= best - 40).map(o => o.u), also = L.includes(b0) || b0.length > 4 ? [] : [b0], bad = [], loud = LOUD.includes(j);
    const rest = mix(legal(f).filter(m => !L.includes(uci(m)) && uci(m) !== b0 && !m.promotion && !m.san.includes('O') && (loud || quiet(m)))); if (loud) rest.sort((p, r) => (r.captured || /\+/.test(r.san) ? 1 : 0) - (p.captured || /\+/.test(p.san) ? 1 : 0));
    for (const m of rest.slice(0, 9)) { if (bad.length > 2) break; const [v, a] = await value(T, f, uci(m), 13); if (v >= best - 40) also.push(uci(m)); else if (a && v <= best - 85 && v >= best - 520) bad.push([uci(m), a]); }
    return bad.length > 1 ? [f, kind, good[0], good, also, bad] : null;
  }
  /* his plan: what he plays if I do nothing */
  async function stop(T, f, ahead) {
    if (ahead && Y.lead(Y.look(f)) < 1) return null; const p = f.split(' '), f2 = [p[0], other(p[1]), p[2], '-', p[4], p[5]].join(' '), g2 = load(f2).g; if (g2.in_check() || !g2.moves().length) return null; const is = (l, u) => { const m = l.find(x => uci(x) === u); return m && quiet(m); };
    let [h, s] = await T.ask(f2, 11), [u, v] = await T.ask(f, 11); const L = legal(f); if (!is(legal(f2), h) || !is(L, u) || v > (ahead ? 900 : 350) || v < -250) return null; if (v + s >= 30 && v + s < 95) return null; if (v + s < 30 && ahead) return null;
    [h, s] = await T.ask(f2, 15); [u, v] = await T.ask(f, 15); if (!is(legal(f2), h) || !is(L, u)) return null; if (v + s < 30) return [f, h, '', [], [], '']; if (v + s < 105) return null;
    const x = after(f, u), can = x.g.moves({ verbose: true }).some(m => uci(m) === h); let ans = ''; if (can) { const [back, w] = await T.ask(after(x.g.fen(), h).g.fen(), 14); if (w < v - 40) return null; ans = back; }
    const bad = []; for (const m of mix(L.filter(q => quiet(q) && uci(q) !== u)).slice(0, 9)) { if (bad.length > 2) break; const [w, a] = await value(T, f, uci(m), 13); if (a === h && w <= v - 80 && w >= v - 500) bad.push([uci(m), h]); }
    return bad.length > 1 ? [f, h, u, [u], bad, ans] : null;
  }
  /* one move, yes or no: [fen, move, 1 or 0, his answer or a better move] */
  async function yesNo(T, f, u, gap, better, most = 450) {
    const [b0, v] = await T.ask(f, 12); if (Math.abs(v) > most) return null; const [w] = await value(T, f, u, 12); if (b0 !== u && w > v - gap + 20) return null;
    const [b1, v1] = await T.ask(f, 16), [w1, a] = await value(T, f, u, 15); if (b1 === u && w1 >= v1 - 25) return [f, u, 1, a]; return b1 !== u && w1 <= v1 - gap && a ? [f, u, 0, better ? b1 : a] : null;
  }
  const keep = (T, f) => { const z = Y.look(f); if (!Y.pair(z.a, z.me) || Y.pair(z.a, z.him)) return null; const m = z.g.moves({ verbose: true }).find(x => x.piece === 'b' && x.captured === 'n' && K.see(after(f, uci(x)).b, idx(x.to), z.him) === 300); return m && yesNo(T, f, uci(m), 60, true); };
  const run = (T, f) => { const z = Y.look(f), P = Y.passers(z.a, z.me), m = mix(z.g.moves({ verbose: true })).find(x => x.piece === 'p' && !x.captured && !x.promotion && P.includes(idx(x.from))); return m && yesNo(T, f, uci(m), 90); };
  /* he has just taken something: the ways to take back, or a better move first */
  async function back(T, f, last, want) {
    const sq = last.slice(2, 4), W = legal(f).filter(m => m.to === sq && !m.promotion), ways = W.map(uci); if (!ways.length) return null; const pawns = W.filter(m => m.piece === 'p').length;
    if (want === 'twop') return pawns === 2 ? [f, sq, '', [], [], last] : null; if (want === 'back' && ways.length < 2) return null;
    const [b0, v0] = await T.ask(f, 12); if (v0 < -300 || v0 > 480 || ways.includes(b0) !== (want === 'back')) return null; const [b1, v1, line] = await T.ask(f, 16); if (ways.includes(b1) !== (want === 'back') || b1.length > 4) return null; const w = await values(T, f, ways, 15);
    if (want === 'mid') return w[0].v <= v1 - 65 && line && line[1] ? [f, sq, b1, line[1], w[0].u, last] : null; if (w[0].v - w[1].v < 45) return null; const bad = w.filter(o => o.v <= w[0].v - 45 && o.a).map(o => [o.u, o.a]); return bad.length ? [f, sq, w[0].u, w.filter(o => o.v >= w[0].v - 25).map(o => o.u), bad, last] : null;
  }
  /* the queen trade: [fen, trade, 1 or 0, the other move, reason] */
  async function qt(T, f) {
    const z = Y.look(f), Q = men(z.a, z.me, 'q'), H = men(z.a, z.him, 'q'); if (Q.length !== 1 || H.length !== 1 || !K.attackers(z.a, H[0], z.him).length) return null; const m = z.g.moves({ verbose: true }).find(x => x.piece === 'q' && x.to === n(H[0])); if (!m) return null;
    const d = Y.lead(z), hit = Y.zoneHits(z.a, z.me) - Y.zoneHits(z.a, z.him), y = [d >= 1 && 'ahead', hit <= -3 && 'danger'].filter(Boolean), no = [d <= -1 && 'behind', hit >= 3 && 'attack'].filter(Boolean); if (!y.length === !no.length) return null; const yes = y.length > 0, t = uci(m);
    const rest = z.g.moves({ verbose: true }).filter(x => x !== m), [b0, v] = await T.ask(f, 13); if (Math.abs(v) > 650 || (b0 === t) !== yes) return null; const [w] = await value(T, f, t, 15);
    if (!yes) return w <= v - 50 ? [f, t, 0, b0, no[0]] : null; const o = await values(T, f, mix(rest.filter(x => x.captured || x.piece === 'q')).slice(0, 7).map(uci), 12); return o.length && w >= o[0].v + 15 ? [f, t, 1, o[0].u, y[0]] : null;
  }
  /* a rook for a small piece that gives nothing back */
  async function giveNo(T, f) {
    const z = Y.look(f), m = mix(z.g.moves({ verbose: true })).find(x => x.piece === 'r' && 'nb'.includes(x.captured || '-') && K.see(after(f, uci(x)).b, idx(x.to), z.him) === 500); if (!m) return null; const u = uci(m), [b0, v] = await T.ask(f, 14); if (Math.abs(v) > 400 || b0 === u) return null; const [w, a] = await value(T, f, u, 14); return w <= v - 130 && a.slice(2, 4) === m.to ? [f, u, 0, b0, a, 'rook'] : null;
  }
  /* which piece wakes up first */
  async function who(T, f) {
    const by = {}; Y.jobs(f, 'wake').forEach(o => { (by[o.kind] = by[o.kind] || []).push(uci(o.m)); }); const k = Object.keys(by); if (k.length < 2) return null; const [, v] = await T.ask(f, 14); if (v < -150 || v > 500) return null;
    const l = []; for (const q of k) l.push([q, (await values(T, f, by[q].slice(0, 5), 13))[0]]); l.sort((p, q) => q[1].v - p[1].v); return l[0][1].v >= v - 25 && l[0][1].v - l[1][1].v >= 55 ? [f, l[0][0], l[0][1].u, l.slice(1).map(([q, o]) => [q, o.u, Math.max(0, v - o.v)])] : null;
  }
  /* one good move, or many */
  async function only(T, f) {
    const L = legal(f); if (L.length < 12) return null; const [b0, v] = await T.ask(f, 12); if (v < -150 || v > 250) return null; const o = await values(T, f, L.filter(m => !m.promotion).map(uci), 9), near = o.filter(x => x.v >= o[0].v - 25).length;
    if (o[1].v <= o[0].v - 130) { const [b1, v1] = await T.ask(f, 16), w = await values(T, f, o.slice(0, 4).map(x => x.u).filter(u => u !== b1), 15); return b1 === o[0].u && b1 === b0 && w[0].v <= v1 - 120 ? [f, b1, 1, [b1]] : null; }
    if (near < 4 || Math.abs(v) > 150) return null; const w = await values(T, f, o.slice(0, 6).map(x => x.u), 15), g = w.filter(x => x.v >= w[0].v - 30).map(x => x.u); return g.length > 3 && !L.some(m => g.slice(0, 4).includes(uci(m)) && m.captured) ? [f, g[0], 4, g] : null;
  }
  /* a won game, or an attack on my king: [fen, move, line, moves that keep the result, [[losing move, [his answer, mine], value]]] */
  async function result(T, f, lost) {
    const z = Y.look(f); if (lost ? Y.lead(z) < 1 : Y.zoneHits(z.a, z.him) < 4 || !men(z.a, z.him, 'q').length) return null; const [, v] = await T.ask(f, 11); if (lost ? v < 260 || v > 900 : v < -90 || v > 320) return null; const o = await values(T, f, z.g.moves({ verbose: true }).filter(m => !m.promotion).map(uci), 9), down = lost ? 60 : -300; if (o.filter(x => x.v <= down).length < 2) return null;
    const [b1, v1, line] = await T.ask(f, 16); if ((lost ? v1 < 260 : v1 < -90) || b1.length > 4) return null; const near = await values(T, f, o.filter(x => x.u !== b1 && x.v >= (lost ? 200 : -140)).slice(0, 24).map(x => x.u), 12), ok = [b1, ...near.filter(x => x.v >= (lost ? 200 : -130)).map(x => x.u)];
    const bad = []; for (const x of mix(o.filter(y => y.v <= down && y.a && !ok.includes(y.u))).slice(0, 6)) { if (bad.length > 3) break; const [w, a, l] = await value(T, f, x.u, 14); if (w <= down && a) bad.push([x.u, [a, ...(l || []).slice(1, 2)], w]); } return bad.length > 1 && line ? [f, b1, line.slice(0, 4), ok, bad] : null;
  }
  /* small endings, drawn at random: every move is judged by the result it keeps */
  function board(list, turn) { const a = Array(64).fill(null); for (const [s, p] of list) { if (a[s]) return null; a[s] = p; } const rows = []; for (let r = 7; r >= 0; r--) rows.push(Array.from({ length: 8 }, (_, c) => a[r * 8 + c] || '1').join('').replace(/1+/g, z => z.length)); const f = `${rows.join('/')} ${turn} - - 0 1`, g = new (C())(f), g2 = new (C())(f.replace(` ${turn} `, ` ${other(turn)} `)); return g2.in_check() || g.in_check() || g.game_over() ? null : f; }
  const near = (s, k) => { const r = Math.floor(s / 8) + rnd(2 * k + 1) - k, c = s % 8 + rnd(2 * k + 1) - k; return r < 0 || r > 7 || c < 0 || c > 7 ? s : r * 8 + c; };
  async function small(T, f, kind, cls, deep) {
    const [, v] = await T.ask(f, deep), r = cls(v); if (r == null) return null; const good = [], bad = []; for (const m of legal(f)) { const [w, a] = await value(T, f, uci(m), deep - 2), k = cls(w); if (k == null) return null; if (k === r) good.push([w, uci(m)]); else if (k < r) bad.push([uci(m), a]); else return null; }
    good.sort((p, q) => q[0] - p[0]); return [f, kind, r, good.length ? good[0][1] : '', good.map(x => x[1]), bad.filter(x => x[1])];
  }
  async function single(T) {
    const rook = Math.random() < .4, p = (rook ? 1 + rnd(4) : 1 + rnd(3)) * 8 + rnd(8), f = board([[p, 'p'], [near(p, 2), 'k'], [rnd(64), 'K'], [rook ? rnd(64) : near(p, 4), rook ? 'R' : 'N']], 'w'); if (!f) return null;
    const r = await small(T, f, rook ? 'r' : 'n', v => (rook ? (v > 600 ? 1 : Math.abs(v) < 26 ? 0 : v < -450 ? -1 : null) : Math.abs(v) < 26 ? 0 : v < -450 ? -1 : null), 18); return r && r[5].length > 1 && r[4].length ? r : null;
  }
  async function shoulder(T) {
    const f = board([[rnd(64), 'K'], [rnd(64), 'k'], [8 + rnd(40), 'P'], [16 + rnd(40), 'p']], 'w'); if (!f) return null; const z = Y.look(f), ring = s => K.attacksFrom(Object.assign(Array(64).fill(null), { [s]: { t: 'k', c: 'w' } }), s), H = ring(z.hk); const [b0, v] = await T.ask(f, 14); if (v < 350 || b0.slice(0, 2) !== n(z.mk)) return null;
    const took = ring(idx(b0.slice(2, 4))).filter(q => H.includes(q) && !ring(z.mk).includes(q)); if (took.length < 2 || K.dist(idx(b0.slice(2, 4)), z.hk) > 2) return null; const [b1, v1] = await T.ask(f, 20); if (b1 !== b0 || v1 < 380) return null; const o = await values(T, f, legal(f).map(uci).filter(u => u !== b0), 18); if (!o.length || o[0].v > 60) return null; const bad = o.filter(x => x.a && Math.abs(x.v) < 60 && x.u.slice(0, 2) === n(z.mk)).map(x => [x.u, x.a]); return bad.length ? [f, b0, [b0], bad] : null;
  }
  async function kpk(T) { const p = (1 + rnd(5)) * 8 + rnd(8), f = board([[near(p, 2), 'K'], [near(p + 8, 3), 'k'], [p, 'P']], any(['w', 'b'])); if (!f) return null; const [, v] = await T.ask(f, 22), w = f.split(' ')[1] === 'w' ? v : -v; return w > 450 ? ['kpkw', f] : Math.abs(w) < 30 ? ['kpkd', f] : null; }

  /* ---------- boards for adam-extra.js ---------- */
  /* one clearly right move: [fen, tag, move, good moves, [[bad move, his answer]]] */
  async function best(T, f, tag, lo, hi, far = 600) {
    const L = legal(f).filter(m => !m.promotion).map(uci); if (L.length < 6) return null; const [, v0] = await T.ask(f, 11); if (v0 < lo - 40 || v0 > hi + 40) return null;
    const o = await values(T, f, L, 9), [b1, v1] = await T.ask(f, 16); if (v1 < lo || v1 > hi || b1.length > 4) return null; const w = await values(T, f, [...new Set([b1, ...o.slice(0, 7).map(x => x.u)])], 15), top = Math.max(v1, w[0].v), good = w.filter(x => x.v >= top - 35).map(x => x.u); if (!good.length || good.length > 4) return null;
    const mid = w.filter(x => !good.includes(x.u)).map(x => x.u), bad = []; for (const x of [...mid, ...mix(o.slice(7).map(q => q.u))].slice(0, 12)) { if (bad.length > 3) break; const [v, a] = await value(T, f, x, 14); if (a && v <= top - 90 && v >= top - far) bad.push([x, a]); }
    return bad.length > 1 ? [f, tag, good.includes(b1) ? b1 : good[0], good, bad] : null;
  }
  /* a natural move that is a mistake: the board after his best answer */
  async function mistake(T, f, lo, hi) {
    const [, v] = await T.ask(f, 10); if (Math.abs(v) > 90) return null; const o = (await values(T, f, mix(legal(f).filter(m => !m.promotion && !/[+#]/.test(m.san))).slice(0, 14).map(uci), 9)).filter(x => x.v <= v - lo && x.v >= v - hi && x.a); if (!o.length) return null; const x = any(o); return { f1: after(f, x.u).g.fen(), u: x.u, a: x.a };
  }
  async function slip(T, f) { const m = await mistake(T, f, 110, 360); if (!m) return null; const g = after(m.f1, m.a).g; return g.in_check() || g.game_over() ? null : best(T, g.fen(), '', -400, -100); }
  /* he has left something: [fen, my capture, 1 or 0, his answer, his last move] */
  const gifts = (f, last) => { const z = Y.look(f); return z.g.moves({ verbose: true }).filter(m => m.captured && !m.promotion && m.to !== '' && K.VAL[m.captured] - (K.attackers(z.a, idx(m.to), z.him).length ? K.see(after(f, uci(m)).b, idx(m.to), z.him) : 0) >= 90); };
  async function left(T, x, i) {                                    // the game's own move, or a natural mistake of his
    const g = at(x.moves, i); if (!g || g.in_check()) return null; const f = g.fen(); let u = x.moves[i]; if (Math.random() < .5) { const m = await mistake(T, f, 90, 420); if (!m) return null; u = m.u; }
    const y = after(f, u); if (y.m.captured || y.g.in_check() || y.g.game_over()) return null; const l = gifts(y.g.fen()); return l.length ? { f: y.g.fen(), u, m: any(l) } : null;
  }
  async function offer(T, x, i) { const o = await left(T, x, i); if (!o) return null; const r = await yesNo(T, o.f, uci(o.m), 90, false, 700); return r && [...r, o.u]; }
  async function offerBest(T, x, i) { const o = await left(T, x, i); return o && best(T, o.f, '', -200, 700); }
  /* a trade into an ending */
  async function shift(T, f) { const z = Y.look(f); if (Y.officers(z.a) > 6) return null; const m = mix(z.g.moves({ verbose: true })).find(q => q.captured && q.captured !== 'p' && !q.promotion && K.VAL[q.captured] === K.VAL[q.piece] && K.attackers(z.a, idx(q.to), z.him).length && K.see(after(f, uci(q)).b, idx(q.to), z.him) >= K.VAL[q.piece] - 20); if (!m) return null; const r = await yesNo(T, f, uci(m), 70, true, 500); return r && [...r, '']; }
  /* a good move, and a better one */
  async function greater(T, f) {
    const m = await mistake(T, f, 260, 1500); if (!m) return null; const f1 = m.f1; if (load(f1).g.in_check()) return null; const o = await values(T, f1, legal(f1).filter(q => !q.promotion).map(uci), 9); if (o.length < 6 || o[1].v < 100 || o[0].v < o[1].v + 130) return null;
    const w = await values(T, f1, o.slice(0, 5).map(q => q.u), 15), [b1] = await T.ask(f1, 16); return w[0].u === b1 && w[1].v >= 120 && w[1].v < 900 && w[0].v >= w[1].v + 150 && w[2].v < w[0].v - 150 ? [f1, w[1].u, b1, w[0].a || ''] : null;
  }
  /* two pawns that can take each other: take, push or leave; the two other ways must be clearly worse */
  async function touch(T, f) {
    const P = X.words.touching(f); if (!P) return null; const take = uci(P.take), push = P.push ? uci(P.push) : '', [b0, v0] = await T.ask(f, 11); if (Math.abs(v0) > 330) return null; const kind = b0 === take ? 'take' : b0 === push ? 'push' : 'keep', L = legal(f), mv = L.find(m => uci(m) === b0); if (!mv || b0.length > 4 || (kind === 'keep' && (!quiet(mv) || mv.from === P.take.from))) return null;
    if (kind === 'take' && (K.see(after(f, take).b, P.t, P.z.him) < 100 || !K.attackers(after(f, take).b, P.t, P.z.him).length)) return null; const other = [take, push].filter(u => u && u !== b0), q = await values(T, f, other, 11); if (q.length && q[0].v > v0 - 40) return null;
    const rest = mix(L.filter(m => ![take, push].includes(uci(m)) && !m.promotion)).map(uci); let good = [b0], bad = [];
    if (kind !== 'keep') { const w = (await values(T, f, rest, 7)).slice(0, 5), s = await values(T, f, w.map(o => o.u), 12); if (s[0].v > v0 - 35) return null; bad = s.slice(0, 1); }
    const [b1, v1] = await T.ask(f, 16); if (b1 !== b0) return null; const w = await values(T, f, other.concat(bad.map(o => o.u)), 15); if (w[0].v > v1 - 50 || w.some(o => !o.a)) return null; if (kind === 'keep') { const g = (await values(T, f, rest.filter(u => u !== b0), 7)).slice(0, 5), s = await values(T, f, g.map(o => o.u), 14); good = good.concat(s.filter(o => o.v >= v1 - 30).map(o => o.u)); }
    return [f, kind, b0, good, w.map(o => [o.u, o.a])];
  }
  /* a trap for him: I stand worse, my move is as good as the best one, and the man that he can seem to win costs him the game.
     [fen, my move, his greedy move, my answer, [two moves without a trap]] */
  async function bait(T, f) {
    const [, v0] = await T.ask(f, 10); if (v0 > -110 || v0 < -750) return null; const z = Y.look(f), greedy = u => { const x = after(f, u); return x.g.moves({ verbose: true }).filter(m => m.captured && !m.promotion && K.VAL[m.captured] - K.see(after(x.g.fen(), uci(m)).b, idx(m.to), z.me) >= 100); }, L = legal(f).filter(m => !m.promotion && !m.captured && !/\+/.test(m.san)), calm = [], set = [];
    for (const m of L) { const l = greedy(uci(m)); if (l.length) set.push([uci(m), l]); else calm.push(uci(m)); } if (calm.length < 2) return null;
    for (const [u, l] of mix(set).slice(0, 12)) { const [v] = await value(T, f, u, 9); if (v < v0 - 60) continue; for (const c of l.slice(0, 4)) { const g = after(after(f, u).g.fen(), uci(c)).g; if (g.game_over()) continue; const [a, w] = await T.ask(g.fen(), 10); if (w < 60 || w < v0 + 260) continue; const h = after(f, u).g.fen().split(' '), old = load([h[0], z.me, h[2], '-', h[4], h[5]].join(' ')).g.moves({ verbose: true }).find(m => uci(m) === a); if (a.length > 4 || (old && old.captured && a.slice(2, 4) !== c.to)) continue;                 // he only overlooks an attack: no trap
     
      const [, v1] = await T.ask(f, 15), [v2] = await value(T, f, u, 15), [a2, w2] = await T.ask(g.fen(), 15); if (v2 < v1 - 60 || a2 !== a || w2 < 60 || w2 < v1 + 260) return null; const o = (await values(T, f, mix(calm).slice(0, 5), 11)).filter(q => q.v >= v1 - 260).slice(0, 2).map(q => q.u); return o.length > 1 ? [f, u, uci(c), a, o] : null; } }
    return null;
  }
  /* he offers a draw */
  async function deal(T, f) { const z = Y.look(f); if (Math.abs(Y.lead(z)) > 1) return null; const [, v] = await T.ask(f, 12); if (Math.abs(v) < 110 || Math.abs(v) > 480) return null; const [b, w] = await T.ask(f, 17); return Math.abs(w) >= 130 && Math.abs(w) < 480 && w * v > 0 ? [f, w, b] : null; }
  /* a move that brings an old board back */
  async function rep(T, x) {
    const g = new (C())(), seen = {}, l = [], key = () => g.fen().split(' ').slice(0, 4).join(' '); x.moves.forEach((u, i) => { seen[key()] = 1; const f = g.in_check() ? '' : g.fen(); if (!g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] })) return; if (f && i > 20 && seen[key()]) l.push([f, u]); }); if (!l.length) return null; const [f, u] = any(l);
    const o = await values(T, f, legal(f).map(uci).filter(q => q !== u), 9); if (o.length < 3) return null; const w = await values(T, f, o.slice(0, 5).map(q => q.u), 16); return w[0].v >= 100 && w[0].v < 600 ? [f, u, 0, w[0].u] : w[0].v <= -70 ? [f, u, 1, w[0].u] : null;
  }
  /* bishop against knight: the engine and the pawns say the same */
  const minorBoard = z => { const k = c => ['b', 'n', 'q', 'r'].map(t => men(z.a, c, t).length), a = k(z.me), b = k(z.him); return a[0] + a[1] === 1 && b[0] + b[1] === 1 && a[0] !== b[0] && !a[2] && !b[2] && a[3] === b[3] && a[3] < 2 && Y.lead(z) === 0; };
  async function minor(T, f) {
    const z = Y.look(f); if (!minorBoard(z)) return null; const lock = X.extra.lockedN(z), off = X.extra.blockedB(z), fl = men(z.a, z.me, 'p').concat(men(z.a, z.him, 'p')).map(F), wide = fl.length && Math.max(...fl) - Math.min(...fl) > 4, w = lock > 2 && off > 2 ? 'n' : lock < 2 && wide ? 'b' : ''; if (!w) return null;
    const [b, v] = await T.ask(f, 17), mine = men(z.a, z.me, w).length > 0; return (mine ? v >= 60 : v <= -60) && Math.abs(v) < 600 ? [f, w, b] : null;
  }
  const odd = (T, f) => (X.extra.queenOdd(Y.look(f).a) ? best(T, f, '', -250, 500) : null);
  /* a small piece against three pawns; both kings castled on the same side, and a piece goes to his king */
  const three = (T, f) => { const h = X.words.threePawns(Y.look(f).a); return h && best(T, f, h === f.split(' ')[1] ? 'piece' : 'pawns', -250, 450); };
  async function same(T, f) { if (!X.words.sameSide(Y.look(f))) return null; const [b0] = await T.ask(f, 10); if (!X.words.toKing(f, b0)) return null; const q = await best(T, f, 'bring', -60, 450); if (!q || !X.words.toKing(f, q[2])) return null; q[4] = q[4].filter(b => !X.words.toKing(f, b[0])); return q[4].length > 1 ? q : null; }
  /* the bishop sacrifice on h7 */
  const giftAt = f => { const g = X.extra.giftFacts(f); return g && uci(g.m); };
  async function gift(T, f) { const u = giftAt(f); if (!u) return null; const r = await yesNo(T, f, u, 120, false, 900); return r && (!r[2] || r[3].slice(2, 4) === u.slice(2, 4)) ? r : null; }
  async function dash(T) {
    const c = rnd(8), d = (c + 3 + rnd(3)) % 8; if (Math.abs(c - d) < 3) return null; const p = (3 + rnd(3)) * 8 + c, q = (4 - rnd(3)) * 8 + d, f = board([[p, 'P'], [q, 'p'], [near(Math.random() < .5 ? p : q, 3), 'K'], [near(Math.random() < .5 ? p : q, 3), 'k']], 'w'); if (!f) return null;
    const r = await small(T, f, 'q', v => (v > 500 ? 1 : Math.abs(v) < 40 ? 0 : v < -500 ? -1 : null), 18); return r && r[2] >= 0 && r[4].length && r[4].length < 4 && r[5].length ? r : null;
  }

  /* a good opening move, and natural moves that break a rule: [fen, move, what it does, good moves, [[move, rule, his answer]]] */
  async function open(T, f) {
    const z = Y.look(f), home = c => men(z.a, c, 'nb').filter(s => rel(s, c) === 0).length; if (home(z.me) < 2 || home(z.him) < 1) return null; const L = legal(f), does = m => (/^O/.test(m.san) ? 'castle' : 'nb'.includes(m.piece) && rel(idx(m.from), z.me) === 0 ? 'develop' : m.piece === 'p' && 'de'.includes(m.from[0]) && !m.captured && [3, 4].includes(rel(idx(m.to), z.me)) ? 'centre' : '');
    const rule = m => { if (m.captured || /[+#O]/.test(m.san)) return ''; if (m.piece === 'p' && m.from[0] === 'f' && !K.castledLike(z.a, z.me)) return 'fpawn'; const t = X.deep.note(f, m, z.me); return Object.keys(X.deep.BREAK).find(k => X.deep.BREAK[k][0] === t) || ''; };
    const [b0, v] = await T.ask(f, 14); if (Math.abs(v) > 90) return null; const w = await values(T, f, L.filter(does).map(uci), 12), good = w.filter(o => o.v >= v - 30).map(o => o.u); if (!good.length) return null; const u = good.includes(b0) ? b0 : good[0];
    const bad = [], had = {}; for (const m of mix(L.filter(rule))) { const r = rule(m); if (had[r] > 1 || bad.length > 4) continue; const [q, a] = await value(T, f, uci(m), 12); if (a && q <= v - 45 && !good.includes(uci(m))) { had[r] = (had[r] || 0) + 1; bad.push([uci(m), r, a]); } } return bad.length > 1 ? [f, u, does(L.find(m => uci(m) === u)), good, bad] : null;
  }
  /* zugzwang: after my move every move of his loses something, but if he could pass he would hold: [fen, move, good moves, [[his move, my answer]]]. In the same place a move after which he can wait: [fen, move, his move] */
  const pass = f => { const p = f.split(' '); return [p[0], other(p[1]), '-', '-', '0', p[5]].join(' '); };
  async function zug(T) {
    const c = 1 + rnd(5), r = 2 + rnd(3), k = [[r * 8 + c, 'P'], [r * 8 + 8 + c, 'p']], d = c + any([-1, 1, 2]); if (Math.random() < .7) k.push([(r - 1 + rnd(2)) * 8 + d, 'P']); if (Math.random() < .7) k.push([(r + 1 + rnd(2)) * 8 + d + any([0, 0, 1, -1]), 'p']); if (k.some(([s]) => s < 8 || s > 55)) return null;
    const mid = (r + 1) * 8 + c, f = board([...k, [near(mid, 2), 'K'], [near(mid, 2), 'k']], 'w'); if (!f) return null; const [b0, v] = await T.ask(f, 14); if (v < 320 || b0.length > 4) return null;
    const x = after(f, b0), f2 = x.g.fen(); if (x.m.captured || x.g.in_check() || load(pass(f2)).g.in_check()) return null; const his = legal(f2); if (!his.length || his.length > 9) return null; const [, p] = await T.ask(pass(f2), 16); if (p > 60) return null;
    const [b1, v1] = await T.ask(f, 20), o = await values(T, f, legal(f).map(uci), 17); if (v1 < 350 || b1 !== b0 && !o.some(q => q.u === b0 && q.v >= 320)) return null; const good = o.filter(q => q.v >= 320).map(q => q.u), hold = o.filter(q => Math.abs(q.v) < 30 && q.a); if (!good.includes(b0) || good.length > 3 || o.some(q => q.v >= 30 && q.v < 320)) return null;
    const l = []; for (const m of his) { const [w, a] = await value(T, f2, uci(m), 15); if (w > -300) return null; l.push([uci(m), a]); } return { yes: [f, b0, [b0, ...good.filter(u => u !== b0)], l], no: hold.length ? [f, hold[0].u, hold[0].a] : null };
  }
  /* a sacrifice near his king that gives nothing back: [fen, move, line] */
  async function noSac(T, f) {
    const z = Y.look(f), ring = K.attacksFrom(Object.assign(Array(64).fill(null), { [z.hk]: { t: 'k', c: z.him } }), z.hk), m = mix(z.g.moves({ verbose: true })).find(q => 'nbrq'.includes(q.piece) && !q.promotion && (q.captured === 'p' || /\+/.test(q.san)) && ring.includes(idx(q.to)) && K.see(after(f, uci(q)).b, idx(q.to), z.him) - (q.captured ? K.VAL[q.captured] : 0) >= 180); if (!m) return null;
    const [, v] = await T.ask(f, 13); if (Math.abs(v) > 350) return null; const [w, a, l] = await value(T, f, uci(m), 15); return w <= v - 180 && w < -120 && a.slice(2, 4) === m.to && l.length > 2 ? [f, uci(m), l.slice(0, 4)] : null;
  }
  /* the queen wins the rook in a few moves */
  async function heavyQ(T) {
    const h = rnd(64), f = board([[rnd(64), 'K'], [rnd(64), 'Q'], [h, 'k'], [near(h, 3), 'r']], 'w'); if (!f) return null; const [u, , l] = await T.ask(f, 14); if (u.length > 4 || !l) return null; let at = f, n0 = 0; for (let i = 0; i < Math.min(7, l.length) && !n0; i++) { const x = after(at, l[i]); if (x.m.captured === 'r') n0 = i + 1; else if (x.m.captured) return null; at = x.g.fen(); } if (n0 < 3) return null;
    const o = await values(T, f, legal(f).map(uci), 14), good = o.filter(q => q.v > 20000).map(q => q.u), bad = o.filter(q => q.v < 2000 && q.a).map(q => [q.u, q.a]); return good.includes(u) && good.length < 4 && bad.length > 1 ? [f, 'q', 1, u, good, mix(bad).slice(0, 5), l.slice(0, n0)] : null;
  }
  /* lost, but there is a draw: stalemate, or checks without end: [fen, move, line, moves that hold, losing moves, kind] */
  async function save(T, kind) {
    const c = any([0, 7, 56, 63, 0, 7, 56, 63, rnd(64)]), still = kind === 'stale', big = any(still ? ['Q', 'R', 'Q'] : ['Q']), k = [[c, 'K'], [still ? rnd(64) : 8 + rnd(48), big], [rnd(64), 'k'], [rnd(64), 'q']]; if (!still && Math.random() < .8) k.push([rnd(64), 'r']); if (!still) for (let i = 0; i < 3; i++) if (Math.random() < .7) k.push([8 + rnd(48), 'p']); if (Math.random() < .5) k.push([8 + rnd(40), any(['p', 'P'])]);
    const f = board(k, 'w'); if (!f) return null; const L = legal(f), chk = L.filter(m => /\+/.test(m.san) && m.piece === big.toLowerCase()); if (!chk.length) return null;
    if (still) { if (L.some(m => m.piece !== big.toLowerCase())) return null; if (!chk.some(m => { const g = after(f, uci(m)).g; return g.moves({ verbose: true }).some(q => { if (q.to !== m.to) return false; g.move(q); const s = g.in_stalemate(); g.undo(); return s; }); })) return null; }
    const [u, v, l] = await T.ask(f, 14); if (Math.abs(v) > 5 || !chk.some(m => uci(m) === u)) return null; const [u1, v1, l1] = await T.ask(f, 20); if (v1 || !chk.some(m => uci(m) === u1) || !l1 || (!still && l1.length < 5)) return null;
    if (still) { const g = after(f, u1).g, t = u1.slice(2, 4); if (!g.moves({ verbose: true }).some(q => { if (q.to !== t) return false; g.move(q); const s = g.in_stalemate(); g.undo(); return s; })) return null; } else { let at = f; for (let i = 0; i < Math.min(5, l1.length); i++) { const x = after(at, l1[i]); if (i % 2 === 0 && !/\+/.test(x.m.san)) return null; if (x.m.captured) return null; at = x.g.fen(); } }
    const o = await values(T, f, L.map(uci), 14), ok = [u1, ...o.filter(q => q.u !== u1 && Math.abs(q.v) < 6).map(q => q.u)], bad = []; if (o.some(q => q.v > 5) || ok.length > 3) return null; for (const q of o.filter(x => x.v < -400 && x.a).slice(0, 4)) { const [w, a, x] = await value(T, f, q.u, 14); bad.push([q.u, [a, ...(x || []).slice(1, 2)], w]); } return bad.length > 1 ? [f, u1, l1.slice(0, still ? 2 : 8), ok, bad, kind] : null;
  }

  /* ---------- boards for adam-round.js ---------- */
  /* who stands better: the value and the things that speak for it must agree: [fen, value, best move] */
  async function judge(T, f) {
    const z = Y.look(f); if (K.bestCapture(z.a, z.me).gain > 40) return null; const l = X.round.facts(z).sort((p, q) => Math.abs(q[1]) - Math.abs(p[1])), sum = l.reduce((k, q) => k + q[1], 0), c = l.length && Math.abs(sum) > 120 ? Math.sign(sum) : 0; if (c && Math.sign(l[0][1]) !== c) return null; if (!c && l.some(q => Math.abs(q[1]) > 90)) return null;
    const ok = v => (c ? v * c >= 130 && v * c < 900 : Math.abs(v) <= 30), [, v0] = await T.ask(f, 10); if (!ok(v0)) return null; const [u, v] = await T.ask(f, 17); return ok(v) && u.length < 5 ? [f, v, u] : null;
  }
  /* an ending with one kind of piece (X.pure) */
  async function pureEnd(T, x, k) {
    const deep = (f, far) => best(T, f, '', far > 600 ? -120 : -300, far > 600 ? 900 : 700, far), far = k === 'pawnend' ? 1500 : 600, s = await T.spot(`best.${k}`); if (s) { const g = at(s.moves, s.moves.length); return g && !g.in_check() ? deep(g.fen(), far) : null; }
    const g = new (C())(), l = []; x.moves.forEach((u, i) => { if (i > 40 && !g.in_check() && X.pure(K.fromChess(g), k)) l.push(g.fen()); g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); });
    for (const f of mix(l).slice(0, 4)) { const r = await deep(f, far); if (r) return r; } return null;
  }
  /* my rook against two pawns: [fen, 'r', result, move, good moves, [[bad move, his answer]]] */
  async function pairs(T) {
    const c = rnd(8), d = Math.random() < .7 ? Math.min(7, c + 1) : rnd(8), p = (1 + rnd(4)) * 8 + c, q = (1 + rnd(4)) * 8 + d; if (c === d) return null; const f = board([[p, 'p'], [q, 'p'], [near(p, 3), 'k'], [rnd(64), 'K'], [rnd(64), 'R']], 'w'); if (!f || K.bestCapture(load(f).a, 'w').gain > 90) return null;
    const r = await small(T, f, 'r', v => (v > 420 ? 1 : Math.abs(v) < 26 ? 0 : v < -420 ? -1 : null), 21); return r && r[4].length && (r[2] < 0 || r[5].length > 1) ? r : null;
  }

  /* ---------- which lists a drill reads; rook against bishop or knight comes only from the endgame table (more.json), a short search is not sure enough there ---------- */
  const MORE = { 't-want': ['stop'], 't-need': ['stop'], 't-pick': ['stop'], 't-find': ['stop'], 'w-his': ['stopahead'], 'b-keep': ['keep'], 'q-go': ['go'], 'tb-ways': ['back', 'twop'], 'tb-mid': ['twop'], 'tb-pawns': ['back', 'twop'], 'tb-wait': ['mid', 'back'], 'tb-pick': ['back'], 'tb-find': ['back'], 'qu-trade': ['qt'], 'qu-why': ['qt'], 'gv-cost': ['give.rook', 'give.pawn'], 'gv-gain': ['give.rook', 'give.pawn'], 'gv-yes': ['give.rook', 'give.pawn', 'giveno'], 'wk-who': ['who'], 'sg-rook': ['single'], 'sg-knight': ['single'], 'sg-pick': ['single'], 'sg-find': ['single'], 'hv-corner': [], 'hv-which': [], 'hv-hold': [], 'sh-pick': ['shoulder'], 'sh-find': ['shoulder'], 'k-only': ['only'], 'w-pick': ['won'], 'w-find': ['won'], 'g-pick': ['shield'], 'g-find': ['shield'], 'e-kpk': ['kpk'],
    'sl-now': ['best.slip'], 'sl-first': ['best.slip'], 'sl-pick': ['best.slip'], 'sl-find': ['best.slip'], 'of-take': ['ask.offer'], 'of-pick': ['best.offer'], 'of-find': ['best.offer'], 'gf-miss': ['ask.gift'], 'gf-yes': ['ask.gift'], 'dw-take': ['deal'], 'dw-rep': ['rep'], 'un-queen': ['best.queenodd'], 'un-qfind': ['best.queenodd'], 'b-or': ['minor'], 'r-which': ['ask.shift'], 'k-better': ['greater'], 'e-run': ['dash'], 'jd-who': ['judge'], 'jd-why': ['judge'], 'jd-plan': ['judge'], 'r-actp': ['best.rookend'], 'r-act': ['best.rookend'], 'ke-pawn': ['best.pawnend'], 'ke-pawnf': ['best.pawnend'], 'ke-queen': ['best.queenend'], 'ke-queenf': ['best.queenend'], 'ke-bish': ['best.bishend'], 'ke-bishf': ['best.bishend'], 'ke-kn': ['best.knightend'], 'ke-knf': ['best.knightend'], 'sg-duo': ['pairs'], 'sg-duof': ['pairs'], 'un-three': ['best.three'], 'un-threef': ['best.three'], 'sm-how': ['best.same'], 'sm-find': ['best.same'], 'wo-trap': ['bait'], 'wo-bait': ['bait'], 'tn-what': ['touch'], 'tn-find': ['touch'],
    'r-end': ['kpk'], 'hv-queen': ['heavyq'], 'c-sound': ['nosac'], 'o-best': ['open'], 'o-rule': ['open'], 'o-find': ['open'], 'z-any': ['zug'], 'z-pick': ['zug'], 'z-find': ['zug'], 'l-stale': ['save.stale'], 'l-perp': ['save.perp'], 'l-which': ['save.stale', 'save.perp'], 'pr-must': ['press.ask'], 'pr-what': ['press.ask'], 'm-when': ['minority.step', 'minority.hit'], 'ps-yes': ['step.run', 'step.free', 'step.lever', 'step.hit'], 'rv-judge': ['step.free', 'space.take', 'wake.small', 'hold.guard', 'passed.push', 'rooks.file', 'better.post'] };
  const STR = ['maroczy', 'stonewall', 'benoni', 'caro-slav', 'french', 'sicilian', 'alekhine'];
  function keys(d) {
    if (MORE[d.id]) return MORE[d.id]; if (d.src === 'str') return d.id === 'x-name' ? STR.map(s => 'structure.' + s) : ['structure.' + d.id.slice(2)]; if (d.src !== 'pln' || d.live || !d.jobs) return [];
    return d.jobs.filter(j => Y.JOBS[j]).flatMap(j => Object.keys(Y.JOBS[j].kinds).filter(k => !d.kinds || d.kinds.includes(k)).map(k => `${j}.${k}`));
  }
  /* the position before move i of a game, and the move before it */
  function at(moves, i) { const g = new (C())(); for (const u of moves.slice(0, i)) if (!g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] })) return null; return g; }
  const WAY = { stop: (T, f) => stop(T, f), stopahead: (T, f) => stop(T, f, true), keep, go: run, qt, giveno: giveNo, who, only, won: (T, f) => result(T, f, true), shield: (T, f) => result(T, f, false) }, TAKE = ['back', 'mid', 'twop'], LIST = { stopahead: 'stop' };
  Object.assign(WAY, { 'best.slip': slip, 'ask.shift': shift, greater, deal, minor, 'best.queenodd': odd, 'ask.gift': gift, judge, touch, bait, 'best.three': three, 'best.same': same });
  const RARE = { 'best.three': f => X.words.threePawns(Y.look(f).a), touch: f => X.words.touching(f), 'ask.gift': f => giftAt(f), 'best.queenodd': f => X.extra.queenOdd(Y.look(f).a), minor: f => minorBoard(Y.look(f)) };        // seen in few games: every position of the game is looked at
  async function add(key, more, T) {
    const has = (l, f) => l.some(r => (Array.isArray(r) ? r[0] : r) === f), put = (l, r) => { if (!r || has(l, r[0])) return false; l.push(r); return true; }, P = more.plans;
    if (['single', 'shoulder', 'dash', 'pairs'].includes(key)) { for (let i = 0; i < 40; i++) { const r = await { single, shoulder, dash, pairs }[key](T); if (r) return put(P[key], r); } return false; }
    if (key === 'zug') { for (let i = 0; i < 60; i++) { const r = await zug(T); if (r) { if (r.no && !more.zugno.some(q => q[0] === r.no[0])) more.zugno.push(r.no); return put(more.zug, r.yes); } } return false; }
    if (key === 'heavyq') { for (let i = 0; i < 40; i++) { const r = await heavyQ(T); if (r) return put(P.heavy, r); } return false; }
    if (key.startsWith('save.')) { for (let i = 0; i < 4000; i++) { const r = await save(T, key.slice(5)); if (r) return put(more.save, r); if (i % 40 === 0) await new Promise(q => setTimeout(q)); } return false; }
    if (key === 'kpk') { for (let i = 0; i < 9; i++) { const r = await kpk(T); if (r) { if (more.ends[r[0]].includes(r[1])) return false; more.ends[r[0]].push(r[1]); return true; } } return false; }
    const [j, k] = key.split('.');
    if (Y.JOBS[j] && k) { const s = await T.spot(key); let f = null; if (s) { const g = at(s.moves, s.moves.length); f = g && !g.in_check() ? g.fen() : null; } else { const x = await T.game(), g = new (C())(); for (let i = 0; i < x.moves.length && !f; i++) { const u = x.moves[i], b = i > 14 && !g.in_check() ? g.fen() : ''; if (b && Y.JOBS[j].when(Y.look(b)) && Y.jobs(b, j).some(o => o.kind === k && uci(o.m) === u)) f = b; if (i % 6 === 0) await new Promise(r => setTimeout(r)); g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); } } if (!f || has(P[j], f)) return false; return put(P[j], await job(T, f, j, k)); }
    const x = await T.game();
    if (j === 'structure') { const M = node ? require('../engines/adam2/adam-motifs.js') : root.AdamMotifs, g = new (C())(); for (let i = 0; i < x.moves.length; i++) { const u = x.moves[i]; g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); if (i > 16 && i % 5 === 0 && i < 60 && !g.in_check()) { const f = g.fen(), L = M.structures(load(f).a); if (L.length === 1 && L[0].id === k) { if (more.structures[k].includes(f)) return false; more.structures[k].push(f); return true; } } } return false; }
    if (TAKE.includes(key)) { const g = new (C())(), c = []; x.moves.forEach((u, i) => { const m = g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); if (m && m.captured && i > 8 && i < x.moves.length - 1 && !g.in_check()) c.push(i + 1); }); if (!c.length) return false; const i = any(c); return put(P[key], await back(T, at(x.moves, i).fen(), x.moves[i - 1], key)); }
    const NEW = { best: 1, ask: 1 }, into = NEW[j] ? (P[j][k] = P[j][k] || []) : null;
    if (key === 'rep') return put(P.rep, await rep(T, x));
    if (j === 'best' && k.endsWith('end')) { const r = await pureEnd(T, x, k); return r ? put(into, r) : false; }
    if (key === 'ask.offer' || key === 'best.offer') { for (let t = 0; t < 8; t++) { const r = x.moves.length > 24 && await (key === 'ask.offer' ? offer : offerBest)(T, x, 14 + rnd(x.moves.length - 16)); if (r) return put(into, r); } return false; }
    if (RARE[key]) { const s = await T.spot(key), l = []; if (s) { const g = at(s.moves, s.moves.length); if (g && !g.in_check()) l.push(g.fen()); } else { const g = new (C())(); for (let i = 0; i < x.moves.length; i++) { if (i > 14 && !g.in_check()) { const f = g.fen(); if (RARE[key](f)) l.push(f); } if (i % 8 === 0) await new Promise(r => setTimeout(r)); const u = x.moves[i]; g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); } } if (!l.length) return false; return put(into || P[key], await WAY[key](T, any(l))); }
    if (key === 'open') { for (let t = 0; t < 5; t++) { const g = at(x.moves, 3 + rnd(14)); if (!g || g.in_check()) continue; const r = await open(T, g.fen()); if (r) return put(more.open, r); } return false; }
    if (key === 'nosac') { for (let t = 0; t < 12 && x.moves.length > 24; t++) { const g = at(x.moves, 16 + rnd(x.moves.length - 18)); if (!g || g.in_check() || g.game_over()) continue; const r = await noSac(T, g.fen()); if (r) return put(more.nosac, r); } return false; }
    const late = key === 'who' || key === 'ask.shift' || key === 'go' || key === 'stopahead' || key === 'won', from = late ? Math.floor(x.moves.length * .4) : 16; if (x.moves.length < from + 4) return false;
    for (let t = 0; t < 12; t++) { const g = at(x.moves, from + rnd(x.moves.length - from)); if (!g || g.in_check() || g.game_over()) continue; const r = await WAY[key](T, g.fen()); if (r) return put(key === 'won' ? more.won : key === 'shield' ? more.shield : into || P[LIST[key] || key], r); await new Promise(z => setTimeout(z)); }
    return false;
  }
  const api = { keys, add, job };
  if (node) module.exports = api; root.AdamLive = api;
})(typeof self !== 'undefined' ? self : this);
