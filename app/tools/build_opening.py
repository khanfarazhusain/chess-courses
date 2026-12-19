#!/usr/bin/env python3
"""Build the Opening Phase course (parts 2-5) into app/course and app-pc/course.

    python app/tools/build_opening.py

Reads opening_data_o.py (openings O01-O42), opening_data_s.py (systems S01-S12),
opening_data_g.py (gambits G01-G28) and opening_t.py (training T01-T08), validates
every slide, task and quiz with python-chess, writes the lesson JSON files and
updates course/index.json in both app folders (Part 1 stays as it is).
"""
import json
import random
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

import chess  # noqa: E402
from build_basics import validate_walk, validate_tasks, build_quiz, chunks  # noqa: E402

ROOT = HERE.parents[1]
APPS = [ROOT / 'app', ROOT / 'app-pc']
PASS_PCT = 60
PARTS = [
    (2, 'Openings', 'opening_data_o'),
    (3, 'Opening Systems', 'opening_data_s'),
    (4, 'Gambits', 'opening_data_g'),
]


def move_no(i):
    return f"{i // 2 + 1}." if i % 2 == 0 else f"{i // 2 + 1}..."


def san_str(moves):
    out, n = [], 1
    for i, s in enumerate(moves):
        out.append(f"{n}.{s}" if i % 2 == 0 else s)
        if i % 2 == 1:
            n += 1
    return ' '.join(out)


def short_fen(b):
    return ' '.join(b.fen().split()[:2])


def play(moves, upto=None):
    b = chess.Board()
    use = moves if upto is None else moves[:upto]
    for s in use:
        b.push(b.parse_san(s))
    return b


def slides_from(moves, label, limit):
    b = chess.Board()
    out = []
    for i, san in enumerate(moves[:limit]):
        mv = b.parse_san(san)
        uci = mv.uci()
        fen0 = short_fen(b)
        frm, to = uci[:2], uci[2:4]
        kind = 'pick' if b.turn == chess.WHITE else 'his'
        cap = b.is_capture(mv)
        b.push(mv)
        h = f"{label}: {move_no(i)} {san}"
        arrow = [frm, to, 'capture' if cap else kind, san]
        if mv.promotion:
            arrow = [frm, to, kind, san, None, chess.piece_symbol(mv.promotion).lower()]
        arrows = [arrow]
        sqs = [to]
        if mv and b.is_castling(mv):
            rank = to[1]
            rf = ('h' if to[0] == 'g' else 'a') + rank
            rt = ('f' if to[0] == 'g' else 'd') + rank
            arrows.append([rf, rt, kind, ''])
            sqs.append(rt)
        out.append({'h': h, 'fen': short_fen(b), 'fen0': fen0, 'm': [['good', to]], 'a': arrows,
                    'anim': {'steps': [[h, ' '.join(sqs), list(range(len(arrows))), 'below']], 'ms': 1900}})
    return out


def pos_board(moves, label='', last=True):
    """One static board: position after the moves, with an arrow for the last move."""
    b = play(moves)
    d = {'h': label, 'fen': short_fen(b)}
    if last and moves:
        b2 = play(moves, len(moves) - 1)
        mv = b2.parse_san(moves[-1])
        uci = mv.uci()
        cap = b2.is_capture(mv)
        kind = 'pick' if b2.turn == chess.WHITE else 'his'
        d['m'] = [['good', uci[2:4]]]
        d['a'] = [[uci[:2], uci[2:4], 'capture' if cap else kind, moves[-1]]]
    return d


def line_bds(moves, label):
    """Board steps for a line: one slide per move, so the player can step through the line on the board."""
    out = []
    for s in slides_from(moves, label, len(moves)):
        out.append({'h': s['h'], 'fen': s['fen'], 'fen0': s['fen0'], 'm': s['m'], 'a': s['a']})
    return out


def examples_from(moves, label, idxs, title):
    out = []
    for i in idxs:
        if i >= len(moves):
            continue
        b = play(moves, i)
        san = moves[i]
        mv = b.parse_san(san)
        side = 'White' if b.turn == chess.WHITE else 'Black'
        out.append({
            't': f"{label}: {move_no(i)} {san}",
            'task': f"{side} to move. Play the {label.lower()} move of the {title}.",
            'why': f"The {title} continues with {move_no(i)} {san}.",
            'kind': 'move',
            'fen': b.fen(),
            'ans': [mv.uci()],
            'flip': b.turn == chess.BLACK,
        })
    return out


