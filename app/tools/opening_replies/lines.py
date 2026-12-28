#!/usr/bin/env python3
"""Continuations the engine report does not hold (its line was cut short, or the reason names another move).

    python lines.py --engine path/to/stockfish        writes lines.json, read by build.py

Every other continuation is the engine's own line from replies.json. FIXED holds first moves that must be played.
"""
import argparse
import json
from multiprocessing.pool import ThreadPool
from pathlib import Path

import chess
import chess.engine

HERE = Path(__file__).resolve().parent
NEED = 7
FIXED = {'3 a5': 'Nxe5 Qe7 d4 d6 Nf3', '3 h6': 'Nxe5 Qe7 d4 d6 Nf3'}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--engine', required=True)
    ap.add_argument('--nodes', type=int, default=2_000_000)
    A = ap.parse_args()
    app = json.loads((HERE.parents[1] / 'learn' / 'repertoire' / 'O01.json').read_text())
    ans = {(s['ply'], m[0]): m[1] for s in app['steps'] for g in s['groups'] for m in g['m']}
    todo = []
    for r in json.loads((HERE / 'replies.json').read_text()):
        k, a = f"{r['ply']} {r['black']}", ans[(r['ply'], r['black'])]
        pv = next(x[2] for x in r['best'] if x[0] == a).split()
        if k in FIXED or len(pv) < NEED:
            todo.append((k, r['fen'], FIXED.get(k, a).split()))

    def play(job):
        k, fen, moves = job
        en = chess.engine.SimpleEngine.popen_uci(A.engine)
        b = chess.Board(fen)
        for san in moves:
            b.push_san(san)
        while len(moves) < NEED:
            mv = en.play(b, chess.engine.Limit(nodes=A.nodes)).move
            moves.append(b.san(mv))
            b.push(mv)
        en.quit()
        return k, ' '.join(moves)
    with ThreadPool(4) as p:
        out = dict(sorted(p.map(play, todo)))
    (HERE / 'lines.json').write_text(json.dumps(out, indent=0) + '\n')
    print(out)


if __name__ == '__main__':
    main()
