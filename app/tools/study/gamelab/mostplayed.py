#!/usr/bin/env python3
"""How often is each opening, system and gambit of the course played in the library games? python mostplayed.py > list.md  (needs python-chess)
Openings: each game counts once, by the opening name of the library; games without a clear name by the last position of a course line they reach. Gambits: the position of the gambit is reached, in any move order.
Systems: the set-up of pieces and pawns (rules in SYS). A game can count as an opening, a system and a gambit."""
import json, re, glob, collections, os, multiprocessing as mp, chess
A = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
OD = dict(zip([f'O{i:02d}' for i in range(1, 48)], [5,6,5,5,4,4,3,6,5,3,3,4,2,2,2,2,4,2,2,2,3,4,8,6,4,5,6,6,6,6,6,2,6,4,1,1,1,1,1,1,1,1,2,4,4,4,2]))
GD = dict(zip([f'G{i:02d}' for i in range(1, 29)], [3,7,5,7,7,5,3,5,5,5,5,3,3,3,3,2,6,4,4,16,4,4,2,4,8,6,6,7]))
NAME = [("Sicilian Defense", 'O13'), ('Ruy Lopez', 'O04'), ('English Opening', 'O35'), ("Queen's Gambit", 'O21'), ('Nimzo-Indian', 'O27'), ('Caro-Kann', 'O15'), ('French Defense', 'O14'), ('Semi-Slav', 'O23'), ('Slav Defense', 'O22'), ('Italian', 'O01'), ("King's Indian Defense", 'O28'), ('Grünfeld', 'O30'), ('Neo-Grünfeld', 'O30'), ("Queen's Indian Defense", 'O29'), ('Petrov', 'O05'), ('Catalan', 'O26'), ('Scotch', 'O03'), ('Réti', 'O36'), ('Pirc', 'O17'), ('Bogo', 'O33'), ('Nimzo-Larsen', 'O38'), ('Benoni', 'O31'), ('Four Knights', 'O08'), ("Bishop's Opening", 'O10'), ('Modern Defense', 'O18'), ('Alekhine', 'O19'), ('Scandinavian', 'O16'), ('Dutch', 'O32'), ('Vienna', 'O07'), ('English Defense', 'O44'), ('Tarrasch Defense', 'O24'), ('Old Indian', 'O34'), ('Philidor', 'O06'), ('Nimzowitsch Defense', 'O20'), ('Bird', 'O37'), ('Ponziani', 'O09'), ('Center Game', 'O11'), ('Van Geet', 'O41'), ('Polish Opening', 'O39'), ('Owen', 'O43'), ('Grob', 'O40'), ('St. George', 'O47')]
SUB = [(r'Two Knights Defense', 'Italian', 'O02'), (r'^Tarrasch Defense|Tarrasch Defense$', "Queen's Gambit Declined", 'O24'), ('Chigorin Defense', "Queen's Gambit Declined", 'O25'), ('Baltic Defense', "Queen's Gambit Declined", 'O46'), ("Black Knights' Tango", 'Indian', 'O45'), ('', 'Mexican Defense', 'O45')]
GX = {'G11': ['e4 e5 Nf3 Nc6 Nc3 Nf6 Nxe5'], 'G04': ['e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4']}

def key(b): return b.board_fen() + b.turn * 'w'
def line(t): return re.findall(r'(?:O-O-O|O-O|[KQRBN]?[a-h]?[1-8]?x?[a-h][1-8](?:=[QRBN])?)[+#]?', re.sub(r'\d+\.+', ' ', t))
def lines():
    P = collections.defaultdict(list); T = {}
    for p in json.load(open(f'{A}/course/index.json'))['parts'][1:4]:
        for l in p['lessons']:
            i = l['id']; r = i[:3]; d = OD.get(r) or GD.get(r)
            if 'V' not in i: T[i] = l['title'].split(' (')[0]
            if not d: continue
            X = [it['x'] for s in json.load(open(f'{A}/course/{i}.json'))['secs'] for it in s['items'] if it.get('x')]; L = [line(m) for x in X for m in re.findall(r'(1\.\s?[a-hNBRQK][^\n]*)', x)][:1 if r[0] == 'G' else 4] + [g.split() for g in GX.get(r, [])]
            base = None
            for M in L:
                b = chess.Board()
                for n, m in enumerate(M[:16], 1):
                    try: b.push_san(m)
                    except Exception: break
                    if r[0] == 'G' and n == (len(M) if M in [g.split() for g in GX.get(r, [])] else d): P[key(b)].append((r, d))
                    if r[0] == 'O' and (n == d or n > d and not 'O37' <= r <= 'O42'): P[key(b)].append((r, d))
    return P, T
