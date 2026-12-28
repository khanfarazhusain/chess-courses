"""Turn every tactics slide into an animated board (the same anim.steps the basic course uses).

Each move slides on the board, and a sentence written from the position says what that move did.
"""
import chess

NAME = {1: 'pawn', 2: 'knight', 3: 'bishop', 4: 'rook', 5: 'queen', 6: 'king'}
VAL = {1: 1, 2: 3, 3: 3, 4: 5, 5: 9, 6: 0}
MS = 3200
sq = chess.square_name


def side(c):
    return 'White' if c else 'Black'


def join(words):
    return words[0] if len(words) == 1 else ', '.join(words[:-1]) + ' and ' + words[-1]


def later_guarded(boards, moves, i):
    """Squares captured later that the piece taken on move i was guarding."""
    b, x = boards[i], moves[i].to_square
    victim = b.piece_at(x)
    out = []
    for j in range(i + 2, len(moves), 2):
        t = moves[j].to_square
        p = b.piece_at(t)
        if t != x and p and p.color == victim.color and t in b.attacks(x):
            out.append('%s on %s' % (NAME[p.piece_type], sq(t)))
    return out


def tell(boards, moves, i):
    """One sentence for move i: what moved, what it took and what it now does."""
    b, a, m = boards[i], boards[i + 1], moves[i]
    me = b.turn
    p = b.piece_type_at(m.from_square)
    s = "%s's %s " % (side(me), NAME[p])
    victim = chess.PAWN if b.is_en_passant(m) else b.piece_type_at(m.to_square)
    if b.is_castling(m):
        s = '%s castles: the king and rook move together' % side(me)
    elif victim:
        s += 'takes the %s on %s' % (NAME[victim], sq(m.to_square))
    else:
        s += 'goes from %s to %s' % (sq(m.from_square), sq(m.to_square))
    if m.promotion:
        s += ' and becomes a %s' % NAME[m.promotion]
    s += '.'
    if victim and i and moves[i - 1].to_square == m.to_square:
        s += ' This takes back the piece that has just captured.'
    if victim and not b.is_en_passant(m):
        g = later_guarded(boards, moves, i)
        if g:
            s += ' That %s was guarding the %s.' % (NAME[victim], join(g))
    if a.is_checkmate():
        return s + ' Checkmate.'
    ch = list(a.checkers())
    if len(ch) > 1:
        s += ' Double check: only the king can move.'
    elif ch and ch[0] != m.to_square:
        s += ' The line opens and the %s on %s gives check.' % (NAME[a.piece_type_at(ch[0])], sq(ch[0]))
    elif ch:
        s += ' It is check.'
    hits = [t for t in a.attacks(m.to_square)
            if a.color_at(t) == (not me) and a.piece_type_at(t) not in (chess.PAWN, chess.KING)
            and (VAL[a.piece_type_at(t)] > VAL[a.piece_type_at(m.to_square)] or not a.attackers(not me, t))]
    if hits:
        s += ' It now attacks the %s.' % join(['%s on %s' % (NAME[a.piece_type_at(t)], sq(t)) for t in hits])
    return s


def result(boards, moves):
    """What the side that started has gained by the end."""
    me, last = boards[0].turn, boards[-1]
    if last.is_checkmate():
        from mates import anatomy               # say why it is mate, square by square
        t = anatomy(last)[6:]
        return 'Why it is mate: ' + t
    if last.is_stalemate():
        return 'Result: stalemate, the game is drawn.'

    def pts(bd):
        return sum(VAL[p.piece_type] * (1 if p.color == me else -1) for p in bd.piece_map().values())

    gain = pts(last) - pts(boards[0])
    if gain > 0:
        won, lost = [], []
        for i, m in enumerate(moves):
            v = chess.PAWN if boards[i].is_en_passant(m) else boards[i].piece_type_at(m.to_square)
            if v:
                (won if i % 2 == 0 else lost).append(NAME[v])
        s = 'Result: %s is %d point%s ahead of where it started' % (side(me), gain, '' if gain == 1 else 's')
        if won:
            s += ' (won %s' % join(won) + (', gave %s)' % join(lost) if lost else ')')
        return s + '.'
    return ''


def arrow(b, m, kind_side):
    p = b.piece_type_at(m.from_square)
    kind = 'jump' if p == chess.KNIGHT else 'capture' if b.is_capture(m) else kind_side
    ep = None
    if b.is_en_passant(m):
        ep = sq(chess.square(chess.square_file(m.to_square), chess.square_rank(m.from_square)))
    promo = chess.piece_symbol(m.promotion) if m.promotion else None
    return [sq(m.from_square), sq(m.to_square), kind, b.san(m), None, promo, ep]


