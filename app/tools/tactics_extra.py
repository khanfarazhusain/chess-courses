"""Extra detail points for M16-M37.

Every board is picked by a test on the position and its caption is written from
the same facts, so what a point says is what the board shows.
"""
import glob
import json
import os

import chess

HERE = os.path.dirname(os.path.abspath(__file__))
NAME = {1: 'pawn', 2: 'knight', 3: 'bishop', 4: 'rook', 5: 'queen', 6: 'king'}
VAL = {1: 1, 2: 3, 3: 3, 4: 5, 5: 9, 6: 100}

PACK = {}
for path in glob.glob(os.path.join(HERE, '..', 'practice', 'lichess', '*.json')):
    data = json.load(open(path, encoding='utf-8'))
    if isinstance(data, list) and data and len(data[0]) == 4:
        PACK[os.path.basename(path)[:-5]] = data

sq = chess.square_name


def side(c):
    return 'White' if c else 'Black'


class F:
    """Facts of one puzzle line."""

    def __init__(self, pid, fen, moves):
        self.id = pid
        self.boards = [chess.Board(fen)]
        self.mv, self.san = [], []
        for u in moves.split():
            b = self.boards[-1].copy()
            m = chess.Move.from_uci(u)
            self.san.append(b.san(m))
            b.push(m)
            self.mv.append(m)
            self.boards.append(b)
        b, m = self.boards[0], self.mv[0]
        self.me = b.turn
        self.p = b.piece_type_at(m.from_square)
        self.cap = chess.PAWN if b.is_en_passant(m) else b.piece_type_at(m.to_square)
        self.check = self.boards[1].is_check()
        self.quiet = not self.check and not self.cap and not m.promotion
        self.mate = self.boards[-1].is_checkmate()
        self.n = len(self.mv)
        self.men = len(b.piece_map())
        # our later captures: (ply index, victim type, square)
        self.wins = [(i, self.boards[i].piece_type_at(self.mv[i].to_square), self.mv[i].to_square)
                     for i in range(0, self.n, 2) if self.boards[i].piece_type_at(self.mv[i].to_square)]
        self.best = max([v for _, v, _ in self.wins], key=VAL.get, default=None)
        self.recap = self.n > 1 and self.mv[1].to_square == m.to_square
        self.sac = self.recap and VAL[self.p] > VAL.get(self.cap, 0)

    def opened(self):
        """(our slider, target square) uncovered by the first move."""
        b, a, m = self.boards[0], self.boards[1], self.mv[0]
        for t in (chess.BISHOP, chess.ROOK, chess.QUEEN):
            for s in a.pieces(t, self.me):
                if s == m.to_square:
                    continue
                for x in a.attacks(s) & ~b.attacks(s):
                    v = a.piece_at(x)
                    if v and v.color != self.me and v.piece_type > 1 and m.from_square in chess.SquareSet(chess.between(s, x)):
                        return s, x
        return None

    def deflected(self):
        """Enemy piece that answered move 1 and so stopped guarding what move 3 uses."""
        if self.n < 3:
            return None
        b, reply, third = self.boards[1], self.mv[1], self.mv[2]
        d, t = reply.from_square, third.to_square
        if (self.boards[2].piece_type_at(t) or third.promotion or self.boards[3].is_checkmate()) and t != reply.to_square and t in b.attacks(d) and t not in self.boards[2].attacks(reply.to_square):
            return d, t
        return None

    def decoyed(self):
        """Enemy king or queen dragged onto our first square and punished there."""
        if self.n < 3 or not self.recap:
            return None
        who = self.boards[1].piece_type_at(self.mv[1].from_square)
        after, third = self.boards[3], self.mv[2]
        x = self.mv[0].to_square
        if who == chess.KING and after.is_check():
            return who, x
        if who in (chess.QUEEN, chess.ROOK) and self.n > 4 and self.mv[4].to_square == x:
            return who, x
        if who in (chess.QUEEN, chess.ROOK) and x in after.attacks(third.to_square):
            return who, x
        return None

    def removed(self):
        """Move 1 takes a guard in a fair trade; a later move takes what it guarded."""
        if not self.cap or VAL[self.cap] > VAL[self.p]:
            return None
        b, x = self.boards[0], self.mv[0].to_square
        for i, v, t in self.wins:
            if i and VAL[v] >= 3 and t != x and b.color_at(t) == (not self.me) and t in b.attacks(x):
                return x, t
        return None

    def overloaded(self):
        """One enemy piece guarding both our first and third target."""
        if self.n < 3:
            return None
        b = self.boards[0]
        a, c = self.mv[0].to_square, self.mv[2].to_square
        if a == c or not all(b.color_at(x) == (not self.me) for x in (a, c)):
            return None
        for d, p in b.piece_map().items():
            if p.color != self.me and p.piece_type in (2, 3, 4, 5) and d not in (a, c) and a in b.attacks(d) and c in b.attacks(d):
                return d, a, c
        return None

    def cleared(self):
        """Square or line vacated by one of our pieces and used by another."""
        x = self.mv[0].from_square
        for i in range(2, self.n, 2):
            m = self.mv[i]
            if m.from_square != self.mv[0].to_square and (x == m.to_square or x in chess.SquareSet(chess.between(m.from_square, m.to_square))):
                return x, i
        return None

    def interfered(self):
        """Move 1 lands between an enemy line piece and a square it guarded."""
        b, x = self.boards[0], self.mv[0].to_square
        for t in (chess.BISHOP, chess.ROOK, chess.QUEEN):
            for s in b.pieces(t, not self.me):
                for i in range(0, self.n, 2):
                    y = self.mv[i].to_square
                    if x in chess.SquareSet(chess.between(s, y)) and y in b.attacks(s):
                        return s, x, y
        return None

    def trapped(self):
        """A valuable enemy piece with no safe square after move 1, then taken."""
        if self.n < 3:
            return None
        a, t = self.boards[1], self.mv[2].to_square
        p = self.boards[2].piece_at(t)
        if not p or p.piece_type not in (chess.QUEEN, chess.ROOK, chess.BISHOP, chess.KNIGHT):
            return None
        s = t if a.piece_type_at(t) == p.piece_type else self.mv[1].from_square
        if a.is_check() or not a.piece_at(s) or a.piece_at(s).color == self.me or s not in (t, self.mv[1].from_square):
            return None
        if not a.attackers(self.me, s):
            return None
        for m in a.legal_moves:
            if m.from_square == s and not a.attackers(self.me, m.to_square):
                return None
        return s,

    def promo(self):
        return next((i for i in range(0, self.n, 2) if self.mv[i].promotion), None)