P, T = lines()
sq = chess.parse_square
def has(b, c, t, *q): return all(b.piece_at(sq(x)) == chess.Piece(t, c) for x in q)
W, B, PN, N, BI = True, False, chess.PAWN, chess.KNIGHT, chess.BISHOP
def system(S, b, n):
    c4 = has(b, W, PN, 'c4'); d4 = has(b, W, PN, 'd4'); g6 = has(b, B, PN, 'g6'); d5 = has(b, B, PN, 'd5')
    if n <= 12 and d4 and not c4:
        if has(b, W, BI, 'f4') and not has(b, W, PN, 'e4'):
            if has(b, W, N, 'c3'): S.add('S08' if g6 and d5 and has(b, W, N, 'f3') else 'S09' if d5 and not g6 and n <= 8 else '')
            elif has(b, W, PN, 'e3'): S.add('S01')
        if has(b, W, BI, 'g5') and has(b, W, N, 'f3') and not has(b, W, N, 'c3') and not has(b, W, PN, 'e4'): S.add('S10')
    if n == 3 and d4 and has(b, W, BI, 'g5') and has(b, B, N, 'f6'): S.add('S11')
    if n <= 16 and d4 and not c4 and has(b, W, PN, 'e3', 'f2') and has(b, W, BI, 'd3') and has(b, W, N, 'f3') and d5 and (has(b, W, PN, 'c3') and has(b, W, BI, 'c1') or has(b, W, PN, 'b3')): S.add('S02')
    if n <= 20 and has(b, W, PN, 'e4', 'd3', 'g3', 'c2') and has(b, W, BI, 'g2') and has(b, W, N, 'f3', 'd2'): S.add('S03')
    if n <= 20 and not c4 and has(b, W, PN, 'd4', 'e3', 'f4') and has(b, W, BI, 'd3'): S.add('S04')
    if n <= 20 and has(b, B, PN, 'd5', 'e6', 'f5') and d4 and c4: S.add('S05')
    if n <= 30 and has(b, B, PN, 'a6', 'b6', 'd6', 'e6') and not b.pieces(PN, B) & chess.BB_FILE_C and c4 and not b.pieces(PN, W) & chess.BB_FILE_D: S.add('S06')
    if n <= 30 and has(b, B, PN, 'b6', 'd6', 'e6', 'g6') and has(b, B, BI, 'b7', 'g7') and (has(b, B, N, 'd7', 'e7') or has(b, B, PN, 'a6') and has(b, B, N, 'd7')): S.add('S07')
    if n <= 8 and c4 and not d4 and has(b, W, N, 'c3') and has(b, B, BI, 'b4') and has(b, B, N, 'f6') and has(b, B, PN, 'e6'): S.add('S12')
def one(a):
    f, lab = a; out = []
    for g, (o, v) in zip(json.load(open(f)), lab):
        b = chess.Board(); last = None; G = set(); S = set()
        for n, m in enumerate(g[3].split()[:30], 1):
            b.push_san(m); system(S, b, n)
            for r, d in P.get(key(b), []):
                if r[0] == 'G': G.add(r)
                elif last is None or n > last[0] or d > last[1]: last = (n, d, r)
        r = next((z for x, y, z in SUB if o.startswith(y) and re.search(x, v)), None) or next((z for x, z in NAME if o.startswith(x)), None) or (last and last[2])
        if o.startswith("King's Gambit"): r = None
        out.append((r, G, S - {''}, o if not r else ''))
    return out
if __name__ == '__main__':
    M = json.load(open(f'{A}/study/data/meta.json')); L = [(M['openings'][g[0]], M['variations'][g[1]]) for g in M['games']]; F = sorted(glob.glob(f'{A}/study/data/moves/*.json')); k = M['chunk']
    with mp.Pool() as p: R = [x for y in p.map(one, [(f, L[i * k:(i + 1) * k]) for i, f in enumerate(F)]) for x in y]
    n = len(R); C = {'O': collections.Counter(x[0] for x in R), 'S': collections.Counter(s for x in R for s in x[2]), 'G': collections.Counter(s for x in R for s in x[1])}; print(f'# Most played in the {n:,} library games\n')
    for c, t in (('O', 'Openings'), ('S', 'Opening systems'), ('G', 'Gambits')):
        print(f'## {t}\n\n| # | Name | Games | Share |\n|---|---|---|---|'); I = sorted((i for i in T if i[0] == c), key=lambda i: -C[c][i])
        for j, i in enumerate(I, 1): print(f'| {j} | {T[i]} | {C[c][i]:,} | {100 * C[c][i] / n:.1f}% |')
        print()
    print('Games that fit no opening of the course:', C['O'][None], collections.Counter(x[3] for x in R if not x[0]).most_common(12))
