#!/usr/bin/env python3
"""White's best answers to EVERY legal Black move along one main line, found with Stockfish.

    python engine.py --engine stockfish --shard 0/20 --out shard-0.json

For each main-line position with Black to move, every legal Black move is played and Stockfish looks at the best
White answers (MultiPV). Nothing deeper than that one answer is stored, only the engine's line as evidence.
Runs in 20 shards on GitHub Actions (.github/workflows/opening-replies.yml); build.py makes the app file from it.
"""
import argparse
import json

import chess
import chess.engine

LINES = {'O01': 'e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 d6 c3 O-O'}      # the main line of the course lesson, White to learn
MATE = 100000


def jobs():
    for op, line in LINES.items():
        b = chess.Board()
        for ply, san in enumerate(line.split()):
            if b.turn == chess.BLACK:
                for mv in sorted(b.legal_moves, key=b.san):
                    a = b.copy()
                    a.push(mv)
                    yield op, ply, b.san(mv), a
            b.push_san(san)


def cp(score):
    return score.white().score(mate_score=MATE)


def line(b, pv, n=9):
    c, out = b.copy(), []
    for mv in pv[:n]:
        out.append(c.san(mv))
        c.push(mv)
    return ' '.join(out)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--engine', required=True)
    ap.add_argument('--shard', default='0/1')
    ap.add_argument('--out', required=True)
    ap.add_argument('--nodes', type=int, default=60_000_000)
    ap.add_argument('--multipv', type=int, default=14)
    ap.add_argument('--threads', type=int, default=4)
    A = ap.parse_args()
    k, n = map(int, A.shard.split('/'))
    en = chess.engine.SimpleEngine.popen_uci(A.engine)
    en.configure({'Threads': A.threads, 'Hash': 2048})
    out = []
    for op, ply, san, b in list(jobs())[k::n]:
        if b.is_game_over():
            continue
        r = en.analyse(b, chess.engine.Limit(nodes=A.nodes), multipv=A.multipv, game=object())
        # what Black would do if White passed: the threat White has to know about
        threat = None
        if not b.is_check():
            p = b.copy()
            p.push(chess.Move.null())
            t = en.analyse(p, chess.engine.Limit(nodes=A.nodes // 10), game=object())
            threat = [cp(t['score']), line(p, t.get('pv', []), 5)]
        out.append({'op': op, 'ply': ply, 'black': san, 'fen': b.fen(), 'depth': r[0]['depth'], 'threat': threat,
                    'best': [[b.san(x['pv'][0]), cp(x['score']), line(b, x['pv'])] for x in r]})
        print(ply, san, out[-1]['best'][0][:2], 'depth', r[0]['depth'], flush=True)
    en.quit()
    json.dump(out, open(A.out, 'w'), indent=0)


if __name__ == '__main__':
    main()
