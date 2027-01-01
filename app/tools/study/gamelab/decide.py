#!/usr/bin/env python3
"""When is what decided? Counted over all library games, for the first pages of the Middlegame and the Endgame Lab (no engine needed, the labs hold Stockfish's lines).
  python decide.py --part k/n --out <file>      python decide.py --join <files>   -> study/decide.json
Only moves of the player of each lab, and only while the game is open (score between -3 and +3, in the endgame -6 and +6).
sit: { "<m|e>:<situation>": { n, best: {kind: times Stockfish's first move is of this kind}, gm: {kind: [played, right, mistake]} } }   right: loses less than 0.35, mistake: 0.8 or more
attack: { "<attackers minus guards>": [games, points of this side, mates or wins of it] }, first time in a game, with an equal score (1.0 or less) and nothing hanging.
keep: { "<m|e>:<what>": [own moves, how often the answer was another one than at the last own move] }"""
import argparse, glob, gzip, json, os, sys
import chess
from chess import PAWN, KNIGHT, BISHOP, ROOK, QUEEN, KING
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from midscan import APP, S64, F
VAL = {PAWN: 1, KNIGHT: 3, BISHOP: 3, ROOK: 5, QUEEN: 9, KING: 100}; R = chess.square_rank
def take(b, sq, c):
    """what the side c wins by capturing on sq, the cheapest piece first (a plain count, pins are not seen)"""
    occ = b.occupied; gain = [VAL[b.piece_type_at(sq)]]; side = c; on = None; first = True
    while True:
        a = [s for s in chess.SquareSet(b.attackers_mask(side, sq, occ) & occ)]
        if not a: break
        s = min(a, key=lambda x: VAL[b.piece_type_at(x)]); v = VAL[b.piece_type_at(s)]
        if v == 100 and b.attackers_mask(not side, sq, occ ^ chess.BB_SQUARES[s]) & occ & ~chess.BB_SQUARES[s]: break
        if not first: gain.append(on - gain[-1])
        first = False; on = v; occ ^= chess.BB_SQUARES[s]; side = not side
    if first: return 0
    for i in range(len(gain) - 2, -1, -1): gain[i] = min(gain[i], -gain[i + 1])
    return gain[0]
def best_take(b, c): return max([take(b, s, c) for s in chess.SquareSet(b.occupied_co[not c]) if b.piece_type_at(s) != KING and b.is_attacked_by(c, s)], default=0)
def ring(b, c): k = b.king(c); return chess.SquareSet(chess.BB_KING_ATTACKS[k] | chess.BB_SQUARES[k])
def big(b, c): return [s for s in chess.SquareSet(b.occupied_co[c]) if b.piece_type_at(s) not in (PAWN, KING)]
def attack(b, c): z = ring(b, not c); k = b.king(not c); return sum(bool(b.attacks(s) & z) for s in big(b, c)), sum(chess.square_distance(s, k) <= 2 for s in big(b, not c))
def weak(b, c):                                             # pawns of the other side that no pawn of theirs can guard any more
    P = b.pieces(PAWN, not c); up = (lambda s: R(s)) if c else (lambda s: 7 - R(s)); return [s for s in P if not any(abs(F(p) - F(s)) == 1 and up(p) >= up(s) for p in P)]
def passed(b, c): up = (lambda s: R(s)) if c else (lambda s: 7 - R(s)); return [s for s in b.pieces(PAWN, c) if not any(abs(F(p) - F(s)) <= 1 and up(p) > up(s) for p in b.pieces(PAWN, not c))]
def kind(b, m, end):
    c = b.turn; t = b.piece_type_at(m.from_square); up = (lambda s: R(s)) if c else (lambda s: 7 - R(s))
    if b.is_capture(m):
        v = b.piece_type_at(m.to_square); return 'trade' if v and v != PAWN and abs(VAL[v] - VAL[t]) <= 0 else 'capture'
    if b.gives_check(m): return 'check'
    if t == PAWN: return 'push' if m.from_square in passed(b, c) else 'pawn'
    if t == KING: return 'castle' if b.is_castling(m) else 'king'
    before = b.attacks(m.from_square); z = ring(b, not c); look = bool(before & z); W = weak(b, c); b.push(m); now = b.attacks(m.to_square)
    hit = any(b.color_at(s) != c and s not in before and (VAL[b.piece_type_at(s)] > VAL[t] or not b.is_attacked_by(not c, s) or s in W) for s in now if b.piece_type_at(s) not in (None, KING)); near = bool(now & z); b.pop()
    return 'hit' if hit else 'toking' if near and not look and not end else 'piece'