def quiz_for(E, allE, rnd):
    title = E['t']
    main = E['line'].split()
    others = [x for x in allE if x['id'] != E['id']]
    qs = []

    def pick_other(field, k=3):
        cand = [x[field] for x in others if x[field] and x[field] != E[field]]
        rnd.shuffle(cand)
        out = []
        for c in cand:
            if c not in out:
                out.append(c)
            if len(out) == k:
                break
        return out

    # 1. main line
    wrong = pick_other('line')
    wt = []
    for x in others:
        if x['line'] in wrong and x['t'] != title and x['t'] not in wt:
            wt.append(x['t'])
    ask = 'variation' if E.get('kind') == 'Variation' else 'opening'
    if len(wt) >= 3:
        qs.append({'q': f"Which {ask} matches this line: {san_str(main)}?",
                   'a': title, 'o': wt[:3], 'why': f"{title}: {san_str(main)}."})
    # 2. idea
    wrong = pick_other('idea')
    if len(wrong) >= 3:
        qs.append({'q': f"What is the main idea of the {title}?", 'a': E['idea'], 'o': wrong,
                   'why': f"The {title} is about this idea: {E['idea']}"})
    # 3. white plan
    wrong = pick_other('wp')
    if len(wrong) >= 3:
        qs.append({'q': f"In the {title}, what is White's main plan?", 'a': E['wp'], 'o': wrong,
                   'why': E['wp']})
    # 4-5. move questions from the main line
    idxs = [i for i in (5, 7, 3) if i < len(main)]
    for i in idxs[:2]:
        b = play(main, i)
        correct = main[i]
        alts = []
        legal = list(b.legal_moves)
        rnd.shuffle(legal)
        for mv in legal:
            s = b.san(mv)
            if s != correct and s not in alts:
                alts.append(s)
            if len(alts) == 3:
                break
        if len(alts) == 3:
            qs.append({'q': f"In the {title}, what is the move at {move_no(i)}?",
                       'a': correct, 'o': alts, 'why': f"The main line plays {move_no(i)} {correct}."})
    # 6. variation name (skip for variation lessons: reply labels look alike)
    if E['vars'] and others and E.get('kind') != 'Variation':
        vname = E['vars'][0][0]
        cand = [x['vars'][0][0] for x in others if x['vars'] and x['vars'][0][0] != vname]
        rnd.shuffle(cand)
        wrong = []
        for c in cand:
            if c not in wrong:
                wrong.append(c)
            if len(wrong) == 3:
                break
        if len(wrong) == 3:
            qv = f"Which line is a reply in the {title}?" if E.get('kind') == 'Variation' else f"Which of these is a variation of the {title}?"
            qs.append({'q': qv, 'a': vname, 'o': wrong, 'why': f"{vname}: {san_str(E['vars'][0][1].split())}."})
    # 7. trap name
    if E.get('trap'):
        tname = E['trap'][0]
        cand = [x['trap'][0] for x in others if x.get('trap') and x['trap'][0] != tname]
        rnd.shuffle(cand)
        wrong = []
        for c in cand:
            if c not in wrong:
                wrong.append(c)
            if len(wrong) == 3:
                break
        if len(wrong) == 3:
            qs.append({'q': f"Which line is a key line in the {title}?",
                       'a': tname, 'o': wrong, 'why': f"{tname}: {E['trap'][2]}"})

    # top up to 6 from idea/plan if any short
    seen = {q['q'] for q in qs}
    if len(qs) < 5:
        for field, text in (('wp', 'white plan'), ('bp', 'black plan'), ('key', 'key idea')):
            wrong = pick_other(field)
            if len(wrong) >= 3 and len(qs) < 6:
                qs.append({'q': f"Which statement is true about the {title} ({text})?",
                           'a': E[field], 'o': wrong, 'why': E[field]})
    return qs


import variation_extra as VX  # noqa: E402
import variation_fix as VF  # noqa: E402
import parent_fix as PF  # noqa: E402

_ALL_LINES = None


