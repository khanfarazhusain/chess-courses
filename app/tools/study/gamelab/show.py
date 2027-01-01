#!/usr/bin/env python3
"""A real game moment for every idea of the two labs (no engine: the games are in the Game Lab with the scores of Stockfish).
show.txt: '## topic', then one condition for each idea in the order of why.txt (y your plan, h against it, p the pawn rule). A condition looks at one move:
squares as seen from the side that has the thing (always White here). The move must keep the score (it loses less than 0.3 pawns).
  python show.py --part k/n --out <file>   then   python show.py --join <files>   -> study/mid|end/index.json, topic.show = {you: [[game, half-move]], he, pawns}"""
import argparse, gzip, json, os, sys
import chess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from explain import APP
from midscan import structure, strategy
from endscan import kinds, themes
F = chess.square_file; HERE = os.path.dirname(os.path.abspath(__file__)); VAL = {'P': 1, 'N': 3, 'B': 3, 'R': 5, 'Q': 9, 'K': 100, '': 0}
meta = json.load(open(f'{APP}/study/data/meta.json')); PK = {}; CH = {}
def lab(i):
    k = i // 50
    if k not in PK: PK.clear(); PK[k] = json.loads(gzip.open(f'{APP}/study/labs/all/{k}.gz').read())
    return PK[k][str(i)]
def sans(i):
    k = i // meta['chunk']
    if k not in CH: CH.clear(); CH[k] = json.load(open(f'{APP}/study/data/moves/{k:02d}.json'))
    return CH[k][i % meta['chunk']][3].split(' ')
def read():
    W = {}
    for l in open(f'{HERE}/show.txt'):
        l = l.rstrip()
        if l.startswith('## '): w = W[l[3:]] = {'y': [], 'h': [], 'p': []}
        elif l: w[l[0]].append(compile(l[2:], l, 'eval'))
    return W
