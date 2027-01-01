#!/usr/bin/env python3
"""Endgame Lab, step 1: finds the endgames of all library games by type (no engine needed).  python endscan.py --part k/n --out <file.json>
Output: { games: { id: [result, slips of the hero, half-moves, [[topic, half-move, score of the hero there, pawns more of the hero]]] }, stats: { topic: {...} } }
stats: n games; up: { "0" | "1" | "2": [games, won by the side with more pawns, drawn] } (pawns more at the start); win: [games with a winning score of 2.0 or more, won];
what: { "K" | "P" | "R" ...: [moves, good, bad] } (good: loses less than 0.35, bad: 0.8 or more); far: [active king first: games, points of the side whose king is nearer]"""
import argparse, glob, gzip, json, os, sys
import chess
from chess import PAWN, KNIGHT, BISHOP, ROOK, QUEEN, KING
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from explain import APP
F = chess.square_file; R = chess.square_rank
def kinds(b):
    n = lambda t, c: len(b.pieces(t, c)); cnt = {c: {t: n(t, c) for t in (KNIGHT, BISHOP, ROOK, QUEEN)} for c in (True, False)}; tot = {c: sum(cnt[c].values()) for c in cnt}; out = []; a, d = cnt[True], cnt[False]; P = len(b.pieces(PAWN, True)) + len(b.pieces(PAWN, False))
    if not P and max(tot.values()) > 1: pass
    if tot[True] == tot[False] == 0: out.append('pawn')
    elif tot[True] == tot[False] == 1:
        if a[ROOK] and d[ROOK]: out.append('rook')
        elif a[QUEEN] and d[QUEEN]: out.append('queen')
        elif a[KNIGHT] and d[KNIGHT]: out.append('knight')
        elif a[BISHOP] and d[BISHOP]:
            x, y = [next(iter(b.pieces(BISHOP, c))) for c in (True, False)]; out.append('bishop' if (F(x) + R(x)) % 2 == (F(y) + R(y)) % 2 else 'oppbish')
        elif a[BISHOP] + a[KNIGHT] and d[BISHOP] + d[KNIGHT]: out.append('bvn')
        elif a[ROOK] + d[ROOK] == 1 and not a[QUEEN] + d[QUEEN]: out.append('rvm')
        elif a[QUEEN] + d[QUEEN] == 1 and a[ROOK] + d[ROOK] == 1: out.append('qvr')
    elif tot[True] == tot[False] == 2 and not a[QUEEN] + d[QUEEN]:
        if a[ROOK] == d[ROOK] == 2: out.append('rooks2')
        elif a[ROOK] == d[ROOK] == 1:
            if a[BISHOP] and d[BISHOP]: x, y = [next(iter(b.pieces(BISHOP, c))) for c in (True, False)]; out.append('rbsame' if (F(x) + R(x)) % 2 == (F(y) + R(y)) % 2 else 'rbopp')
            elif a[KNIGHT] and d[KNIGHT]: out.append('rn')
            else: out.append('rbn')
        elif not a[ROOK] + d[ROOK]: out.append('minor2')
    elif {tot[True], tot[False]} == {0, 1}:
        c = tot[True] == 1; t = next(k for k, v in cnt[c].items() if v)
        out.append({ROOK: 'rvp', QUEEN: 'qvp', BISHOP: 'mvp', KNIGHT: 'mvp'}[t])
    return out
def passed(b, c):
    return [s for s in b.pieces(PAWN, c) if not any(abs(F(p) - F(s)) <= 1 and (R(p) > R(s) if c else R(p) < R(s)) for p in b.pieces(PAWN, not c))]