def all_lines():
    global _ALL_LINES
    if _ALL_LINES is None:
        out = []
        for modname in ('opening_data_o', 'opening_data_s', 'opening_data_g'):
            mod = __import__(modname)
            for E in mod.ENTRIES:
                out += [(E['line'], E['idea']), (E['expert'], 'Expert theory line.'), (E['trap'][1], E['trap'][2])]
                for v in E['vars']:
                    out.append((v[1], v[2]))
                for r in E['replies']:
                    out.append((r[1], r[2]))
        _ALL_LINES = out
    return _ALL_LINES


def var_replies(E, vi, vline):
    """Own replies for a variation: lines from the course that share its start and branch later."""
    vl = vline.split()
    reps, seen = [], set()
    for kmin in (5, 4, 3, 2):
        for l2, note in all_lines():
            if l2 == vline:
                continue
            ml = l2.split()
            k = 0
            while k < len(vl) and k < len(ml) and vl[k] == ml[k]:
                k += 1
            if k >= kmin and k < len(vl) and k < len(ml):
                key = (k, ml[k])
                if key in seen:
                    continue
                seen.add(key)
                side = 'White' if k % 2 == 0 else 'Black'
                reps.append((f"If {side} plays {ml[k]}", l2, note))
        if len(reps) >= 3:
            break
    for r in VX.EXTRA_REPLIES.get((E['id'], vi), []):
        if r[1] not in {x[1] for x in reps}:
            reps.append(r)
    return reps[:4]


def build_subs(E):
    """Sub-lessons: every variation gets its own lesson with own idea, plans, key line and replies."""
    U = E['id']
    subs = []
    for vi, (vname, vline, vnote) in enumerate(E['vars']):
        vmain = vline.split()
        sid = f"{U}-v{vi + 1}"
        wp, bp = VX.PLANS[(U, vi)]
        bds = line_bds(vmain, vname)
        key_bd = [pos_board(vmain, 'Position of the variation', False)]
        last_bd = [pos_board(vmain, vname)]
        reps = var_replies(E, vi, vline)
        pts = [
            (f"{vname}\n- Moves: {san_str(vmain)}\n- Idea: {vnote}", bds),
            (f"White's plan\n- {wp}", key_bd),
            (f"Black's plan\n- {bp}", key_bd),
            (f"Key line: {vname}\n- Moves: {san_str(vmain)}\n- Why: {vnote}", last_bd),
        ]
        for rname, rline, rwhy in reps:
            pts.append((f"{rname}\n- {san_str(rline.split())}\n- {rwhy}", [pos_board(rline.split(), rname)]))
        pts.append(("Rule for all other moves\n- If the opponent plays a move not listed here, follow the opening principles: take the centre, develop a new piece, castle, and punish any loose piece.", key_bd))
        pts.append((f"Model line: {vname}\n- {san_str(vmain)}\n- Watch: {vnote}", last_bd))
        nr = len(reps)
        cuts = [
            ('Level 1 - Main line', 0, 1),
            ('Level 2 - Plans', 1, 3),
            ('Level 3 - Key line', 3, 4),
            ('Level 4 - All opponent replies', 4, 5 + nr),
            ('Level 5 - Model line', 5 + nr, len(pts)),
        ]
        secs, n = [], 0
        for h, a, b in cuts:
            items = []
            for x, bd in pts[a:b]:
                n += 1
                items.append({'k': 'pt', 'id': f'{sid}.p{n}', 'n': n, 'x': x, 'ch': chunks(x), 'bds': bd})
            secs.append({'h': h, 'items': items})
        subs.append({'id': sid, 'name': vname, 'parent': U, 'secs': secs})
    return subs


