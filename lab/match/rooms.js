/* The three rooms, from the documents FARAZ gave, as points a student can add up on the board.
 * The calculation has already passed the move as safe; these points choose which piece moves.
 * roomScore(Chess, fen, uci, gameMoves) -> number */
(function (root) {
  const V = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
  const file = s => s.charCodeAt(0) - 97, rank = (s, c) => c === 'w' ? +s[1] - 1 : 8 - +s[1];
  const toCentre = s => Math.max(Math.abs(file(s) - 3.5), Math.abs(+s[1] - 4.5));
  const kd = (a, b) => Math.max(Math.abs(file(a) - file(b)), Math.abs(+a[1] - +b[1]));
  const list = c => { const out = []; c.board().forEach((r, i) => r.forEach((p, f) => { if (p) out.push({ t: p.type, c: p.color, s: 'abcdefgh'[f] + (8 - i) }); })); return out; };
  const passed = (all, s, c) => !all.some(p => p.t === 'p' && p.c !== c && Math.abs(file(p.s) - file(s)) <= 1 && rank(p.s, c) > rank(s, c));
  root.roomScore = function (Chess, fen, uci, gameMoves) {
    const c = new Chess(fen), me = c.turn(), them = me === 'w' ? 'b' : 'w', before = list(c);
    const from = uci.slice(0, 2), to = uci.slice(2, 4), m = c.move({ from, to, promotion: uci[4] });
    if (!m) return -1e9;
    const after = list(c), t = m.piece, home = me === 'w' ? '1' : '8';
    const king = (all, col) => all.find(p => p.t === 'k' && p.c === col).s;
    const material = col => before.reduce((a, p) => a + (p.c === col ? V[p.t] : 0), 0);
    const lead = material(me) - material(them);
    const atHome = before.filter(p => p.c === me && (p.t === 'n' || p.t === 'b') && p.s[1] === home);
    const queens = before.some(p => p.t === 'q');
    const pieces = col => before.reduce((a, p) => a + (p.c === col && p.t !== 'p' ? V[p.t] : 0), 0);
    const room = !queens && pieces(them) <= 13 || pieces(them) <= 10 ? 3 : atHome.length >= 2 || before.filter(p => p.t !== 'p').length >= 14 && atHome.length ? 1 : 2;
    let v = 0;
    if (c.in_checkmate()) return 1e6;
    if (c.in_stalemate() || c.insufficient_material()) v -= lead > 0 ? 500 : 0;
    if (m.captured) v += 10 * V[m.captured] + (lead > 0 && m.captured !== 'p' ? 25 : 0);   // every room: take; ahead: trade pieces
    if (m.promotion) v += m.promotion === 'q' ? 200 : 0;
    const last = gameMoves[gameMoves.length - 2], again = last && last.slice(2, 4) === from;
    if (lead > 0 && gameMoves.length >= 4 && gameMoves[gameMoves.length - 4] === to + from) v -= 80;   // no going round in circles
    if (room === 1) {                                  // develop, control the centre, king safe
      if (m.flags.includes('k') || m.flags.includes('q')) v += 100;
      if ((t === 'n' || t === 'b') && from[1] === home) v += t === 'n' ? 65 : 60;
      if (t === 'p' && 'de'.includes(to[0]) && rank(to, me) === 3) v += 70;
      if (t === 'p' && 'cde'.includes(to[0])) v += 20;
      if (t === 'p' && 'abfgh'.includes(from[0]) && !m.captured) v -= 40;
      if (t === 'q' && !m.captured) v -= 45;
      if (t === 'k' && !m.flags.match(/[kq]/)) v -= 70;
      if (t === 'r' && !m.captured) v -= 15;
      if (again && !m.captured) v -= 35;
      if (t !== 'p' && t !== 'k') v += (toCentre(from) - toCentre(to)) * 8;
    } else if (room === 2) {                           // improve pieces, attack weaknesses and the king, stop their plan
      const theirK = king(before, them);
      if (t === 'n' || t === 'b' || t === 'q') v += (toCentre(from) - toCentre(to)) * 6 + (kd(from, theirK) - kd(to, theirK)) * 4;
      if ((t === 'n' || t === 'b') && from[1] === home) v += 40;
      if (t === 'r' || t === 'q') { const own = after.some(p => p.t === 'p' && p.c === me && p.s[0] === to[0]), his = after.some(p => p.t === 'p' && p.c === them && p.s[0] === to[0]); v += !own ? (his ? 15 : 25) : 0; if (from[1] === home && to[1] !== home) v += 8; }
      if (t !== 'p' && rank(to, me) >= 4) v += 10;                       // into their half
      if (t === 'k') v -= m.flags.match(/[kq]/) ? -40 : 30;
      if (t === 'p') { const k = king(after, me); if (Math.abs(file(from) - file(k)) <= 1 && rank(k, me) === 0) v -= 25; if ('cde'.includes(to[0])) v += 8; }
    } else {                                           // endgame: king forward, passed pawn, rook behind, keep their king off
      const theirK = king(before, them);
      if (t === 'k') v += 30 + (toCentre(from) - toCentre(to)) * 12;
      if (t === 'p') v += passed(after, to, me) ? 40 + 12 * rank(to, me) : 10;
      if (t === 'r') { const pp = after.find(p => p.t === 'p' && p.c === me && p.s[0] === to[0] && passed(after, p.s, me)); if (pp && rank(to, me) < rank(pp.s, me)) v += 35; v += kd(to, theirK) > 1 ? 5 : 0; }
      if (lead >= 3) v += (kd(from, theirK) - kd(to, theirK)) * (t === 'k' ? 12 : 4) + (c.in_check() ? 5 : 0);
    }
    return v;
  };
})(typeof self !== 'undefined' ? self : this);