def themes(b, c):
    """ideas for the side c in any endgame"""
    out = []; up = lambda s: R(s) if c else 7 - R(s); P = passed(b, c); O = b.pieces(PAWN, not c); pcs = [s for s in chess.SquareSet(b.occupied_co[c]) if b.piece_type_at(s) not in (PAWN, KING)]
    allp = list(b.pieces(PAWN, c)) + list(O)
    if P and len(allp) > 2 and any(all(abs(F(s) - F(p)) >= 3 for p in allp if p != s) for s in P): out.append('t:outside')
    if any(abs(F(x) - F(y)) == 1 and abs(R(x) - R(y)) <= 1 for x in P for y in P): out.append('t:connected')
    if any(any(abs(F(x) - F(y)) == 1 and up(y) == up(x) - 1 for y in b.pieces(PAWN, c)) for x in P): out.append('t:protected')
    for r in b.pieces(ROOK, c):
        if any(F(p) == F(r) and up(r) < up(p) for p in P): out.append('t:behind'); break
    if any(up(r) == 6 for r in b.pieces(ROOK, c)) and O: out.append('t:seventh')
    k = b.king(c)
    if up(k) >= 4 and len(pcs) <= 2: out.append('t:king')
    q = b.king(not c)
    for r in b.pieces(ROOK, c):
        if P and ((R(r) - R(q)) * (R(P[0]) - R(r)) > 0 and abs(R(r) - R(q)) <= 3 or (F(r) - F(q)) * (F(P[0]) - F(r)) > 0): out.append('t:cut'); break
    if len(pcs) >= 1 and sum(1 for s in O if not any(abs(F(y) - F(s)) == 1 and (R(y) > R(s) if c else R(y) < R(s)) or abs(F(y) - F(s)) == 1 and R(y) == R(s) for y in O)) >= 2: out.append('t:two')
    return out
def main():
    a = argparse.ArgumentParser(); a.add_argument('--part', default='0/1'); a.add_argument('--out', required=True); o = a.parse_args(); k, n = map(int, o.part.split('/'))
    L = sorted(glob.glob(f'{APP}/study/data/moves/*.json')); G = {}; ST = {}; meta = json.load(open(f'{APP}/study/data/meta.json')); pk = {}
    for fi, f in list(enumerate(L))[k::n]:
        for j, m in enumerate(json.load(open(f))):
            i = fi * meta['chunk'] + j; p = f'{APP}/study/labs/all/{i // 50}.gz'
            if p not in pk: pk = {p: json.loads(gzip.open(p).read())}
            E = pk[p].get(str(i)); res = meta['games'][i][4]
            if not E: continue
            sans = m[3].split(' '); ev = E['ev']; h = E['h'] == 'w'; w = 1 if h else -1; b = chess.Board(); run = {}; first = {}; seen = {}; n2 = 0
            for q, s in enumerate(sans):
                few = chess.popcount(b.occupied & ~b.pawns & ~b.kings) <= 4
                mv = b.parse_san(s)
                if few:
                    for t in kinds(b) + [x for x in themes(b, h)]:
                        run[t] = run.get(t, 0) + 1
                        if run[t] == 1: first[t] = (q, ev[q] * w, len(b.pieces(PAWN, h)) - len(b.pieces(PAWN, not h)))
                        if run[t] == (10 if t[1] != ':' else 6): seen[t] = first[t]
                        if t in seen and t[1] != ':' and abs(ev[q]) < 600:
                            lost = max(0, (ev[q] - ev[q + 1]) * (1 if b.turn else -1)); z = ST.setdefault(t, {'n': 0, 'up': {}, 'win': [0, 0], 'what': {}})['what'].setdefault(chess.piece_symbol(b.piece_type_at(mv.from_square)).upper(), [0, 0, 0]); z[0] += 1; z[1] += lost < 35; z[2] += lost >= 80
                b.push(mv)
            if not seen: continue
            for t, (q, e, d) in seen.items():
                if t[1] == ':': continue
                z = ST.setdefault(t, {'n': 0, 'up': {}, 'win': [0, 0], 'what': {}}); z['n'] += 1; u = z['up'].setdefault(str(min(3, abs(d))), [0, 0, 0]); u[0] += 1; more = h if d >= 0 else not h
                u[1] += d != 0 and (res == 0) == more and res != 1; u[2] += res == 1; e0 = ev[q]
                if abs(e0) >= 200: z['win'][0] += 1; z['win'][1] += res == (0 if e0 > 0 else 2)
            q0 = min(v[0] for v in seen.values()); slips = sum((ev[x] - ev[x + 1]) * w >= 80 and abs(ev[x]) < 900 for x in range(q0, len(ev) - 1) if (x % 2 == 0) == h)
            G[i] = [res, slips, len(sans), max(-999, min(999, ev[-1] * w)), [[t, q, max(-999, min(999, e)), d] for t, (q, e, d) in seen.items()]]
    json.dump({'games': G, 'stats': ST}, open(o.out, 'w'), separators=(',', ':'))
if __name__ == '__main__': main()