# ----- caption: always built from the facts
def say(f, extra=''):
    m, b = f.mv[0], f.boards[0]
    s = '%s plays %s: the %s ' % (side(f.me), f.san[0], NAME[f.p])
    if f.cap:
        s += 'takes the %s on %s' % (NAME[f.cap], sq(m.to_square))
    else:
        s += 'goes to %s' % sq(m.to_square)
    s += ' with check.' if f.check else '.'
    if extra:
        s += ' ' + extra
    elif f.mate:
        s += ' The line ends in mate.'
    elif f.best:
        s += ' Later the %s is won.' % NAME[f.best]
    return s


def piece_at(f, i, s):
    return '%s %s' % (NAME[f.boards[i].piece_type_at(s)], sq(s))


# ----- a theme fact gives (squares to mark, sentence) or None
def t_open(f):
    r = f.opened()
    if r:
        s, x = r
        return ([s, f.mv[0].from_square, x], 'The %s steps off the line, so the %s now hits the %s.'
                % (NAME[f.p], piece_at(f, 1, s), piece_at(f, 1, x)))


def t_disc(f):
    a = f.boards[1]
    ch = list(a.checkers())
    if len(ch) == 1 and ch[0] != f.mv[0].to_square:
        k = a.king(not f.me)
        return ([ch[0], f.mv[0].from_square, k], 'The check comes from the %s, not from the piece that moved.' % piece_at(f, 1, ch[0]))


