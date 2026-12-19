"""Checkmate lessons M38-M76 and their unlimited practice packs.

A board is used in a lesson only if its final mate passes the pattern test below (or it comes from the
Lichess pack of that exact pattern), and every caption is written from that final position.
"""
import glob
import json
import os
import re

import chess

from tactics_common import P, R, X, Q

HERE = os.path.dirname(os.path.abspath(__file__))
PACKS = os.path.join(HERE, '..', 'practice', 'lichess')
NAME = {1: 'pawn', 2: 'knight', 3: 'bishop', 4: 'rook', 5: 'queen', 6: 'king'}
sq = chess.square_name
PAWN, KNIGHT, BISHOP, ROOK, QUEEN, KING = range(1, 7)


def side(c):
    return 'White' if c else 'Black'


# ---------------------------------------------------------------- the final position
class M:
    def __init__(self, b):
        self.b = b
        self.w = not b.turn                                  # winner
        self.k = b.king(b.turn)
        self.kf, self.kr = chess.square_file(self.k), chess.square_rank(self.k)
        self.edge = self.kf in (0, 7) or self.kr in (0, 7)
        self.corner = self.kf in (0, 7) and self.kr in (0, 7)
        self.back = self.kr == (7 if self.w else 0)
        self.checkers = list(b.checkers())
        self.c = self.checkers[0]
        self.ct = b.piece_type_at(self.c)
        self.ring = list(chess.SquareSet(chess.BB_KING_ATTACKS[self.k]))
        self.own = [s for s in self.ring if b.color_at(s) == b.turn]
        nk = b.copy(stack=False)
        nk.remove_piece_at(self.k)
        self.nk = nk

    def dist(self, a, b=None):
        return chess.square_distance(a, self.k if b is None else b)

    def pieces(self, t):
        return list(self.b.pieces(t, self.w))

    def guards(self, s):
        return list(self.nk.attackers(self.w, s))

    def support(self, t=None):
        return [x for x in self.guards(self.c) if t is None or self.b.piece_type_at(x) == t]

    def covered_by(self, x):
        return [s for s in self.ring if x in self.nk.attackers(self.w, s) and s not in self.own]

    def diag(self, a, b):
        return abs(chess.square_file(a) - chess.square_file(b)) == abs(chess.square_rank(a) - chess.square_rank(b))

    def orth(self, a, b):
        return chess.square_file(a) == chess.square_file(b) or chess.square_rank(a) == chess.square_rank(b)

    def knight_step(self, a, b):
        return bool(chess.BB_KNIGHT_ATTACKS[a] & chess.BB_SQUARES[b])

    def rel(self, s):
        """rank of a square counted from the winner's side, 1-8"""
        return chess.square_rank(s) + 1 if self.w else 8 - chess.square_rank(s)


def helper(m, t, far=1):
    return [x for x in m.support(t) if m.dist(x, m.c) >= far]


def adj(m):
    return m.dist(m.c) == 1