sym = lambda b, s: (lambda p: p.symbol().upper() if p else '')(b.piece_at(s))
def facts(b, m, san, next_to):
    """everything a condition can ask about the move m on the turned board b"""
    c = b.turn; a = b.copy(stack=False); cp = b.is_capture(m); cap = ('P' if b.is_en_passant(m) else sym(b, m.to_square)) if cp else ''; pt = sym(b, m.from_square); a.push(m); ts, fs = m.to_square, m.from_square; rk = lambda s: chess.square_rank(s) if c else 7 - chess.square_rank(s)
    A, A0 = a.attacks(ts), b.attacks(fs); to, fr = chess.square_name(ts), chess.square_name(fs); ek, ok = b.king(not c), b.king(c); up = rk(ts); chk = a.is_check(); quiet = not cap and not chk; ring = chess.SquareSet(chess.BB_KING_ATTACKS[ek]) | chess.SquareSet.from_square(ek); mine = chess.SquareSet(chess.BB_KING_ATTACKS[ok])
    op = b.pieces(chess.PAWN, not c); my = b.pieces(chess.PAWN, c); free = lambda s, d: not any(abs(F(p) - F(s)) <= 1 and ((chess.square_rank(p) - chess.square_rank(s)) * (1 if d else -1) > 0) for p in b.pieces(chess.PAWN, not d))
    mp = [s for s in my if free(s, c)]; hp = [s for s in op if free(s, not c)]; fwd = 8 if c else -8; en = [s for s in A if a.color_at(s) == (not c)]; reta = bool(a.attackers(not c, ts)); cheap = min([VAL[sym(a, s)] for s in a.attackers(not c, ts)] or [999]); lose = reta and (cheap < VAL[pt] - VAL[cap] or (not a.attackers(c, ts) and VAL[pt] > VAL[cap]))
    hit = [s for s in en if sym(a, s) == 'K' or VAL[sym(a, s)] > VAL[pt] or not a.attackers(not c, s)]; sl = 'BRQ'
    K = {'b': b, 'a': a, 'm': m, 'san': san, 'F': F, 'pt': pt, 'to': to, 'fr': fr, 'ts': ts, 'fs': fs, 'cap': cap, 'chk': chk, 'quiet': quiet, 'up': up, 'mate': a.is_checkmate(), 'lose': lose, 'reta': reta, 'hit': hit,
         'P': lambda t, l='': pt in t and (not l or to in l.split()) and not cap, 'mv': lambda *l: pt == 'P' and fr + to in l, 'onf': lambda l: to[0] in l, 'att': lambda t: any(sym(a, s) in t and (s not in A0) for s in en), 'hitsq': lambda s: chess.parse_square(s) in A and chess.parse_square(s) not in A0,
         'trade': lambda t: bool(cap) and cap in t and abs(VAL[cap] - VAL[pt]) <= 0 and next_to == ts, 'gain': len(A) - len(A0), 'zk': len(A & ring) > len(A0 & ring), 'zk0': bool(A & ring), 'zn': chess.square_distance(ts, ek) <= 2, 'matein': False,
         'guardk': len(A & mine) > len(A0 & mine) or chess.square_distance(ts, ok) < chess.square_distance(fs, ok) <= 4, 'openf': not any(F(p) == F(ts) for p in my), 'pp': fs in mp, 'behind': any(F(p) == F(ts) and (rk(p) > up) for p in mp) or any(F(p) == F(ts) and rk(p) > up for p in hp) and False or any(F(p) == F(ts) and 7 - rk(p) < 7 and rk(p) < up for p in hp),
         'blocks': any(p - fwd == ts for p in hp), 'hitp': any(p in A and p not in A0 for p in hp), 'frontp': any(F(p) == F(ts) and rk(p) > up for p in hp), 'touch': pt == 'P' and any(sym(a, s) == 'P' for s in en), 'attn': pt == 'P' and any(sym(a, s) in 'NBRQ' for s in en), 'fork_king': abs(F(ts) - F(ek)) <= 1, 'hitc': bool(A & chess.SquareSet([chess.D4, chess.E4, chess.D5, chess.E5]) - A0),
         'saves': any(b.is_attacked_by(not c, s) and not b.attackers(c, s) and a.attackers(c, s) for s in chess.SquareSet(b.occupied_co[c]) if s != fs and sym(b, s) != 'K'), 'doub': any(s not in A0 and len(a.attackers(c, s)) >= 2 for s in en), 'press': any(s not in A0 and sym(a, s) == 'P' and len(a.attackers(c, s)) >= len(a.attackers(not c, s)) for s in en),
         'solid': any(sym(a, s) == 'P' for s in a.attackers(c, ts)), 'solid2': not any(abs(F(p) - F(ts)) == 1 and (rk(p) > up) for p in op) and bool(a.attackers(c, ts)), 'othercol': all((F(ts) + chess.square_rank(ts)) % 2 != (F(x) + chess.square_rank(x)) % 2 for x in (b.pieces(chess.BISHOP, c) or b.pieces(chess.BISHOP, not c))), 'kn': bool(b.pieces(chess.KNIGHT, c)),
         'bother': bool(b.pieces(chess.BISHOP, c)) and all((F(ts) + chess.square_rank(ts)) % 2 != (F(x) + chess.square_rank(x)) % 2 for x in b.pieces(chess.BISHOP, c)), 'batt': any(sym(a, s) in 'QB' and sym(a, s) != pt and a.color_at(s) == c and F(s) != F(ts) and chess.square_rank(s) != chess.square_rank(ts) for s in A), 'dbl': any(sym(a, s) in 'RQ' and a.color_at(s) == c and F(s) == F(ts) for s in A), 'twor': sum(rk(s) == 6 for s in a.pieces(chess.ROOK, c)) >= 2,
         'samef': any(F(r) == F(ts) for r in b.pieces(chess.ROOK, not c)), 'guard7': any(rk(s) == 1 and s not in A0 for s in A), 'entry': any(rk(s) >= 6 and s not in A0 for s in A), 'castleno': any(rk(s) == 7 and s not in A0 and abs(F(s) - F(ek)) <= 2 for s in A), 'gaink': sum((chess.square_distance(x, ts) - chess.square_distance(x, fs)) for x in (chess.D4, chess.E5)) < 0 or up > rk(fs),
         'far3': chess.square_distance(ts, ek) >= 3, 'opposition': pt == 'K' and (abs(F(ts) - F(ek)) == 2 and chess.square_rank(ts) == chess.square_rank(ek) or F(ts) == F(ek) and abs(chess.square_rank(ts) - chess.square_rank(ek)) == 2), 'insq': any(max(abs(F(p) - F(ts)), abs((0 if c else 7) - chess.square_rank(ts))) <= rk(p) + 1 and rk(p) <= 4 and chess.square_distance(ts, p) < chess.square_distance(fs, p) for p in hp), 'guardp': any(s in A for s in my),
         'cuts': quiet and any((F(ts) - F(ek)) * (F(p) - F(ts)) > 0 and F(fs) != F(ts) or (chess.square_rank(ts) - chess.square_rank(ek)) * (chess.square_rank(p) - chess.square_rank(ts)) > 0 and chess.square_rank(fs) != chess.square_rank(ts) for p in my), 'bcol': bool(b.pieces(chess.BISHOP, c)) and all((F(ts) + chess.square_rank(ts)) % 2 != (F(x) + chess.square_rank(x)) % 2 for x in b.pieces(chess.BISHOP, c)),
         'nocage': any(len([y for y in b.attacks(n) if y in A]) >= 2 for n in b.pieces(chess.KNIGHT, not c)), 'hitsown': len(a.attackers(c, ts)) >= len(a.attackers(not c, ts)), 'pinned': any(a.is_pinned(not c, s) and s not in A0 and sym(a, s) != 'P' for s in en), 'pinned0': cp and any(b.is_pinned(not c, s) for s in b.attackers(not c, ts)) or cp and b.is_pinned(not c, ts), 'hitpin': any(a.is_pinned(not c, s) for s in en),
         'mateq': lambda t: a.is_checkmate() and pt == 'Q' and any(sym(a, s) == t for s in a.attackers(c, ts)), 'disc': False, 'opos': None, 'capout': False, 'behindn': False}
    for s in chess.SquareSet(b.occupied_co[c]):
        if s != fs and sym(b, s) in sl and not K['disc'] and any(a.color_at(x) == (not c) and VAL[sym(a, x)] >= 5 and x not in b.attacks(s) for x in a.attacks(s)): K['disc'] = True
    for s in chess.SquareSet(b.occupied_co[True]):
        if sym(b, s) == 'N' and 4 <= chess.square_rank(s) <= 5 and any(sym(b, x) == 'P' for x in b.attackers(True, s)): K['opos'] = s
    if K['opos'] is not None: K['capout'] = ts == K['opos'] and cp; K['behindn'] = F(ts) == F(K['opos']) and pt == 'R'
    else: K['opos'] = ts
    K['matein'] = K['zk'] and chess.square_distance(ts, ek) <= 3
    return K
