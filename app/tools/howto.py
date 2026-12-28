"""Part 14: How to Play the Middlegame - one routine for every move, shown in full on every board."""
import os

import chess

import positional as P0
import strategy  # noqa: F401  (registers the structure, attack and planning features)
from calc import sq, side, join, label, material, pieces_of, loose, safe_squares, captures_of, checks_of, mate_threats, VAL, NAME
from positional import rel, fl, pawns, passed, isolated, doubled

HERE = os.path.dirname(os.path.abspath(__file__))

# which of the routine's steps a lesson feature belongs to
WHERE = {
    'guard': 1, 'guardmate': 1, 'noluft': 1, 'makeluft': 1, 'countercentre': 1, 'active': 1, 'hold': 1, 'prophy': 1,
    'loose': 2, 'focal': 2, 'focal3': 2, 'addatk': 2, 'obstacle': 2, 'shield': 2, 'hunt': 2,
    'isl': 3, 'isolated': 3, 'doubled': 3, 'backward': 3, 'iqp': 3, 'chain': 3, 'opencentre': 3, 'closedcentre': 3, 'countwing': 3,
    'cbreak': 4, 'wbreak': 4, 'open': 4, 'storm': 4, 'passpush': 4, 'majority': 4, 'oppcastle': 4, 'diag': 4, 'h7': 4,
    'worst': 5, 'outpost': 5, 'seventh': 5, 'even': 5, 'queenoff': 5, 'cash': 5, 'smalledge': 5, 'blockade': 5,
}


def hung(b, c):
    """Pieces and pawns of colour c that the other side can win right now."""
    out = []
    for s, p in b.piece_map().items():
        if p.color != c or p.piece_type == 6:
            continue
        foes = b.attackers(not c, s)
        if foes and (not b.attackers(c, s) or min(VAL[b.piece_type_at(a)] or 9 for a in foes) < VAL[p.piece_type]):
            out.append(s)
    return out


def names(b, squares, k=4):
    return join([label(b, s) for s in squares], k)


def guard(f):
    b, me = f.b, f.me
    out = []
    if b.is_check():
        out.append('You are in CHECK: answer it first.')
    else:
        x = b.copy(stack=False)
        x.push(chess.Move.null())
        mates = []
        for m in checks_of(x):
            x.push(m)
            if x.is_checkmate():
                mates.append(m)
            x.pop()
        out.append('Their mate threat: %s.' % x.san(mates[0]) if mates else 'No mate in one against you if you pass.')
    h = hung(b, me)
    out.append('Attacked and in danger: %s.' % names(b, h) if h else 'None of your pieces can be won right now.')
    intr = [s for s in pieces_of(b, not me) if rel(s, me) <= 3]
    out.append('Intruders in your half: %s.' % names(b, intr, 3) if intr else 'No intruder in your half.')
    k = b.king(me)
    if rel(k, me) == 0:
        air = safe_squares(b, me)
        out.append('Your king has %d safe square%s.' % (len(air), '' if len(air) == 1 else 's')
                   + (' Think about luft.' if not any(rel(s, me) == 1 for s in air) else ''))
    return ' '.join(out), h + intr


def strike(f):
    b = f.b
    ch, cap = checks_of(b), captures_of(b)
    lo = loose(b, not f.me)
    out = ['Checks: %s.' % (join([b.san(m) for m in ch], 4) if ch else 'none'),
           'Captures: %s.' % (join([b.san(m) for m in cap], 4) if cap else 'none'),
           'Their loose pieces: %s.' % (names(b, lo, 3) if lo else 'none')]
    k = b.king(not f.me)
    foc = [s for s in chess.SquareSet(chess.BB_KING_ATTACKS[k]) if len(b.attackers(f.me, s)) >= 2]
    out.append('Focal squares at their king: %s.' % join([sq(s) for s in foc], 4) if foc else 'No square by their king is hit twice yet.')
    return ' '.join(out), lo + foc


def centre_word(b):
    mid = [s for c in (True, False) for s in pawns(b, c) if fl(s) in (3, 4)]
    if not mid:
        return 'open'
    locked = [s for s in pawns(b, True) if fl(s) in (2, 3, 4, 5) and b.piece_type_at(s + 8) == 1 and b.color_at(s + 8) is False]
    return 'closed' if len(locked) >= 2 else 'half-open, tension still possible'