DET = {
    'cc_anson': lambda m: m.corner and adj(m) and m.ct in (ROOK, QUEEN) and helper(m, BISHOP, 3),
    'cc_bannister': lambda m: m.ct == BISHOP and any(m.covered_by(q) for q in m.pieces(QUEEN))
        and not any(m.covered_by(n) for n in m.pieces(KNIGHT)),
    'cc_blackburne': lambda m: m.ct == BISHOP and m.back and any(m.covered_by(n) for n in m.pieces(KNIGHT))
        and any(m.covered_by(x) for x in m.pieces(BISHOP) if x != m.c),
    'cc_damiano': lambda m: m.ct == QUEEN and adj(m) and m.edge and (
        any(m.rel(x) == 6 for x in m.support(PAWN)) or helper(m, BISHOP, 2)),
    'cc_pawn': lambda m: m.ct == PAWN,
    'cc_diag': lambda m: m.ct == QUEEN and m.diag(m.c, m.k) and len(m.own) >= 3,
    'cc_greco': lambda m: m.corner and m.ct in (ROOK, QUEEN) and chess.square_file(m.c) == m.kf and m.dist(m.c) >= 2
        and any(m.covered_by(x) for x in m.pieces(BISHOP)) and any(m.b.piece_type_at(s) == PAWN for s in m.own),
    'cc_legal': lambda m: m.ct == KNIGHT and len(m.pieces(KNIGHT)) == 2 and any(m.covered_by(x) for x in m.pieces(BISHOP))
        and any(m.covered_by(n) for n in m.pieces(KNIGHT) if n != m.c) and not m.edge,
    'cc_lolli': lambda m: m.ct == QUEEN and adj(m) and m.rel(m.c) == 7 and chess.square_file(m.c) in (1, 6)
        and any(m.rel(x) == 6 for x in m.support(PAWN)),
    'cc_maxlange': lambda m: m.ct == QUEEN and adj(m) and helper(m, BISHOP, 2) and m.back,
    'cc_mayet': lambda m: m.ct == ROOK and adj(m) and m.kf in (6, 7, 0, 1) and chess.square_file(m.c) in (0, 7)
        and helper(m, BISHOP, 2),
    'cc_ladder': lambda m: m.ct in (ROOK, QUEEN) and m.edge and m.dist(m.c) >= 2 and not m.own and any(
        x != m.c and m.b.piece_type_at(x) in (ROOK, QUEEN) and len(m.covered_by(x)) >= 2 and m.dist(x) >= 2
        for x in m.pieces(ROOK) + m.pieces(QUEEN)),
    'cc_reti': lambda m: len(m.checkers) == 2 and {m.b.piece_type_at(x) for x in m.checkers} == {BISHOP, ROOK},
    'cc_fitted': lambda m: m.ct == QUEEN and adj(m) and m.diag(m.c, m.k) and len(m.own) >= 2 and m.support(),
    'cc_stair': lambda m: m.ct in (QUEEN, BISHOP) and m.diag(m.c, m.k) and m.dist(m.c) >= 3
        and any(m.covered_by(x) for x in m.pieces(BISHOP) + m.pieces(QUEEN) if x != m.c) and len(m.own) <= 1,
    'cc_crossbow': lambda m: m.ct == BISHOP and any(m.knight_step(x, m.k) and len(m.covered_by(x)) >= 2
                                                    for x in m.pieces(QUEEN)),
    'cc_coffin': lambda m: m.ct == ROOK and any(m.diag(q, m.c) and m.knight_step(q, m.k)
                                                and m.dist(m.c) <= 2 and len(m.covered_by(q)) >= 2
                                                for q in m.pieces(QUEEN)),
    'cc_kingrook': lambda m: m.ct == ROOK and m.edge and not m.pieces(QUEEN) and not m.pieces(KNIGHT)
        and not m.pieces(BISHOP) and len(m.pieces(ROOK)) == 1 and m.covered_by(m.b.king(m.w)),
    'cc_support': lambda m: m.ct == QUEEN and adj(m) and len(m.support()) == 1,
    'cc_xray': lambda m: m.ct in (ROOK, QUEEN) and m.back and helper(m, BISHOP, 4),
}


# ---------------------------------------------------------------- the puzzles
class F:
    def __init__(self, pid, fen, moves, rating):
        self.id, self.fen, self.uci, self.rating = pid, fen, moves, rating
        b = chess.Board(fen)
        self.me = b.turn
        self.men = len(b.piece_map())
        self.mv, self.san, self.flags = [], [], []
        for u in moves.split():
            m = chess.Move.from_uci(u)
            self.mv.append(m)
            cap = b.is_capture(m)
            p = b.piece_type_at(m.from_square)
            self.san.append(b.san(m))
            b.push(m)
            self.flags.append((p, cap, b.is_check()))
        self.final = b
        self.n = len(self.mv)


def load_mates():
    """Every puzzle of the saved packs that ends in mate, plus the worked lines of the reference lessons."""
    seen, by_pack = {}, {}
    for path in glob.glob(os.path.join(PACKS, '*.json')):
        name = os.path.basename(path)[:-5]
        if name == 'index' or name.startswith('cc_'):
            continue
        for pid, fen, moves, rating in json.load(open(path, encoding='utf-8')):
            if pid not in seen:
                f = F(pid, fen, moves, rating)
                seen[pid] = f if f.final.is_checkmate() and f.n % 2 else None
            if seen[pid]:
                by_pack.setdefault(name, []).append(seen[pid])
    mates = [f for f in seen.values() if f]
    return mates, by_pack


MATES, BY_PACK = load_mates()
for f in MATES:
    f.m = M(f.final)


