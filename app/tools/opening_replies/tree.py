#!/usr/bin/env python3
"""Go on from the answers of the repertoire: a tree of what people really play, 10 to 15 moves deep.

    python tree.py --engine stockfish --counts DIR --shard 0/20 --out tree-0.json      (.github/workflows/opening-tree.yml)

For every opening it follows each move of the other side that is played in SHARE of the games or more, the most likely positions first, until
--budget positions were searched. The student plays the answer of app/learn/repertoire when the position is there (main line and the variations
the other side can choose), else the engine's move: of the moves within CLOSE of the best the one people play most, because it is easier to find.
A position reached by another order of moves is not searched again: the node points to the first one.

{opening id: {"root": [moves before the first node], "kids": [node]}}, node:
  {"m": move of the other side, "s": % of games or null, "a": answer, "e": centipawns for the student, "b": [best move, its score] when the
   answer is not the best, "k": [nodes], "t": [moves that follow in the engine's line, when there are no nodes], "same": [moves to the same position]}
"""
import argparse
import heapq
import json
import time

import chess
import chess.engine

from build_all import OUT, counts
from engine_all import MATE, TRAIN, key

SHARE, CLOSE, ENOUGH, DEEP, TAIL = 4, 25, 120, 30, 26      # %, centipawns, games, half-moves of the tree, half-moves with the engine's line


def answers(op):
    """{(position, move of the other side): answer} and {position with the student to move: answer} of one repertoire."""
    main = json.loads((OUT / f'{op}.json').read_text())
    by, at = {}, {}
    for name in [op] + [v[0] for v in main['vars'] if v[2] != 'mine']:
        d = main if name == op else json.loads((OUT / f'{name}.json').read_text())
        b, steps = chess.Board(), {s['ply']: s for s in d['steps'] if not s['lead'].startswith('Your choice')}
        for ply, san in enumerate(d['line']):
            for g in steps[ply]['groups'] if ply in steps else []:
                for r in g['m']:
                    by.setdefault((key(b), r[0]), r[1])
                    p = b.copy()
                    p.push_san(r[0])
                    at.setdefault(key(p), r[1])
            b.push_san(san)
    return main, by, at


def grow(op, en, nodes, budget, freq, wide=0):
    main, by, at = answers(op)
    me = chess.WHITE if main['side'] == 'w' else chess.BLACK
    course = {}
    if wide:
        for l in json.loads((TRAIN / f'{op}.json').read_text())['lines']:
            q = chess.Board()
            for san in l['m'].split():
                if q.turn != me:
                    course.setdefault(key(q), [])
                    if san not in course[key(q)]:
                        course[key(q)].append(san)
                q.push_san(san)
    b, root = chess.Board(), []
    if me == chess.WHITE:
        root = [main['line'][0]]
        b.push_san(root[0])
    kids, seen, heap, n, left = [], {}, [(-1.0, 0, b, root, [], None)], 0, budget
    heap[0] = (-1.0, 0, b, root, [], {'k': kids})
    while heap:
        reach, _, b, path, pv, node = heapq.heappop(heap)
        c = freq.get(key(b))
        games = sum(c.values()) if c else 0
        if left <= 0 or len(path) >= DEEP:
            go = []
        elif games >= ENOUGH:
            go = [(m, k / games) for m, k in c.most_common() if 100 * k / games >= SHARE]
        elif wide and not b.is_game_over():                   # nobody plays it yet: the engine's best moves of the other side, and those of the course
            r = [(b.san(x['pv'][0]), x['score'].relative.score(mate_score=MATE)) for x in en.analyse(b, chess.engine.Limit(nodes=nodes // 4), multipv=wide, game=object())]
            go = [(m, None) for m, v in r if r[0][1] - v <= 80]
            go += [(m, None) for m in course.get(key(b), []) if m not in [x[0] for x in go]]
        else:
            go = [(pv[0], None)] if pv else []
        for m, share in go:
            p = b.copy()
            p.push_san(m)
            if p.is_game_over():
                continue
            k, here = key(p), path + [m]
            row = {'m': m, 's': None if share is None else round(100 * share, 1)}
            if k in seen:
                if seen[k][:len(here)] != here:
                    node['k'].append({**row, 'same': seen[k]})
                continue
            seen[k] = here
            left -= 1
            r = en.analyse(p, chess.engine.Limit(nodes=nodes), multipv=6, game=object())
            r = [(p.san(x['pv'][0]), x['score'].pov(me).score(mate_score=MATE), x['pv']) for x in r]
            fixed = by.get((key(b), m)) or at.get(k)
            if fixed:
                a = fixed
            else:
                f = freq.get(k, {})
                a = max((x for x in r if r[0][1] - x[1] <= CLOSE), key=lambda x: (f.get(x[0], 0), x[1]))[0]
            x = next((x for x in r if x[0] == a), None)
            if x is None:                                     # the repertoire's move is not among the engine's six
                y = en.analyse(p, chess.engine.Limit(nodes=nodes), root_moves=[p.parse_san(a)], game=object())
                x = (a, y['score'].pov(me).score(mate_score=MATE), y['pv'])
            row.update(a=a, e=x[1], k=[])
            if a != r[0][0]:
                row['b'] = [r[0][0], r[0][1]]
            line, q = [], p.copy()
            for mv in x[2]:
                line.append(q.san(mv))
                q.push(mv)
            row['t'] = line[1:]
            node['k'].append(row)
            p.push_san(a)
            n += 1
            if not p.is_game_over():
                heapq.heappush(heap, (reach * (share or .6), n, p, here + [a], line[1:], row))
    def trim(row, ply):                                       # the engine's line only where the tree ends
        if row.get('k'):
            row.pop('t', None)
            for x in row['k']:
                trim(x, ply + 2)
        elif 't' in row:
            row.pop('k')
            row['t'] = row['t'][:max(4, TAIL - ply - 2)]
    for x in kids:
        trim(x, len(root))
    return {'root': root, 'kids': kids}, n


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--engine', required=True)
    ap.add_argument('--counts', required=True)
    ap.add_argument('--shard', default='0/1')
    ap.add_argument('--only')
    ap.add_argument('--out', required=True)
    ap.add_argument('--nodes', type=int, default=2_500_000)
    ap.add_argument('--budget', type=int, default=400)
    ap.add_argument('--wide', type=int, default=0, help='where there are no games: follow this many moves of the engine, and the moves of the course')
    ap.add_argument('--threads', type=int, default=4)
    A = ap.parse_args()
    k, n = map(int, A.shard.split('/'))
    ops = A.only.split(',') if A.only else [x[0] for x in json.loads((OUT / 'index.json').read_text())][k::n]
    freq = counts(A.counts)
    en = chess.engine.SimpleEngine.popen_uci(A.engine)
    en.configure({'Threads': A.threads, 'Hash': 512})
    out, t = {}, time.time()
    for op in ops:
        out[op], size = grow(op, en, A.nodes, A.budget, freq, A.wide)
        print(op, size, 'positions', round(time.time() - t), 's', flush=True)
    en.quit()
    json.dump(out, open(A.out, 'w'))


if __name__ == '__main__':
    main()
