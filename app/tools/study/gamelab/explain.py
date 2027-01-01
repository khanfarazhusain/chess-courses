#!/usr/bin/env python3
"""Game Lab, step 2: turns the Stockfish lines (engine.py) into an explanation of every move. No text is written here, only the numbers of sentences in
phrases.py with their arguments, so the app can show it and the wording can change without new engine work.
  python explain.py raw-*.json.gz --out <dir> [--games 18215] [--show]"""
import argparse, glob, gzip, json, math, os, re, sys
import chess
from chess import WHITE, BLACK, PAWN, KNIGHT, BISHOP, ROOK, QUEEN, KING
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from phrases import P, RULES, MORE
from openings import plan
APP = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..')
KEYS = list(P) + ['R:' + k for k in RULES] + list(MORE); P.update(MORE); NUM = {k: i for i, k in enumerate(KEYS)}
VAL = {PAWN: 1, KNIGHT: 3, BISHOP: 3, ROOK: 5, QUEEN: 9, KING: 100}; SYM = ' PNBRQK'
WORD = {PAWN: 'pawn', KNIGHT: 'knight', BISHOP: 'bishop', ROOK: 'rook', QUEEN: 'queen', KING: 'king'}
CENTRE = [chess.D4, chess.E4, chess.D5, chess.E5]; N = chess.square_name
at = lambda b, s: f'{SYM[b.piece_type_at(s)]}@{N(s)}'
rank = lambda s, c: chess.square_rank(s) if c else 7 - chess.square_rank(s)      # 0-7 seen from side c
file = chess.square_file

# ---------- counting
def cheapest(b, s, c, occ):
    best = None
    for a in b.attackers(c, s) & occ if False else chess.SquareSet(b.attackers_mask(c, s) & occ):
        v = VAL[b.piece_type_at(a)]
        if best is None or v < best[0]: best = (v, a)
    return best
def see(b, mv):
    """what a capture wins after all takes on the same square (simple counting, pieces behind are found again)"""
    t = mv.to_square; c = b.copy(stack=False); got = 1 if b.is_en_passant(mv) else VAL.get(b.piece_type_at(t), 0)
    if mv.promotion: got += VAL[mv.promotion] - 1
    c.push(mv); v = VAL[mv.promotion or b.piece_type_at(mv.from_square)]
    def reply(c, v, n):
        if n > 12: return 0
        best = None
        for a in c.attackers(c.turn, t):
            pv = VAL[c.piece_type_at(a)]
            if best is None or pv < best[0]: best = (pv, a)
        if not best: return 0
        m = chess.Move(best[1], t, QUEEN if best[0] == 1 and chess.square_rank(t) in (0, 7) else None)
        if not c.is_pseudo_legal(m) or not c.is_legal(m): return 0
        c.push(m); return max(0, v - reply(c, best[0], n + 1))
    return got - reply(c, v, 0)
def flip(b):
    c = b.copy(stack=False); c.turn = not c.turn; c.ep_square = None; return c
def hanging(b, c):
    """pieces of side c the other side wins by counting: {square: gain}"""
    x = b if b.turn != c else flip(b); out = {}
    if x.is_check() and b.turn == c: pass
    for m in x.generate_legal_captures():
        if x.is_en_passant(m): continue
        v = see(x, m)
        if v > 0: out[m.to_square] = max(out.get(m.to_square, 0), v)
    return out
def mob(b, s):
    c = b.color_at(s); return len([t for t in b.attacks(s) if b.color_at(t) != c])
def material(b, c): return sum(VAL[p.piece_type] * (1 if p.color == c else -1) for p in b.piece_map().values() if p.piece_type != KING)
def quiet_end(b, u, lo, hi):
    """where a line may stop: no check, no open trade"""
    c = b.copy(stack=False); n = min(len(u), hi)
    for k in range(n):
        m = chess.Move.from_uci(u[k]); cap = c.is_capture(m); c.push(m)
        if c.is_game_over(): return k + 1
        if k + 1 >= lo and not cap and not c.is_check() and (k + 1 >= len(u) or not c.is_capture(chess.Move.from_uci(u[k + 1]))): return k + 1
    return n
def calm(b, u, k):
    """True when the material after k moves of the line can be counted: no check, no trade still open"""
    c = b.copy(stack=False)
    for i in u[:k]: m = chess.Move.from_uci(i); cap = c.is_capture(m); c.push(m)
    if c.is_game_over(): return True
    if c.is_check() or (k < len(u) and c.is_capture(chess.Move.from_uci(u[k]))): return False
    return not cap or k < len(u) or not any(y.to_square == m.to_square for y in c.generate_legal_captures())
NAMES = {1: 'a pawn', 2: 'two pawns', 3: 'a piece', 5: 'a rook', 9: 'the queen'}
def swing(b, u):
    """(points, words) the side to move wins in the line"""
    c = b.copy(stack=False); me = c.turn; a, h = [], []
    for x in u:
        m = chess.Move.from_uci(x)
        if c.is_capture(m): (a if c.turn == me else h).append(PAWN if c.is_en_passant(m) else c.piece_type_at(m.to_square))
        if m.promotion: (a if c.turn == me else h).append(-m.promotion)
        c.push(m)
    val = lambda t: VAL[-t] - 1 if t < 0 else VAL[t]; d = sum(map(val, a)) - sum(map(val, h))
    for group in (lambda t: t, lambda t: {BISHOP: KNIGHT}.get(t, t)):
        for t in list(a):
            k = next((y for y in h if group(y) == group(t)), None)
            if k is not None: a.remove(t); h.remove(k)
    if d == 0: return 0, ''
    w, l = (a, h) if d > 0 else (h, a); name = lambda t: 'a new ' + WORD[-t] if t < 0 else 'the queen' if t == QUEEN else 'a ' + WORD[t]
    if sorted(w) == [ROOK] and len(l) == 1 and l[0] in (KNIGHT, BISHOP): return d, 'the exchange'
    from collections import Counter
    join = lambda L: ' and '.join((name(t) if n == 1 else f'{n} {WORD[abs(t)]}s') for t, n in Counter(L).items())
    if not w or len(w) + len(l) > 4: return d, f'material ({abs(d)} {"point" if abs(d) == 1 else "points"})'
    return d, join(w) + (' for ' + join(l) if l else '')

# ---------- pawns
def pawns(b, c): return b.pieces(PAWN, c)
def is_passed(b, s, c):
    return not any(abs(file(p) - file(s)) <= 1 and rank(p, c) > rank(s, c) for p in pawns(b, not c))
def isolated(b, s, c): return not any(abs(file(p) - file(s)) == 1 for p in pawns(b, c))
def no_pawn_hits(b, s, c):
    """no pawn of the side against c can ever attack s"""
    return not any(abs(file(p) - file(s)) == 1 and rank(p, c) > rank(s, c) for p in pawns(b, not c))
def backward(b, s, c):
    if isolated(b, s, c) or any(abs(file(p) - file(s)) == 1 and rank(p, c) <= rank(s, c) for p in pawns(b, c)): return False
    f = s + (8 if c else -8); return 0 <= f < 64 and bool(b.attackers(not c, f) & pawns(b, not c)) and rank(s, c) < 4
def pfiles(b, c): return {file(p) for p in pawns(b, c)}
def zone(b, c):
    k = b.king(c); return chess.SquareSet(chess.BB_KING_ATTACKS[k]) | chess.SquareSet.from_square(k)
def minmaj(b): return sum(len(b.pieces(t, c)) for t in (KNIGHT, BISHOP, ROOK, QUEEN) for c in (WHITE, BLACK))
def shield(b, c):
    k = b.king(c); return sum(1 for p in pawns(b, c) if abs(file(p) - file(k)) <= 1 and 0 < rank(p, c) - rank(k, c) <= 2)