def animate(st):
    """Rewrite one slide dict in place."""
    fen = st['fen']
    parts = fen.split()
    b = chess.Board(fen if len(parts) > 1 else fen + ' w')
    old = [list(x) for x in st.get('a') or []]
    line = st.pop('line', None)
    moves, extra = [], []
    if line:
        moves = [chess.Move.from_uci(u) for u in line.split()]
    else:
        probe = b.copy()
        for ar in old:
            m = None
            if ar[2] in ('pick', 'capture', 'jump', 'his'):
                try:
                    m = probe.find_move(chess.parse_square(ar[0]), chess.parse_square(ar[1]))
                except ValueError:
                    m = None
            if m is None:
                extra.append(ar)
            else:
                moves.append(m)
                probe.push(m)

    marks = ' '.join(q for _, lst in st.get('m') or [] for q in str(lst).split())
    head = st['h']
    boards, arrows, steps = [b.copy()], [], []
    looking = marks
    steps.append(['Look at the position', looking, [], 'mid', None, 'reset', head])
    for i, m in enumerate(moves):
        nxt = boards[-1].copy()
        nxt.push(m)
        boards.append(nxt)
    for i, m in enumerate(moves):
        bd = boards[i]
        idx = [len(arrows)]
        arrows.append(arrow(bd, m, 'pick' if i % 2 == 0 else 'his'))
        if bd.is_castling(m):
            r = chess.square_rank(m.from_square)
            short = chess.square_file(m.to_square) == 6
            f0, f1 = (7, 5) if short else (0, 3)
            idx.append(len(arrows))
            arrows.append([sq(chess.square(f0, r)), sq(chess.square(f1, r)), 'pick', '', None, None, None])
        num = '%d%s' % (i // 2 + 1, '.' if i % 2 == 0 else '...')
        steps.append(['%s %s' % (num, bd.san(m)), sq(m.to_square), idx, 'mid', None, None, tell(boards, moves, i)])
    for ar in extra:
        label = str(ar[3]) if len(ar) > 3 else ''
        text = {'threat': 'Line of attack', 'check': 'Check along this line', 'out': 'This square is covered'}.get(ar[2], 'Look at this move')
        steps.append([label or text, '%s %s' % (ar[0], ar[1]), [len(arrows)], 'mid', None, None,
                      '%s: from %s to %s. %s' % (text, ar[0], ar[1], head)])
        arrows.append(ar)
    if not moves and not extra:
        for q in marks.split():
            steps.append([q, q, [], 'mid', None, None, head])
    if moves:
        end = result(boards, moves)
        if end:
            steps.append(['Result', sq(moves[-1].to_square), [], 'mid', None, None, end])
    st['a'] = arrows
    st['anim'] = {'ms': MS, 'steps': steps}


def scene(b):
    """What is going on, without giving the answer away."""
    me = b.turn
    pts = lambda c: sum(VAL[p.piece_type] for p in b.piece_map().values() if p.color == c)
    d = pts(me) - pts(not me)
    out = ['You are %s and it is your move.' % side(me)]
    out.append('Material is level.' if d == 0 else 'You are %d point%s %s.' % (abs(d), '' if abs(d) == 1 else 's', 'ahead' if d > 0 else 'behind'))
    if b.is_check():
        out.append('Your king is in check.')

    def named(color, test):
        return [NAME[p.piece_type] + ' on ' + sq(s) for s, p in sorted(b.piece_map().items())
                if p.color == color and p.piece_type not in (chess.PAWN, chess.KING) and test(s, p)]

    loose = named(not me, lambda s, p: not b.attackers(not me, s))
    hit = named(me, lambda s, p: any(VAL[b.piece_type_at(x)] < VAL[p.piece_type] for x in b.attackers(not me, s))
                or (b.attackers(not me, s) and not b.attackers(me, s)))
    if hit:
        out.append('Your %s %s under attack.' % (join(hit), 'is' if len(hit) == 1 else 'are'))
    if loose:
        out.append('%s has no defender for the %s.' % (side(not me), join(loose)))
    return ' '.join(out)


def animate_task(e, look):
    """Scenario text for a practice task, and the animated answer shown after it."""
    fen = e['fen']
    b = chess.Board(fen if ' ' in fen else fen + ' w')
    line = e.pop('line', None)
    e['scene'] = scene(b)
    play = {'h': e.get('task', ''), 'fen': fen, 'a': [], 'm': []}
    if e['kind'] == 'move':
        e['how'] = look
        play['line'] = line or e['ans'][0]
    else:
        ans = e['ans'] if isinstance(e['ans'], str) else ' '.join(e['ans'])
        play['m'] = [['good', ans]]
    animate(play)
    if e['kind'] != 'move':
        play['anim']['steps'] = [['Answer', ans, [], 'mid', None, 'reset', e.get('why', '')]]
        for q in ans.split():
            play['anim']['steps'].append([q, q, [], 'mid', None, None, e.get('why', '')])
    e['play'] = play


def animate_lesson(L):
    for _, points in L['sections']:
        for p in points:
            for st in (p.get('bd') if isinstance(p, dict) else []) or []:
                if st.get('fen'):
                    animate(st)
    look = L['look'][0] if L.get('look') else ''
    for e in L['ex']:
        if e.get('fen') and e.get('kind') in ('move', 'tap', 'tapset'):
            animate_task(e, look)
