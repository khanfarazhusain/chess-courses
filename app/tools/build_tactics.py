#!/usr/bin/env python3
"""Build the Middlegame Phase lessons (Part 6 Roadmap and Part 7 Tactics and later parts).

Lesson content lives in app/tools/tactics_lNN.py files. Each file defines LESSON.
Every point has board slides (bds) that teach it on the board, and every point has at
least one practice task in ex with 'pt' = the point number.
This script checks every point chunk, board slide, practice task, answer and quiz,
writes app/course/<id>.json, updates app/course/index.json for parts n >= 6 and
updates app/practice/themes.json for the same lessons.

Run: python app/tools/build_tactics.py
"""
from tactics_anim import animate_lesson
import copy
import glob
import importlib.util
import json
import re
import sys
from pathlib import Path

from chess import Board, Move

ROOT = Path(__file__).resolve().parents[1]
COURSE = ROOT / 'course'
TOOLS = Path(__file__).resolve().parent

PART_TITLES = {6: 'Enter the Middlegame', 7: 'Tactics', 8: 'Checkmates', 9: 'Calculation and Evaluation', 10: 'Positional Chess', 11: 'Pawn Structure', 12: 'Attacking the King', 13: 'Planning', 14: 'How to Play the Middlegame', 15: 'King and Pawn Endings', 16: 'Rook Endings', 17: 'Minor Pieces and Queens', 18: 'Converting and Defending', 19: 'How to Play the Endgame'}

ARROWS = ('pick', 'his', 'check', 'capture', 'threat', 'out', 'jump')
MARKS = ('lt', 'dk', 'hl', 'good', 'bad')
SQL = re.compile(r'[a-h][1-8]')


def pack_themes():
    try:
        p = ROOT / 'practice' / 'lichess' / 'index.json'
        return set(json.loads(p.read_text(encoding='utf-8')).get('themes', {}))
    except Exception:
        return set()


def make_ch(x, limit=260):
    """Chunk offsets: cut at bullet ends and sentence ends, packed up to ~limit chars."""
    cuts = []
    for i, c in enumerate(x):
        if c == '\n':
            cuts.append(i + 1)
        elif c == '.' and i + 1 < len(x) and x[i + 1] == ' ':
            cuts.append(i + 1)
    if not cuts or cuts[-1] != len(x):
        cuts.append(len(x))
    out, last = [], 0
    for c in cuts:
        if c <= last:
            continue
        if c - last >= limit or c == len(x):
            out.append(c)
            last = c
    if out[-1] != len(x):
        out.append(len(x))
    return out


def load_lessons():
    mods = []
    for f in sorted(glob.glob(str(TOOLS / 'tactics_l*.py'))):
        name = Path(f).stem
        spec = importlib.util.spec_from_file_location(name, f)
        m = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(m)
        mods.append((name, m.LESSON))
    return mods


def point_data(p):
    if isinstance(p, dict):
        return p.get('x', ''), p.get('bd') or [], p.get('th') or 'mix'
    return p, [], 'mix'


def check_slide(U, n, k, st, errs, themes):
    pre = f'{U}.p{n}.b{k}'
    if not isinstance(st, dict):
        errs.append(f'{pre}: slide must be a dict')
        return
    if not st.get('h') or not str(st.get('h')).strip():
        errs.append(f'{pre}: missing caption')
    try:
        b = Board(st.get('fen', ''))
        if not b.is_valid():
            errs.append(f'{pre}: illegal position ({b.status()})')
    except Exception as ex:
        errs.append(f'{pre}: bad FEN {ex}')
    for a in st.get('a') or []:
        if not isinstance(a, (list, tuple)) or len(a) not in (3, 4):
            errs.append(f'{pre}: bad arrow {a}')
            continue
        if not all(isinstance(q, str) and SQL.fullmatch(q) for q in a[:2]):
            errs.append(f'{pre}: bad arrow square {a}')
        if a[2] not in ARROWS:
            errs.append(f'{pre}: bad arrow kind {a[2]}')
    for mk in st.get('m') or []:
        if not isinstance(mk, (list, tuple)) or len(mk) != 2 or mk[0] not in MARKS:
            errs.append(f'{pre}: bad mark {mk}')
            continue
        for q in str(mk[1]).split():
            if not SQL.fullmatch(q):
                errs.append(f'{pre}: bad mark square {q}')
    if themes and st.get('fen'):
        pass