def t_double(f):
    a = f.boards[1]
    ch = list(a.checkers())
    if len(ch) == 2:
        return ([ch[0], ch[1], a.king(not f.me)], 'Two pieces give check at once, so only the king may move.')


def t_windmill(f):
    if f.n >= 5:
        d = [i for i in range(0, f.n, 2) if len(f.boards[i + 1].checkers()) and f.mv[i].to_square not in f.boards[i + 1].checkers()]
        direct = [i for i in range(0, f.n, 2) if f.mv[i].to_square in f.boards[i + 1].checkers()]
        if d and direct:
            return ([f.mv[d[0]].from_square if d[0] == 0 else f.mv[0].to_square], 'Direct and discovered checks take turns: the two arms of a windmill.')


def t_remove(f):
    r = f.removed()
    if r:
        x, t = r
        return ([x, t], 'The %s on %s guarded %s, and that guard is now gone.' % (NAME[f.cap], sq(x), sq(t)))


def t_deflect(f):
    r = f.deflected()
    if r:
        d, t = r
        return ([d, t], 'The %s guards %s; it has to answer on %s and leaves that job.'
                % (piece_at(f, 1, d), sq(t), sq(f.mv[1].to_square)))


def t_decoy(f):
    r = f.decoyed()
    if r:
        who, x = r
        return ([f.mv[1].from_square, x], 'The %s is pulled to %s, where it can be hit.' % (NAME[who], sq(x)))


def t_over(f):
    r = f.overloaded()
    if r:
        d, a, c = r
        return ([d, a, c], 'The %s guards both %s and %s, and cannot keep both.' % (piece_at(f, 0, d), sq(a), sq(c)))


def t_clear(f):
    r = f.cleared()
    if r:
        x, i = r
        return ([x, f.mv[i].from_square], 'The %s leaves %s, and %s then uses that road.' % (NAME[f.p], sq(x), f.san[i]))


def t_interf(f):
    r = f.interfered()
    if r:
        s, x, y = r
        return ([s, x, y], 'On %s the %s cuts the %s off from %s.' % (sq(x), NAME[f.p], piece_at(f, 0, s), sq(y)))


def t_trap(f):
    r = f.trapped()
    if r:
        s = r[0]
        return ([s], 'The %s has no safe square left.' % piece_at(f, 1, s))


def t_between(f):
    if f.check and f.n >= 3 and f.wins and f.wins[-1][0] >= 2:
        i, v, t = f.wins[-1]
        return ([f.mv[0].from_square, t], 'The check comes first, then the %s on %s falls.' % (NAME[v], sq(t)))


def t_desp(f):
    b = f.boards[0]
    hit = [a for a in b.attackers(not f.me, f.mv[0].from_square) if VAL[b.piece_type_at(a)] < VAL[f.p] or not b.attackers(f.me, f.mv[0].from_square)]
    if hit and f.cap and f.recap and f.n >= 3:
        return ([hit[0], f.mv[0].from_square, f.mv[0].to_square], 'The %s was attacked already, so it takes something before it is captured.' % NAME[f.p])


def t_under(f):
    b, x = f.boards[0], f.mv[0].to_square
    if f.p == chess.PAWN and f.cap == chess.PAWN:
        for s in b.attacks(x) & chess.SquareSet(b.occupied_co[not f.me]):
            if b.attacks(x).__contains__(s):
                return ([x, s], 'The pawn on %s was holding up the %s; the pawn break removes it.' % (sq(x), piece_at(f, 0, s)))


