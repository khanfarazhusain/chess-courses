#!/usr/bin/env python3
"""The trees of tree.py for the app: app/learn/repertoire/tree/<ID>.json, with a reason for every move and the other side's mistakes marked.

    python tree_build.py DIR          DIR holds tree-*.json (artifacts of .github/workflows/opening-tree.yml)

{ id, root: [moves before the first node], n: positions, deep: full moves of the longest line, slips: how many mistakes, why: [sentences], kids: [node],
  more: [[[moves before the mistake], node]] }   more: mistakes from the steps of the repertoire that real players make (RARE % or more) and that are not in the tree
node: [move of the other side, % of games or null, answer, why, eval for the student, [nodes], [[move, why] after the answer when there are no nodes],
       better move or '', 0 | what the mistake costs as a sentence]     or, when the position is already in the tree: [move, %, [moves to it]]
index.json: {id: [positions, full moves, slips]}
"""
import glob
import json
import sys

import chess

from build_all import OUT, VALUE, reason, why


SLIP, GOOD, RARE = 80, 80, 1                                           # centipawns: the move lost so much, and the student now has so much
NAMES = {1: 'a pawn', 2: 'two pawns', 3: 'a piece', 4: 'a piece and a pawn', 5: 'a rook', 6: 'two pieces'}


def material(b, me):
    return sum(VALUE[t] * (len(b.pieces(t, me)) - len(b.pieces(t, not me))) for t in range(1, 6))


def gain(b, me, moves):
    """What the student has won when the line is over: counted only where the last move is no capture, so nobody can take back."""
    start, q, best = material(b, me), b.copy(), None
    for san in moves:
        cap = q.is_capture(q.parse_san(san))
        q.push_san(san)
        if q.is_checkmate():
            return 'It is mate.' if q.turn != me else ''
        if not cap:
            best = material(q, me) - start
    if not best or best < 1:
        return ''
    return f'The line wins {NAMES.get(best, "a lot of material")}.'


def convert(op, d, main):
    me = chess.WHITE if main['side'] == 'w' else chess.BLACK
    says, count = {}, {'n': 0, 'deep': 0, 'slips': 0}

    def say(t):
        return says.setdefault(t, len(says))

    def first(x):                                             # the most played way on, for the gain of a mistake
        return [x['a'], *x['t']] if 't' in x else [x['a']] + next(([y['m'], *first(y)] for y in x['k'] if 'a' in y), [])

    def node(x, b, before, ply):
        if 'same' in x:
            return [x['m'], x['s'], x['same']]
        b = b.copy()
        b.push_san(x['m'])
        count['n'] += 1
        count['deep'] = max(count['deep'], (ply + 3) // 2)
        slip = 0
        if x['e'] - before >= SLIP and x['e'] >= GOOD:
            slip = gain(b, me, first(x)) or ('You are winning.' if x['e'] >= 300 else 'You are much better.' if x['e'] >= 150 else 'You are better now.')
            count['slips'] += 1
        q = b.copy()
        r = say(reason(b, x['a']))
        q.push_san(x['a'])
        tail, t = [], q.copy()
        for san in x.get('t', []):
            tail.append([san, say(why(t, t.parse_san(san)))])
            t.push_san(san)
        return [x['m'], x['s'], x['a'], r, x['e'], [node(y, q, x['e'], ply + 2) for y in x.get('k', [])], tail, x['b'][0] if 'b' in x and x['b'][1] - x['e'] > 40 else '', slip]
    b = chess.Board()
    for san in d['root']:
        b.push_san(san)
    kids = [node(x, b, 30 if me else -30, len(d['root'])) for x in d['kids']]
    have = set()

    def paths(ns, at):
        for y in ns:
            if len(y) > 3:
                have.add(' '.join([*at, y[0]]))
                paths(y[5], [*at, y[0], y[2]])
    paths(kids, d['root'])
    more = []
    for name in [op] + [v[0] for v in main['vars'] if v[2] != 'mine']:
        f = main if name == op else json.loads((OUT / f'{name}.json').read_text())
        b, steps = chess.Board(), {x['ply']: x for x in f['steps'] if not x['lead'].startswith('Your choice')}
        for ply, san in enumerate(f['line']):
            rows = [(g, r) for g in steps[ply]['groups'] for r in g['m']] if ply in steps else []
            best = min((r[4] for _, r in rows if r[4] is not None), default=0)      # the evaluation after the best move of the other side
            for g, r in rows:
                at = [*f['line'][:ply], r[0]]
                if r[4] is None or r[8] is None or r[8] < RARE or r[4] - best < SLIP or r[4] < GOOD or ' '.join(at) in have:
                    continue
                have.add(' '.join(at))
                q = b.copy()
                q.push_san(r[0])
                rest = r[6].split()
                won = gain(q, me, [r[1], *rest]) or ('You are winning.' if r[4] >= 300 else 'You are much better.' if r[4] >= 150 else 'You are better now.')
                more.append([f['line'][:ply], [r[0], r[8], r[1], say(r[2] or g['r']), r[4], [], [[m, say(f['why'][y])] for m, y in zip(rest, r[7])], '', won]])
            b.push_san(san)
    count['slips'] += len(more)
    return {'id': op, 'root': d['root'], **count, 'why': list(says), 'kids': kids, 'more': more}


def main():
    out, index = OUT / 'tree', {}
    out.mkdir(exist_ok=True)
    if '--add' in sys.argv:                                    # keep the trees of the openings that are not in DIR
        index = json.loads((out / 'index.json').read_text())
    raw = {}
    for f in sorted(glob.glob(f'{sys.argv[1]}/tree-*.json')):
        raw.update(json.load(open(f)))
    for op in sorted(raw):
        d = convert(op, raw[op], json.loads((OUT / f'{op}.json').read_text()))
        index[op] = [d['n'], d['deep'], d['slips']]
        (out / f'{op}.json').write_text(json.dumps(d, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
    (out / 'index.json').write_text(json.dumps(dict(sorted(index.items())), separators=(',', ':')) + '\n')
    print(len(index), 'trees;', sum(v[0] for v in index.values()), 'positions;', sum(v[2] for v in index.values()), 'mistakes')


if __name__ == '__main__':
    main()
