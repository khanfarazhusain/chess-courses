#!/usr/bin/env python3
"""Check the hand-written coach pages and write them for the app: app/learn/repertoire/coach/<ID>.json.

    python coach.py --engine stockfish [--only O01,...]

coach/<ID>.json is written by hand: the kind of position, both plans, pawn breaks, where the pieces belong, the bad piece, trades, usual slips,
the endgame, and a model game with questions: from the library (app/study/data, n) or from Lichess (who, m, src, ev).
The games of the variations come from variation_games.py. The facts come from plans.py and from the engine.
The script stops when a line or game is not legal, a question is not on a move of the student's side, or the move of a
question is more than WORSE below the best (and below WON). It adds the drawings of coach_board.py, the game's moves and, for each question, the moves that are as good (CLOSE).
"""
import argparse
import json
import sys
from pathlib import Path

import chess
import chess.engine

from coach_board import drawings
from engine_all import TRAIN

HERE, OUT = Path(__file__).resolve().parent / 'coach', TRAIN.parent / 'repertoire' / 'coach'
DATA = TRAIN.parents[1] / 'study' / 'data'
CLOSE, WORSE, WON, NODES = 20, 60, 450, 1_500_000  # a move that keeps +4.5 or more is fine, also when another wins faster


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--engine', required=True)
    ap.add_argument('--only')
    A = ap.parse_args()
    meta = json.loads((DATA / 'meta.json').read_text())
    side = {x[0]: x[2] for x in json.loads((TRAIN / 'index.json').read_text())}
    en = chess.engine.SimpleEngine.popen_uci(A.engine)
    en.configure({'Threads': 4, 'Hash': 256})
    OUT.mkdir(exist_ok=True)
    bad = []
    for f in sorted(HERE.glob('*.json')):
        if A.only and f.stem not in A.only.split(','):
            continue
        d, me = json.loads(f.read_text(encoding='utf-8')), side[f.stem.split('-')[0]] == 'w'
        b = chess.Board()
        for san in d['pos']['line'].split():
            b.push_san(san)
        d['pos']['fen'] = b.fen()
        assert all(q in chess.SQUARE_NAMES for q in d['pos']['marks']), f.stem
        g = d.get('game')
        if g:
            if 'n' in g:
                i = g['n']
                head, mv = meta['games'][i], json.loads((DATA / 'moves' / f'{i // 1000:02d}.json').read_text())[i % 1000][3].split()
                g['who'] = [meta['players'][head[2]], meta['players'][head[3]], head[5], ['1-0', '½-½', '0-1'][head[4]]]
                g['m'] = ' '.join(mv)
            mv = g['m'].split()                          # a game from outside the library brings who, m, src (link) and ev (event)
            b, at = chess.Board(), {s[0]: s for s in g['stops']}
            for ply, san in enumerate(mv):
                if ply in at and len(at[ply]) == 4:          # from variation_games.py: checked there
                    at[ply][3] = [s for s in at[ply][3] if s != san]
                elif ply in at:
                    if (b.turn == chess.WHITE) != me:
                        bad.append(f'{f.stem}: question at {ply} is for the other side')
                    r = [(b.san(x['pv'][0]), x['score'].pov(b.turn).score(mate_score=10000)) for x in en.analyse(b, chess.engine.Limit(nodes=NODES), multipv=6, game=object())]
                    own = next((v for s, v in r if s == san), None)
                    if own is None or r[0][1] - own > WORSE and own < WON:
                        bad.append(f'{f.stem}: {ply} {san} {own}, best {r[0]}')
                    at[ply].append([s for s, v in r if s != san and v >= (own if own is not None else r[0][1]) - CLOSE])
                    print(f.stem, ply, san, own, r[:4])
                b.push_san(san)
            bad += [f'{f.stem}: no move {k}' for k in at if k >= len(mv)]
        d['v'] = drawings(d, me)                              # every text as arrows and squares
        (OUT / f.name).write_text(json.dumps(d, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
    en.quit()
    (OUT / 'index.json').write_text(json.dumps(sorted(f.stem for f in OUT.glob('*.json') if f.stem != 'index')) + '\n')
    print('\n'.join(bad) or 'all fine')
    sys.exit(bool(bad))


if __name__ == '__main__':
    main()