def t_sac(f):
    k = f.boards[0].king(not f.me)
    if f.sac and chess.square_distance(f.mv[0].to_square, k) <= 2:
        return ([f.mv[0].to_square, k], 'A sacrifice right next to the king.')


def t_back(f):
    k = f.boards[-1].king(not f.me)
    if f.mate and chess.square_rank(k) == (7 if f.me else 0):
        p = f.boards[-1].piece_type_at(f.mv[-1].to_square)
        if p in (chess.ROOK, chess.QUEEN) and chess.square_rank(f.mv[-1].to_square) == chess.square_rank(k):
            return ([f.boards[0].king(not f.me)], 'The king is stuck on its back rank and a heavy piece mates there.')


def t_promo(f):
    i = f.promo()
    if i is not None:
        return ([f.mv[i].from_square], 'The pawn on %s promotes with %s.' % (sq(f.mv[i].from_square), f.san[i]))


def t_under_promo(f):
    i = f.promo()
    if i is not None and f.mv[i].promotion != chess.QUEEN:
        return ([f.mv[i].from_square], 'Not a queen: the pawn becomes a %s with %s.' % (NAME[f.mv[i].promotion], f.san[i]))


def t_quiet(f):
    if f.quiet and f.n >= 3:
        return ([f.mv[0].from_square, f.mv[0].to_square], 'No check and no capture, yet the threat cannot be met.')


def t_end(f):
    if f.men <= 9:
        return ([f.mv[0].from_square], 'Few pieces: every move counts.')


def t_counter(f):
    b, a = f.boards[0], f.boards[1]
    hit = [s for s, p in b.piece_map().items() if p.color == f.me and p.piece_type > 1
           and p.piece_type < 6 and any(b.piece_type_at(x) == 1 for x in b.attackers(not f.me, s))]
    if hit and f.mv[0].from_square not in hit and (f.check or f.cap) and f.mv[0].to_square not in b.attackers(not f.me, hit[0]):
        return ([hit[0]], 'The %s is attacked by a pawn, but the reply is a bigger threat instead of a retreat.' % piece_at(f, 0, hit[0]))


def t_defend(f):
    if f.boards[0].is_check() or (f.quiet and f.men <= 16):
        return ([f.boards[0].king(f.me)], 'The side to move saves itself with an exact move.')


def t_draw(f):
    last, b = f.boards[-1], f.boards[0]
    if last.is_stalemate():
        return ([last.king(last.turn)], 'The line ends in stalemate.')
    pts = lambda c: sum(VAL[p.piece_type] for p in b.piece_map().values() if p.color == c and p.piece_type < 6)
    checks = sum(f.boards[i + 1].is_check() for i in range(0, f.n, 2))
    if checks >= 2 and pts(f.me) <= pts(not f.me) - 3 and not f.mate:
        return ([b.king(not f.me)], 'Behind in material, the checks win something back or keep the draw alive.')


def t_block(f):
    b, m, x = f.boards[0], f.mv[0], f.mv[0].to_square
    ahead = x + 8 if f.me else x - 8          # an enemy pawn there wants to step onto x
    if not f.cap and f.p != chess.PAWN and 0 <= ahead < 64 and b.piece_type_at(ahead) == 1 and b.color_at(ahead) != f.me:
        return ([x, ahead], 'The %s stands right in front of the pawn on %s.' % (NAME[f.p], sq(ahead)))


def t_blockcheck(f):
    b, x = f.boards[0], f.mv[0].to_square
    ch = list(b.checkers())
    if len(ch) == 1 and x in chess.SquareSet(chess.between(ch[0], b.king(f.me))):
        return ([ch[0], x, b.king(f.me)], 'The %s blocks the check from %s.' % (NAME[f.p], sq(ch[0])))


