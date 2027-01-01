#!/usr/bin/env python3
"""Middlegame Lab, step 1: reads every library game and its Game Lab (no engine needed) and finds the middlegame topics in it.
  python midscan.py --part k/n --out <file.json>
Output: { games: { id: { "<topic><role>": [half-move where it starts, score] } }, stats: { "<topic><role>": { n, s, moves: { "<piece><square>": [games, played, good, bad, lost] } } } }
role: + the hero has it, - the hero plays against it. Squares in the stats are seen from the side itself (Black's are turned over). Only the sides that are
asked for are counted; a move is good when it loses less than 0.35 pawns, bad when it loses 0.8 or more."""
import argparse, glob, gzip, json, os, sys
import chess
from chess import PAWN, KNIGHT, BISHOP, ROOK, QUEEN, KING
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from explain import APP, KEYS, NUM
F = chess.square_file; S64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'
def pawns(b, c): return {chess.square_name(s if c else chess.square_mirror(s)) for s in b.pieces(PAWN, c)}
def turned(q): return {x[0] + str(9 - int(x[1])) for x in q}
def structure(b, c):
    """what the side c has, seen from its own side"""
    m = pawns(b, c); o = turned(pawns(b, not c)); fm = [x[0] for x in m]; fo = [x[0] for x in o]; A = set(fm); B = set(fo); out = []          # o: the other side's pawns on c's board
    if A >= {'d'} and not A & {'c', 'e'} and m & {'d4', 'd5'} and 'd' not in B: out.append('iqp')
    if {'c4', 'd4'} <= m and not A & {'b', 'e'} and not B & {'c', 'd'}: out.append('hang')
    if {'d4', 'e3'} <= m and 'c' not in A and {'c6', 'd5'} <= o and 'e' not in B: out.append('minor')
    if {'d4', 'e5'} <= m and {'d5', 'e6'} <= o: out.append('french')
    if {'d5', 'e4'} <= m and {'d6', 'e5'} <= o: out.append('kid')
    if {'c4', 'e4'} <= m and 'd' not in A and 'd6' in o and 'c' not in B: out.append('maroczy')
    if {'f4', 'd4', 'e3'} <= m and 'd5' in o: out.append('stone')
    if {'d3', 'e3'} <= m and m & {'a3', 'b3', 'b4', 'a2'} and 'c' not in A and {'c5', 'e5'} <= o and 'd' not in B: out.append('hedge')
    if not A & {'d'} and not B & {'d'} and {'e4'} <= m and 'e5' in o: out.append('dopen')
    if not {'d', 'e'} & A and not {'d', 'e'} & B: out.append('open')
    for x in m:
        f, r = ord(x[0]), int(x[1])
        if r >= 5 and not any(abs(ord(y[0]) - f) <= 1 and int(y[1]) > r for y in o): out.append('passed'); break
    return out
def wing(s): return 'k' if F(s) >= 5 else 'q' if F(s) <= 2 else 'c'
def zone(b, c):                                              # pieces of c (no pawns, no king) that look at the squares around the other king
    z = chess.SquareSet(chess.BB_KING_ATTACKS[b.king(not c)]) | chess.SquareSet.from_square(b.king(not c)); return [s for s in chess.SquareSet(b.occupied_co[c]) if b.piece_type_at(s) not in (PAWN, KING) and b.attacks(s) & z]
def strategy(b, c, cas):
    out = []; k, q = b.king(c), b.king(not c); up = (lambda s: chess.square_rank(s) if c else 7 - chess.square_rank(s)); pc = lambda t, x: len(b.pieces(t, x))
    queens = pc(QUEEN, True) and pc(QUEEN, False)
    if queens and {wing(k), wing(q)} == {'k', 'q'}: out.append('opp')
    if queens and wing(k) == wing(q) != 'c' and sum(up(s) >= 4 and abs(F(s) - F(q)) <= 1 for s in b.pieces(PAWN, c)) >= 1 and up(k) == 0: out.append('storm')
    if queens and F(q) in (3, 4) and up(q) >= 6 and not cas[not c] and wing(k) != 'c': out.append('centre')
    z = zone(b, c)
    if queens and len(z) >= 3 and len(b.piece_map()) >= 20: out.append('pieces')
    if pc(BISHOP, c) >= 2 and pc(BISHOP, not c) < 2 and len({(F(s) + chess.square_rank(s)) % 2 for s in b.pieces(BISHOP, c)}) == 2: out.append('pair')
    for s in b.pieces(KNIGHT, c):
        if 4 <= up(s) <= 5 and 2 <= F(s) <= 5 and not any(abs(F(p) - F(s)) == 1 and up(p) > up(s) for p in b.pieces(PAWN, not c)) and any(b.piece_type_at(x) == PAWN for x in b.attackers(c, s)): out.append('outpost'); break
    R = b.pieces(ROOK, c)
    if any(up(s) == 6 for s in R): out.append('seventh')
    if any(not any(F(p) == F(s) for x in (True, False) for p in b.pieces(PAWN, x)) and not any(F(r) == F(s) for r in b.pieces(ROOK, not c)) for s in R) and len(b.piece_map()) > 18: out.append('file')
    if pc(BISHOP, c) == 1 == pc(BISHOP, not c) and not pc(KNIGHT, c) + pc(KNIGHT, not c) and queens:
        a, d = [next(iter(b.pieces(BISHOP, x))) for x in (c, not c)]
        if (F(a) + chess.square_rank(a)) % 2 != (F(d) + chess.square_rank(d)) % 2: out.append('oppb')
    if pc(KNIGHT, c) == 1 and not pc(BISHOP, c) and pc(BISHOP, not c) == 1 and not pc(KNIGHT, not c):
        d = next(iter(b.pieces(BISHOP, not c))); w = (F(d) + chess.square_rank(d)) % 2
        if sum((F(p) + chess.square_rank(p)) % 2 == w and 2 <= F(p) <= 5 for p in b.pieces(PAWN, not c)) >= 2: out.append('goodn')
    if sum(up(p) >= 4 for p in b.pieces(PAWN, c)) >= 2 and sum(up(p) <= 3 for p in b.pieces(PAWN, not c)) == 0: out.append('space')
    return out
