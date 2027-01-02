#!/usr/bin/env python3
"""Build the data of the opening trainer (learn/trainer.js) from the opening lessons.

    python app/tools/build_trainer.py            write app/learn/train/*.json
    python app/tools/build_trainer.py --engine   first check new moves (needs python-chess and Stockfish)

Each opening, system and gambit gets one file with every line of its lessons. For White and for Black a line says
how far that side can play it. Where the lesson shows a mistake of that side (a trap), the line stops there and asks
for a good move instead; the good moves come from trainer_mistakes.json, which --engine writes.
Run it after build_opening.py, with --engine when a line was changed or added.
"""
import hashlib
import json
import sys
from multiprocessing import Pool
from pathlib import Path

import chess

import build_opening as BO

HERE = Path(__file__).resolve().parent
OUT = HERE.parent / 'learn' / 'train'
MISTAKES = HERE / 'trainer_mistakes.json'
LIMIT = {'reply': 90, 'var': 140}          # centipawns a move may lose before the trainer stops teaching it
NAME = {1: 'pawn', 2: 'knight', 3: 'bishop', 4: 'rook', 5: 'queen', 6: 'king'}
VALUE = {1: 1, 2: 3, 3: 3, 4: 5, 5: 9, 6: 99}
# the side that chooses the opening, where the last common move does not show it
SIDE = {**dict.fromkeys(('O07', 'O08', 'O10', 'O11', 'O12', 'G14', 'S01', 'S02', 'S03', 'S04', 'S08', 'S09', 'S10', 'S11', 'S12', 'O48', 'G29'), 'w'),
        **dict.fromkeys(('O16', 'O20', 'O23', 'O24', 'O31', 'O33', 'O34', 'S05', 'S06', 'S07', 'G16', 'G20', 'G21', 'G22', 'G26'), 'b')}


def entries():
    for modname in ('opening_data_o', 'opening_data_s', 'opening_data_g'):
        old, new = BO.load_entries(modname)
        yield from old + new


def key(b):
    return ' '.join(b.fen().split()[:4])


def common(lines):
    n = 0
    while all(len(x) > n for x in lines) and len({x[n] for x in lines}) == 1:
        n += 1
    return lines[0][:n]


def lines_of(E):
    """[(kind, name, moves, note, White plan, Black plan, base line)], main line first, no line that is only the start of another.
    The base line of a reply is the line it answers."""
    main = E['line'].split()
    out = [('main', 'Main line', main, E['idea'], E['wp'], E['bp'], main)]
    more = [('var', 'Main line, deeper', E['expert'].split(), E['idea'], E['wp'], E['bp'], main)]
    for vi in range(len(E['vars']) + len(E['more'])):
        v = BO.var_data(E, vi)
        long = v['expert'].split() if v['expert'].startswith(v['line']) else v['line'].split()
        more.append(('var', v['name'], long, v['note'], v['wp'], v['bp'], long))
        more += [('reply', f"{v['name']}: {r[0]}", r[1].split(), r[2], v['wp'], v['bp'], long) for r in v['replies']]
    more += [('reply', r[0], r[1].split(), r[2], E['wp'], E['bp'], main) for r in E['replies']]
    more.append(('reply', E['trap'][0], E['trap'][1].split(), E['trap'][2], E['wp'], E['bp'], main))
    keep = []
    for x in more:
        if x[2] == main[:len(x[2])]:
            continue
        if any(x[2] == y[2][:len(x[2])] and (len(y[2]) > len(x[2]) or y in keep) for y in more if y is not x):
            if x[0] == 'var':                          # keep the variation's name on the longer line
                i = next(i for i, y in enumerate(more) if y is not x and x[2] == y[2][:len(x[2])])
                y = more[i]
                if y[0] != 'var':
                    more[i] = ('var', x[1], y[2], x[3], x[4], x[5], x[6])
                    keep = [more[i] if k is y else k for k in keep]
                elif len(y[2]) == len(x[2]) and y not in keep:
                    keep.append(x)
            continue
        keep.append(x)
    # the lines found for an opening of our own (khan_openings.py): every one stays, also when it is the start of another
    own = [('own', f'{g}: {n}', m.split(), note, E['wp'], E['bp'], m.split()) for g, n, m, note in E.get('lines', [])]
    have = {tuple(x[2]) for x in own}
    return out + own + [x for x in keep if tuple(x[2]) not in have]