# ----- ways to narrow a theme: (test on facts)
W = {
    'any': lambda f: True,
    'check': lambda f: f.check,
    'capture': lambda f: f.cap and not f.check,
    'quiet': lambda f: f.quiet,
    'knight': lambda f: f.p == 2,
    'bishop': lambda f: f.p == 3,
    'rook': lambda f: f.p == 4,
    'queen': lambda f: f.p == 5,
    'pawn': lambda f: f.p == 1,
    'king': lambda f: f.p == 6,
    'mate': lambda f: f.mate,
    'winq': lambda f: f.best == 5,
    'winr': lambda f: f.best == 4,
    'sac': lambda f: f.sac,
    'black': lambda f: not f.me,
    'long': lambda f: f.n >= 5,
    'short': lambda f: f.n == 3,
    'takes': lambda f: bool(f.cap),
    'xknight': lambda f: f.cap == 2,
    'promocap': lambda f: f.promo() is not None and f.boards[f.promo()].piece_type_at(f.mv[f.promo()].to_square),
}

_cache = {}


def facts(packs):
    out = []
    for name in packs:
        for pid, fen, moves, rating in PACK.get(name, []):
            if pid not in _cache:
                _cache[pid] = (F(pid, fen, moves), rating)
            out.append(_cache[pid])
    return out


def mine(packs, theme, way, used, count=2):
    """Puzzles showing `theme` narrowed by `way`: simplest first."""
    found = []
    for f, rating in facts(packs):
        if f.id in used or not W[way](f):
            continue
        r = theme(f)
        if r:
            found.append((f.men * 40 + rating, f.id, f, r))
    found.sort(key=lambda x: (x[0], x[1]))
    out = []
    for _, pid, f, (squares, text) in found:
        if len(out) == count:
            break
        if pid in used:
            continue
        used.add(pid)
        out.append((f, squares, text))
    return out


# themes whose hand-picked boards must pass the same test as the mined ones
STRICT = {'M16', 'M19', 'M20', 'M22', 'M23', 'M24'}
swapped = []


def checked(mid, items, used, db):
    """Replace any hand-picked puzzle that does not show the lesson's own idea."""
    if mid not in STRICT:
        return items
    packs, theme, _ = SPEC[mid]
    out = []
    for head, bullets, boards in items:
        new = []
        for bd in boards:
            if len(bd) == 2 and isinstance(bd[0], str) and theme(F(bd[0], *db[bd[0]])) is None:
                got = mine(packs, theme, 'any', used, 1)
                if got:
                    swapped.append((mid, head, bd[0]))
                    new += got
                    continue
            new.append(bd)
        out.append((head, bullets, new))
    return out


# ----- the points: (section, heading, bullets, way, theme override or None)
# section 1 = tricks to find it, 2 = before you play it
def P(head, bullets, way='any', theme=None, sec=1):
    return (sec, head, bullets, way, theme)