MOVE = {'fork': 'fork', 'pin': 'pin', 'disc': 'disc', 'dcheck': 'disc', 'sac': 'sac', 'sacq': 'sac', 'lift': 'lift', 'outpost': 'outpost', 'break': 'break', 'better': 'worst', 'route': 'worst', 'prevent': 'prevent', 'nocheck': 'prevent', 'battery': 'battery', 'double': 'file'}
MOVE = {NUM[k]: v for k, v in MOVE.items()}
HITS = {NUM[k] for k in ('hit', 'hitx', 'threat', 'threatmate', 'fork', 'pin', 'disc')}
def pattern(b):
    """the name of a mate on the board; c is mated"""
    c = b.turn; k = b.king(c); up = lambda s: chess.square_rank(s) if c else 7 - chess.square_rank(s); ch = list(b.checkers()); t = b.piece_type_at(ch[0]); s = ch[0]; edge = up(k) == 0; side = F(k) in (0, 7)
    T = lambda sq: b.piece_type_at(sq); near = chess.square_distance(s, k) == 1; help = [T(x) for x in b.attackers(not c, s)]; own = sum(b.color_at(x) == c for x in chess.SquareSet(chess.BB_KING_ATTACKS[k])); free = len(chess.SquareSet(chess.BB_KING_ATTACKS[k]))
    N = b.pieces(KNIGHT, not c); B = b.pieces(BISHOP, not c); R = b.pieces(ROOK, not c); P = b.pieces(PAWN, not c)
    if len(ch) > 1: return 'double'
    if t == KNIGHT: return 'smothered' if own == free else 'knight'
    if t == PAWN: return 'pawnm'
    if t == BISHOP: return 'boden' if len(B) > 1 else 'bishopm'
    if near and t == QUEEN:
        if KNIGHT in help: return 'qn'
        if BISHOP in help: return 'qb'
        if PAWN in help: return 'qp'
        if ROOK in help: return 'qr'
        return 'epaulette' if own >= 2 else 'qking'
    if near and t == ROOK: return 'arabian' if KNIGHT in help else 'opera' if BISHOP in help else 'rook7'
    if t in (ROOK, QUEEN) and chess.square_rank(s) == chess.square_rank(k) and edge: return 'backrank' if sum(b.color_at(x) == c and T(x) == PAWN for x in chess.SquareSet(chess.BB_KING_ATTACKS[k])) >= 2 else 'ladder'
    if t in (ROOK, QUEEN) and F(s) == F(k) and side: return 'anastasia' if N else 'hfile'
    return 'openking'