HOME = {(KNIGHT, WHITE): (1, 6), (BISHOP, WHITE): (2, 5), (KNIGHT, BLACK): (57, 62), (BISHOP, BLACK): (58, 61)}
def at_home(b, c): return [s for (t, k), q in HOME.items() if k == c for s in q if b.piece_type_at(s) == t and b.color_at(s) == c]

# ---------- what a move does: [(weight, key, args...)], with marks and arrows
def facts(b, mv, a, last=None, threat=None, nxt=None, mine_next=(), end=False, book=False, reply=None, h=None):
    """b before, a after; last: the move before; threat: (san, move) the other side had; nxt: real threat after the move; mine_next: next own moves of the game"""
    c = b.turn; t = b.piece_type_at(mv.from_square); f0, t0 = mv.from_square, mv.to_square; F = []; ar = []; mk = []; me = SYM[mv.promotion or t]
    add = lambda w, k, *x: F.append((w, k) + x)
    if a.is_checkmate(): add(100, 'mate')
    if b.is_check(): add(88, 'esc_k', N(t0)) if t == KING else add(88, 'esc_c') if b.is_capture(mv) else add(88, 'esc_b', me)
    cap = b.is_capture(mv); got = (PAWN if b.is_en_passant(mv) else b.piece_type_at(t0)) if cap else None; sv = see(b, mv) if cap else 0
    hb = hanging(b, c); ha = hanging(a, c); risk = ha.get(t0, 0)
    if cap:
        d = material(a, c if h is None else h); word = 'equal' if d == 0 else 'in your favour' if d > 0 else 'against you'
        if last and last[0] == t0 and last[1]: add(85, 'retake', N(t0), word)
        elif not b.attackers(not c, t0) and got: add(86, 'free', f'{SYM[got]}@{N(t0)}')
        elif sv > 0: add(86, 'win', f'{SYM[got]}@{N(t0)}', NAMES.get(sv, f'{sv} points'))
        elif sv == 0 or abs(VAL[t] - VAL[got]) == 0: add(80, 'tradeq') if got == QUEEN and t == QUEEN else add(70, 'trade', me, SYM[got]) if t != PAWN or got != PAWN else add(55, 'break', N(t0)) if False else add(52, 'trade', me, SYM[got])
        else: add(84, 'sac', me, SYM[got])
    elif risk >= 2 and t != PAWN and not a.is_check(): add(83, 'sacq', f'{me}@{N(t0)}')
    if mv.promotion: add(95, 'promo', SYM[mv.promotion])
    if b.is_castling(mv): add(82, 'castle' if file(t0) == 6 else 'castle_q')
    if a.is_check() and not a.is_checkmate(): add(60, 'dcheck') if t0 not in a.checkers() else add(58, 'check')
    if threat and not (cap and sv > 0):
        san, tm = threat; still = False
        try:
            x = a if a.turn != c else flip(a)
            still = x.piece_at(tm.from_square) == b.piece_at(tm.from_square) and x.is_legal(tm) and (not b.is_capture(tm) and tm.to_square != t0 and not a.is_attacked_by(c, tm.to_square) or b.is_capture(tm) and x.is_capture(tm) and see(x, tm) > 0)
        except Exception: pass
        if not still and reply != tm.uci(): add(78, 'parry', san)
    if f0 in hb and hb[f0] > risk and t != KING: add(76, 'escape', me)
    saved = [s for s in hb if s != f0 and s not in ha and a.color_at(s) == c and a.piece_type_at(s)]
    if saved and not cap: s = max(saved, key=lambda s: hb[s]); add(74, 'save', at(a, s)); mk.append((N(s), 'guard')); ar += [(N(t0), N(s), 'guard')] if s in a.attacks(t0) else []
    if nxt:
        if nxt[2]: add(77, 'threatmate', nxt[0])
        else: add(75, 'threat', nxt[0], nxt[1])
        ar.append((nxt[3][:2], nxt[3][2:4], 'line'))
    # attacks of the moved piece
    enemy = [s for s in a.attacks(t0) if a.color_at(s) == (not c)]; pt = mv.promotion or t
    real = [s for s in enemy if a.piece_type_at(s) != KING and (VAL[a.piece_type_at(s)] > VAL[pt] or not a.attackers(not c, s)) and not (pt != PAWN and a.piece_type_at(s) == PAWN and a.attackers(not c, s))]
    was = set(b.attacks(f0)); new = [s for s in real if s not in was or t == PAWN]
    kings = [s for s in enemy if a.piece_type_at(s) == KING]
    if risk <= 0 and len(real) + len(kings) >= 2 and new: add(79, 'fork', '|'.join(at(a, s) for s in sorted(kings + real, key=lambda s: -VAL[a.piece_type_at(s)])[:3]))
    elif new and risk <= 0: s = max(new, key=lambda s: VAL[a.piece_type_at(s)]); add(66 if t != PAWN else 72, 'kick' if t == PAWN and a.piece_type_at(s) != PAWN else 'hitx', at(a, s))
    elif [s for s in enemy if s not in was and a.piece_type_at(s) != KING] and not cap: s = max((s for s in enemy if s not in was and a.piece_type_at(s) != KING), key=lambda s: VAL[a.piece_type_at(s)]); add(44, 'hit', at(a, s)) if t != PAWN else None
    for s in (new or enemy)[:3]:
        if a.piece_type_at(s) != KING: mk.append((N(s), 'hit')); ar.append((N(t0), N(s), 'hit'))
    for s in enemy:
        if a.piece_type_at(s) not in (PAWN, KING) and a.is_pinned(not c, s) and not b.is_pinned(not c, s) and t0 in a.pin(not c, s): add(73, 'pin', at(a, s))
    for s in chess.SquareSet(b.occupied_co[c]):                                     # a line opened behind the moved piece
        if s in (f0,) or b.piece_type_at(s) not in (BISHOP, ROOK, QUEEN): continue
        for x in a.attacks(s) - b.attacks(s):
            if a.color_at(x) == (not c) and a.piece_type_at(x) != KING and a.piece_type_at(s) and (VAL[a.piece_type_at(x)] > VAL[a.piece_type_at(s)] or not a.attackers(not c, x)) and x != t0: add(65, 'disc', at(a, s), at(a, x)); ar.append((N(s), N(x), 'hit')); break
    r = rank(t0, c); ctrl = [s for s in a.attacks(t0) if a.color_at(s) != c]
    if t == PAWN and not cap:
        hit = [s for s in a.attacks(t0)]; touch = [s for s in hit if a.piece_type_at(s) == PAWN and a.color_at(s) != c]
        kp = [s for s in hit if a.piece_type_at(s) not in (None, PAWN)]
        opened = [s for s in chess.SquareSet(a.occupied_co[c]) if a.piece_type_at(s) in (BISHOP, QUEEN, ROOK) and len(a.attacks(s)) - len(b.attacks(s)) >= 2]
        if is_passed(a, t0, c) and r >= 3: add(64 + 3 * r if end else 50 + 2 * r, 'passed', '1 step' if 7 - r == 1 else f'{7 - r} steps')
        if touch: add(62, 'break', N(touch[0])); ar.append((N(t0), N(touch[0]), 'hit'))
        if file(t0) in (3, 4) and r in (3, 4) and not touch: add(57, 'centre', '|'.join(N(s) for s in hit))
        elif file(t0) in (2, 5) and r == 3 and book: add(54, 'centre', '|'.join(N(s) for s in hit if file(s) in (3, 4)))
        if r == 2 and file(t0) in (1, 6) and a.piece_type_at(f0 + (-8 if c else 8)) == BISHOP and a.color_at(f0 + (-8 if c else 8)) == c: add(56, 'fianch0', N(f0))
        elif opened and book: add(50, 'opens', '|'.join(at(a, s) for s in opened[:2]))
        k = a.king(c)
        if rank(k, c) == 0 and file(k) not in (3, 4) and not b.castling_rights & (chess.BB_RANK_1 if c else chess.BB_RANK_8) and abs(file(k) - file(t0)) <= 1 and rank(f0, c) == 1 and not end and not any(b.piece_at(k + d * (1 if c else -1)) is None and not b.is_attacked_by(not c, k + d * (1 if c else -1)) for d in (7, 8, 9) if 0 <= k + d * (1 if c else -1) < 64 and abs(file(k + d * (1 if c else -1)) - file(k)) <= 1): add(40, 'luft')
        stop = [(s, e) for s in hit if a.piece_at(s) is None for e in chess.SquareSet(a.occupied_co[not c]) if a.piece_type_at(e) in (KNIGHT, BISHOP) and s in a.attacks(e) and rank(s, c) in (3, 4)]
        if stop and r == 2 and file(t0) in (0, 7): add(53, 'prevent', N(stop[0][0]), at(a, stop[0][1])); ar.append((N(stop[0][1]), N(stop[0][0]), 'his')); mk.append((N(stop[0][0]), 'ok'))
        sup = [s for s in hit if a.piece_type_at(s) == PAWN and a.color_at(s) == c]
        if sup: add(43, 'support', N(sup[0])); ar.append((N(t0), N(sup[0]), 'guard'))
        if r >= 4 and not touch and not kp: add(42, 'space', '|'.join(N(s) for s in hit))
        if not F: add(20, 'pawnq', '|'.join(N(s) for s in hit))
    elif t in (KNIGHT, BISHOP) and not cap and f0 in HOME[(t, c)] and len(b.move_stack) < 40:
        mid = [s for s in ctrl if s in CENTRE]
        if t == BISHOP and t0 in ((9, 14) if c else (49, 54)): add(61, 'fianch')
        else: add(61, 'develop', me, '|'.join(N(s) for s in mid)) if mid else add(59, 'develop0', me)
    if t in (KNIGHT, BISHOP, ROOK) and r in (3, 4, 5) and no_pawn_hits(a, t0, c) and risk <= 0 and len(pawns(a, not c)) >= 3 and (a.attackers(c, t0) & pawns(a, c)): add(63, 'outpost', me); mk.append((N(t0), 'ok'))
    if t == ROOK and not cap or b.is_castling(mv) and False:
        fl = file(t0); mine, his = fl in pfiles(a, c), fl in pfiles(a, not c)
        if fl != file(f0):
            if not mine and not his: add(64, 'openfile', 'abcdefgh'[fl])
            elif not mine: tp = [s for s in pawns(a, not c) if file(s) == fl]; add(56, 'halffile', 'abcdefgh'[fl], 'rook', N(tp[0]))
            own = [s for s in pawns(a, c) if file(s) == fl and is_passed(a, s, c) and rank(s, c) > r]
            if own and end: add(67, 'behind', N(own[0]))
        if r == 6 and (rank(a.king(not c), not c) == 0 or len([s for s in pawns(a, not c) if rank(s, not c) == 1]) >= 2): add(68, 'seventh')
        if r == 2 and rank(f0, c) == 0 and not end: add(55, 'lift')
    if t in (ROOK, QUEEN) and not cap:
        mate = [s for s in a.attacks(t0) if a.color_at(s) == c and a.piece_type_at(s) in (ROOK, QUEEN) and file(s) == file(t0) and s not in b.attacks(f0)]
        if mate and file(t0) not in pfiles(a, c): add(58, 'double', 'abcdefgh'[file(t0)], at(a, mate[0]))
    if t in (BISHOP, QUEEN) and not cap:
        m2 = [s for s in a.attacks(t0) if a.color_at(s) == c and a.piece_type_at(s) in (BISHOP, QUEEN) and a.piece_type_at(s) != t and file(s) != file(t0) and rank(s, c) != r and s not in b.attacks(f0)]
        if m2: add(48, 'battery', at(a, m2[0]))
    if t == KING and not b.is_castling(mv) and not b.is_check():
        cd = lambda s: max(abs(file(s) * 2 - 7), abs(chess.square_rank(s) * 2 - 7))
        if end and cd(t0) < cd(f0): add(62, 'kact')
        elif not end: add(50, 'ksafe')
    if t not in (PAWN, KING):
        z = zone(a, not c); near = lambda x: [s for s in chess.SquareSet(x.occupied_co[c]) if x.piece_type_at(s) not in (PAWN, KING) and x.attacks(s) & z]
        if not end and len(near(a)) >= 3 and len(near(a)) > len(near(b)): add(60, 'zone', me, str(len(near(a))))
        off = [s for s in enemy if a.piece_type_at(s) == t and a.attackers(c, t0) and s not in was and a.attackers(not c, s)]
        if off and not cap: add(57 if t != QUEEN else 69, 'offerq' if t == QUEEN else 'offer', *([] if t == QUEEN else [WORD[t] + 's']))
        bl = t0 + (8 if c else -8)
        if 0 <= bl < 64 and a.piece_type_at(bl) == PAWN and a.color_at(bl) != c and (is_passed(a, bl, not c) or isolated(a, bl, not c)): add(59, 'block', N(bl))
        m0, m1 = mob(b, f0), mob(a, t0)
        if not cap and m1 - m0 >= 3: add(47, 'better', me, sq(m0), sq(m1))
    if mine_next:                                                                    # where the piece goes in the game
        s = t0; way = [N(f0), N(t0)]
        for m in mine_next[:3]:
            if m.from_square == s and t in (KNIGHT, BISHOP, ROOK): s = m.to_square; way.append(N(s))
            elif len(way) > 2: break
        if len(way) > 2 and way[-1] != N(f0) and not cap and not book | (t == ROOK): add(51, 'route', at(a, t0), way[-1]); ar.append((way[1], way[2], 'line'))
        elif len(way) > 2 and way[-1] != N(f0) and t == KNIGHT and not cap: add(51, 'route', at(a, t0), way[-1]); ar.append((way[1], way[2], 'line'))
        m = mine_next[0]
        if m.from_square != t0 and a.piece_at(m.from_square) and m.to_square in a.attacks(t0) and a.piece_at(m.to_square) is None and t != KING and a.piece_type_at(m.from_square) != KING:
            try: add(49, 'prepare', flip(a).san(m) if a.turn != c and m in flip(a).legal_moves else N(m.to_square))
            except Exception: pass
    if not a.is_check() and not cap:
        safe = lambda x, mine: [x.san(m) for m in x.legal_moves if x.gives_check(m) and not x.is_attacked_by(mine, m.to_square)]
        if not b.is_check():
            s0, s1 = safe(flip(b), c), safe(a, c)
            if s0 and not s1: add(64 if t == KING else 46, 'nocheck', s0[0])
    if t != PAWN and not b.is_castling(mv):
        g = [s for s in a.attacks(t0) if a.color_at(s) == c and s not in was and a.piece_type_at(s) != KING and (a.attackers(not c, s) or a.piece_type_at(s) == PAWN and s in CENTRE) and len(a.attackers(c, s)) <= len(a.attackers(not c, s)) + 2]
        if g and not cap: s = max(g, key=lambda s: (bool(a.attackers(not c, s)), s in CENTRE, VAL[a.piece_type_at(s)])); add(46, 'backup', at(a, s)); ar.append((N(t0), N(s), 'guard')); mk.append((N(s), 'guard'))
        cl = [s for s in chess.SquareSet(a.occupied_co[c]) if s != t0 and a.piece_type_at(s) in (BISHOP, ROOK, QUEEN) and len(a.attacks(s)) - len(b.attacks(s)) >= 3]
        if cl and not cap: add(50, 'clears', '|'.join(at(a, s) for s in cl[:2]))
        deep = [s for s in ctrl if rank(s, c) >= 4 and s not in was and not a.attackers(not c, s) & pawns(a, not c)]
        deep = [s for s in deep if s != f0]
        if deep and not cap and pt != KING: add(30, 'eyes', '|'.join(N(s) for s in sorted(deep, key=lambda s: -rank(s, c))[:3]))
    if not F: add(10, 'quiet')
    F.sort(key=lambda x: -x[0]); return F, mk, ar