def common(word):
    """Scanning points that fit every theme; boards are filtered to match."""
    return {
        'check': P('start with every check', 'List all your checks first|A check leaves him little choice|Ask which check creates the %s|Calculate that one to the end' % word, 'check'),
        'capture': P('look at every capture', 'A capture changes which squares are guarded|After his recapture look again|Ask what the capturing square gives you|The %s often starts this way' % word, 'capture'),
        'knight': P('ask what your knights can do', 'Name all squares each knight reaches|A knight jumps over blockers|Its moves are easy to miss|Check them for the %s' % word, 'knight'),
        'rook': P('ask what your rooks can do', 'Look at open files and ranks|Rooks work from far away|A rook move often carries the %s|Count who guards the landing square' % word, 'rook'),
        'bishop': P('follow your bishop diagonals', 'Trace both diagonals to the end|Note every piece on the way|A bishop far away is easy to forget|It can set up the %s' % word, 'bishop'),
        'queen': P('use the queen last but check it', 'The queen has the most moves|List her checks and captures|She may also be the piece you give|See if the %s needs her' % word, 'queen'),
        'mate': P('look past material to mate', 'Count the king escape squares|If few, a %s may mate|Do not stop at winning a piece|Always verify the last move' % word, 'mate', sec=2),
        'black': P('see it from the Black side too', 'Flip the board in your head|The same pattern works for both colours|Scan his %s after every move of yours|That stops blunders' % word, 'black', sec=2),
        'long': P('calculate three moves deep', 'Write the order in your head|Find his best reply each time|The %s may come only on move two or three|Stop only at a quiet position' % word, 'long', sec=2),
        'winq': P('when the prize is the queen', 'A queen is worth a rook and more|Small sacrifices become cheap|Keep checking what guards her|The %s is one way to catch her' % word, 'winq', sec=2),
        'sac': P('give material only for a reason', 'Count what you give and what returns|A forced reply makes it safe|If he can refuse, look again|The %s must be real' % word, 'sac', sec=2),
        'quiet': P('do not forget quiet moves', 'Not every %s starts with a check|A threat can be silent|Ask what you threaten next|Then check his counter-checks' % word, 'quiet', sec=2),
        'pawn': P('let pawns do the work', 'A pawn is the cheapest tool|Pawn moves open lines too|Look at every pawn capture and push|A pawn can start the %s' % word, 'pawn'),
    }


def pick(word, keys):
    c = common(word)
    return [c[k] for k in keys.split()]