def weak(b, c):
    return [s for s in pawns(b, c) if isolated(b, s) or doubled(b, s)]


def read(f):
    b, me = f.b, f.me
    d = material(b, me) - material(b, not me)
    a, z = b.king(me), b.king(not me)
    out = ['Material: %s.' % ('level' if not d else '%+d for you' % d),
           'Kings: yours %s, theirs %s.' % (sq(a), sq(z)),
           'Centre: %s.' % centre_word(b),
           'Their weak pawns: %s.' % (join([sq(s) for s in weak(b, not me)], 4) if weak(b, not me) else 'none')]
    ps = [s for s in pawns(b, me) if passed(b, s)]
    if ps:
        out.append('Your passed pawns: %s.' % join([sq(s) for s in ps], 3))
    return ' '.join(out), weak(b, not me) + ps


def aim(f):
    b, me = f.b, f.me
    k = b.king(not me)
    ring = chess.SquareSet(chess.BB_KING_ATTACKS[k])
    att = set()
    for s in ring:
        att |= {x for x in b.attackers(me, s) if b.piece_type_at(x) not in (1, 6)}
    ps = [s for s in pawns(b, me) if passed(b, s) and rel(s, me) >= 3]
    if len(att) >= 3:
        return 'AIM: THEIR KING. %d of your pieces already reach the squares around it.' % len(att), list(att)
    if ps:
        return 'AIM: THE PASSED PAWN on %s. Support it and push it.' % sq(ps[0]), ps[:1]
    if weak(b, not me):
        return 'AIM: THEIR WEAK PAWN on %s. Fix it, then pile up on it.' % sq(weak(b, not me)[0]), weak(b, not me)[:1]
    wings = [(len([s for s in pieces_of(b, me) if fl(s) in files]) - len([s for s in pieces_of(b, not me) if fl(s) in files]), n)
             for n, files in (('queenside', (0, 1, 2)), ('kingside', (5, 6, 7)))]
    d, n = max(wings)
    if d > 0:
        return 'AIM: THE %s, where you have more pieces. Prepare a pawn break there.' % n.upper(), []
    return 'AIM: no clear target yet. Improve your pieces and keep watching.', []


def improve(f):
    b, me = f.b, f.me
    mob = {s: len(b.attacks(s)) for s in pieces_of(b, me) if b.piece_type_at(s) != 5}
    if not mob:
        return 'Only king, queen and pawns are working: activate the king when queens are gone.', []
    s = min(mob, key=mob.get)
    return 'Your least active piece: the %s (it controls %d squares). If there is no tactic, this is the one to improve.' % (label(b, s), mob[s]), [s]


def safety(f):
    a, m = f.boards[1], f.key
    to = m.to_square
    foes, friends = a.attackers(not f.me, to), a.attackers(f.me, to)
    if not foes:
        return 'After %s nothing of theirs attacks %s. It is safe.' % (f.san[0], sq(to))
    if friends:
        return 'After %s, %s is attacked %d time%s and defended %d. The line shows that taking it does not help them.' % (
            f.san[0], sq(to), len(foes), '' if len(foes) == 1 else 's', len(friends))
    return '%s leaves the piece on %s undefended on purpose: a sacrifice, so follow every forcing reply.' % (f.san[0], sq(to))


def arw(frm, to, kind, lab):
    return [sq(frm), sq(to), kind, lab, None, None, None]


def pic_guard(f):
    """What Step 1 draws: (words on the board, arrows, marked squares)."""
    b, me = f.b, f.me
    k = b.king(me)
    if b.is_check():
        who = list(b.checkers())
        return 'Guard: you are in check', [arw(s, k, 'threat', 'check') for s in who], who + [k]
    x = b.copy(stack=False)
    x.push(chess.Move.null())
    for m in checks_of(x):
        x.push(m)
        mate = x.is_checkmate()
        x.pop()
        if mate:
            return 'Guard: stop the mate on %s' % sq(m.to_square), [arw(m.from_square, m.to_square, 'threat', 'mate')], [k, m.to_square]
    h = hung(b, me)
    if h:
        arrows = [arw(min(b.attackers(not me, s), key=lambda a: VAL[b.piece_type_at(a)] or 9), s, 'threat', 'attacks') for s in h[:3]]
        return 'Guard: your %s is in danger' % label(b, h[0]), arrows, h
    intr = [s for s in pieces_of(b, not me) if rel(s, me) <= 3]
    if intr:
        hits = [(s, t) for s in intr for t in b.attacks(s) if b.color_at(t) == me][:3]
        return 'Guard: intruder on %s' % sq(intr[0]), [arw(s, t, 'threat', 'looks') for s, t in hits], intr
    return 'Guard: nothing is hanging', [], [k] + safe_squares(b, me)