def legal_line(f):
    """Legal's mate: queen gone, a bishop check in the line, the mated king still near home."""
    return f.n >= 3 and not f.m.pieces(QUEEN) and f.m.rel(f.m.k) >= 6 and any(
        p == BISHOP and chk for p, _, chk in f.flags[::2])


def pool(source):
    if source.startswith('cc_'):
        return [f for f in MATES if (source == 'cc_reti' or len(f.m.checkers) == 1) and DET[source](f.m)
                and (source != 'cc_legal' or legal_line(f))]
    if source == 'any':
        return MATES
    if source == 'combo':
        return [f for f in MATES if f.n >= 5]
    if source == 'net':
        return [f for f in MATES if f.n >= 3]
    return BY_PACK.get(source, [])


W = {
    'any': lambda f: True,
    'one': lambda f: f.n == 1,
    'mid': lambda f: f.n == 3,
    'long': lambda f: f.n >= 5,
    'check': lambda f: f.n >= 3 and f.flags[0][2],
    'quiet': lambda f: f.n >= 3 and not f.flags[0][2] and not f.flags[0][1],
    'cap': lambda f: f.flags[0][1],
    'sac': lambda f: f.n >= 3 and f.mv[1].to_square == f.mv[0].to_square and f.flags[0][0] in (2, 3, 4, 5),
    'black': lambda f: not f.me,
    'queen': lambda f: f.flags[0][0] == 5,
    'rook': lambda f: f.flags[0][0] == 4,
    'knight': lambda f: f.flags[0][0] == 2,
    'bishop': lambda f: f.flags[0][0] == 3,
    'pawn': lambda f: f.flags[0][0] == 1,
    'dcheck': lambda f: double_check(f),
    'pinned': lambda f: any(f.final.is_pinned(f.final.turn, s) for s in f.final.attackers(f.final.turn, f.m.c)),
    'h7': lambda f: f.n >= 3 and f.mv[0].to_square == (chess.H7 if f.me else chess.H2) and f.flags[0][2],
    'queensac': lambda f: f.n >= 3 and f.flags[0][0] == 5 and W['sac'](f),
}


W.update({
    'knightbishop': lambda f: f.m.ct == KNIGHT and len(f.m.checkers) == 1 and any(f.m.covered_by(x) for x in f.m.pieces(BISHOP))
        and not any(f.m.covered_by(x) for x in f.m.pieces(QUEEN) + f.m.pieces(ROOK)),
    'rookpawn': lambda f: f.m.corner and f.m.ct in (KNIGHT, BISHOP) and any(f.m.covered_by(x) for x in f.m.pieces(ROOK))
        and any(f.m.covered_by(x) for x in f.m.pieces(PAWN)),
})


def double_check(f):
    b = chess.Board(f.fen)
    for i, m in enumerate(f.mv):
        b.push(m)
        if i % 2 == 0 and len(b.checkers()) == 2:
            return True
    return False


def anatomy(b):
    """Why the final position is mate, square by square."""
    m = M(b)
    who = ' and the '.join('%s on %s' % (NAME[b.piece_type_at(x)], sq(x)) for x in m.checkers)
    covered = {}
    for s in m.ring:
        if s not in m.own:
            g = m.guards(s)
            if g:
                covered.setdefault(g[0], []).append(sq(s))
    text = 'Mate: the %s checks the king on %s.' % (who, sq(m.k))
    if m.own:
        text += ' Its own pieces fill %s.' % ', '.join(sorted(sq(s) for s in m.own))
    for x, lst in covered.items():
        text += ' The %s on %s covers %s.' % (NAME[b.piece_type_at(x)], sq(x), ', '.join(sorted(lst)))
    if len(m.checkers) == 1:
        s = m.support()
        if m.dist(m.c) == 1 and s:
            text += ' The king cannot take: the %s on %s guards %s.' % (NAME[b.piece_type_at(s[0])], sq(s[0]), sq(m.c))
    return text


def mating_moves(fen):
    b = chess.Board(fen)
    out = []
    for m in b.legal_moves:
        b.push(m)
        if b.is_checkmate():
            out.append(m.uci())
        b.pop()
    return out


def slide(f):
    b = chess.Board(f.fen)
    m = f.mv[0]
    moves = (f.n + 1) // 2
    cap = '%s to move: mate in %d, starting with %s. %s' % (side(f.me), moves, f.san[0], anatomy(f.final))
    if f.id == 'mLegal':
        cap = ('White plays Nxe5 although the knight is pinned. If Black takes the queen, Bxf7+ and Nd5# follow. '
               'Black can also just take the knight, so calculate it first. ' + anatomy(f.final))
    d = R(f.fen, cap, [(sq(m.from_square), sq(m.to_square), 'pick', f.san[0])], [('good', sq(m.to_square))])
    d['line'] = f.uci
    return d