def main():
    a = argparse.ArgumentParser(); a.add_argument('--part', default='0/1'); a.add_argument('--out', required=True); a.add_argument('--max', type=int, default=0); o = a.parse_args(); k, n = map(int, o.part.split('/'))
    L = sorted(glob.glob(f'{APP}/study/data/moves/*.json'), key=lambda f: int(os.path.basename(f).split('.')[0])); G = {}; ST = {}; meta = json.load(open(f'{APP}/study/data/meta.json')); packs = {}
    for fi, f in list(enumerate(L))[k::n]:
        for j, m in enumerate(json.load(open(f))[:o.max or None]):
            i = fi * meta['chunk'] + j; p = f'{APP}/study/labs/all/{i // 50}.gz'
            if p not in packs: packs = {p: json.loads(gzip.open(p).read())}
            E = packs[p].get(str(i)); res = meta['games'][i][4]
            if not E: continue
            sans = m[3].split(' '); ev = E['ev']; h = E['h'] == 'w'; b = chess.Board(); cas = {True: False, False: False}; run = {}; first = {}; seen = {}; last = {}; mate = {}
            for q, s in enumerate(sans):
                c = b.turn; mv = b.parse_san(s)
                if b.is_castling(mv): cas[c] = True
                mid = 18 <= q < 90 and len(b.piece_map()) >= 16 and (b.pieces(QUEEN, True) or b.pieces(QUEEN, False) or len(b.piece_map()) >= 22)
                if mid and q % 2 == (0 if h else 1):                         # the hero is to move: what kind of position is it?
                    for side in (True, False):
                        for t in set(structure(b, side) + strategy(b, side, cas)):
                            key = (t, side); run[key] = run.get(key, 0) + 1
                            if run[key] == 1: first[key] = q
                            last[key] = q
                            if run[key] == 3: seen[key] = first[key]
                if mid and 0 <= q and abs(ev[q]) < 500:                      # how well does this kind of move work?
                    lost = max(0, (ev[q] - ev[q + 1]) * (1 if c else -1)); pt = b.piece_type_at(mv.from_square)
                    if pt != KING:
                        to = mv.to_square if c else chess.square_mirror(mv.to_square); nm = ('' if pt == PAWN else chess.piece_symbol(pt).upper()) + ('x' if b.is_capture(mv) else '') + chess.square_name(to)
                        for (t, side), w in last.items():
                            if w >= q - 2 and (t, side) in seen:
                                z = ST.setdefault(t + ('+' if side == c else '-'), {'n': 0, 's': 0, 'm': {}})['m'].setdefault(nm, [set(), 0, 0, 0, 0]); z[0].add(i); z[1] += 1; z[2] += lost < 35; z[3] += lost >= 80; z[4] += min(lost, 400)
                if mid and c == h:
                    tool = 0 if b.is_capture(mv) or b.gives_check(mv) else 1 if any(x[0] in HITS for x in E['p'][q] or []) else 2        # forcing, attacking, planning
                    for (t, side), w in last.items():
                        if w == q and (t, side) in seen: ST.setdefault(t + ('+' if side == h else '-'), {'n': 0, 's': 0, 'm': {}}).setdefault('tool', [0, 0, 0])[tool] += 1
                    if b.is_capture(mv) and (ev[q] - ev[q + 1]) * (1 if c else -1) < 50 and any(z[0] in (NUM['sac'], NUM['sacq']) for z in E['p'][q] or []):
                        x, y, v = b.piece_type_at(mv.from_square), b.piece_type_at(mv.to_square), mv.to_square if c else chess.square_mirror(mv.to_square); guard = b.is_attacked_by(not c, mv.to_square); near = chess.square_distance(mv.to_square, b.king(not c)) <= 1
                        if x == BISHOP and y == PAWN and v in (chess.H7, chess.G7) and near and guard: mate.setdefault('m:greek', q)
                        elif x in (KNIGHT, BISHOP) and y == PAWN and v in (chess.F7, chess.E6, chess.G7, chess.H6, chess.G6, chess.D5, chess.B5) and guard and (near or v in (chess.E6, chess.H6, chess.G6, chess.D5, chess.B5)): mate.setdefault('m:ksac', q)
                        elif x == ROOK and y in (KNIGHT, BISHOP) and guard: mate.setdefault('m:xsac', q)
                    for x in E['p'][q] or []:
                        if x[0] in MOVE and (ev[q] - ev[q + 1]) * (1 if c else -1) < 30:
                            t = MOVE[x[0]]; big = ev[min(q + 6, len(ev) - 1)] * (1 if h else -1)
                            if t not in ('fork', 'pin', 'disc', 'sac') or big >= 100: mate.setdefault('m:' + t, q)
                    for u, e in zip((E['cl'][q] or '').split(' '), E['ce'][q] or []):
                        if abs(e) < 9000 or (e > 0) != h: continue
                        y = b.copy(stack=False)
                        for d in [u_ for u_ in __import__('re').findall(r'[\w-]{2}[!#$%]?', u)]:
                            y.push(chess.Move(S64.index(d[0]), S64.index(d[1]), {'!': QUEEN, '#': ROOK, '$': BISHOP, '%': KNIGHT}.get(d[2:])))
                        if y.is_checkmate(): mate.setdefault('x:' + pattern(y), q)
                b.push(mv)
                if b.is_checkmate() and c == h: mate['x:' + pattern(b)] = min(q, mate.get('x:' + pattern(b), q))
            if b.move_stack and not b.is_checkmate(): pass
            out = {}
            for (t, side), q in seen.items():
                r = '+' if side == h else '-'; out[t + r] = q; w = 1 if h else -1
                for who in (True, False):
                    z = ST.setdefault(t + ('+' if side == who else '-'), {'n': 0, 's': 0, 'm': {}}); z['n'] += 1; z['s'] += .5 if res == 1 else (res == 0) == who
            for t, q in mate.items(): out[t] = q
            if out:
                w = 1 if h else -1; slips = sum((ev[x] - ev[x + 1]) * w >= 80 for x in range(0 if h else 1, len(ev) - 1, 2)); G[i] = [res, slips, len(sans), max(-999, min(999, ev[-1] * w)), {t: [q, max(-999, min(999, ev[q] * w))] for t, q in out.items()}]
    for z in ST.values():
        for v in z['m'].values(): v[0] = len(v[0])
        z['m'] = {x: v for x, v in z['m'].items() if v[0] >= 2}
    json.dump({'games': G, 'stats': ST}, open(o.out, 'w'), separators=(',', ':'))
if __name__ == '__main__': main()