def situations(b, c, end, danger):
    out = ['all']; my, his = passed(b, c), passed(b, not c); up = (lambda s: R(s)) if c else (lambda s: 7 - R(s)); gain = best_take(b, c)
    first = 'danger' if danger else 'win' if gain >= 1 else None
    if not end:
        if not first:
            a, g = attack(b, c); q = b.pieces(QUEEN, c)
            first = 'attack2' if q and a >= 2 and a >= g + 2 else 'attack1' if q and a >= 2 and a > g else 'weak' if weak(b, c) else 'calm'
            cen = [x for x in (3, 4) if not any(F(p) == x for p in b.pieces(PAWN, True) | b.pieces(PAWN, False))]; out.append('open' if cen else 'shut')
        return out + [first]
    n = len(big(b, True)) + len(big(b, False)); out.append(f'pieces{min(n, 6)}'); d = len(b.pieces(PAWN, c)) - len(b.pieces(PAWN, not c)); out.append('ahead' if d > 0 else 'behind' if d < 0 else 'level')
    k = up(b.king(c)); far = any(7 - up(s) <= 3 for s in my); hisfar = any(up(s) <= 3 for s in his)
    if not first: first = 'hisrun' if hisfar else 'myrun' if far else 'kingback' if k <= 1 and n <= 4 else 'weak' if weak(b, c) else 'calm'
    return out + [first]
def signs(b, c, mid):
    """everything a player can decide, as the side c sees it: how long does each answer stay the same?"""
    w = lambda s: 'k' if F(s) >= 5 else 'q' if F(s) <= 2 else 'c'; P = lambda x: [s for s in b.pieces(PAWN, x)]; cen = tuple(sorted((s, x) for x in (True, False) for s in P(x) if F(s) in (3, 4)))
    files = tuple((any(F(s) == f for s in P(True)), any(F(s) == f for s in P(False))) for f in range(8)); a, g = attack(b, c)
    z = {'kings': (w(b.king(True)), w(b.king(False))), 'queens': (len(b.pieces(QUEEN, True)), len(b.pieces(QUEEN, False))), 'centre': cen, 'files': files, 'weak': tuple(sorted(weak(b, c))), 'target': best_take(b, c) >= 1}
    if mid: z['attack'] = a >= 2 and a > g
    else: z['passed'] = (tuple(F(s) for s in passed(b, True)), tuple(F(s) for s in passed(b, False))); z['type'] = tuple(len(b.pieces(t, x)) for t in (KNIGHT, BISHOP, ROOK, QUEEN) for x in (True, False))
    return z