# ------------------------------------------------------------------ mistakes (Stockfish)
def scan(job):
    """Loss in centipawns of every move in the job; good moves where a move loses a lot."""
    import chess.engine
    en = chess.engine.SimpleEngine.popen_uci('/usr/games/stockfish')
    out = {}

    def value(b, t):
        if b.is_checkmate():
            return -10000
        return en.analyse(b, chess.engine.Limit(time=t))['score'].relative.score(mate_score=10000)
    for fen, san in job:
        for t in (0.05, 0.5):                          # a quick look, then a careful one for the suspects
            b = chess.Board(fen + ' 0 1')
            before = value(b, t)
            b.push_san(san)
            loss = min(before, 900) + value(b, t)
            if loss < 65:
                break
        else:
            b = chess.Board(fen + ' 0 1')
            top = en.analyse(b, chess.engine.Limit(time=1), multipv=5)
            best = top[0]['score'].relative.score(mate_score=10000)
            good = [b.san(r['pv'][0]) for r in top if best - r['score'].relative.score(mate_score=10000) <= 40]
            out[f'{fen}|{san}'] = {'loss': loss, 'good': [g for g in good if g != san]}
    en.quit()
    return out


def find_mistakes(book):
    jobs = {}
    for _, lines in book:
        for ln in lines:
            b = chess.Board()
            for san in ln[2]:
                jobs[(key(b), san)] = 1
                b.push_san(san)
    old = json.loads(MISTAKES.read_text()) if MISTAKES.exists() else {'checked': [], 'found': {}}
    done = set(old['checked'])
    tag = {j: hashlib.md5('|'.join(j).encode()).hexdigest()[:8] for j in jobs}
    todo = sorted(j for j in jobs if tag[j] not in done)
    print(len(todo), 'new moves to check')
    found = {k: v for k, v in old['found'].items() if tuple(k.split('|')) in jobs}
    with Pool(4) as p:
        for r in p.imap_unordered(scan, [todo[i::32] for i in range(32)]):
            found.update(r)
    MISTAKES.write_text(json.dumps({'checked': sorted(tag.values()), 'found': dict(sorted(found.items()))}, separators=(',', ':')) + '\n')
    print(len(found), 'mistakes written')


# ------------------------------------------------------------------ one short reason for every move
def attacked_by_cheaper(b, sq, color):
    v = VALUE[b.piece_type_at(sq)]
    return any(VALUE[b.piece_type_at(a)] < v for a in b.attackers(not color, sq))


def hanging(b, sq, color):
    return bool(b.attackers(not color, sq)) and (not b.attackers(color, sq) or attacked_by_cheaper(b, sq, color))


def why(b, mv):
    """A short true sentence about the move, from the board alone."""
    me, pt, to, frm = b.turn, b.piece_type_at(mv.from_square), mv.to_square, mv.from_square
    sq = chess.square_name(to)
    last = b.peek() if b.move_stack else None
    a = b.copy()
    a.push(mv)
    if a.is_checkmate():
        return 'Checkmate.'
    if b.is_castling(mv):
        return 'Castles: the king is safer and the rook joins the game.'
    first, extra = '', []
    if b.is_capture(mv):
        cap = NAME[b.piece_type_at(to) or 1]
        prev = b.copy()
        back = last is not None and last.to_square == to and (prev.pop(), prev.is_capture(last))[1]
        first = f'Takes back on {sq}' if back else f'Takes the {cap} on {sq}'
    elif mv.promotion:
        first = f'Promotes to a {NAME[mv.promotion]}'
    elif pt == chess.PAWN:
        if sq in ('e4', 'd4', 'e5', 'd5'):
            first = f'Puts a pawn in the centre on {sq}'
        elif sq in ('g3', 'b3', 'g6', 'b6') and b.piece_type_at(chess.parse_square({'g': 'f', 'b': 'c'}[sq[0]] + ('1' if me else '8'))) == 3:
            first = f'Makes room for the bishop on {sq[0]}{2 if me else 7}'
        elif sq in ('c3', 'c6'):
            first = f"Supports the centre square {'d4' if me else 'd5'}"
        elif sq in ('d3', 'e3', 'd6', 'e6'):
            first = 'Supports the centre and opens a line for a bishop'
        elif sq in ('c4', 'c5', 'f4', 'f5'):
            first = 'Fights for the centre from the side'
        else:
            first = f'Moves the pawn to {sq}'
    elif pt in (2, 3) and chess.square_rank(frm) == (0 if me else 7):
        first = f'Develops the {NAME[pt]} to {sq}'
    elif b.is_attacked_by(not me, frm) and hanging(b, frm, me):
        first = f'Moves the {NAME[pt]} away from the attack, to {sq}'
    else:
        first = f'Brings the {NAME[pt]} to {sq}'
    if a.is_check():
        extra.append('gives check')
    for t in chess.SQUARES:                                # a new pin against the king
        if a.color_at(t) == (not me) and a.is_pinned(not me, t) and not b.is_pinned(not me, t):
            extra.append(f'pins the {NAME[a.piece_type_at(t)]} on {chess.square_name(t)}')
            break
    hit = []
    for t in a.attacks(to):
        if a.color_at(t) == (not me) and a.piece_type_at(t) != 6:
            q = a.piece_type_at(t)
            loose = not a.attackers(not me, t)
            if VALUE[q] > VALUE[a.piece_type_at(to)] or loose or (q == 1 and chess.square_name(t) in ('e4', 'd4', 'e5', 'd5')):
                hit.append((VALUE[q] + (2 if loose else 0), q, t))
    if hit and not (len(extra) > 1):
        hit.sort(reverse=True)
        extra.append(f"attacks the {NAME[hit[0][1]]} on {chess.square_name(hit[0][2])}")
    if len(extra) < 2:
        for t in chess.SQUARES:                            # a piece that was in danger is protected now
            if t != to and a.color_at(t) == me and a.piece_type_at(t) != 6 and hanging(b, t, me) and not hanging(a, t, me) and to in a.attackers(me, t):
                extra.append(f'protects the {NAME[a.piece_type_at(t)]} on {chess.square_name(t)}')
                break
    return first + (' and ' + ' and '.join(extra[:2]) if len(extra) == 1 else ', ' + ' and '.join(extra[:2]) if extra else '') + '.'


