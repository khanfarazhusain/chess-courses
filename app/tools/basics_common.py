"""Shared helpers for the Basics of Chess lessons (tools/basics_l01.py ... l15.py)."""
from part1_walk_data import fen, S, LIGHT, DARK, ALL, START, WP, BP, PAWN_SQ
from part1_practice_data import tap, tapset, mov, rank, file_, qatt, natt, kadj, BIG_CENTRE, KINGSIDE, QUEENSIDE

FILES = 'abcdefgh'
RANKS = '12345678'


def am(label, sqs='', place='mid', ms=1600):
    """One-step board animation with a caption."""
    if isinstance(place, (int, float)):
        ms, place = place, 'mid'
    return {'steps': [[label, sqs, None, place]], 'ms': ms}


def asteps(steps, ms=1800):
    """Multi-step board animation. Each step: [text, squares, arrowIndexes, place, style, reset]."""
    return {'steps': [list(x) for x in steps], 'ms': ms}


def callout(steps_spec, ms=1600):
    """Build arrows and animation steps from [(label, squares, [(from, to, kind), ...]), ...]."""
    a, out = [], []
    for lab, sq, arr in steps_spec:
        ids = []
        for frm, to, kind in arr:
            ids.append(len(a))
            a.append([frm, to, kind])
        out.append([lab, sq, ids, 'mid'])
    return a, {'steps': out, 'ms': ms}


def wa(q):
    return ('d4' if q[0] <= 'd' else 'e4', q, 'pick')


def ba(q):
    return ('d5' if q[0] <= 'd' else 'e5', q, 'his')


def T(q, correct, wrongs, why):
    """One quiz question: text, correct answer, three wrong answers, explanation."""
    return {'q': q, 'a': correct, 'o': wrongs, 'why': why}


def lines(*xs):
    return '\n'.join(xs)