def check_lesson(L, themes=None):
    errs, U = [], L['id']
    pts = []
    for h, points in L['sections']:
        for p in points:
            pts.append(point_data(p))
    n = 0
    for h, points in L['sections']:
        for p in points:
            n += 1
            x, bd, th = point_data(p)
            if not isinstance(x, str):
                errs.append(f'{U}.p{n}: point text must be a string')
                continue
            ch = make_ch(x)
            if ch[-1] != len(x) or any(b <= a for a, b in zip([0] + ch, ch)):
                errs.append(f'{U}.p{n}: bad chunks')
            if not x.strip():
                errs.append(f'{U}.p{n}: empty point')
            if not bd:
                errs.append(f'{U}.p{n}: no board walkthrough (bds)')
            for k, st in enumerate(bd, 1):
                check_slide(U, n, k, st, errs, themes)
            if themes is not None and th != 'mix' and th not in themes:
                errs.append(f'{U}.p{n}: unknown puzzle theme {th}')
    ids = {}
    covered = set()
    for i, e in enumerate(L['ex'], 1):
        e.setdefault('id', f'{U}.e{i}')
        e.setdefault('n', str(i))
        if e['id'] in ids:
            errs.append(f'{U}: duplicate example id {e["id"]}')
        ids[e['id']] = 1
        pt = e.get('pt')
        if not isinstance(pt, int) or not (1 <= pt <= len(pts)):
            errs.append(f'{U}.e{i}: missing or bad pt (point number)')
        else:
            covered.add(pt)
        if e.get('kind') not in ('tap', 'tapset', 'move'):
            errs.append(f'{U}.e{i}: bad kind')
            continue
        for k in ('t', 'fen', 'task', 'ans', 'why'):
            if not e.get(k):
                errs.append(f'{U}.e{i}: missing {k}')
        try:
            b = Board(e['fen'])
            if not b.is_valid():
                errs.append(f'{U}.e{i}: illegal position ({b.status()})')
                continue
        except Exception as ex:
            errs.append(f'{U}.e{i}: bad FEN {ex}')
            continue
        if e['kind'] == 'move':
            for a in e['ans']:
                try:
                    if Move.from_uci(a) not in b.legal_moves:
                        errs.append(f'{U}.e{i}: illegal move {a}')
                except Exception:
                    errs.append(f'{U}.e{i}: bad uci {a}')
        else:
            if not isinstance(e['ans'], list) or not e['ans']:
                errs.append(f'{U}.e{i}: no tap answers')
            for a in e['ans']:
                if not SQL.fullmatch(a or ''):
                    errs.append(f'{U}.e{i}: bad square {a}')
    for i in range(1, len(pts) + 1):
        if i not in covered:
            errs.append(f'{U}.p{i}: no practice task (ex with pt={i})')
    for i, q in enumerate(L['quiz'], 1):
        if len(q.get('opts', [])) != 4:
            errs.append(f'{U}: quiz {i} needs 4 options')
        if not isinstance(q.get('a'), int) or not (0 <= q['a'] < len(q.get('opts', []))):
            errs.append(f'{U}: quiz {i} bad answer index')
        for k in ('q', 'why'):
            if not q.get(k):
                errs.append(f'{U}: quiz {i} missing {k}')
    lt = L.get('themes') or []
    for t in lt:
        if themes is not None and t not in themes:
            errs.append(f'{U}: unknown lesson theme {t}')
    return errs, len(pts)


