#!/usr/bin/env python3
"""What each sentence of a coach page looks like on the board: arrows and marked squares, read from the page's own texts.

    python coach_board.py                (writes "v" into app/learn/repertoire/coach/*.json; coach.py does the same for the pages it makes)

v: { you, them, breaks, not, pieces, bad, trades, slips, end }, each a list with one drawing per text, or null when the text names nothing on the board:
  { a: [[from, to, kind]], s: [[square, kind]], f: position when it is not the one of the page (your earlier plan moves were played) }
  kinds: me (your move), his (a move of the other side), bad (a move to avoid), look (what a piece attacks), sq (a square the text names)
"...d5" is a move of Black, "d5" or "Nd5" one of White, as everywhere in the pages. A move is drawn from the piece that gets there soonest.
"""
import json
import re
from pathlib import Path

import chess

SQ = r'[a-h][1-8]'
MOVE = re.compile(rf'(\.\.\.)?(?:(O-O-O|O-O)|([KQRBN])([a-h]?[1-8]?)x?({SQ})((?:-{SQ})*)|({SQ})((?:-{SQ})+)|([a-h])[1-8]?x({SQ})|({SQ}))(?![a-z0-9]*-file)')
NAMES = {'king': chess.KING, 'queen': chess.QUEEN, 'rook': chess.ROOK, 'bishop': chess.BISHOP, 'knight': chess.KNIGHT, 'pawn': chess.PAWN}
PIECE = re.compile(rf'\b(?:(his|her|your|the|a|an|one of his|one of your)\s+)?(?:(last|good|strong|active|best|other|light|dark)\s+)?(?:({SQ})[- ])?(king|queen|rook|bishop|knight|pawn)(s?)(?:\s+(?:on|at|to|from)\s+({SQ}))?', re.I)
PLACE = re.compile(rf'\b(king|queen|rook|bishop|knight|pawn)s?\s+(?:on|to|at|goes to|from)\s+({SQ}(?:(?:\s*,\s*|\s+or\s+|\s+and\s+|\s+then\s+|\s+to\s+|,\s*then\s+|-){SQ})*)', re.I)
NEAR = re.compile(r'\b(on|at|to|from|for|of|against|with|the|by|via|around|guards?|attacks?|takes|and|or|near|holds?|leaving|weak|his|your|over|eyes|covers?|hits?|square|squares|pawn|when|if|behind|but)\s*$', re.I)
sq = chess.parse_square
name = chess.square_name