sq = lambda n: '1 square' if n == 1 else f'{n} squares'
CLASH = [{'hit', 'hitx', 'fork', 'pin', 'threat', 'threatmate', 'kick'}, {'develop', 'develop0', 'fianch', 'better', 'route', 'zone', 'centre'}, {'centre', 'break', 'space', 'pawnq', 'opens'}, {'trade', 'tradeq', 'retake', 'win', 'free', 'sac', 'sacq'}, {'parry', 'escape', 'save'}, {'openfile', 'halffile', 'lift', 'double', 'better', 'outpost'}, {'ksafe', 'esc_k', 'kact'}, {'check', 'esc_b', 'esc_c'}]
def pick(F, n, skip=()):
    out = []
    for f in F:
        if f[1] in skip or (out and f[0] < 45): continue
        if any(f[1] in g and o[1] in g for g in CLASH for o in out): continue
        out.append(f)
        if len(out) == n: break
    return out or F[:1]

# ---------- guards and hits of the played move
def work(b, mv, a, told):
    c = b.turn; t0 = mv.to_square; out = []; g = [s for s in a.attacks(t0) if a.color_at(s) == c and a.piece_type_at(s) != KING]
    hits = [s for s in a.attacks(t0) if a.color_at(s) == (not c) and a.piece_type_at(s) != KING]
    need = [s for s in g if a.attackers(not c, s) or len(a.attackers(c, s)) == 1]
    if hits: out.append(['a_hits', '|'.join(at(a, s) for s in sorted(hits, key=lambda s: -VAL[a.piece_type_at(s)])[:3])])
    if need: out.append(['a_guards', '|'.join(at(a, s) for s in sorted(need, key=lambda s: -VAL[a.piece_type_at(s)])[:3])])
    free = [s for s in a.attacks(t0) if a.piece_at(s) is None and rank(s, c) >= 3]; free = sorted(free, key=lambda s: (s not in CENTRE, -rank(s, c)))[:3]
    if free and len(out) < 2: out.append(['a_ctrl', '|'.join(map(N, free))])
    for s in chess.SquareSet(a.occupied_co[c]):
        if s != t0 and a.piece_type_at(s) != KING and mv.from_square in b.attackers(c, s) and not a.attackers(c, s) and a.attackers(not c, s): out.append(['a_loose', at(a, s)]); break
    return out

