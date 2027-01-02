#!/usr/bin/env python3
"""The student's best answers to EVERY legal opponent move along the main line, or the variations, of every opening in the trainer.

    python engine_all.py --engine stockfish --shard 0/20 --out shard-0.json      (.github/workflows/opening-replies-all.yml)
    python engine_all.py --set variations ...      the course's other lines, without the positions of the main lines
    python engine_all.py --count

The main lines and the student's side come from app/learn/train/*.json. A position that several openings share is
searched once. Scores are centipawns for the student. build_all.py makes the app files from the merged report.
"""
import argparse
import json
import time
from pathlib import Path

import chess

TRAIN = Path(__file__).resolve().parents[2] / 'learn' / 'train'
MATE = 100000


def openings():
    """[(id, title, side, main line)], the Italian Game (written by hand, italian.py) left out."""
    out = []
    for x in json.loads((TRAIN / 'index.json').read_text()):
        if x[0] != 'O01':
            d = json.loads((TRAIN / f'{x[0]}.json').read_text())
            out.append((x[0], x[1], d['side'], next(l['m'] for l in d['lines'] if l['k'] == 'main').split()))
    return out


def key(b):
    return ' '.join(b.fen().split()[:4])


def variations():
    """[(opening id, line)]: the course's variations, and its answers to single moves that are for the student's side. O01 too."""
    out = []
    for x in json.loads((TRAIN / 'index.json').read_text()):
        d = json.loads((TRAIN / f'{x[0]}.json').read_text())
        out += [(x[0], l) for l in d['lines'] if l['k'] == 'var' or (l['k'] == 'reply' and d['side'] in l)]
    return out


def all_lines(what, only=None):
    if what == 'main':
        return [(side, line) for o, _, side, line in openings() if not only or o in only]
    side = {x[0]: x[2] for x in json.loads((TRAIN / 'index.json').read_text())}
    return [(side[o], l['m'].split()) for o, l in variations() if not only or o in only]


def positions(what='main', only=None):
    """Every position after an opponent move that leaves the line or stays in it, once each: {key: fen}."""
    out = {}
    for side, line in all_lines(what, only):
        me = side == 'w'
        b = chess.Board()
        for san in line:
            if b.turn != me:
                for mv in b.legal_moves:
                    a = b.copy(stack=False)
                    a.push(mv)
                    if not a.is_game_over():
                        out.setdefault(key(a), a.fen())
            b.push_san(san)
    if what != 'main':
        for q in positions('main', only):
            out.pop(q, None)
    return out


def main():
    import chess.engine
    ap = argparse.ArgumentParser()
    ap.add_argument('--engine')
    ap.add_argument('--count', action='store_true')
    ap.add_argument('--set', default='main', choices=['main', 'variations'])
    ap.add_argument('--only', help='only these openings, O48,G29 (new ones)')
    ap.add_argument('--shard', default='0/1')
    ap.add_argument('--out')
    ap.add_argument('--nodes', type=int, default=8_000_000)
    ap.add_argument('--multipv', type=int, default=10)
    A = ap.parse_args()
    P = positions(A.set, A.only and A.only.split(','))
    if A.count:
        print(len(openings()), 'openings', len(P), 'positions')
        return
    k, n = map(int, A.shard.split('/'))
    todo = sorted(P)[k::n]
    en = chess.engine.SimpleEngine.popen_uci(A.engine)
    en.configure({'Threads': 4, 'Hash': 1024})
    out, t = {}, time.time()
    for i, q in enumerate(todo):
        b = chess.Board(P[q])
        r = en.analyse(b, chess.engine.Limit(nodes=A.nodes), multipv=A.multipv, game=object())
        out[q] = [[b.san(x['pv'][0]), x['score'].pov(b.turn).score(mate_score=MATE), b.variation_san(x['pv'][:9]) if j < 6 else ''] for j, x in enumerate(r)]
        if i % 50 == 0:
            print(i, 'of', len(todo), round(time.time() - t), 's', flush=True)
    en.quit()
    json.dump(out, open(A.out, 'w'))


if __name__ == '__main__':
    main()