# ------------------------------------------------------------------ files
def side_part(moves, kind, base, main, side, bad):
    """How far this side plays the line: None, or [plies to play] or [plies, bad move, [good moves]]."""
    mine = 0 if side == 'w' else 1
    k = len(common([moves, base]))
    if kind == 'reply' and k < min(len(moves), len(base)) and k % 2 == mine:
        return None                                        # another choice of this side, not a reply it must know
    b = chess.Board()
    for i, san in enumerate(moves):
        if i % 2 == mine and moves[:i + 1] != main[:i + 1]:
            m = bad.get(f'{key(b)}|{san}')
            if m and m['loss'] >= LIMIT['var' if i < k else kind]:
                return [i, san, m['good']] if m['good'] and i > 1 else ([i] if i > 3 else None)
        b.push_san(san)
    n = len(moves)
    while n and (n - 1) % 2 != mine:
        n -= 1
    return [n] if n > 1 else None


def build(book):
    bad = json.loads(MISTAKES.read_text())['found']
    OUT.mkdir(parents=True, exist_ok=True)
    index, seen = [], set()
    for E, lines in book:
        main = lines[0][2]
        stem = common([main] + [BO.var_data(E, v)['line'].split() for v in range(len(E['vars']) + len(E['more']))])
        whys, W, rows, used = [], {}, [], {'w': set(), 'b': set()}
        for kind, name, moves, note, wp, bp, base in lines:
            own, kind = kind == 'own', 'var' if kind == 'own' else kind
            b, ix = chess.Board(), []
            for san in moves:
                mv = b.parse_san(san)
                t = why(b, mv)
                if t not in W:
                    W[t] = len(whys)
                    whys.append(t)
                ix.append(W[t])
                b.push(mv)
            row = {'id': hashlib.md5(' '.join(moves).encode()).hexdigest()[:7], 'k': kind, 'n': name, 'm': ' '.join(moves),
                   'y': ix, 'note': note, 'wp': wp, 'bp': bp}
            for side in 'wb':
                p = [len(moves) - (len(moves) % 2 == (0 if side == 'w' else 1))] if kind == 'main' or (own and side == SIDE[E['id']]) else side_part(moves, kind, base, main, side, bad)
                if p:
                    sig = (tuple(moves[:p[0]]), len(p) > 1)
                    if kind != 'main' and not own and (sig in used[side] or (len(p) == 1 and any(len(u[0]) >= p[0] and u[0][:p[0]] == sig[0] for u in used[side]))):
                        continue
                    used[side].add(sig)
                    row[side] = p
            if 'w' in row or 'b' in row:
                rows.append(row)
        side = SIDE.get(E['id'], 'w' if len(stem) % 2 else 'b')
        d = {'id': E['id'], 't': E['t'], 'side': side, 'key': E['key'], 'why': whys, 'lines': rows}
        (OUT / f"{E['id']}.json").write_text(json.dumps(d, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
        index.append([E['id'], E['t'], side, sum('w' in r for r in rows), sum('b' in r for r in rows), E['wp'], E['bp']])
        seen.add(f"{E['id']}.json")
    for old in OUT.glob('*.json'):
        if old.name not in seen and old.name != 'index.json':
            old.unlink()
    (OUT / 'index.json').write_text(json.dumps(index, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    print(len(index), 'openings,', sum(r[3] for r in index), 'White lines,', sum(r[4] for r in index), 'Black lines')


if __name__ == '__main__':
    BOOK = [(E, lines_of(E)) for E in entries()]
    if '--engine' in sys.argv:
        find_mistakes(BOOK)
    build(BOOK)