# ---------- the board as a whole
def structure(b, h):
    """what will stay: sentences, strongest first, and marks"""
    o = not h; S = []; mk = []; cnt = lambda t, c: len(b.pieces(t, c)); d = material(b, h)
    if d: S.append(['i_mat+' if d > 0 else 'i_mat-'])
    for c, k, sign in ((h, 'i_pass', 'ok'), (o, 'i_hpass', 'hit')):
        p = [s for s in pawns(b, c) if is_passed(b, s, c)]
        if p: s = max(p, key=lambda s: rank(s, c)); S.append([k, N(s)]); mk.append((N(s), sign))
    bb = (cnt(BISHOP, h), cnt(BISHOP, o)); nn = (cnt(KNIGHT, h), cnt(KNIGHT, o))
    if bb[0] == 2 and bb[1] < 2: S.append(['i_bp'])
    elif bb[1] == 2 and bb[0] < 2: S.append(['i_hbp'])
    elif bb == (1, 0) and nn == (0, 1): S.append(['i_bn'])
    elif bb == (0, 1) and nn == (1, 0): S.append(['i_nb'])
    elif bb == (1, 1) and nn == (0, 0) and len({(file(s) + chess.square_rank(s)) % 2 for c in (h, o) for s in b.pieces(BISHOP, c)}) == 2: S.append(['i_ob'])
    for c, i, k, m in ((o, 'i_iso', 'i_back', 'hit'), (h, 'i_isoy', 'i_backy', 'own')):
        w = [s for s in pawns(b, c) if isolated(b, s, c)]; x = [s for s in pawns(b, c) if backward(b, s, c)]
        if w: s = max(w, key=lambda s: (file(s) in (3, 4), file(s) not in pfiles(b, not c))); S.append([i, N(s)]); mk.append((N(s), m))
        elif x: S.append([k, N(x[0])]); mk.append((N(x[0]), m))
    for c, k in ((o, 'i_dbl'), (h, 'i_dbly')):
        f = [f for f in range(8) if sum(file(s) == f for s in pawns(b, c)) > 1]
        if f: S.append([k, 'abcdefgh'[f[0]]])
    op = ['abcdefgh'[f] for f in range(8) if f not in pfiles(b, WHITE) | pfiles(b, BLACK)]
    S.append(['i_open', op[0]] if len(op) == 1 else ['i_open2', '|'.join(op)] if op else ['i_closed'])
    if b.queens:
        kh, ko = b.king(h), b.king(o)
        if abs(file(kh) - file(ko)) >= 4 and {file(kh) > 4, file(ko) > 4} == {True, False} and min(file(kh), file(ko)) < 3: S.append(['i_opp'])
        for c, k in ((o, 'i_king'), (h, 'i_kingy')):
            if shield(b, c) <= 1: S.append([k, N(b.king(c))])
    return S, mk
def worst(b, h, home=True):
    L = [(mob(b, s) + (2 if b.piece_type_at(s) in (ROOK, QUEEN) else 0), s) for s in chess.SquareSet(b.occupied_co[h]) if b.piece_type_at(s) in (KNIGHT, BISHOP, ROOK)]
    return min(L)[1] if L else None
def breaks(b, h):
    x = b if b.turn == h else flip(b); take = []; push = []
    for m in x.legal_moves:
        if x.piece_type_at(m.from_square) != PAWN or m.promotion: continue
        if x.is_capture(m): take.append(x.san(m)) if x.piece_type_at(m.to_square) == PAWN else None
        elif any(x.piece_type_at(s) == PAWN and x.color_at(s) != h for s in chess.SquareSet(chess.BB_PAWN_ATTACKS[h][m.to_square])):
            ok = len(x.attackers(h, m.to_square)) + 1 > len(x.attackers(not h, m.to_square)); push.append((not ok, abs(file(m.to_square) * 2 - 7), x.san(m)))
    push.sort(); return [p[2] for p in push if not p[0]][:2], take[:2]
def phase_mid(b):
    """the opening is over (after the divider of lichess): few pieces, or the back ranks are empty"""
    back = lambda c: len([s for s in chess.SquareSet(b.occupied_co[c]) if rank(s, c) == 0])
    return minmaj(b) <= 10 or back(WHITE) < 4 or back(BLACK) < 4 or (len(at_home(b, WHITE)) + len(at_home(b, BLACK)) <= 1 and all(b.king(c) not in (chess.E1, chess.E8) for c in (WHITE, BLACK)))
def end_kind(b):
    T = {t for t in (KNIGHT, BISHOP, ROOK, QUEEN) for c in (WHITE, BLACK) if b.pieces(t, c)}
    if not T: return 'p'
    if T == {ROOK}: return 'r'
    if T == {QUEEN}: return 'q'
    if T == {BISHOP}: return 'ob' if len(b.pieces(BISHOP, WHITE)) == len(b.pieces(BISHOP, BLACK)) == 1 and len({(file(s) + chess.square_rank(s)) % 2 for c in (WHITE, BLACK) for s in b.pieces(BISHOP, c)}) == 2 else 'b'
    if T == {KNIGHT}: return 'n'
    if T == {KNIGHT, BISHOP} and len(b.pieces(KNIGHT, WHITE) | b.pieces(KNIGHT, BLACK)) == 1 and len(b.pieces(BISHOP, WHITE) | b.pieces(BISHOP, BLACK)) == 1: return 'bn'
    return 'm'