def task(title, f, pt):
    moves = (f.n + 1) // 2
    ans = [f.uci.split()[0]]
    if f.n == 1:
        ans = ans + [u for u in mating_moves(f.fen) if u not in ans]
    e = X(title, 'move', pt, f.fen, '%s to move. Find the mate in %d.' % (side(f.me), moves), ans[0],
          'Line: %s. %s' % (' '.join(f.san), anatomy(f.final)), 'Start with your checks. Look at your %s.' % NAME[f.flags[0][0]])
    if f.id == 'mLegal':
        e['task'] = 'White to move. Your f3 knight is pinned. Find the move that leads to mate if Black takes your queen.'
    e['ans'] = ans
    e['real'] = True
    e['line'] = f.uci
    return e


report = []


def pick(mid, source, way, used, everything, count=2):
    def best(lst, test):
        out = sorted((f for f in lst if f.id not in used and test(f)), key=lambda f: (f.men * 40 + f.rating, f.id))
        return out[:count]

    got = best(MATES if way == 'knightbishop' else everything, W[way])   # a cousin pattern: look in all mates
    if not got:
        report.append('%s: no "%s" board, used another of the same pattern' % (mid, way))
        got = best(everything, W['any'])[:1]
    if not got:                                   # a rare pattern with few positions: show one again
        got = sorted((f for f in everything if W[way](f)), key=lambda f: (f.men * 40 + f.rating, f.id))[:1] \
            or sorted(everything, key=lambda f: (f.men * 40 + f.rating, f.id))[pick.again % len(everything):][:1]
        pick.again += 1
    used.update(f.id for f in got)
    return got


pick.again = 0

# Points whose own pattern pool has no fitting position: (lesson, start of heading) -> what the board must really show
def _bishop_in(f):
    return f.final.piece_type_at(f.m.c) == BISHOP or any(f.m.covered_by(x) for x in f.m.pieces(BISHOP))


def _knight_first(f):
    return (f.flags[0][0] == KNIGHT and f.mv[0].to_square == (chess.G5 if f.me else chess.G4) and f.n >= 3 and _bishop_in(f)
            and chess.square_file(f.m.k) >= 5)


def _pawn_block(f):
    if f.n < 3 or f.flags[0][0] != BISHOP or not f.flags[0][2] or f.flags[1][0] != PAWN or f.flags[1][1]:
        return False
    k = chess.Board(f.fen).king(not f.me)
    return bool(chess.between(f.mv[0].to_square, k) & chess.BB_SQUARES[f.mv[1].to_square]) and _bishop_in(f)


def _h7_sac(f):
    return (f.n >= 3 and f.mv[0].to_square == (chess.H7 if f.me else chess.H2) and f.flags[0][0] in (BISHOP, ROOK)
            and f.flags[0][2] and f.mv[1].to_square == f.mv[0].to_square and chess.square_file(f.m.c) == 7)


def forced(b, n):
    """Can the side to move mate in n moves against every reply?"""
    for m in b.legal_moves:
        b.push(m)
        ok = b.is_checkmate() or (n > 1 and not b.is_game_over() and all(_after(b, r, n - 1) for r in list(b.legal_moves)))
        b.pop()
        if ok:
            return True
    return False


def _after(b, r, n):
    b.push(r)
    ok = forced(b, n)
    b.pop()
    return ok


def built(pid, fen, line, mate_in=None):
    f = F(pid, fen, line, 900)
    assert f.final.is_checkmate(), pid
    assert mate_in is None or forced(chess.Board(fen), mate_in), pid
    f.m = M(f.final)
    return f


# Legal's mate from the queen offer (the mate follows only if Black takes the queen)
LEGAL = built('mLegal', 'rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5',
              'f3e5 g4d1 c4f7 e8e7 c3d5')
# the pawn waits on f6 while the queen gets to h6 quietly; every reply is mated on g7
LURK = built('mLurk', '5rk1/pp3p1p/5Pp1/8/8/8/PP1Q1PPP/6K1 w - - 0 1', 'd2h6 f8e8 h6g7', mate_in=2)