def pic_strike(f):
    b = f.b
    ch = checks_of(b)
    cap = [m for m in captures_of(b) if m not in ch]
    arrows = [arw(m.from_square, m.to_square, 'check', '' if i else 'check') for i, m in enumerate(ch[:2])]
    arrows += [arw(m.from_square, m.to_square, 'threat', '' if i or ch else 'takes') for i, m in enumerate(cap[:2])]
    lo = loose(b, not f.me)
    tag = 'Strike: %d check%s, %d capture%s' % (len(ch), '' if len(ch) == 1 else 's', len(captures_of(b)), '' if len(captures_of(b)) == 1 else 's')
    return tag, arrows, lo


def pic_read(f):
    b, me = f.b, f.me
    d = material(b, me) - material(b, not me)
    mid = [s for c in (True, False) for s in pawns(b, c) if fl(s) in (3, 4)]
    ps = [s for s in pawns(b, me) if passed(b, s)]
    marks = [b.king(True), b.king(False)] + mid + weak(b, not me) + ps
    return 'Read: %s, centre %s' % ('level' if not d else '%+d' % d, centre_word(b).split(',')[0]), [], marks


def pic_aim(f):
    b, me = f.b, f.me
    k = b.king(not me)
    hits = {}
    for s in chess.SquareSet(chess.BB_KING_ATTACKS[k]):
        for a in b.attackers(me, s):
            if b.piece_type_at(a) not in (1, 6):
                hits.setdefault(a, s)
    text, mk = aim(f)
    if 'THEIR KING' in text:
        return 'Aim: their king', [arw(a, s, 'out', 'aim') for a, s in list(hits.items())[:3]], [k]
    if 'PASSED' in text:
        s = mk[0]
        return 'Aim: push the pawn on %s' % sq(s), [arw(s, chess.square(fl(s), 7 if me else 0), 'out', 'queen')], [s]
    if 'WEAK' in text:
        s = mk[0]
        return 'Aim: the weak pawn %s' % sq(s), [arw(a, s, 'out', 'target') for a in list(b.attackers(me, s))[:3]], [s]
    for word, files in (('QUEENSIDE', (0, 1, 2)), ('KINGSIDE', (5, 6, 7))):
        if word in text:
            step = 8 if me else -8
            go = [s for s in pawns(b, me) if fl(s) in files and 0 <= s + step < 64 and not b.piece_at(s + step)]
            go.sort(key=lambda s: -rel(s, me))
            return 'Aim: the ' + word.lower(), [arw(s, s + step, 'out', 'break') for s in go[:2]], go[:2]
    return 'Aim: improve first', [], []


def pic_improve(f):
    b, me = f.b, f.me
    mob = {s: len(b.attacks(s)) for s in pieces_of(b, me) if b.piece_type_at(s) != 5}
    if not mob:
        return 'Improve: your king', [], [b.king(me)]
    s = min(mob, key=mob.get)
    x = b.copy(stack=False)
    x.turn = me
    best = None
    for m in x.pseudo_legal_moves:
        if m.from_square != s or x.attackers(not me, m.to_square):
            continue
        y = x.copy(stack=False)
        y.push(m)
        n = len(y.attacks(m.to_square))
        if n > mob[s] and (not best or n > best[0]):
            best = (n, m.to_square)
    return 'Improve: %s' % label(b, s), [arw(s, best[1], 'out', 'better')] if best else [], [s]


def pic_safety(f):
    b, to = f.boards[1], f.key.to_square
    foes, friends = list(b.attackers(not f.me, to))[:3], list(b.attackers(f.me, to))[:3]
    arrows = [arw(s, to, 'threat', 'hits') for s in foes] + [arw(s, to, 'out', 'guards') for s in friends]
    return 'Check %s: %d attack, %d guard' % (sq(to), len(foes), len(friends)), arrows, [to]