def level(v, O=False):
    """hero's score in centipawns -> verdict"""
    if abs(v) > 9000: return [f'v{4 if v > 0 else -4}', str((10000 - abs(v) + 1) // 2 or 1)]
    n = 0 if abs(v) < 35 else 1 if abs(v) < 90 else 2 if abs(v) < 250 else 3; return [f'v{n if v >= 0 or not n else -n}']
wp = lambda v: 50 + 50 * (2 / (1 + math.exp(-0.00368208 * max(-1000, min(1000, v)))) - 1)
pct = lambda v: f'{abs(v) / 100:.1f}'

def plans(G, p, h, hi=16):
    """the plan as the game shows it: what side h does in the next moves (from half-move p)"""
    out = []; B, M, S = G['b'], G['m'], G['s']; idx = [i for i in range(p, min(len(M), p + hi)) if (i % 2 == 0) == (h == WHITE)]; used = set()
    for i in idx:                                                                    # routes
        b, m = B[i], M[i]; t = b.piece_type_at(m.from_square)
        if i in used or t not in (KNIGHT, BISHOP, ROOK) or b.is_capture(m): continue
        way = [N(m.from_square), N(m.to_square)]; s = m.to_square; who = [i]
        for j in idx:
            if j > i and M[j].from_square == s and B[j].piece_at(s) and B[j].piece_type_at(s) == t and not B[j].is_capture(M[j]): s = M[j].to_square; way.append(N(s)); who.append(j)
        if len(set(way)) > 2 and way[-1] not in way[:-1]: out.append((who[0], ['g_route', f'{SYM[t]}@{way[0]}', way[-1], '>'.join(way)])); used.update(who)
    for i in idx:
        if B[i].is_castling(M[i]): out.append((i, ['g_castle' if i - p < 2 else 'g_castle2'])); used.add(i)
        elif B[i].is_capture(M[i]) and B[i].piece_type_at(M[i].to_square) == QUEEN == B[i].piece_type_at(M[i].from_square): out.append((i, ['g_tradeq'])); used.add(i)
    for name, fs in (('kingside', (5, 6, 7)), ('queenside', (0, 1, 2)), ('centre', (3, 4))):
        q = [i for i in idx if i not in used and B[i].piece_type_at(M[i].from_square) == PAWN and file(M[i].from_square) in fs and not B[i].is_capture(M[i])]
        if len(q) >= 2: out.append((q[0], ['g_storm' if name != 'centre' else 'g_push'] + ([name] if name != 'centre' else []) + ['>'.join(S[i] for i in q[:3])])); used.update(q)
    k = [i for i in idx if B[i].piece_type_at(M[i].from_square) == KING and not B[i].is_castling(M[i])]
    if len(k) >= 3: out.append((k[0], ['g_king', '>'.join([N(M[k[0]].from_square)] + [N(M[i].to_square) for i in k[:4]])])); used.update(k)
    for i in idx:
        if i not in used and B[i].piece_type_at(M[i].from_square) == ROOK and not B[i].is_capture(M[i]) and file(M[i].to_square) not in pfiles(B[i], h) and file(M[i].from_square) != file(M[i].to_square): out.append((i, ['g_file', 'abcdefgh'[file(M[i].to_square)], S[i].rstrip('+')])); used.add(i); break
    tr = [S[i] for i in idx if i not in used and B[i].is_capture(M[i]) and VAL[B[i].piece_type_at(M[i].to_square) or PAWN] >= 3]
    if len(tr) >= 2: out.append((p + 9, ['g_trade', '>'.join(tr[:3])]))
    out.sort(key=lambda x: x[0]); return [x[1] for x in out]

def explain(g, meta, raw, sans, op, year, players, upto=None, fen=chess.STARTING_FEN):
    """upto: an opening line ends at this half-move (openlab.py): the only chapter is the board there"""
    h = raw['h'] == 'w'; Q = raw['p']; b = chess.Board(fen); B, M = [b.copy()], []
    for s in sans: M.append(b.push_san(s)); B.append(b.copy())
    G = {'b': B, 'm': M, 's': sans}; n = len(M); sign = lambda p: 1 if (p % 2 == 0) == h else -1                 # score for the side to move -> hero
    ev = []
    for p in range(n + 1):
        L = Q[p][0]; ev.append(sign(p) * L[0][0] if L else (sign(p) * -10000 if B[p].is_checkmate() else 0))
    def real(p):
        """the threat of the side that just moved, at half-move p: (san, words, mate, uci, line, points) or None"""
        t = Q[p][1]
        if not t or not t[1]: return None
        x = flip(B[p]); u = t[1].split(); cur = -Q[p][0][0][0] if Q[p][0] else 0; k = quiet_end(x, u, 1, 7); m = chess.Move.from_uci(u[0])
        if m not in x.legal_moves: return None
        mate = t[0] > 9000
        if mate and cur < 9000: return (x.san(m), ['w_mateq'], True, u[0], u[:7], 99)
        d, w = swing(x, u[:k])
        if d < 1 or t[0] - cur < 100 or t[0] < -400 and d < 3: return None
        if d == 1 and p < 20 and t[0] - cur < 130: return None
        return (x.san(m), ['w_win', w], False, u[0], u[:k], d)
    T = [real(p) for p in range(n + 1)]
    endp = next((p for p in range(n + 1) if minmaj(B[p]) <= (4 if B[p].queens else 6)), None); midp = next((p for p in range(12, n + 1) if phase_mid(B[p])), None)
    if midp is not None and endp is not None and midp >= endp: midp = None
    if midp is not None and midp % 2 != (0 if h else 1): midp += 1
    if endp is not None and endp % 2 != (0 if h else 1): endp += 1
    if endp is not None and endp > n - 4: endp = None
    used = set(); moves = []; best_err = []                                          # rules already given; big mistakes (loss, p)
    def rule(F, extra=()):
        for k in list(extra) + [f[1] for f in F]:
            if k in RULES and k not in used: used.add(k); return ['R:' + k]
        return None
    for p in range(n):
        x, mv, y, mine = B[p], M[p], B[p + 1], (p % 2 == 0) == h; L = Q[p][0]; end = endp is not None and p >= endp; book = midp is None and not end and p < 24 or midp is not None and p < midp
        last = (M[p - 1].to_square, B[p - 1].is_capture(M[p - 1])) if p else None; thr = T[p]; tm = (thr[0], chess.Move.from_uci(thr[3])) if thr else None; nx = T[p + 1] if not y.is_check() else None
        nextmine = [M[i] for i in range(p + 2, min(n, p + 8), 2)]
        F, mk, ar = facts(x, mv, y, last, tm, nx and (nx[0], nx[1], nx[2], nx[3]), nextmine, end, book, Q[p + 1][0][0][1].split()[0] if Q[p + 1][0] and Q[p + 1][0][0][1] else None, h); me = sign(p)
        if ev[p + 1] * me > 9000 and not y.is_checkmate() and -(Q[p + 1][0][0][0]) > 9000: F.insert(0, (90, 'matein', str((10000 - ev[p + 1] * me + 1) // 2)))
        best = L[0][0] if L else 0; val = ev[p + 1] * me; u = mv.uci(); row = next((l for l in L if l[1].split()[0] == u), None)
        if row and mine: val = row[0] if abs(row[0]) < 9000 else val
        drop = wp(best) - wp(val); loss = best - val; top = L[0][1].split() if L else []; bsan = x.san(chess.Move.from_uci(top[0])) if top else ''
        m = {'p': [list(f[1:]) for f in pick(F, 2 if mine else 2)], 'a': work(x, mv, y, F)}
        if mk: m['m'] = list(dict.fromkeys(mk))[:4]
        if ar: m['ar'] = list(dict.fromkeys(ar))[:4]
        if nx and nx[5] >= 1 and p + 1 < n: m['t'] = ['t_head', 1, nx[4]]
        err = top and top[0] != u and drop >= 5 and loss >= 45
        if err:
            k = quiet_end(x, top, 3, 9); d, w = swing(x, top[:k]); mt = best > 9000; X = []
            if mt and val < 9000: X.append(['x_mate', bsan, str((10000 - best + 1) // 2)])
            else: X.append(['x_best', bsan, ['w_win', w] if d >= 1 and w else ['w_none']])
            R = Q[p + 1][0][0][1].split() if Q[p + 1][0] else []
            if R and drop >= 10:
                kr = quiet_end(y, R, 1, 7); dr, wr = swing(y, R[:kr]); rs = y.san(chess.Move.from_uci(R[0])); m8 = Q[p + 1][0][0][0] > 9000
                X.append(['x_lost' if mine else 'x_hislost', rs, ['w_mateq'] if m8 else ['w_win', wr] if dr >= 1 and wr else ['w_none']])
            if best < 9000 and abs(val) < 9000: X.append(['x_cost', pct(loss)])
            if drop >= 18: best_err.append((drop, p))
            if wp(best) >= 62 and wp(val) < 56: X.append(['x_gone'])
            m['x'] = X
            if drop >= 10: m['t'] = ['t_miss', 0, top[:k], bsan]
        if mine:
            # candidates: the played move first if it is among the best, all with their lines
            C = [[l[0], l[1].split()] for i, l in enumerate(L) if l[1] and l[1].split()[0] not in [q[1].split()[0] for q in L[:i]]]
            if row is None and C: C = C[:2] + [[val, [u] + (Q[p + 1][0][0][1].split() if Q[p + 1][0] and Q[p + 1][0][0][1] else [])]]
            ids = []; seen = {}; c3 = []
            for v, line in C:
                mm = chess.Move.from_uci(line[0]); z = x.copy(stack=False); z.push(mm); k = quiet_end(x, line, 2 if p < 8 else 3 if p < 16 else 4, 7 if p < 16 else 9)
                def total(k):
                    if last and last[1]:
                        q = p - 1                                                     # the whole exchange on this square
                        while q and B[q - 1].is_capture(M[q - 1]) and M[q - 1].to_square == last[0]: q -= 1
                        d, w = swing(B[q], [M[j].uci() for j in range(q, p)] + line[:k]); return d * (1 if (p - q) % 2 == 0 else -1), w
                    return swing(x, line[:k])
                d, w = total(k)
                if d and (d < 0) != (v < -35) and abs(v) < 9000 and (d < 0 or v <= 35):                # a pawn is given and comes back: show that
                    k2 = next((j for j in range(k + 1, len(line) + 1) if total(j)[0] == 0 and calm(x, line, j)), None)
                    if k2: k = k2; d, w = total(k)
                if d and abs(v) < 9000 and not calm(x, line, k):                                      # never count in the middle of a trade
                    k2 = next((j for j in range(k + 1, min(len(line), k + 3) + 1) if calm(x, line, j)), None)
                    if k2: k = k2; d, w = total(k)
                    else: d, w = 0, ''
                if d <= -2 and v > -90 or d >= 2 and v < 90 and abs(v) < 9000: d, w = 0, ''                   # the piece comes back after the end of the line
                fc = F if line[0] == u else facts(x, mm, z, last, tm, None, (), end, book, None, h)[0]; idea = [list(f[1:]) for f in pick(fc, 2, ('threat', 'threatmate', 'route', 'prepare', 'matein'))]
                vd = [level(v)]
                if w and d and abs(v) < 9000: vd.append([('r_win' if v > 35 else 'r_hcomp') if d > 0 else 'r_lose' if v < -35 else 'r_comp', w])
                if best - v >= 30 and abs(v) < 9000 and best < 9000: vd.append(['r_less', pct(best - v)])
                elif v == best and len(C) > 1 and len(C) > 1 and best - C[1][0] >= 30 and best < 9000: vd.append(['r_best'])
                c3.append([line[:k], v * (1 if h else -1), idea, vd])
            m['c'] = c3; legal = x.legal_moves.count(); gap = C[0][0] - C[1][0] if len(C) > 1 else 0; played = next((i for i, c in enumerate(C) if c[1][0] == u), 0)
            # the point of the position
            hole = None
            if legal == 1: see_ = ['s_check1'] if x.is_check() else ['s_one']
            elif p < 2: see_ = ['s_first']
            elif best > 9000: see_ = ['s_matein']
            elif x.is_check(): see_ = ['s_check', f'{legal} legal moves']
            elif thr and thr[2]: see_ = ['s_mate', thr[0]]
            elif p and moves[-1].get('x') and len(moves[-1]['x']) > 1: see_ = ['s_err']
            elif last and last[1] and top and chess.Move.from_uci(top[0]).to_square == last[0]: see_ = ['s_retake', N(last[0])]
            elif swing(x, top[:quiet_end(x, top, 1, 7)])[0] >= 2 and best > 60: see_ = ['s_win']
            elif thr and thr[5] >= 1: see_ = ['s_threat', thr[0], thr[1]]
            elif last and last[1] and x.is_attacked_by(x.turn, last[0]): see_ = ['s_retake', N(last[0])]
            elif gap >= 100 and best > -150: see_ = ['s_only'] if C[1][0] < -60 else ['s_best']
            else:
                o = not h; opt = []
                ten = [(s, t) for s in pawns(x, h) for t in x.attacks(s) if x.piece_type_at(t) == PAWN and x.color_at(t) == o]
                if ten and p > 3: opt.append(['s_tension', N(ten[0][0]), N(ten[0][1])])
                ps = [s for s in pawns(x, h) if is_passed(x, s, h) and rank(s, h) >= 4]; hs = [s for s in pawns(x, o) if is_passed(x, s, o) and rank(s, o) >= 4]
                if ps: opt.append(['s_passed', N(max(ps, key=lambda s: rank(s, h)))])
                if hs: opt.append(['s_hispass', N(max(hs, key=lambda s: rank(s, o)))])
                if best >= 180: opt.append(['s_ahead'])
                if best <= -130: opt.append(['s_behind'])
                if book:
                    home = at_home(x, h); jb = ([] if any(file(s) in (3, 4) and rank(s, h) >= 2 or file(s) == 2 and rank(s, h) >= 3 for s in pawns(x, h)) else [['o_centre']]) + ([['o_king']] if x.king(h) in (chess.E1, chess.E8) else []) + ([['o_piece', '|'.join(at(x, s) for s in home)]] if home else [])
                    opt.append(['s_jobs', jb] if jb else ['s_jobs0'])
                else:
                    wk = [s for s in pawns(x, o) if isolated(x, s, o) or backward(x, s, o)]
                    if wk: opt.append(['s_weak', N(wk[0])])
                    lo = [s for s in chess.SquareSet(x.occupied_co[o]) if x.piece_type_at(s) in (KNIGHT, BISHOP, ROOK) and not x.attackers(o, s)]
                    if lo: opt.append(['s_loose', at(x, lo[0])])
                    ho = [s for s in chess.SquareSet(chess.BB_ALL) if rank(s, h) in (4, 5) and 1 < file(s) < 6 and not x.piece_at(s) and no_pawn_hits(x, s, h) and x.attackers(h, s) & pawns(x, h)]
                    if ho and (x.pieces(KNIGHT, h) or x.pieces(BISHOP, h)): opt.append(['s_hole', N(ho[0])])
                    if x.queens and not end and shield(x, o) <= 1: opt.append(['s_king', N(x.king(o))])
                    of = [f for f in range(8) if f not in pfiles(x, WHITE) | pfiles(x, BLACK) and not any(file(s) == f for s in x.pieces(ROOK, h))]
                    if of and x.pieces(ROOK, h): opt.append(['s_open', 'abcdefgh'[of[0]]])
                    wo = worst(x, h)
                    if wo is not None: opt.append(['s_worst', at(x, wo), sq(mob(x, wo))])
                    if end: opt.append(['s_end'])
                prev = {json.dumps(q['see']) for q in moves[-24:] if q.get('see')} | {json.dumps(r) for q in moves[-20:] if q.get('see') for r in opt if r[0] in ('s_worst', 's_weak') and q['see'][:2] == r[:2]}; kinds = [q['see'][0] for q in moves[-6:] if q.get('see')]
                see_ = next((q for q in opt if q[0] not in kinds and json.dumps(q) not in prev), None) or next((q for q in opt if json.dumps(q) not in prev), None) or (opt[p // 2 % len(opt)] if opt else ['s_end'] if end else ['s_book'])
            m['see'] = see_
            # why this one
            D = []; jobs = []
            J = {'develop': 'j_dev', 'develop0': 'j_dev', 'fianch': 'j_dev', 'hit': 'j_hit', 'hitx': 'j_hit', 'fork': 'j_hit', 'kick': 'j_hit', 'pin': 'j_hit', 'save': 'j_guard', 'support': 'j_guard', 'castle': 'j_king', 'castle_q': 'j_king', 'ksafe': 'j_king', 'luft': 'j_king', 'kact': 'j_king', 'centre': 'j_centre', 'break': 'j_centre', 'parry': 'j_stop', 'prevent': 'j_stop', 'openfile': 'j_open', 'disc': 'j_open', 'opens': 'j_open', 'fianch0': 'j_open', 'better': 'j_active', 'outpost': 'j_active', 'route': 'j_active', 'lift': 'j_active', 'seventh': 'j_active', 'threat': 'j_threat', 'threatmate': 'j_threat', 'check': 'j_threat', 'passed': 'j_pawn', 'space': 'j_pawn', 'prepare': 'j_prep', 'trade': 'j_simple', 'tradeq': 'j_simple', 'offer': 'j_simple', 'offerq': 'j_simple'}
            for f in F:
                if f[1] in J and J[f[1]] not in jobs: jobs.append(J[f[1]])
            san = sans[p]
            if legal == 1: D.append(['d_legal'])
            elif len(C) == 1 and not err: D.append(['d_one', san])
            elif played == 0 and best > 9000: D.append(['d_mate', san])
            elif err and drop >= 10: D.append(['d_badx', bsan])
            elif err: D.append(['d_bad', bsan, pct(loss)])
            elif played == 0 and gap >= 60:
                s2 = x.san(chess.Move.from_uci(C[1][1][0])); k2 = quiet_end(x, C[1][1], 2, 8); d2, w2 = swing(x, C[1][1][:k2]); D.append(['d_clearw', san, s2, pct(gap), w2] if d2 < 0 and w2 else ['d_clear', san, s2, pct(gap) if C[1][0] > -9000 else 'many'])
            else:
                D.append(['d_bit', san, x.san(chess.Move.from_uci(C[1][1][0])), pct(gap)] if played == 0 and 30 <= gap < 900 else ['d_same'] if loss < 25 else ['d_near', san, bsan, pct(loss)])
                if len(jobs) >= 2: D.append(['d_jobs', san, {2: 'two', 3: 'three'}[min(3, len(jobs))], jobs[:3]])
                if best >= 130 and any(f[1] in ('trade', 'tradeq', 'offer', 'offerq') for f in F): D.append(['d_simple'])
            m['d'] = D
            r = rule(F[:3], ['x_tac'] if err and drop >= 10 else ['x_quiet'] if err else ['ahead'] if see_[0] == 's_ahead' and 'ahead' not in used and not x.is_capture(mv) else ['behind0'] if see_[0] == 's_behind' else [])
            if r: m['r'] = r[0]
        # plan
        if p < n - 2:
            pl = [q for q in plans(G, p + 2, h if mine else not h, 12) if q[0] != 'g_trade']; tv = ev[p + 1] * me
            if tv > 9000: m['g'] = [['g_mate']] if mine else []
            elif pl: m['g'] = pl[:2] if mine else pl[:1]
            elif mine: m['g'] = [['g_next', '>'.join(sans[i] for i in range(p + 2, min(n, p + 7), 2))]]
            if not m.get('g'): m.pop('g', None)
        moves.append(m)
    # ---------- phases
    ch = []; O = op; names = plan(O); idx = 1 if h else 2; you, he = (players[0], players[1]) if h else (players[1], players[0])
    short = lambda s: s.split(',')[0] if ',' in s else s
    ch.append({'at': 0, 'f': 0, 'h': 'The opening', 't': [['c_start', short(you), 'White' if h else 'Black', short(he), str(year)], ['c_open', O, '#' + O], ['c_mine', f'#{idx}' + O], ['c_his', f'#{3 - idx}' + O], ['c_jobs']]})
    def survey(p, head):
        x = B[p]; S, mk = structure(x, h); w = worst(x, h); pu, ta = breaks(x, h); t = [head]; t.append(['c_eval', [level(ev[p])]]); t.append(['c_q1', S[:4]])
        if w is not None: t.append(['c_q2', at(x, w), sq(mob(x, w))]); mk.append((N(w), 'own'))
        t.append(['c_q3', [['b_push', '|'.join(pu)]] if pu else [['b_take', '|'.join(ta)]] if ta else [['b_none']]])
        mine, his = plans(G, p, h, 18), plans(G, p, not h, 18)
        t.append(['c_plan', mine[:3] or [['g_next', '>'.join(sans[i] for i in range(p if (p % 2 == 0) == h else p + 1, min(n, p + 7), 2))]]])
        if his: t.append(['c_hisplan', his[:2]])
        ars = []
        for q in mine[:3]:
            if q[0] == 'g_route': w = q[3].split('>'); ars += [(w[i], w[i + 1], 'line') for i in range(len(w) - 1)]
        return t, list(dict.fromkeys(mk))[:6], ars[:5]
    if upto is not None:
        t, mk, ar = survey(upto, ['c_mid']); return {'h': raw['h'], 'ev': [e * (1 if h else -1) for e in ev], 'ch': [{'at': upto, 'f': 1, 'h': 'The opening is over: read the board', 't': t, 'm': mk, 'ar': ar}], 'mv': moves}
    if midp is not None and midp < n - 3:
        home = at_home(B[midp], h); t, mk, ar = survey(midp, ['c_mid'])
        if home: t.insert(1, ['c_notall', '|'.join(at(B[midp], s) for s in home)])
        ch.append({'at': midp, 'f': 1, 'h': 'The middlegame: make a plan', 't': t, 'm': mk, 'ar': ar})
    start = midp if midp is not None else 16; stop = endp if endp is not None else n; rp = None
    for p in range(start + 6, stop - 5):
        if (p % 2 == 0) != h or Q[p][1] is None and B[p].is_check() or B[p].is_check() or p and B[p - 1].is_capture(M[p - 1]): continue
        if B[start].queens and not B[p].queens: rp = (p, 'c_queens'); break
        if minmaj(B[start]) - minmaj(B[p]) >= 5: rp = (p, 'c_pieces'); break
    if rp: t, mk, ar = survey(rp[0], ['c_replan', [[rp[1]]]]); ch.append({'at': rp[0], 'f': 1, 'h': 'Stop and make a new plan', 't': t, 'm': mk, 'ar': ar})
    if endp is not None:
        k = end_kind(B[endp]); t, mk, ar = survey(endp, ['c_end', [['e_' + k]]]); t.append(['c_endrule', [['er_' + k]]]); ch.append({'at': endp, 'f': 2, 'h': 'The endgame', 't': t, 'm': mk, 'ar': ar})
    res = meta[4]; won = res != 1; big = sorted(best_err, reverse=True)[:3]; label = lambda p: f'{p // 2 + 1}{"." if p % 2 == 0 else "…"}{sans[p]}'; his = [q for q in big if (q[1] % 2 == 0) != h]; own = [q for q in big if (q[1] % 2 == 0) == h]
    t = [[('z_won' if won else 'z_draw')]] + ([['z_mate']] if B[-1].is_checkmate() else [])
    if won: st = ['z_steady'] if not big else ['z_two', label(max(q[1] for q in his)), ] if his and own else ['z_one', label(max(his)[1])] if his else ['z_steady']
    else: st = ['z_level'] if not big and max(map(abs, ev)) < 130 else ['z_missed', label(max(own)[1])] if own and max(ev) > 130 else ['z_saved'] if min(ev) < -130 else ['z_level']
    t.append(['z_story', [st]])
    if big: t.append(['z_turn', '|'.join(label(q[1]) for q in sorted(big, key=lambda q: q[1]))])
    rl = [q['r'] for q in moves if q.get('r')]; order = [q for q in rl if q[2:] in ('x_tac', 'ahead', 'sac', 'outpost', 'openfile', 'seventh', 'break', 'passed', 'newpass', 'lift', 'route', 'zone', 'kact', 'parry', 'fork', 'pin', 'double', 'behind0', 'block')][:3] or rl[:3]
    if order: t.append(['z_take']); t += [['z_rule', [[q]]] for q in order]
    ch.append({'at': n, 'f': 2 if endp is not None else 1, 'h': 'What to take home from this game', 't': t})
    return {'h': raw['h'], 'ev': [e * (1 if h else -1) for e in ev], 'ch': ch, 'mv': moves}

# ---------- compact form for the app
def pack(v):
    """['key', args] -> [number, args]; lists of sentences stay lists"""
    if isinstance(v, (list, tuple)):
        if v and isinstance(v[0], str) and v[0] in NUM: return [NUM[v[0]]] + [pack(x) for x in v[1:]]
        return [pack(x) for x in v]
    return NUM.get(v, v) if isinstance(v, str) and v.startswith(('j_', 'R:')) else v
COL = {'hit': 'h', 'guard': 'g', 'line': 'l', 'move': 'm', 'his': 'x', 'own': 'o', 'ok': 'k'}
S64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'
ucis = lambda L: ''.join(S64[chess.parse_square(u[:2])] + S64[chess.parse_square(u[2:4])] + {'q': '!', 'r': '#', 'b': '$', 'n': '%'}.get(u[4:], '') for u in L)
def small(E):
    """one list per field (it packs better), one entry per half-move, 0 = nothing. c: candidates [line, score, idea, verdict], lines as two letters per move"""
    sm = lambda m: ''.join(q + COL[k] for q, k in m); sa = lambda a: ''.join(x + y + COL[k] for x, y, k in a); M = E['mv']
    O = {k: [pack(m[k]) if m.get(k) else 0 for m in M] for k in ('p', 'a', 'g', 'x', 'd', 'see')}
    O['r'] = [NUM[m['r']] if 'r' in m else 0 for m in M]; O['m'] = [sm(m.get('m', [])) for m in M]; O['ar'] = [sa(m.get('ar', [])) for m in M]
    O['t'] = [[NUM[m['t'][0]], m['t'][1], ucis(m['t'][2])] + m['t'][3:] if m.get('t') else 0 for m in M]; C = [m.get('c', []) for m in M]
    O['cl'] = [' '.join(ucis(c[0]) for c in q) for q in C]; O['ce'] = [[c[1] for c in q] if q else 0 for q in C]; O['ci'] = [[pack(c[2]) for c in q] if q else 0 for q in C]; O['cv'] = [[pack(c[3]) for c in q] if q else 0 for q in C]
    return {'h': E['h'], 'ev': E['ev'], 'ch': [[c['at'], c['f'], c['h'], pack(c['t']), sm(c.get('m', [])), sa(c.get('ar', []))] for c in E['ch']], **O}

# ---------- as text, for reading
def word(a):
    if isinstance(a, list): return ' '.join(say(x) if x and isinstance(x, list) else word(x) for x in a) if a and isinstance(a[0], list) else say(a) if a and a[0] in NUM and not a[0].startswith('j_') else ', '.join(P[x] for x in a)
    if a.startswith('#'): k = a[1] if a[1] in '12' else '0'; return plan(a.lstrip('#12'))[int(k)]
    one = lambda s: (WORD[SYM.index(s[0])] + ' on ' + s[2:]) if re.match(r'^[PNBRQK]@', s) else WORD[SYM.index(s)] if s in list('PNBRQK') else s
    L = [one(s) for s in a.split('|')]; return ', '.join(L[:-1]) + ' and ' + L[-1] if len(L) > 1 else L[0]
def say(s, O='{O}', i=0):
    t = P[s[0]] if s[0] in P else RULES[s[0][2:]]; t = t if isinstance(t, str) else t[i % len(t)]
    for k, a in enumerate(s[1:]): t = t.replace('{%d}' % k, word(a))
    return t
def show(E, sans):
    L = []; J = lambda v: ' '.join(say(x, i=len(L)) for x in v); ch = {c['at']: c for c in E['ch']}
    for p in range(len(sans) + 1):
        if p in ch: L.append(f"\n## {ch[p]['h']}"); L += ['   ' + say(t) for t in ch[p]['t']]
        if p == len(sans): break
        m = E['mv'][p]; L.append(f"{p // 2 + 1}{'.' if p % 2 == 0 else '...'}{sans[p]}   [{E['ev'][p] / 100:+.1f} -> {E['ev'][p + 1] / 100:+.1f}]")
        if 'see' in m: L.append('   SEE  ' + say(m['see'], i=p))
        for c in m.get('c', []): L.append(f"     - {c[0][0]} | {J(c[2])} | {' '.join(c[0][1:])} | {J(c[3])} {c[1] / 100:+.1f}")
        for k, n in (('d', 'WHY'), ('p', 'PURP'), ('a', 'WORK'), ('g', 'PLAN'), ('x', 'MISS')):
            if m.get(k): L.append(f'   {n} ' + J(m[k]))
        if m.get('t'): L.append(f"   LINE {m['t'][0]} {' '.join(m['t'][2])}")
        if m.get('r'): L.append('   RULE ' + say([m['r']], i=p))
    return '\n'.join(L)

def main():
    a = argparse.ArgumentParser(); a.add_argument('raw', nargs='+'); a.add_argument('--out'); a.add_argument('--games'); a.add_argument('--show', action='store_true'); a.add_argument('--few', type=int, default=0); o = a.parse_args()
    meta = json.load(open(f'{APP}/study/data/meta.json')); want = set(o.games.split(',')) if o.games else None; n = bad = size = 0; chunk = {}
    for f in sorted(x for r in o.raw for x in glob.glob(r)):
        res = {}
        for i, raw in json.load(gzip.open(f)).items():
            if want and i not in want: continue
            if o.few and n >= o.few: break
            g = meta['games'][int(i)]; c = int(i) // meta['chunk']
            if c not in chunk: chunk.clear(); chunk[c] = json.load(open(f'{APP}/study/data/moves/{c:02d}.json'))
            sans = chunk[c][int(i) - c * meta['chunk']][3].split(' ')
            try: E = explain(int(i), g, raw, sans, meta['openings'][g[0]], g[5], (meta['players'][g[2]], meta['players'][g[3]]))
            except Exception as e:
                bad += 1; print('FAILED', i, repr(e), file=sys.stderr)
                if want or bad < 3: import traceback; traceback.print_exc()
                continue
            n += 1; res[i] = small(E)
            if o.show: print(f'##### game {i}\n' + show(E, sans))
        if o.out and res: os.makedirs(o.out, exist_ok=True); json.dump(res, gzip.open(os.path.join(o.out, os.path.basename(f).replace('raw', 'lab')), 'wt'), separators=(',', ':'), ensure_ascii=False)
    print(n, 'games', bad, 'failed', file=sys.stderr)
if __name__ == '__main__': main()