def holds(kind, t, b, side, cas):
    if kind == 'mid': return t in structure(b, side) or t in strategy(b, side, cas)
    return t in kinds(b) if t[0] != 't' else 't:' + t[1:] in themes(b, side)
def topic(kind, t, conds):
    """the best moment of a real game for each condition"""
    best = {(s, k): [] for s in 'yhp' for k in range(len(conds[s]))}; listed = [(g, r) for r, l in t['games'].items() for g in l]; exact = t['id'][0] in 'mx' and kind == 'mid' and t['id'] not in ('minor', 'maroczy')
    for (g, q0, *_), role in sorted(listed, key=lambda x: x[0][0]):
        E = lab(g); ev = E['ev']; S = sans(g); hero = E['h'] == 'w'; b = chess.Board(); cas = {True: False, False: False}; gone = 0
        have = hero if exact or role in ('+', '') else not hero                                          # who has the thing
        if kind == 'end': have = hero if role != '=' else not hero
        lo = max(0, q0 - (5 if t['id'][0] == 'x' else 3 if exact else 0)); hi = q0 + (14 if exact else 60)
        for q, s in enumerate(S):
            m = b.parse_san(s); c = b.turn
            if lo <= q < min(hi, len(S)):
                sides = [have] if exact or kind == 'end' or t['id'] not in ('opp', 'open', 'dopen', 'oppb') else [have, not have]
                lost = (ev[q] - ev[q + 1]) * (1 if c else -1)
                if lost < 30 and abs(ev[q]) < (9999 if exact else 600) and (exact or holds(kind, t['id'], b, have, cas)):
                    for side in sides:
                        tb = b if side else b.mirror(); tm = m if side else chess.Move(chess.square_mirror(m.from_square), chess.square_mirror(m.to_square), m.promotion); nx = b.copy(stack=False); nx.push(m); nt = None
                        if q + 1 < len(S): z = nx.parse_san(S[q + 1]).to_square; nt = z if side else chess.square_mirror(z)
                        need = [(s2, k) for (s2, k) in best if s2 == 'p' or (s2 == 'y') == (c == side)]
                        if not need: continue
                        K = facts(tb, tm, s, nt)
                        for s2, k in need:
                            if s2 == 'p' and c != side and t['id'] != 'dopen': continue
                            if eval(conds[s2][k], {'__builtins__': {'any': any, 'all': all, 'len': len, 'abs': abs}}, K):
                                w = 1 if c else -1; e = ev[q + 1] * w; after = ev[min(q + 7, len(ev) - 1)] * w; near = abs(q - q0) if exact else 0
                                best[(s2, k)].append((near * 6 + max(0, lost) * .6 + (25 if e < -80 else 0) + (30 if q + 3 > len(S) and not K['mate'] else 0) + (40 if t['id'][0] == 'x' and not any('#' in y for y in S[q:q + 9]) else 0) - min(80, max(-80, after - ev[q] * w)) * .25 - (8 if c == hero else 0) + (g * 7 % 10) * .5, g, q, side))
            if b.is_castling(m): cas[c] = True
            b.push(m)
    used = set(); out = {'y': [], 'h': [], 'p': []}
    for (s, k), l in best.items():
        l.sort(); x = next((x for x in l if (x[1], x[2]) not in used), None); used.add(x and (x[1], x[2])); out[s].append([x[1], x[2]] if x else None)
    return {'you': out['y'], 'he': out['h'], 'pawns': out['p'][0]}, {f'{s}{k}': len(l) for (s, k), l in best.items()}