def build_lesson(E, allE, part, rnd):
    U, title = E['id'], E['t']
    main = E['line'].split()
    walk = []
    walk += slides_from(main, 'Main line', 10)
    if E['vars']:
        walk += slides_from(E['vars'][0][1].split(), f"Variation: {E['vars'][0][0]}", 5)
    if E.get('trap'):
        walk += slides_from(E['trap'][1].split(), f"Key line: {E['trap'][0]}", 4)
    walk.append({'h': f"Takeaway: {title}", 'notes': (
        f"- Main line: {san_str(main)}\n"
        f"- Idea: {E['idea']}\n"
        f"- White plan: {E['wp']}\n"
        f"- Black plan: {E['bp']}\n"
        f"- Key: {E['key']}")})

    ex = []
    ex += examples_from(main, 'Main line', range(2, min(len(main), 10)), title)
    if E['vars'] and len(E['vars'][0][1].split()) >= 5:
        ex += examples_from(E['vars'][0][1].split(), f"Variation {E['vars'][0][0]}", [3, 5], title)
    if E.get('trap') and len(E['trap'][1].split()) >= 5:
        ex += examples_from(E['trap'][1].split(), f"Trap {E['trap'][0]}", [3], title)

    main_bds = line_bds(main, 'Main line')
    main_pos = [pos_board(main, 'Key position', False)]
    pts = [
        (f"{title}\n- Main line: {san_str(main)}\n- Idea: {E['idea']}", main_bds),
        (f"Key position\n- {E['key']}", main_pos),
        (f"Why this works\n- White: {E['wp']}\n- Black: {E['bp']}", main_bds),
        (f"White's plan\n- {E['wp']}", main_bds),
        (f"Black's plan\n- {E['bp']}", main_bds),
        (f"Key squares and pawn structure\n- {E['key']}", main_bds),
        (f"Typical middlegame\n- When the main line ends, finish development and play around: {E['key']}", main_bds),
    ]
    for vname, vline, vnote in E['vars']:
        vmain = vline.split()
        pts.append((f"{vname}\n- Moves: {san_str(vmain)}\n- Note: {vnote}", line_bds(vmain, vname)))
    tn, tl, tw = E['trap']
    pts.append((f"Key line: {tn}\n- Moves: {san_str(tl.split())}\n- Why: {tw}", line_bds(tl.split(), tn)))
    pts.append((f"Model game 1 (main line)\n- {san_str(main)}\n- Watch: {E['idea']}", main_bds))
    pts.append((f"Expert theory\n- {san_str(E['expert'].split())}\n- This line goes deeper into theory. Follow the plans from Level 2: {E['wp']}", line_bds(E['expert'].split(), 'Expert line')))
    pts.append(("Move orders and transpositions\n- Many lines reach the same position by a different move order. Check the pawn structure and the piece placement, not only the move order.", main_bds))
    replies = list(E['replies'])
    seen_lines = {E['line'], E['expert'], E['trap'][1]} | {r[1] for r in replies}
    for vname, vline, vnote in E['vars']:
        if vline not in seen_lines:
            replies.append((f"If the opponent chooses the {vname} line", vline, vnote))
            seen_lines.add(vline)
    if E['trap'][1] not in {E['line'], E['expert']} and E['trap'][1] not in {r[1] for r in replies}:
        replies.append((f"If the opponent plays into the {tn[:-5] if tn.endswith(' line') else tn} line", E['trap'][1], tw))
    for rname, rline, rwhy in replies:
        pts.append((f"{rname}\n- {san_str(rline.split())}\n- {rwhy}", line_bds(rline.split(), rname)))
    pts.append(("Rule for all other moves\n- If the opponent plays a move not listed here, follow the opening principles: take the centre, develop a new piece, castle, and punish any loose piece.", main_bds))
    pts.append((f"Model game 1 - main line\n- {san_str(main)}\n- Watch: {E['idea']}", main_bds))
    pts.append((f"Model game 2 - expert line\n- {san_str(E['expert'].split())}\n- Watch: how each piece finds an active square.", line_bds(E['expert'].split(), 'Expert line')))
    pts.append((f"Model game 3 - key line\n- {san_str(tl.split())}\n- Watch: {tw}", line_bds(tl.split(), tn)))

    # section boundaries: L1 = 3 pts, L2 = 4 pts, L3 = vars, L4 = 2, L5 = 2, L6 = replies+1, L7 = 3
    nv = len(E['vars'])
    nr = len(replies)
    cuts = [
        ('Level 1 - Main line', 0, 3),
        ('Level 2 - Plans', 3, 7),
        ('Level 3 - Variations', 7, 7 + nv),
        ('Level 4 - Key line and model game', 7 + nv, 9 + nv),
        ('Level 5 - Expert theory', 9 + nv, 11 + nv),
        ('Level 6 - All opponent replies', 11 + nv, 12 + nv + nr),
        ('Level 7 - Model games', 12 + nv + nr, len(pts)),
    ]
    secs = []
    n = 0
    for h, a, b in cuts:
        items = []
        for x, bds in pts[a:b]:
            n += 1
            items.append({'k': 'pt', 'id': f'{U}.p{n}', 'n': n, 'x': x, 'ch': chunks(x), 'bds': bds})
        secs.append({'h': h, 'items': items})
    if nv and len(secs) > 2:
        for j, it in enumerate(secs[2]['items']):
            it['vlesson'] = f"{U}V{j + 1}"

    for i, e in enumerate(ex, 1):
        e['id'] = f'{U}.e{i}'
        e['n'] = str(i)
    quiz = build_quiz(U, quiz_for(E, allE, rnd), random.Random(U + 'quiz'))
    assert len(quiz) >= 5, (U, 'quiz short', len(quiz))
    d = {'id': U, 'title': f"{title} ({E['kind']})", 'part': part, 'head': [], 'simple': True, 'tw': True,
         'secs': secs, 'ex': ex, 'refs': [], 'src': [], 'walk': walk, 'quiz': quiz}
    return d


