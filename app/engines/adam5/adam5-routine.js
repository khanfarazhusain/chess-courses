/* The playbook's routines, said for one move: G-S-R-A-I-M (M152) or T-C-P-K-P-M in an ending (M184), their plan first
 * (M104, M153), the 24 patterns under five fingers, the Dream State aimed at, and the four questions at the end of a line (e1). */
(function (root) {
  'use strict';
  const isNode = typeof module !== 'undefined' && module.exports;
  const SCAN = () => (isNode ? require('../../burger/scan.js') : root.BurgerScan);
  const PAT = () => (isNode ? require('../../burger/patterns.js') : root.BurgerPatterns);
  const F = 'abcdefgh', VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
  const uciOf = m => m.from + m.to + (m.promotion || '');
  const play = (c, u) => c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
  const pass = fen => { const p = fen.split(' '); p[1] = p[1] === 'w' ? 'b' : 'w'; p[3] = '-'; const c = new root.Chess(); return c.load(p.join(' ')) ? p.join(' ') : null; };
  const does = (fen, u) => { try { return SCAN().does(fen, u); } catch (e) { return []; } };
  const JOB = { mate: 9, double: 8, fork: 8, trap: 6, take: 5, save: 4, pin: 3, queen: 3, guard: 2, hit: 2, open: 2, opencheck: 4, threat: 2 };

  /* M104 "what would they do with a free move?" -> their most dangerous move, or null */
  function theirPlan(fen) {
    const f = pass(fen); if (!f) return null;                                  // in check: the check is the threat
    let best = null;
    for (const m of new root.Chess(f).moves({ verbose: true })) {
      const d = does(f, uciOf(m)), score = d.reduce((n, x) => n + (JOB[x.k] || 0), 0) + (m.captured ? VAL[m.captured] : 0);
      if (score >= 5 && (!best || score > best.score)) best = { uci: uciOf(m), san: m.san, score };
    }
    return best;
  }
  /* does our move take their plan away? */
  function stops(fen, uci, plan) {
    if (!plan) return false;
    const c = new root.Chess(fen); if (!play(c, uci)) return false;
    const m = play(c, plan.uci); if (!m) return true;
    c.undo();
    const d = does(c.fen(), plan.uci);
    return !d.some(x => JOB[x.k] >= 5);
  }

  function board(fen) {
    const c = new root.Chess(fen), men = [];
    for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) { const p = c.get(F[f] + (r + 1)); if (p) men.push({ ...p, f, r }); }
    return men;
  }
  const heavy = men => men.reduce((n, p) => n + (p.type === 'p' ? 0 : VAL[p.type]), 0);
  function passers(men, c) {
    const up = c === 'w' ? 1 : -1;
    return men.filter(p => p.type === 'p' && p.color === c && !men.some(q => q.type === 'p' && q.color !== c && Math.abs(q.f - p.f) <= 1 && (q.r - p.r) * up > 0));
  }
  /* Dream States (part V, 5D): the ending on the board that a player already knows */
  function dream(fen, me) {
    const men = board(fen); if (heavy(men) > 16) return null;
    const he = me === 'w' ? 'b' : 'w', of = (c, t) => men.filter(p => p.color === c && p.type === t), up = me === 'w' ? 1 : -1;
    const k = of(me, 'k')[0], ek = of(he, 'k')[0], mine = passers(men, me), pieces = men.filter(p => !'pk'.includes(p.type));
    const rel = r => (me === 'w' ? r : 7 - r);
    if (!pieces.length) {
      const all = men.filter(p => p.type === 'p'), extra = of(me, 'p').length - (all.length - of(me, 'p').length);
      const run = mine.find(p => Math.max(Math.abs(ek.f - p.f), Math.abs(ek.r - (me === 'w' ? 7 : 0))) > 7 - rel(p.r));
      if (run) return { id: 'square', t: 'The square of the pawn: his king cannot catch it.' };
      if (extra === 1 && all.length === 1) return { id: 'majority', t: 'One healthy extra pawn: king first.' };
      if (mine.some(p => Math.abs(k.f - p.f) <= 1 && (k.r - p.r) * up >= 2)) return { id: 'keysquare', t: 'King on the key square in front of the pawn.' };
      if (k.f === ek.f && Math.abs(k.r - ek.r) === 2) return { id: 'opposition', t: 'The opposition: whoever has to move gives way.' };
      if (mine.length && men.some(p => p.type === 'p' && p.color === me && mine.some(q => q !== p && Math.abs(q.f - p.f) === 1))) return { id: 'protected', t: 'A protected passed pawn: it never needs the king.' };
      if (mine.some(p => Math.abs(p.f - ek.f) >= 4)) return { id: 'outside', t: 'An outside passed pawn drags his king away.' };
      return null;
    }
    const r = of(me, 'r')[0], er = of(he, 'r')[0];
    if (r && mine.some(p => p.f === r.f && (p.r - r.r) * up > 0)) return { id: 'rookbehind', t: 'Rook behind the passed pawn.' };
    if (r && rel(r.r) === 6) return { id: 'rook7', t: 'Rook on the seventh rank.' };
    if (r && er && mine.some(p => rel(p.r) === 6 && k.f === p.f && rel(k.r) === 7 && Math.abs(ek.f - p.f) >= 2)) return { id: 'lucena', t: 'Lucena: build the bridge.' };
    if (r && er && !mine.length && passers(men, he).some(p => Math.abs(k.f - p.f) <= 1) && rel(er.r) <= 4 && rel(r.r) === 2) return { id: 'philidor', t: 'Philidor: hold the third rank.' };
    const bs = men.filter(p => p.type === 'b'), colour = b => (b.f + b.r) % 2;
    if (bs.length === 2 && bs[0].color !== bs[1].color && colour(bs[0]) !== colour(bs[1]) && pieces.length === 2) return { id: 'opposite', t: 'Opposite bishops: the defender holds the other colour.' };
    const b = of(me, 'b')[0], his = men.filter(p => p.type === 'p' && p.color === he);
    if (!pieces.length || pieces.every(p => p.type === 'q')) {
      const pawn = passers(men, he)[0];
      if (of(me, 'q').length && pieces.length === 1 && pawn && (me === 'w' ? pawn.r : 7 - pawn.r) <= 1) return { id: 'queenpawn', t: [2, 5, 0, 7].includes(pawn.f) ? 'Queen against a bishop or rook pawn: stalemate draws it.' : 'Queen against a centre or knight pawn: check, block, bring the king.' };
    }
    const n = of(me, 'n')[0], hb = of(he, 'b')[0];
    if (n && hb && pieces.length === 2 && his.filter(p => (p.f + p.r) % 2 === colour(hb)).length >= 3) return { id: 'badbishop', t: 'Strong knight against his bad bishop.' };
    if (pieces.length === 0) return null;
    if (b && pieces.length === 1 && of(me, 'p').every(p => p.f === 0 || p.f === 7) && of(me, 'p').some(p => colour(b) !== (p.f + (me === 'w' ? 7 : 0)) % 2)) return { id: 'wrongbishop', t: 'Wrong bishop with a rook pawn: the corner holds.' };
    return null;
  }

  /* the patterns a move belongs to, in the order of the five fingers */
  function patterns(fen, uci) {
    const P = PAT(), kinds = new Set(does(fen, uci).map(d => d.k)), m = play(new root.Chess(fen), uci);
    if (kinds.has('mate') && m && m.piece === 'n') kinds.add('mate');
    return P.PATTERNS.filter(q => q.sign.some(k => kinds.has(k))).slice(0, 3).map(q => ({ finger: P.FINGERS[q.f][0], name: q.name, rule: q.rule }));
  }

  /* e1: four questions at the end of the line */
  function verdict(fen, line, me) {
    const c = new root.Chess(fen); let n = 0;
    for (const u of line) { if (!play(c, u)) break; n++; }
    const men = board(c.fen()), he = me === 'w' ? 'b' : 'w';
    const count = men.reduce((s, p) => s + (p.color === me ? VAL[p.type] : -VAL[p.type]), 0);
    const shield = col => { const k = men.find(p => p.type === 'k' && p.color === col), up = col === 'w' ? 1 : -1; return men.filter(p => p.type === 'p' && p.color === col && Math.abs(p.f - k.f) <= 1 && (p.r - k.r) * up > 0 && (p.r - k.r) * up <= 2).length; };
    const a = passers(men, me).length, b = passers(men, he).length;
    return [
      `Count: ${count > 0 ? '+' + count : count || 'level'}.`,
      heavy(men) <= 26 ? 'Kings: an ending, the king fights.' : `Kings: ${shield(me) >= shield(he) ? 'mine is as safe as his or safer' : 'his is safer'}.`,
      c.in_check() ? `Threats: a check, ${c.turn() === me ? 'I' : 'he'} must answer.` : `Threats: ${c.turn() === me ? 'my' : 'his'} move after ${n} half-moves.`,
      `Passed pawns: mine ${a}, his ${b}.`,
    ];
  }

  function routine(fen, uci, info) {
    const men = board(fen), me = fen.split(' ')[1], ending = heavy(men) <= 26, out = [];
    const d = info.count, goal = d > 0 ? 'ahead: trade pieces, stay safe (M159)' : d < 0 ? 'behind: keep pieces, make problems (M159)' : 'equal: collect small edges (M159)';
    const threat = info.their ? `their next idea is ${info.their.san}` + (info.stopped ? ', and this move stops it' : '') : 'no big idea of theirs';
    const why = info.reasons[0] || 'the safest useful move';
    if (ending) out.push(`Tactics: ${threat}.`, `Count: ${d > 0 ? '+' : ''}${d}, ${goal}.`, `Passers: mine ${passers(men, me).length}, his ${passers(men, me === 'w' ? 'b' : 'w').length}.`, 'King: bring it to the centre when it is safe.', `Pieces: ${why}`, `Move: ${info.san}.`);
    else out.push(`Guard: ${threat}.`, `Strike: ${info.strike ? 'there is a forcing move to check' : 'nothing forcing wins'}.`, `Read: count ${d > 0 ? '+' : ''}${d}, ${goal}.`, `Aim: ${info.targets.length ? 'his loose things on ' + info.targets.join(', ') : 'no loose target yet, make one'}.`, `Improve: ${why}`, `Move: ${info.san}.`);
    return out;
  }
  const API = { theirPlan, stops, dream, patterns, verdict, routine };
  if (isNode) module.exports = API; else root.Adam5Routine = API;
})(typeof self !== 'undefined' ? self : typeof window !== 'undefined' ? window : global);