SPECIAL = {
    ('M39', 'count before'): lambda f: f.n == 1 and not f.m.own,
    ('M39', 'use his own'): lambda f: f.n == 1 and len(f.m.own) >= 2,
    ('M46', 'bring the knight'): _knight_first,
    ('M46', 'he can push'): _pawn_block,
    ('M55', 'The sacrifice on h7'): _h7_sac,
    ('M55', 'he can step out'): lambda f: bool(DET['cc_greco'](f.m)) and f.n >= 3 and any(
        (chess.G8 if f.me else chess.G1) in f.m.covered_by(x) for x in f.m.pieces(BISHOP)),
    ('M58', 'The pin is only'): [LEGAL],
    ('M59', 'Keep the pawn'): [LURK],
}


def special(mid, head):
    for (m, start), test in SPECIAL.items():
        if m == mid and head.startswith(start):
            if isinstance(test, list):
                return test
            found = sorted((f for f in MATES if test(f)), key=lambda f: (f.men * 40 + f.rating, f.id))[:4]
            if not found:
                report.append('%s: nothing fits "%s"' % (mid, head))
            return found
    return None


def build(block):
    lines = block.strip().split('\n')
    mid, unit, title, source, _ = lines[0].split('|')
    theme = source if source not in ('combo', 'net', 'any') else 'mateIn3' if source != 'any' else 'mateIn2'
    look, secs, quiz = [], {'C': [], 'T': [], 'F': []}, []
    for ln in lines[1:]:
        tag, rest = ln[0], ln[2:]
        if tag == 'L':
            look.append(rest)
        elif tag == 'Q':
            q, right, a, b, c = rest.split('|')
            quiz.append(Q(q, right, a, b, c, right + '.', len(quiz)))
        elif tag in secs:
            secs[tag].append(rest.split('|'))
    everything = pool(source)
    used, sections, ex, pt, trick = set(), [], [], 0, 0
    later = []                                                # tasks are chosen after every slide has its board
    for tag, label in (('C', 'the concept'), ('T', 'how to find it'), ('F', 'before you play it')):
        points = []
        for head, bullets, way in secs[tag]:
            own = special(mid, head)
            boards = own[:2] if own else pick(mid, source, way, used, everything)
            if not boards:
                report.append('%s: point "%s" has no board and is left out' % (mid, head))
                continue
            pt += 1
            if tag == 'T':
                trick += 1
                head = 'Trick %d: %s' % (trick, head)
            text = head + '\n' + '\n'.join('- ' + x.strip() for x in bullets.split(';'))
            points.append(P(text, [slide(f) for f in boards], theme))
            later.append((pt, way, boards, own))
        if points:
            sections.append(('%s: %s' % (title, label), points))
    for pt, way, boards, own in later:                              # practise on positions not shown above, if any are left
        fresh = sorted((f for f in everything if f.id not in used and W[way](f)), key=lambda f: (f.men * 40 + f.rating, f.id))[:2]
        used.update(f.id for f in fresh)
        if own:
            fresh = own[2:4]
        ex += [task(title, f, pt) for f in (fresh or boards)]
    return {'id': mid, 'part': 8, 'title': title, 'themes': [theme], 'gym': theme, 'look': look,
            'sections': sections, 'ex': ex, 'quiz': quiz}


BLOCKS = open(os.path.join(HERE, 'mates_text.txt'), encoding='utf-8').read().split('=== ')[1:]


def write_packs():
    """Unlimited practice for the patterns that have no Lichess theme of their own."""
    idxf = os.path.join(PACKS, 'index.json')
    idx = json.load(open(idxf, encoding='utf-8'))
    counts = {}
    for block in BLOCKS:
        source = block.split('\n')[0].split('|')[3]
        if not source.startswith('cc_'):
            continue
        lst = sorted(pool(source), key=lambda f: (f.rating, f.id))
        json.dump([[f.id, f.fen, f.uci, f.rating] for f in lst],
                  open(os.path.join(PACKS, source + '.json'), 'w', encoding='utf-8'), separators=(',', ':'))
        idx['themes'][source] = len(lst)
        counts[source] = len(lst)
    json.dump(idx, open(idxf, 'w', encoding='utf-8'), separators=(',', ':'))
    return counts


L = {}
for _b in BLOCKS:
    _l = build(_b)
    L[_l['id']] = _l