def write_lesson(L, npts):
    U = L['id']
    secs, n = [], 0
    for h, points in L['sections']:
        items = []
        for p in points:
            x, bd, th = point_data(p)
            n += 1
            items.append({'k': 'pt', 'id': f'{U}.p{n}', 'n': n, 'x': x, 'ch': make_ch(x), 'bds': bd, 'th': th})
        secs.append({'h': h, 'items': items})
    ex = []
    for i, e in enumerate(L['ex'], 1):
        o = dict(e)
        o['id'] = f'{U}.e{i}'
        o['n'] = str(i)
        ex.append(o)
    d = {'id': U, 'title': L['title'], 'part': L['part'], 'head': [], 'simple': True,
         'secs': secs, 'ex': ex, 'refs': [], 'src': [], 'quiz': L['quiz']}
    (COURSE / f'{U}.json').write_text(json.dumps(d, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    return {'id': U, 'title': L['title'], 'pts': npts, 'ex': len(ex), 'qz': len(L['quiz'])}


def lesson_themes(L):
    th = L.get('themes') or []
    if not th:
        out = []
        for _, points in L['sections']:
            for p in points:
                t = point_data(p)[2]
                if t != 'mix' and t not in out:
                    out.append(t)
        th = out or ['mix']
    return th


def update_index(entries):
    idxf = COURSE / 'index.json'
    idx = json.loads(idxf.read_text(encoding='utf-8'))
    parts = [p for p in idx['parts'] if p['n'] < 6]
    by_part = {}
    for part, ent in entries:
        by_part.setdefault(part, []).append(ent)
    for pn in sorted(by_part):
        parts.append({'n': pn, 'title': PART_TITLES.get(pn, f'Part {pn}'), 'lessons': by_part[pn]})
    idx['parts'] = parts
    idxf.write_text(json.dumps(idx, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')


def update_gym(mods):
    """practice/tactics.json: one entry per tactic lesson for the Practice tab (Tactics gym).
    theme = the Lichess puzzle theme for unlimited puzzles; look = the fork-scan style questions of the lesson's Trick 1 point."""
    out = []
    for name, L in mods:
        if L.get('part') not in range(7, 20):
            continue
        look = list(L.get('look') or [])
        for _, points in ([] if look else L['sections']):
            for p in points:
                x = point_data(p)[0]
                if x.startswith('Trick 1'):
                    look = [ln[2:].strip() for ln in x.split('\n')[1:] if ln.startswith('- ')]
        th = L.get('gym') or (L.get('themes') or ['mix'])[0]
        out.append({'id': L['id'], 'title': L['title'], 'theme': th, 'look': look, 'part': L['part']})
    (ROOT / 'practice' / 'tactics.json').write_text(json.dumps(out, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')


def update_themes(mods):
    tf = ROOT / 'practice' / 'themes.json'
    T = json.loads(tf.read_text(encoding='utf-8'))
    for name, L in mods:
        T[L['id']] = {'themes': lesson_themes(L), 'rating': L.get('rating', [400, 1600])}
    tf.write_text(json.dumps(T, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')


MATE_ENDINGS_SKIP = {'M35', 'M37'}
CAPS = {'P': 8, 'N': 2, 'B': 2, 'R': 2, 'Q': 1, 'K': 0}
FILES = 'abcdefgh'
WHITE_POOL = [
    ('P', 'a2'), ('P', 'b2'), ('P', 'c2'), ('P', 'd4'), ('P', 'e4'), ('P', 'f2'), ('P', 'g2'), ('P', 'h2'),
    ('P', 'd3'), ('P', 'e3'), ('P', 'c4'), ('P', 'f4'), ('P', 'b3'), ('P', 'g3'), ('P', 'h3'), ('P', 'a3'),
    ('P', 'd5'), ('P', 'e5'), ('P', 'c3'), ('P', 'f3'), ('P', 'b4'), ('P', 'g4'),
    ('N', 'b1'), ('N', 'c3'), ('N', 'f3'), ('N', 'd2'), ('N', 'e2'), ('N', 'g1'), ('N', 'b5'), ('N', 'c4'),
    ('B', 'c1'), ('B', 'f1'), ('B', 'e3'), ('B', 'd3'), ('B', 'c4'), ('B', 'g5'), ('B', 'b5'), ('B', 'e2'), ('B', 'g2'), ('B', 'd2'),
    ('R', 'a1'), ('R', 'h1'), ('R', 'e1'), ('R', 'd1'), ('R', 'f1'), ('R', 'c1'), ('R', 'b1'), ('R', 'a1'), ('R', 'e1'),
    ('Q', 'd1'), ('Q', 'e2'), ('Q', 'c2'), ('Q', 'f3'), ('Q', 'd2'), ('Q', 'b3'), ('Q', 'a3'), ('Q', 'e1'),
]
BLACK_POOL = [
    ('P', 'a7'), ('P', 'b7'), ('P', 'c7'), ('P', 'd5'), ('P', 'e5'), ('P', 'f7'), ('P', 'g7'), ('P', 'h7'),
    ('P', 'd6'), ('P', 'e6'), ('P', 'c5'), ('P', 'f5'), ('P', 'b6'), ('P', 'g6'), ('P', 'h6'), ('P', 'a6'),
    ('P', 'd4'), ('P', 'e4'), ('P', 'c6'), ('P', 'f6'), ('P', 'b5'), ('P', 'g5'),
    ('N', 'b8'), ('N', 'c6'), ('N', 'f6'), ('N', 'd7'), ('N', 'e7'), ('N', 'g8'), ('N', 'b4'), ('N', 'c5'),
    ('B', 'c8'), ('B', 'f8'), ('B', 'e6'), ('B', 'f5'), ('B', 'c5'), ('B', 'b7'), ('B', 'g4'), ('B', 'd6'), ('B', 'e7'), ('B', 'd7'),
    ('R', 'a8'), ('R', 'h8'), ('R', 'e8'), ('R', 'd8'), ('R', 'f8'), ('R', 'c8'), ('R', 'b8'), ('R', 'a8'), ('R', 'e8'),
    ('Q', 'd8'), ('Q', 'e7'), ('Q', 'c7'), ('Q', 'f6'), ('Q', 'd7'), ('Q', 'b6'), ('Q', 'a6'), ('Q', 'e8'),
]


def line_squares(a, b):
    """Squares on the straight rank/file/diagonal from a to b, both ends included. Empty for knight moves."""
    f0, r0, f1, r1 = ord(a[0]) - 97, int(a[1]), ord(b[0]) - 97, int(b[1])
    df, dr = f1 - f0, r1 - r0
    if not (df == 0 or dr == 0 or abs(df) == abs(dr)):
        return set()
    n = max(abs(df), abs(dr))
    if not n:
        return set()
    sf, sr = df // n, dr // n
    return {f'{FILES[f0 + i * sf]}{r0 + i * sr}' for i in range(n + 1)}


def fill_one(fen, crit, ex_moves):
    """Fill one cut-down board with standard background pieces. Returns a list of (is_white, piece_symbol, square)."""
    from chess import Piece, SquareSet, parse_square
    b0 = Board(fen)
    target = min(20, max(0, 28 - len(b0.piece_map())))
    if target <= 0:
        return []
    blocked = {f'{FILES[sq & 7]}{sq // 8 + 1}' for sq in b0.piece_map()} | set(crit)
    cm = SquareSet([parse_square(q) for q in crit if parse_square(q) is not None])
    maxc = {'w': {k: 0 for k in CAPS}, 'b': {k: 0 for k in CAPS}}
    for side, color in (('w', True), ('b', False)):
        for k in ('P', 'N', 'B', 'R', 'Q'):
            maxc[side][k] = sum(1 for pc in b0.piece_map().values() if pc.color == color and pc.symbol().upper() == k)
    cands = []
    wi = bi = 0
    while wi < len(WHITE_POOL) or bi < len(BLACK_POOL):
        if wi < len(WHITE_POOL):
            cands.append((True, WHITE_POOL[wi])); wi += 1
        if bi < len(BLACK_POOL):
            cands.append((False, BLACK_POOL[bi])); bi += 1
    added = {'w': {}, 'b': {}}
    fills = []
    for color, (sym, q) in cands:
        if len(fills) >= target:
            break
        if q in blocked:
            continue
        side = 'w' if color else 'b'
        if maxc[side].get(sym, 0) + added[side].get(sym, 0) >= CAPS[sym]:
            continue
        sq = parse_square(q)
        if sq is None or sq in b0.piece_map():
            continue
        b = Board(fen)
        b.set_piece_at(sq, Piece.from_symbol(sym if color else sym.lower()))
        if not b.is_valid() or b.is_check() != b0.is_check() or (b.attacks(sq) & cm):
            continue
        ok = True
        for ans in ex_moves:
            b2 = Board(fen)
            for col, sy, sq2 in fills + [(color, sym, sq)]:
                b2.set_piece_at(sq2, Piece.from_symbol(sy if col else sy.lower()))
            for a in ans:
                try:
                    if Move.from_uci(a) not in b2.legal_moves:
                        ok = False
                        break
                except Exception:
                    ok = False
                    break
            if not ok:
                break
        if ok:
            fills.append((color, sym, sq))
            added[side][sym] = added[side].get(sym, 0) + 1
            blocked.add(q)
    return fills


def dress_lesson(L):
    """Dress cut-down positions with standard middlegame background pieces so the examples look like real games.
    Only empty, unused squares are filled. Every move, check state and practice answer is kept valid."""
    from chess import Piece, SquareSet, parse_square
    U = L['id']
    if U in MATE_ENDINGS_SKIP:
        return L, 0
    pts = [p for _, ps in L['sections'] for p in ps]
    fens = []
    for p in pts:
        for st in point_data(p)[1]:
            if st.get('fen'):
                fens.append(st['fen'])
    for e in L['ex']:
        if e.get('fen'):
            fens.append(e['fen'])
    if not fens:
        return L, 0
    real = {st['fen'] for p in pts for st in point_data(p)[1] if st.get('real') and st.get('fen')} | {e['fen'] for e in L['ex'] if e.get('real') and e.get('fen')}
    uniq_all = [f for f in dict.fromkeys(fens) if f not in real]
    if not uniq_all:
        return L, 0
    boards_all = [Board(f) for f in uniq_all]
    # Only dress the cut-down boards. Full game boards (openings, real games) stay exactly as they are.
    sparse = {f for f, b in zip(uniq_all, boards_all) if len(b.piece_map()) <= 22}
    uniq = [f for f in uniq_all if f in sparse]
    if not uniq:
        return L, 0
    boards = [Board(f) for f in uniq]
    avg = sum(len(b.piece_map()) for b in boards) / len(boards)
    target = min(20, max(0, round(28 - avg)))
    if target <= 0:
        return L, 0
    blocked = set()
    maxc = {'w': {k: 0 for k in CAPS}, 'b': {k: 0 for k in CAPS}}
    for b in boards:
        for sq, pc in b.piece_map().items():
            blocked.add(f'{FILES[sq & 7]}{sq // 8 + 1}')
        for side, color in (('w', True), ('b', False)):
            for k in ('P', 'N', 'B', 'R', 'Q'):
                n = sum(1 for pc in b.piece_map().values() if pc.color == color and pc.symbol().upper() == k)
                maxc[side][k] = max(maxc[side][k], n)
    crit_by_fen = {}

    def add_crit(fen, sqs):
        if fen:
            crit_by_fen.setdefault(fen, set()).update(sqs)
            blocked.update(sqs)

    for p in pts:
        for st in point_data(p)[1]:
            s = set()
            for a in st.get('a') or []:
                if len(a) >= 2:
                    s |= {a[0], a[1]}
                    if len(a) < 3 or a[2] != 'jump':
                        s |= line_squares(a[0], a[1])
            for mk in st.get('m') or []:
                for q in str(mk[1]).split():
                    s.add(q)
            for q in (st.get('lab') or []):
                if isinstance(q, (list, tuple)) and q:
                    s.add(str(q[0]))
            add_crit(st.get('fen'), s)
    for e in L['ex']:
        s = set()
        if e.get('kind') == 'move':
            for a in e.get('ans') or []:
                if len(a) >= 4:
                    s |= {a[:2], a[2:4]}
                    s |= line_squares(a[:2], a[2:4])
        elif e.get('kind') in ('tap', 'tapset'):
            for q in e.get('ans') or []:
                s.add(q)
        add_crit(e.get('fen'), s)
    cmask = {f: SquareSet([parse_square(q) for q in crit_by_fen.get(f, ()) if parse_square(q) is not None]) for f in uniq}
    # Build balanced candidate order (White first, then Black) from the pools.
    cands = []
    wi = bi = 0
    while wi < len(WHITE_POOL) or bi < len(BLACK_POOL):
        if wi < len(WHITE_POOL):
            cands.append((True, WHITE_POOL[wi])); wi += 1
        if bi < len(BLACK_POOL):
            cands.append((False, BLACK_POOL[bi])); bi += 1
    added = {'w': {}, 'b': {}}
    fills = []

    def ok_with(color, sym, sq):
        for f, b0 in zip(uniq, boards):
            b = Board(f)
            b.set_piece_at(sq, Piece.from_symbol(sym if color else sym.lower()))
            if not b.is_valid() or b.is_check() != b0.is_check():
                return False
            if b.attacks(sq) & cmask[f]:
                return False
        # every move answer must stay legal
        for e in L['ex']:
            if e.get('kind') == 'move':
                b = Board(dressed(e['fen'], fills + [(color, sym, sq)]))
                for a in e.get('ans') or []:
                    try:
                        if Move.from_uci(a) not in b.legal_moves:
                            return False
                    except Exception:
                        return False
        return True


    def dressed(fen, extra):
        b = Board(fen)
        for col, sym, sq in extra:
            b.set_piece_at(sq, Piece.from_symbol(sym if col else sym.lower()))
        return b.fen()

    for color, (sym, q) in cands:
        if len(fills) >= target:
            break
        if q in blocked:
            continue
        side = 'w' if color else 'b'
        if maxc[side].get(sym, 0) + added[side].get(sym, 0) >= CAPS[sym]:
            continue
        sq = parse_square(q)
        if sq is None or sq in {s for b in boards for s in b.piece_map()}:
            continue
        if ok_with(color, sym, sq):
            fills.append((color, sym, sq))
            added[side][sym] = added[side].get(sym, 0) + 1
            blocked.add(q)
    if len(fills) >= max(8, target - 3):
        fm = {f: fills for f in uniq}
    else:
        # Boards are too different for one shared fill set: dress each board on its own.
        ex_by_fen = {}
        for e in L['ex']:
            if e.get('kind') == 'move' and e.get('fen') in sparse:
                ex_by_fen.setdefault(e['fen'], []).append(e.get('ans') or [])
        fm = {}
        for f in uniq:
            fl = fill_one(f, crit_by_fen.get(f, set()), ex_by_fen.get(f, []))
            if fl:
                fm[f] = fl
    fm = {f: v for f, v in fm.items() if v}
    if not fm:
        return L, 0
    L2 = copy.deepcopy(L)

    def remap(fen):
        return dressed(fen, fm[fen]) if fen and fen in fm else fen

    for p in [p for _, ps in L2['sections'] for p in ps]:
        if isinstance(p, dict):
            for st in p.get('bd') or []:
                if st.get('fen'):
                    st['fen'] = remap(st['fen'])
    for e in L2['ex']:
        if e.get('fen'):
            e['fen'] = remap(e['fen'])
    return L2, max(len(v) for v in fm.values())


def main():
    mods = load_lessons()
    rf = TOOLS / 'tactics_ready.json'         # lessons finished and published; the others are still being written
    if rf.exists():
        ready = set(json.loads(rf.read_text(encoding='utf-8')))
        mods = [(n, L) for n, L in mods if L['id'] in ready]
    import mates                                # Part 8, Checkmates (M38 on)
    mates.write_packs()
    mods += [('mates', L) for L in mates.L.values()]
    import calc                                 # Part 9, Calculation and Evaluation (M77 on)
    mods += [('calc', L) for L in calc.L.values()]
    import positional                           # Part 10, Positional Chess (M90 on)
    import strategy                             # Parts 11 to 13: pawn structure, attack, planning
    import howto                                # Part 14: the routine for every move
    import endgame                              # Parts 15-19: the Endgame Phase
    positional.write_packs()
    mods += [('positional', L) for L in positional.L.values()]
    mods += [('strategy', L) for L in strategy.L.values()]
    mods += [('howto', L) for L in howto.L.values()]
    mods += [('endgame', L) for L in endgame.L.values()]
    if not mods:
        print('No lesson modules found')
        return 1
    themes = pack_themes()
    all_errs, entries = [], []
    seen = set()
    total_bd = 0
    for name, L in mods:
        L, nfill = dress_lesson(L)
        errs, npts = check_lesson(L, themes)
        all_errs += errs
        if L['id'] in seen:
            all_errs.append(f'duplicate lesson id {L["id"]}')
        seen.add(L['id'])
        nb = sum(len(point_data(p)[1]) for _, ps in L['sections'] for p in ps)
        total_bd += nb
        if not errs:
            animate_lesson(L)
            if L['part'] == 9:
                calc.walk_lesson(L)
            if L['part'] >= 15:
                endgame.walk_lesson(L)
            elif L['part'] == 14:
                howto.walk_lesson(L)
            elif L['part'] >= 10:
                positional.walk_lesson(L)
            entries.append((L['part'], write_lesson(L, npts)))
        print(f'{name}: {L["id"]} {L["title"]} | {npts} pts, {nb} bds, {len(L["ex"])} ex, {len(L["quiz"])} qz | {"OK" if not errs else "FAIL"}' + (f' (+{nfill} context pieces)' if nfill else ''))
    if all_errs:
        print('\nERRORS:')
        for e in all_errs:
            print(' -', e)
        return 1
    update_index(entries)
    update_themes(mods)
    update_gym(mods)
    print(f'Index updated: {len(entries)} middlegame lessons in parts {sorted(set(p for p, _ in entries))}; board slides: {total_bd}')
    print('Run: python app/practice/tools/build_practice.py  (to refresh practice/course-ex.json)')
    return 0


if __name__ == '__main__':
    sys.exit(main())