def moment(x, n):
    """the position, the next moves, the names, the score before and after: all that the page needs"""
    if not x: return None
    g, q = x; S = sans(g); E = lab(g); b = chess.Board(); [b.push_san(s) for s in S[:q]]; m = S[q:q + n]; G = meta['games'][g]
    return {'g': g, 'q': q, 'f': b.fen(), 'm': ' '.join(m), 'n': ' – '.join(meta['players'][y].split(',')[0] for y in G[2:4]) + (f', {G[5]}' if G[5] else ''), 'e': [E['ev'][q], E['ev'][q + len(m)]]}
def main():
    a = argparse.ArgumentParser(); a.add_argument('--part'); a.add_argument('--only'); a.add_argument('--out'); a.add_argument('--join', nargs='*'); o = a.parse_args(); W = read()
    if o.join:
        R = {}; [R.update(json.load(open(f))) for f in o.join]
        for kind in ('mid', 'end'):
            p = f'{APP}/study/{kind}/index.json'; d = json.load(open(p))
            for t in d['topics']: t['show'] = {k: [moment(x, 9 if t['id'][0] == 'x' else 5) for x in v] if k != 'pawns' else moment(v, 5) for k, v in R[t['id']].items()}
            json.dump(d, open(p, 'w'), separators=(',', ':'), ensure_ascii=False)
        return
    k, n = map(int, (o.part or '0/1').split('/')); L = [(kind, t) for kind in ('mid', 'end') for t in json.load(open(f'{APP}/study/{kind}/index.json'))['topics']]
    L = [x for x in L if not o.only or x[1]['id'] in o.only.split(',')]; R = {}
    for kind, t in L[k::n]:
        c = W[t['id']]; assert len(c['y']) == len(t['you']) and len(c['h']) == len(t['he']) and len(c['p']) == 1, (t['id'], len(c['y']), len(t['you']), len(c['h']), len(t['he']))
        R[t['id']], cnt = topic(kind, t, c); print(t['id'], ' '.join(f'{x}:{y}' for x, y in cnt.items() if y < 3) or 'ok', flush=True)
    json.dump(R, open(o.out, 'w'))
if __name__ == '__main__': main()