# id: (packs, theme fact, points)
SPEC = {
    'M16': (['discoveredAttack'], t_open, [
        P('find your piece that blocks your own line', 'Draw the lines of your rooks, bishops and queen|Is your own piece the first thing on a line?|Is something valuable behind it?|That is a loaded gun'),
        P('the front piece moves with a bang', 'Give the front piece a job of its own|Check is the best job|Capture is the second|Then the back piece collects', 'check'),
        P('knight in front of a line piece', 'A knight leaves every line at once|It can give check far from the line|The back piece strikes next', 'knight')] + pick('discovery', 'capture bishop black winq')),
    'M17': (['discoveredCheck', 'doubleCheck'], t_disc, [
        P('spot the king behind your own piece', 'Follow your line pieces to his king|One piece of yours in between?|Moving it gives check|That piece can go anywhere'),
        P('send the front piece to take something', 'He must answer the check|So the moving piece is free for a move|Aim at his biggest piece', 'takes'),
        P('the double check', 'Both pieces check him|No block and no capture helps|Only a king move is legal', 'any', t_double)] + pick('discovered check', 'knight bishop mate black')),
    'M18': (['discoveredAttack', 'discoveredCheck'], t_disc, [
        P('look for check, step back, check', 'A windmill repeats two moves|One piece checks, the other discovers|The king can only shuffle', 'long', t_windmill),
        P('the discovering piece collects', 'Each discovered check gives a free move|Use it to take material|Return and repeat', 'takes')] + pick('windmill', 'rook knight mate black long')),
    'M19': (['capturingDefender'], t_remove, [
        P('write down who guards what', 'For each target name its guard|Can you capture that guard?|Then is the target loose?'),
        P('remove the guard with check', 'A check gives him no time|He must recapture or move|Then take the target', 'check'),
        P('a knight is a favourite guard', 'Knights hold central squares|Trade the knight that guards|Then strike', 'xknight')] + pick('removal of the defender', 'knight rook pawn mate winq black')),
    'M20': (['deflection'], t_deflect, [
        P('name the job of each defender', 'Which piece holds the square you want?|What can force it away?|A check or capture near it'),
        P('deflect with a check', 'The defender or king must reply|The reply leaves the job|Then take what was held', 'check'),
        P('deflect with a capture', 'He must recapture or lose material|The recapture moves the guard', 'capture')] + pick('deflection', 'queen rook mate winq sac black')),
    'M21': (['attraction', 'deflection'], t_decoy, [
        P('picture the dream square', 'On which square would his king or queen be lost?|Can a sacrifice force it there?|He must take or go'),
        P('lure the king', 'A check the king must capture|Then another check|His king walks into the open', 'check'),
        P('lure with the rook', 'Rook sacrifices on the edge are typical|The second heavy piece finishes', 'rook')] + pick('decoy', 'queen mate black long sac')),
    'M22': (['deflection', 'capturingDefender'], t_over, [
        P('count the duties of each defender', 'One piece guarding two things is a target|Look at queen and rooks first|Back rank duty counts too'),
        P('hit one duty to lose the other', 'Capture on the first square|If it recaptures, the second is loose|Then take it', 'capture'),
        P('start with check', 'The check makes the defender work|It cannot do both', 'check')] + pick('overload', 'queen rook mate black winq')),
    'M23': (['interference'], t_interf, [
        P('draw his defence lines', 'Which rook, bishop or queen guards from far?|Name the squares between|Can your piece land there?'),
        P('cut with check', 'A check from the cutting square is strongest|He has no time to reorganise', 'check'),
        P('the quiet cut', 'A silent piece drop between defenders|Both captures of it must cost him', 'quiet')] + pick('interference', 'knight bishop pawn mate black long')),
    'M24': (['clearance', 'sacrifice'], t_clear, [
        P('wish for the square', 'Where would your piece mate or win?|Is your own piece in the way?|Move it with a threat'),
        P('clear with check', 'He must answer|The road is then yours', 'check'),
        P('clear by sacrifice', 'The piece in the way may be given away|The follow-up pays it back', 'sac')] + pick('clearance', 'knight rook capture mate black')),
    'M25': (['intermezzo'], t_between, [
        P('ask before every recapture', 'Is there a check first?|A bigger threat first?|Then recapture later'),
        P('the check in between', 'It costs you nothing|It can change which piece falls|Calculate it in every exchange'),
        P('the capture with check', 'Taking a piece with check keeps the move|Then recapture', 'takes', t_between, 2)] + pick('in-between move', 'knight bishop rook winq black long')),
    'M26': (['sacrifice', 'trappedPiece', 'intermezzo'], t_desp, [
        P('a doomed piece must earn something', 'Is your piece lost anyway?|What can it take first?|Even a pawn helps'),
        P('leave with check', 'A check makes him answer before collecting|You keep the move', 'check'),
        P('desperado queen', 'A trapped queen can still take a rook|Or give a mating check', 'queen')] + pick('desperado', 'knight rook mate black')),
    'M27': (['intermezzo', 'advantage', 'crushing'], t_counter, [
        P('do not retreat by reflex', 'A pawn hits your piece|First ask for a check or a bigger capture|Retreat only if nothing exists'),
        P('counter with check', 'The check wins the time to move the piece', 'check'),
        P('counter with a capture', 'Take something of equal or higher value', 'capture')] + pick('counter-attack', 'knight queen black long')),
    'M28': (['trappedPiece'], t_trap, [
        P('count the squares of a lonely piece', 'Pick his piece far from home|Count its safe squares|Zero means trapped if you attack it'),
        P('attack it with a cheaper piece', 'A pawn or minor piece is ideal|It cannot trade itself out', 'pawn'),
        P('shut the last door', 'A quiet move can close the exit|Then attack', 'quiet')] + pick('trap', 'knight bishop rook winq black')),
    'M29': (['advantage', 'crushing', 'capturingDefender'], t_under, [
        P('find the pawn that holds everything', 'A piece on a pawn outpost depends on it|Hit the pawn with your pawn|Then the piece is weak'),
        P('break the chain at the base', 'The back pawn supports the rest|Attack it first', 'any', t_under)] + pick('undermining', 'capture check black long')),
    'M30': (['sacrifice', 'attraction'], t_sac, [
        P('count attackers around the king', 'More attackers than defenders?|A sacrifice may break through|f7, g7, h7 are the usual doors'),
        P('sacrifice with check', 'He cannot choose a quiet reply', 'check'),
        P('the rook sacrifice', 'A rook opens the h or g file|The queen follows', 'rook')] + pick('sacrifice', 'queen knight bishop mate black long')),
    'M31': (['backRankMate', 'mateIn2'], t_back, [
        P('look at his back rank', 'No pawn has moved in front of the king?|Then one heavy piece may mate|Count who guards the rank'),
        P('the capture that mates', 'Take the last defender on the rank|Recapture is impossible or also mate', 'capture'),
        P('queen or rook gives herself', 'The first piece clears the guard|The second mates', 'sac')] + pick('back rank mate', 'rook queen check black long')),
    'M32': (['promotion', 'advancedPawn'], t_promo, [
        P('count the steps of each passed pawn', 'Which pawn is nearest to promoting?|Who can stop it in time?|A check can gain one step'),
        P('clear the last square', 'Remove the piece that guards the queening square|Then push', 'capture'),
        P('the pawn that captures and promotes', 'Look diagonally from the seventh rank|Two targets may wait', 'promocap')] + pick('promotion', 'check rook mate black long')),
    'M33': (['underPromotion'], t_under_promo, [
        P('try the knight check first', 'When a pawn reaches the end look for a knight check|A queen cannot do that'),
        P('promote while capturing', 'The corner and next files give extra choices', 'promocap', t_under_promo)] + pick('under-promotion', 'check mate black long')),
    'M34': (['quietMove'], t_quiet, [
        P('after checks and captures, look quiet', 'Which silent move makes two threats?|Improve the worst piece toward the king'),
        P('quiet queen move', 'She keeps every threat alive|Watch his checks', 'queen'),
        P('quiet rook move', 'A lift or a file change sets up mate', 'rook')] + pick('quiet move', 'bishop knight pawn mate black long')),
    'M35': (['zugzwang'], t_end, [
        P('ask what he would do if forced to move', 'List his legal moves|If all make things worse, pass the turn to him'),
        P('the king takes the key square', 'Opposition forces him back|Then your king goes in', 'king'),
        P('count your pawn moves', 'Each pawn move changes the race|A spare pawn move can hand him the turn', 'pawn')] + pick('zugzwang', 'quiet capture black long')),
    'M36': (['defensiveMove', 'equality', 'endgame'], t_block, [
        P('look in front of each passed pawn', 'Which square does the pawn want?|Put a piece there|It cannot move through it'),
        P('king as the blocker', 'In endings the king blocks and attacks', 'king'),
        P('knight as the blocker', 'It loses no power while blocking', 'knight'),
        P('block a check', 'Put a piece between the checker and your king|A blocker that attacks is best', 'any', t_blockcheck, 2),
        P('see it from the Black side too', 'Stop White passed pawns the same way', 'black', None, 2)]),
    'M37': (['equality', 'defensiveMove'], t_draw, [
        P('look for checks he cannot escape', 'List every check again and again|Two squares that repeat give a draw'),
        P('queen checks', 'The queen can check from far away|Keep the king in a small zone', 'queen'),
        P('knight and rook checks', 'They can harass an open king', 'knight')] + pick('perpetual', 'rook check black long sac')),
}

report = []


def extra(mid, used):
    """[(section, heading, bullets, [boards])] for one lesson."""
    if mid not in SPEC:
        return []
    packs, base, points = SPEC[mid]
    out = []
    for sec, head, bullets, way, theme in points:
        theme = theme or base
        if theme in (t_double, t_windmill):
            way = 'any'
        boards = mine(packs, theme, way, used)
        if not boards:  # the theme pack has none: look through every pack
            boards = mine(sorted(PACK), theme, way, used, 1)
        if not boards:
            report.append('%s: no board for "%s"' % (mid, head))
            continue
        out.append((sec, head, bullets, boards))
    return out