def longest_cont(vmain):
    best = ''
    for l2, _ in all_lines():
        ml = l2.split()
        if len(ml) > len(vmain) and ml[:len(vmain)] == vmain and len(ml) > len(best.split()):
            best = l2
    return best


def build_variation_lesson(E, vi, part, evs, rnd):
    """A full 7-level lesson for one variation, with its own idea, plans, key line and replies."""
    vname, vline, vnote = E['vars'][vi]
    U = f"{E['id']}V{vi + 1}"
    title = f"{E['t']}: {vname}"
    vmain = vline.split()
    wp, bp = VX.PLANS[(E['id'], vi)]
    reps = var_replies(E, vi, vline)
    exp = longest_cont(vmain) or vline
    key = f"Key squares and structure in the {vname}: {vnote}"
    EV = {'id': U, 't': title, 'kind': 'Variation', 'line': vline, 'idea': vnote, 'wp': wp, 'bp': bp, 'key': key,
          'expert': exp, 'vars': [(r[0], r[1], r[2]) for r in reps[:2]], 'trap': (vname, vline, vnote), 'replies': reps}
    walk = []
    walk += slides_from(vmain, vname, 10)
    if reps:
        walk += slides_from(reps[0][1].split(), f"Reply: {reps[0][0]}", 5)
    walk += slides_from((exp if exp != vline else vline).split(), f"Expert line: {vname}", 4)
    walk.append({'h': f"Takeaway: {title}", 'notes': (
        f"- Main line: {san_str(vmain)}\n"
        f"- Idea: {vnote}\n"
        f"- White plan: {wp}\n"
        f"- Black plan: {bp}\n"
        f"- Key: {key}")})
    ex = examples_from(vmain, vname, range(2, min(len(vmain), 10)), title)
    if reps and len(reps[0][1].split()) >= 5:
        ex += examples_from(reps[0][1].split(), f"Reply {reps[0][0]}", [3], title)
    bds = line_bds(vmain, vname)
    pos = [pos_board(vmain, 'Position of the variation', False)]
    last = [pos_board(vmain, vname)]
    pts = [
        (f"{title}\n- Main line: {san_str(vmain)}\n- Idea: {vnote}", bds),
        (f"Key position\n- {key}", pos),
        (f"Why this works\n- White: {wp}\n- Black: {bp}", bds),
        (f"White's plan\n- {wp}", bds),
        (f"Black's plan\n- {bp}", bds),
        (f"Key squares and pawn structure\n- {key}", bds),
        (f"Typical middlegame\n- When the main line ends, finish development and play around: {key}", bds),
    ]
    for rname, rline, rwhy in reps:
        pts.append((f"{rname}\n- Moves: {san_str(rline.split())}\n- Note: {rwhy}", line_bds(rline.split(), rname)))
    pts.append((f"Key line: {vname}\n- Moves: {san_str(vmain)}\n- Why: {vnote}", bds))
    pts.append((f"Model game 1 (main line)\n- {san_str(vmain)}\n- Watch: {vnote}", bds))
    pts.append((f"Expert theory\n- {san_str(exp.split())}\n- This line goes deeper into theory. Follow the plans from Level 2: {wp}", line_bds(exp.split(), 'Expert line')))
    pts.append(("Move orders and transpositions\n- Many lines reach the same position by a different move order. Check the pawn structure and the piece placement, not only the move order.", bds))
    for rname, rline, rwhy in reps:
        pts.append((f"{rname}\n- {san_str(rline.split())}\n- {rwhy}", line_bds(rline.split(), rname)))
    pts.append(("Rule for all other moves\n- If the opponent plays a move not listed here, follow the opening principles: take the centre, develop a new piece, castle, and punish any loose piece.", pos))
    pts.append((f"Model game 2 - expert line\n- {san_str(exp.split())}\n- Watch: how each piece finds an active square.", line_bds(exp.split(), 'Expert line')))
    pts.append((f"Model game 3 - key line\n- {san_str(vmain)}\n- Watch: {vnote}", bds))
    nv = len(reps)
    nr = len(reps)
    cuts = [
        ('Level 1 - Main line', 0, 3),
        ('Level 2 - Plans', 3, 7),
        ('Level 3 - Variations', 7, 7 + nv),
        ('Level 4 - Key line and model game', 7 + nv, 9 + nv),
        ('Level 5 - Expert theory', 9 + nv, 11 + nv),
        ('Level 6 - All opponent replies', 11 + nv, 12 + nv + nr),
        ('Level 7 - Model games', 12 + nv + nr, len(pts)),
    ]
    secs, n = [], 0
    for h, a, b in cuts:
        items = []
        for x, bd in pts[a:b]:
            n += 1
            items.append({'k': 'pt', 'id': f'{U}.p{n}', 'n': n, 'x': x, 'ch': chunks(x), 'bds': bd})
        secs.append({'h': h, 'items': items})
    for i, e in enumerate(ex, 1):
        e['id'] = f'{U}.e{i}'
        e['n'] = str(i)
    quiz = build_quiz(U, quiz_for(EV, evs, rnd), random.Random(U + 'quiz'))
    assert len(quiz) >= 5, (U, 'quiz short', len(quiz))
    return {'id': U, 'title': f"{title} (Variation)", 'part': part, 'head': [], 'simple': True, 'tw': True,
            'secs': secs, 'ex': ex, 'refs': [], 'src': [], 'walk': walk, 'quiz': quiz}