def walk_slide(way, f, st):
    ply, squares, text = P0.D[way](f)
    here = WHERE.get(way, 4)
    a, steps = [], []

    def step(tag, head, body, marks, arrows=(), idx=None, reset=None):
        if idx is None:                              # arrows that only point: they never move a piece
            idx = list(range(len(a), len(a) + len(arrows)))
            a.extend(arrows)
        steps.append([tag, ' '.join(sq(s) for s in marks), idx, 'mid', None, reset, '%s\n%s' % (head, body)])

    heads = ['STEP 1 · GUARD (what can they do?)', 'STEP 2 · STRIKE (checks, captures, loose pieces)', 'STEP 3 · READ (material, kings, pawns)',
             'STEP 4 · AIM (choose one target)', 'STEP 5 · IMPROVE (worst piece)']
    fns = (guard, strike, read, aim, improve)
    pics = (pic_guard, pic_strike, pic_read, pic_aim, pic_improve)
    for n, (fn, pic, head) in enumerate(zip(fns, pics, heads), 1):
        body, _ = fn(f)
        tag, arrows, marks = pic(f)
        if n == here and ply == 0:
            body += '\nTHIS LESSON\'S SIGN: ' + text
            marks = list(marks) + list(squares)
        step(tag, head, body, marks, arrows, reset='reset' if n == 1 else None)

    from tactics_anim import tell, arrow
    for i, m in enumerate(f.mv):
        bd = f.boards[i]
        idx = [len(a)]
        a.append(arrow(bd, m, 'pick' if i % 2 == 0 else 'his'))
        if bd.is_castling(m):
            r = chess.square_rank(m.from_square)
            f0, f1 = (7, 5) if chess.square_file(m.to_square) == 6 else (0, 3)
            idx.append(len(a))
            a.append([sq(chess.square(f0, r)), sq(chess.square(f1, r)), 'pick', '', None, None, None])
        body = '%s%s %s. %s' % (i // 2 + 1, '.' if i % 2 == 0 else '...', f.san[i], tell(f.boards, f.mv, i))
        head = 'STEP 6 · MOVE' if i == 0 else ('YOUR MOVE' if i % 2 == 0 else 'THEIR REPLY')
        step('%s: %s' % ('6 Move' if i == 0 else ('You' if i % 2 == 0 else 'They'), f.san[i]), head, body, [m.to_square], idx=idx)
        if i == 0:
            tag, arrows, marks = pic_safety(f)
            step(tag, 'STEP 6 · CHECK THE SQUARE', safety(f), marks, arrows)
        if ply and i + 1 == ply:
            step('The lesson\'s sign', 'THIS LESSON\'S SIGN, NOW ON THE BOARD', text, squares)
    end = f.final
    if f.mate:
        from mates import anatomy
        k = end.king(not f.me)
        step('Judge: checkmate', 'JUDGE', anatomy(end), [k], [arw(s, k, 'check', 'mate') for s in end.checkers()])
    else:
        d2 = material(end, f.me) - material(end, not f.me)
        step('Judge: %s' % ('level' if not d2 else '%+d for you' % d2), 'JUDGE, THEN START AGAIN AT STEP 1', 'Material went from %+d to %+d for you (look for a take-back). On the next move run the same routine again.' % (
            material(f.b, f.me) - material(f.b, not f.me), d2), [])
    st['a'] = a
    st['anim'] = {'manual': True, 'ms': 1200, 'steps': steps}
    st['m'] = []


def walk_lesson(L):
    for _, points in L['sections']:
        for p in points:
            for st in p['bd']:
                way, pid = st.pop('pz')
                walk_slide(way, P0.CACHE[pid], st)
    for e in L['ex']:
        way, pid = e['play'].pop('pz') if 'pz' in e['play'] else e.pop('pz')
        e.pop('pz', None)
        walk_slide(way, P0.CACHE[pid], e['play'])
        e['how'] = 'Run the routine: Guard, Strike, Read, Aim, Improve, then Move and check.'


report = P0.report
packs = P0.packs
L = {}
for _b in open(os.path.join(HERE, 'howto_text.txt'), encoding='utf-8').read().split('=== ')[1:]:
    _l = P0.build(_b)
    _l['part'] = 14
    L[_l['id']] = _l