def main():
    a = argparse.ArgumentParser(); a.add_argument('--part', default='0/1'); a.add_argument('--out'); a.add_argument('--max', type=int); a.add_argument('--join', nargs='*'); o = a.parse_args()
    if o.join: return join(o.join)
    k, n = map(int, o.part.split('/')); meta = json.load(open(f'{APP}/study/data/meta.json')); SIT = {}; AT = {}; KEEP = {}; games = 0; pk = {}; clock = {}
    for fi, f in list(enumerate(sorted(glob.glob(f'{APP}/study/data/moves/*.json')))):
        for j, m in list(enumerate(json.load(open(f))[:o.max]))[k::n]:
            i = fi * meta['chunk'] + j; p = f'{APP}/study/labs/all/{i // 50}.gz'
            if p not in pk: pk = {p: json.loads(gzip.open(p).read())}
            E = pk[p].get(str(i))
            if not E: continue
            games += 1; res = meta['games'][i][4]; ev = E['ev']; h = E['h'] == 'w'; w = 1 if h else -1; b = chess.Board(); seen = set(); old = None
            for q, s in enumerate(m[3].split(' ')):
                mv = b.parse_san(s); c = b.turn
                if c == h and q >= 18:                                        # does the answer of his last turn still hold?
                    mid = len(big(b, True)) + len(big(b, False)) > 6; now = (mid, signs(b, c, mid))
                    if old and old[0] == mid:
                        for x, v in now[1].items(): z = KEEP.setdefault(('m:' if mid else 'e:') + x, [0, 0]); z[0] += 1; z[1] += v != old[1][x]
                    old = now
                if c == h and q >= 18 and q < len(ev) - 1:
                    end = len(big(b, True)) + len(big(b, False)) <= 6; lim = 600 if end else 300
                    if abs(ev[q]) <= lim:
                        b.push(chess.Move.null()) if not b.is_check() else None; danger = bool(b.move_stack and not b.move_stack[-1]) and best_take(b, not c) >= 2
                        if b.move_stack and not b.move_stack[-1]: b.pop()
                        else: danger = True                                                # he is in check
                        S = situations(b, c, end, danger); gm = kind(b, mv, end); lost = max(0, (ev[q] - ev[q + 1]) * w); u = (E['cl'][q] or '').split(' ')[0][:2]; bk = None
                        if len(u) == 2:
                            bm = next((x for x in b.legal_moves if x.from_square == S64.index(u[0]) and x.to_square == S64.index(u[1])), None); bk = kind(b, bm, end) if bm else None
                        for t in S:
                            z = SIT.setdefault(('e:' if end else 'm:') + t, {'n': 0, 'best': {}, 'gm': {}}); z['n'] += 1
                            if bk: z['best'][bk] = z['best'].get(bk, 0) + 1
                            y = z['gm'].setdefault(gm, [0, 0, 0]); y[0] += 1; y[1] += lost < 35; y[2] += lost >= 80
                if 18 <= q < len(ev) and abs(ev[q]) <= 100 and len(big(b, True)) + len(big(b, False)) > 6 and b.pieces(QUEEN, c) and not b.is_check():
                    a_, g = attack(b, c); d = max(-3, min(3, a_ - g)) if a_ >= 2 else 'few'
                    if (c, d) not in seen and best_take(b, c) < 1:
                        seen.add((c, d)); z = AT.setdefault(str(d), [0, 0, 0, 0]); z[0] += 1; z[1] += .5 if res == 1 else (res == 0) == c; z[2] += res != 1 and (res == 0) == c; z[3] += ev[q] * (1 if c else -1)
                b.push(mv)
    json.dump({'games': games, 'sit': SIT, 'attack': AT, 'keep': KEEP}, open(o.out, 'w'), separators=(',', ':'))
def join(files):
    S, A, K, n = {}, {}, {}, 0
    for f in files:
        d = json.load(open(f)); n += d['games']
        for t, v in d['attack'].items(): A[t] = [x + y for x, y in zip(A.get(t, [0] * 4), v)]
        for t, v in d['keep'].items(): K[t] = [x + y for x, y in zip(K.get(t, [0, 0]), v)]
        for t, v in d['sit'].items():
            z = S.setdefault(t, {'n': 0, 'best': {}, 'gm': {}}); z['n'] += v['n']
            for x, y in v['best'].items(): z['best'][x] = z['best'].get(x, 0) + y
            for x, y in v['gm'].items(): z['gm'][x] = [p + q for p, q in zip(z['gm'].get(x, [0] * 3), y)]
    json.dump({'games': n, 'sit': S, 'attack': A, 'keep': K}, open(f'{APP}/study/decide.json', 'w'), separators=(',', ':')); print(n, 'games')
    for t, z in sorted(S.items()):
        B = sum(z['best'].values()); N = z['n']; print(t, N, 'right', round(100 * sum(y[1] for y in z['gm'].values()) / N), '| best', {x: round(100 * y / B) for x, y in sorted(z['best'].items(), key=lambda x: -x[1])}, '| gm', {x: (round(100 * y[0] / N), round(100 * y[1] / y[0])) for x, y in sorted(z['gm'].items(), key=lambda x: -x[1][0])})
    for t, v in sorted(A.items()): print('attack', t, v[0], 'points', round(100 * v[1] / v[0], 1), 'won', round(100 * v[2] / v[0], 1), 'score', round(v[3] / v[0]))
    for t, v in sorted(K.items()): print('keep', t, v, 'changes on', round(100 * v[1] / v[0], 1), 'of 100 moves, so it holds about', round(v[0] / max(1, v[1]), 1), 'moves')
if __name__ == '__main__': main()