def build():
    idx_path = APPS[0] / 'course' / 'index.json'
    old_idx = json.loads(idx_path.read_text(encoding='utf-8'))
    part1 = old_idx['parts'][0]
    totals = old_idx.get('totals', {'pt': 0, 'gl': 0, 'para': 0, 'ex': 0, 'ref': 0, 'src': 0, 'board': 0, 'mv': 0, 'cloze': 0, 'simple': 0})
    # reset opening totals from part 1 base (keep old part 1 totals)
    base = {'pt': 0, 'gl': 0, 'para': 0, 'ex': 0, 'ref': 0, 'src': 0, 'board': 0, 'mv': 0, 'cloze': 0, 'simple': 0}
    for l in part1['lessons']:
        # part 1 totals are the saved totals minus nothing; use the saved totals for part 1
        pass
    # safer: too hard to rebuild part1 totals exactly, so add new counts to the saved part1 values
    new_parts = []
    built = []
    add = {'pt': 0, 'ex': 0, 'board': 0, 'mv': 0, 'simple': 0}
    seen = set()
    for part_no, ptitle, modname in PARTS:
        mod = __import__(modname)
        entries = mod.ENTRIES
        for E in entries:
            pf = PF.FIX.get(E['id'])
            if pf:
                E.update(pf)
            for vi in range(len(E['vars'])):
                fx = VF.FIX.get(f"{E['id']}-{vi}")
                if fx:
                    E['vars'][vi] = (fx[0], fx[1], fx[2])
                    VX.PLANS[(E['id'], vi)] = (fx[3], fx[4])
        allE = entries
        evs = []
        for E in entries:
            for vi, (vname, vline, vnote) in enumerate(E['vars']):
                wp, bp = VX.PLANS[(E['id'], vi)]
                evs.append({'id': f"{E['id']}V{vi + 1}", 't': f"{E['t']}: {vname}", 'kind': 'Variation', 'line': vline,
                            'idea': vnote, 'wp': wp, 'bp': bp,
                            'key': f"Key squares and structure in the {vname}: {vnote}",
                            'vars': [(r[0], r[1], r[2]) for r in var_replies(E, vi, vline)[:2]],
                            'trap': (vname, vline, vnote), 'replies': var_replies(E, vi, vline)})
        les = []
        all_les = []
        for E in entries:
            U = E['id']
            assert U not in seen, U
            seen.add(U)
            les.append(build_lesson(E, allE, part_no, random.Random(U)))
            for vi in range(len(E['vars'])):
                vd = build_variation_lesson(E, vi, part_no, evs, random.Random(f"{U}V{vi + 1}"))
                assert vd['id'] not in seen, vd['id']
                seen.add(vd['id'])
                les.append(vd)
        # cross-entry quiz needs all entries of the same part only
        for d in les:
            U = d['id']
            validate_walk(U, d['walk'])
            validate_tasks(U, d['ex'])
            assert len(d['quiz']) >= 5, (U, 'quiz < 5')
            kb = round(len(json.dumps(d, ensure_ascii=False, separators=(',', ':'))) / 1024)
            built.append(d)
            item = {'id': U, 'title': d['title'], 'pts': sum(len(s['items']) for s in d['secs']),
                    'ex': len(d['ex']), 'qz': len(d['quiz']), 'kb': kb,
                    'lv': [s['h'].split(' - ')[0] for s in d['secs']]}
            all_les.append(item)
            add['pt'] += item['pts']
            add['ex'] += item['ex']
            add['board'] += item['ex']
            add['mv'] += sum(1 for e in d['ex'] if e['kind'] == 'move')
            add['simple'] += 1
        new_parts.append({'n': part_no, 'title': ptitle, 'lessons': all_les})
        print(f"Part {part_no} {ptitle}: {len(all_les)} lessons")

    # Part 5 - training lessons (hand written in opening_t.py)
    import opening_t
    t_les = []
    for les in opening_t.LESSONS:
        U = les['id']
        assert U not in seen, U
        seen.add(U)
        d = {'id': U, 'title': les['title'], 'part': 5, 'head': [], 'simple': True, 'tw': True,
             'secs': [{'h': les['sec'], 'items': [{'k': 'pt', 'id': f'{U}.p{i}', 'n': i, 'x': x, 'ch': chunks(x)}
                                                  for i, x in enumerate(les['pts'], 1)]}],
             'ex': [], 'refs': [], 'src': [], 'walk': les['walk'],
             'quiz': build_quiz(U, les['quiz'], random.Random(U + 'quiz'))}
        for i, e in enumerate(les['ex'], 1):
            d['ex'].append(dict(e, id=f'{U}.e{i}', n=str(i)))
        validate_walk(U, d['walk'])
        validate_tasks(U, d['ex'])
        assert len(d['quiz']) >= 5, (U, 'quiz < 5')
        built.append(d)
        item = {'id': U, 'title': d['title'], 'pts': len(d['secs'][0]['items']),
                'ex': len(d['ex']), 'qz': len(d['quiz']),
                'kb': round(len(json.dumps(d, ensure_ascii=False, separators=(',', ':'))) / 1024),
                'lv': [s['h'].split(' - ')[0] for s in d['secs']]}
        t_les.append(item)
        add['pt'] += item['pts']
        add['ex'] += item['ex']
        add['board'] += item['ex']
        add['mv'] += sum(1 for e in d['ex'] if e['kind'] == 'move')
        add['simple'] += 1
    new_parts.append({'n': 5, 'title': 'Opening Training', 'lessons': t_les})
    print(f"Part 5 Opening Training: {len(t_les)} lessons")

    # totals: old totals included part 1 only (opening part was empty)
    totals['pt'] += add['pt']
    totals['ex'] += add['ex']
    totals['board'] += add['board']
    totals['mv'] += add['mv']
    totals['simple'] += add['simple']

    idx = {'v': 1, 'parts': [part1] + new_parts,
           'glossary': old_idx.get('glossary', {'id': 'U001', 'title': 'Glossary'}),
           'totals': totals}
    for app in APPS:
        out = app / 'course'
        out.mkdir(parents=True, exist_ok=True)
        for pat in ('O*.json', 'S*.json', 'G*.json', 'T*.json'):
            for old in out.glob(pat):
                old.unlink()
        for d in built:
            (out / f"{d['id']}.json").write_text(json.dumps(d, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
        (out / 'index.json').write_text(json.dumps(idx, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    print(f"OK: {len(built)} lessons written to app/course and app-pc/course")


if __name__ == '__main__':
    build()