def reach(b, t, c, to, start=''):
    """The squares a piece of this kind goes through to reach `to`, and how sure that is: 0 one free move, 1 one move past its own pieces, 2 more moves."""
    own = [s for s in b.pieces(t, c) if s != to and all(x in name(s) for x in start)]
    if t == chess.PAWN:
        up = 8 if c else -8
        best = [(abs(s - to) // 8, s) for s in own if chess.square_file(s) == chess.square_file(to) and (to - s) * up > 0]
        if not best or min(best)[0] > 3:
            return None
        n, s = min(best)
        way = [s + up * k for k in range(1, n + 1)]
        if any(b.piece_at(x) and b.color_at(x) != c for x in way):
            return None
        first = n == 1 or (n == 2 and chess.square_rank(s) == (1 if c else 6))
        return [s, to], 0 if first and not any(b.piece_at(x) for x in way) else 1 if first else 2
    friend = b.color_at(to) == c
    if not friend:
        for s in sorted(own, key=lambda s: chess.square_distance(s, to)):
            if to in b.attacks(s):
                return [s, to], 0
    def through(s):                                           # the move when only own pieces stand in the way
        e = b.copy()
        for x in chess.SquareSet(b.occupied_co[c]):
            if x != s:
                e.remove_piece_at(x)
        return to in e.attacks(s)
    free = [s for s in own if through(s)]
    if free:
        return [min(free, key=lambda s: chess.square_distance(s, to)), to], 1
    line, seen = [[s] for s in own], set(own)
    for _ in range(3):
        nxt = []
        for p in line:
            e = b.copy()
            e.remove_piece_at(p[0])
            e.set_piece_at(p[-1], chess.Piece(t, c))
            for x in e.attacks(p[-1]):
                if x == to:
                    return [*p, x], 2
                if x not in seen and not e.piece_at(x) and not e.is_attacked_by(not c, x):
                    seen.add(x)
                    nxt.append([*p, x])
        line = nxt
    return None


class Draw:
    def __init__(self, fen, me):
        self.b, self.me, self.a, self.s, self.sure, self.moved = chess.Board(fen), me, [], [], 0, []
        self.start, self.pieces = self.b.fen(), []            # pieces: the squares the text's piece stands on or goes to

    def board_differs(self, fen):
        return self.start.split()[0] != fen.split()[0]

    def ring(self, s, kind='sq'):
        n = name(s) if isinstance(s, int) else s
        if all(x[0] != n for x in self.s):
            self.s.append([n, kind])

    def arrow(self, way, kind):
        for x, y in zip(way, way[1:]):
            if all(r[:2] != [name(x), name(y)] for r in self.a):
                self.a.append([name(x), name(y), kind])

    def play(self, c, t, to, kind, start=''):
        r = reach(self.b, t, c, to, start)
        if not r:
            return False
        way, sure = r
        self.sure = max(self.sure, sure)
        self.arrow(way, kind)
        if self.b.piece_at(to):
            self.sure = max(self.sure, .5)                    # a capture: it depends on the other side
        self.b.remove_piece_at(way[0])
        self.b.set_piece_at(to, chess.Piece(t, c))
        return True

    def castle(self, c, long, kind):
        r = 0 if c else 56
        if self.b.piece_at(4 + r) != chess.Piece(chess.KING, c):
            return False
        k, rook = (2, 0) if long else (6, 7)
        if self.b.piece_at(rook + r) != chess.Piece(chess.ROOK, c):
            return False
        self.arrow([4 + r, k + r], kind)
        for x in (4 + r, rook + r):
            self.b.remove_piece_at(x)
        self.b.set_piece_at(k + r, chess.Piece(chess.KING, c))
        self.b.set_piece_at((3 if long else 5) + r, chess.Piece(chess.ROOK, c))
        return True

    def moves(self, text, mine, his, title):
        """Draw the moves of a text in their order; single squares are only marked."""
        last = None
        for m in MOVE.finditer(text):
            dots, cas, p, dis, to, more, a0, a1, pf, pt, bare = m.groups()
            c = not dots
            kind = mine if c == self.me else his
            before = text[:m.start()]
            if re.search(r'\bor\s*$', before) and last is not None:
                self.b = last.copy()                          # "or": the move instead of the one before it
            last = self.b.copy()
            if cas:
                self.castle(c, cas == 'O-O-O', kind)
            elif p:
                t, way = NAMES[{'K': 'king', 'Q': 'queen', 'R': 'rook', 'B': 'bishop', 'N': 'knight'}[p]], [to, *more.split('-')[1:]]
                here = [s for s in self.b.pieces(t, c) if name(s) == to]
                for i, x in enumerate(way):
                    if i == 0 and here:
                        self.ring(x, 'sq')                    # it stands there already ("Nd2-b3")
                    elif not self.play(c, t, sq(x), kind, dis if i == 0 else way[i - 1]):
                        self.ring(x)
            elif a0:                                          # h5-h4, c3-c4, or the long way to write one move
                way = [a0, *a1.split('-')[1:]]
                for x in way:
                    q = self.b.piece_at(sq(x))
                    if q and q.color == c:
                        continue
                    if not self.play(c, chess.PAWN, sq(x), kind):
                        self.ring(x)
            elif pt:
                up, x = (8 if c else -8), sq(pt)
                f = [s for s in self.b.pieces(chess.PAWN, c) if name(s)[0] == pf and abs(chess.square_file(s) - chess.square_file(x)) == 1]
                s = next((s for s in f if s // 8 * 8 + up == x // 8 * 8), None)
                if s is None:
                    self.ring(pt)
                else:
                    self.sure = max(self.sure, .5)
                    self.arrow([s, x], kind)
                    self.b.remove_piece_at(s)
                    self.b.set_piece_at(x, chess.Piece(chess.PAWN, c))
            elif bare:
                x = sq(bare)
                if dots or (title and not NEAR.search(before) or re.search(r'\b(and|or|then|play)\s*$|[,+]\s*$', before, re.I) and title):
                    if self.play(c, chess.PAWN, x, kind):
                        continue
                looks = [s for s in self.pieces if x in self.seen(s)]
                if looks and x not in self.pieces:
                    self.arrow([looks[0], x], 'look')
                elif x not in self.pieces:
                    self.ring(x)

    def seen(self, s):
        """What a piece attacks from s on an empty board."""
        q = self.b.piece_at(s)
        if not q:
            return []
        e = chess.Board(None)
        e.set_piece_at(s, q)
        return e.attacks(s)

    def placed(self, text, c, kind):
        """'Knight on d7 then e5 or c5': the way there."""
        rest = text
        for m in PLACE.finditer(text):
            t, parts = NAMES[m[1].lower()], re.split(rf'({SQ})', m[2])
            at, used = None, None
            for i in range(1, len(parts), 2):
                x, link = sq(parts[i]), parts[i - 1].strip(' ,')
                q = self.b.piece_at(x)
                if i == 1 or link not in ('then', 'to', '-'):
                    if q and q.piece_type == t and q.color == c:
                        self.ring(x, kind)
                    elif at is not None and used is not None:  # "or": the other choice of the same piece
                        e = Draw(used.fen(), self.me)
                        if e.play(c, t, x, kind):
                            self.a += [y for y in e.a if y not in self.a]
                        else:
                            self.ring(x)
                        continue
                    else:
                        used = self.b.copy()
                        if not self.play(c, t, x, kind):
                            self.ring(x)
                            continue
                elif not self.play(c, t, x, kind, name(at) if at is not None else ''):
                    self.ring(x)
                    continue
                at = x
                self.pieces.append(x)
            rest = rest.replace(m[0], ' ')
        return rest

    def named(self, text, default, kind='sq', few=False):
        """Mark the pieces a text names: 'his dark bishop', 'your g7 bishop', 'knights on e4'."""
        for m in re.finditer(r'\b(?:(his|her|your)\s+)?(?:\w+\s+)?([a-h])-pawn(s?)', text, re.I):
            c = self.me if (m[1] or '').lower() == 'your' else (not self.me) if m[1] else default
            for s in self.b.pieces(chess.PAWN, c) & chess.BB_FILES['abcdefgh'.index(m[2].lower())]:
                self.ring(s, kind)
        for m in PIECE.finditer(text):
            who, colour, pre, kindname, plural, post = m.groups()
            who, t = (who or '').lower(), NAMES[kindname.lower()]
            c = (not self.me) if 'his' in who or who == 'her' else self.me if 'your' in who else default
            at = pre or post
            both = plural and not who                         # "queens", "knights on e4": one of each side
            if at and both:
                for c, k in ((self.me, 'me'), (not self.me, 'his')):
                    for s in self.b.pieces(t, c):
                        if sq(at) in self.b.attacks(s):
                            self.arrow([s, sq(at)], k)
                self.ring(at, kind)
                continue
            if at:
                q = self.b.piece_at(sq(at))
                if not who or who in ('the', 'a', 'an'):       # whoever can go there with one move, you first
                    near = [x for x in (self.me, not self.me) if (reach(self.b, t, x, sq(at)) or [0, 9])[1] == 0]
                    c = near[0] if near else c
                if not (q and q.piece_type == t) and not (self.play(c, t, sq(at), 'me' if c == self.me else 'his')):
                    self.ring(at, kind)
                else:
                    self.ring(at, kind)
                continue
            if t == chess.PAWN or few and (plural or t in (chess.QUEEN, chess.ROOK, chess.KING)):
                continue
            l = list(self.b.pieces(t, c)) + (list(self.b.pieces(t, not c)) if both else [])
            if (colour or '').lower() in ('light', 'dark'):
                l = [s for s in l if bool(chess.BB_LIGHT_SQUARES & chess.BB_SQUARES[s]) == (colour.lower() == 'light')]
            for s in l:
                self.ring(s, kind)

    def words(self, text, c, kind):
        if re.search(r'\b(long castling|castl\w+ long)', text, re.I):
            self.castle(c, True, kind)
        elif re.search(r'\b(short castling|castl\w+ short|castle first|castle quickly|castle at once)', text, re.I):
            self.castle(c, False, kind)

    def out(self, moved=False):
        if not self.a and not self.s:
            return None
        o = {}
        if self.a:
            o['a'] = self.a[:7]
        on = {x for r in self.a for x in r[:2]}
        s = [x for x in self.s if x[0] not in on or x[1] != 'sq'][:8]
        if s:
            o['s'] = s
        if moved:
            o['f'] = self.start
        return o


def drawings(d, me):
    fen = d['pos']['fen']
    v, plan = {}, chess.Board(fen)

    def best(make):
        """On the page's position; when the move is not possible there but is after the earlier plan moves, on that one."""
        x = Draw(fen, me)
        make(x)
        if x.sure >= 1 or not x.a:
            y = Draw(plan.fen(), me)
            make(y)
            if (y.a or y.s) and y.sure < 1 and y.board_differs(fen):
                return y, y.out(True)
        return x, x.out()

    v['you'] = []
    for t, x in d['you']:
        def make(w):
            w.words(t, me, 'me')
            w.moves(w.placed(t, me, 'me'), 'me', 'his', True)
            w.pieces += [sq(r[1]) for r in w.a if r[2] == 'me']
            w.moves(x, 'me', 'his', False)
        w, o = best(make)
        v['you'].append(o)
        p = Draw(plan.fen(), me)                              # the quiet moves of the plan, for the steps after it
        p.words(t, me, 'me')
        p.moves(re.split(r'\bor\b|\bafter\b', t)[0], 'me', 'his', True)
        if p.sure == 0 and p.a and all(r[2] == 'me' for r in p.a):
            plan = p.b

    def each(items, title_mine, title_his, subject, draw=None):
        out = []
        for t, x in items:
            def make(w):
                w.words(t, subject, title_mine if subject == me else title_his)
                w.moves(w.placed(t, subject, title_mine if subject == me else title_his), title_mine, title_his, True)
                w.pieces += [sq(r[1]) for r in w.a if r[2] in (title_mine, title_his)]
                w.moves(x, 'me', 'his', False)
            out.append(best(make)[1])
        return out
    v['them'] = each(d['them'], 'me', 'his', not me)
    v['breaks'] = each([[b, y] for b, y, *_ in d['breaks']], 'me', 'his', me)
    v['not'] = each([[b, n[0] if n else ''] for b, _, *n in d['breaks']], 'bad', 'his', me)
    v['pieces'] = each(d['pieces'], 'me', 'his', me)
    v['slips'] = each(d['slips'], 'bad', 'his', me)
    w = Draw(fen, me)
    w.named(d['bad'][0], me, 'bad')
    w.pieces = [sq(x[0]) for x in w.s]
    w.moves(d['bad'][0], 'me', 'his', False)
    w.moves(d['bad'][1], 'me', 'his', False)
    v['bad'] = [w.out()]
    v['trades'] = []
    for k, t, x in d['trades']:
        w = Draw(fen, me)
        w.named(t, me if k == 'bad' else not me, 'me' if k == 'good' else 'bad')
        w.moves(t, 'me', 'his', False)
        w.moves(x, 'me', 'his', False)
        v['trades'].append(w.out())
    w = Draw(fen, me)
    w.named(d['end'], me, few=True)
    w.moves(d['end'], 'me', 'his', False)
    w.a = []                                                  # the endgame is far from this position: only squares, no moves
    v['end'] = [w.out()]
    return v


def main():
    from engine_all import TRAIN
    side = {x[0]: x[2] for x in json.loads((TRAIN / 'index.json').read_text())}
    out, got, miss = TRAIN.parent / 'repertoire' / 'coach', {}, []
    for f in sorted(out.glob('[OSG]*.json')):
        d = json.loads(f.read_text(encoding='utf-8'))
        d['v'] = drawings(d, side[f.stem.split('-')[0]] == 'w')
        for k, l in d['v'].items():
            src = d['breaks'] if k == 'not' else [d['bad']] if k == 'bad' else [[d['end']]] if k == 'end' else d[k]
            for o, t in zip(l, src):
                n = got.setdefault(k, [0, 0])
                n[0] += bool(o)
                n[1] += 1
                if not o:
                    miss.append(f'{f.stem} {k}: {" = ".join(t)}')
        f.write_text(json.dumps(d, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
    print({k: f'{a}/{b}' for k, (a, b) in got.items()})
    Path('/tmp/miss.txt').write_text('\n'.join(miss))


if __name__ == '__main__':
    main()
