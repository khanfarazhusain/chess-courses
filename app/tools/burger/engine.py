#!/usr/bin/env python3
"""Burger Technique: check every puzzle with Stockfish and keep an answer to every legal move (needs: pip install chess).

    python3 app/tools/burger/engine.py --engine stockfish --shard 0/80 --out part-0.json

For each position of a puzzle, all values from the solver's side:
  solver to move:  every legal move with its value and the best line after it (3 half-moves in the first position, 1 later)
  other side:      his four best answers with their values and the answer to each
Values are tenths of a pawn; 1000 - n is mate in n, -(1000 - n) is being mated in n.
`ok` is false when the puzzle's move is not the best one or as good as the best one.
"""
import argparse, gzip, json, pathlib
import chess, chess.engine

ap = argparse.ArgumentParser()
ap.add_argument('--engine', required=True)
ap.add_argument('--shard', default='0/1')
ap.add_argument('--out', required=True)
ap.add_argument('--limit', type=int, default=0)
ap.add_argument('--scale', type=float, default=1)
a = ap.parse_args()
k, n = map(int, a.shard.split('/'))
here = pathlib.Path(__file__).parent
read = lambda name: [l.split('\t') for l in gzip.open(here / name, 'rt').read().split('\n')]
done = set()                                        # puzzles the app already has a report for are not checked again
for f in (here / '../../burger/data').glob('*-[0-4].json'):
    done.update(r[0] for r in json.load(open(f)))
rows = [r for r in read('puzzles.tsv.gz') if r[0] not in done][k::n]
quiet = read('quiet.tsv.gz')[k::n]                  # middlegame and endgame positions: id, kind, lesson, type, fen, the file's move
if a.limit:
    rows, quiet = rows[:a.limit], quiet[:a.limit]


def val(info, side):
    s = info['score'].pov(side)
    m = s.mate()
    if m is not None:
        return 1000 - m if m > 0 else -1000 - m
    return max(-800, min(800, round(s.score() / 10)))


def look(eng, b, side, nodes, pvs, keep, moves=None):
    r = eng.analyse(b, chess.engine.Limit(nodes=int(nodes * a.scale)), multipv=pvs, root_moves=moves, game=object())
    return [[x['pv'][0].uci(), val(x, side), ' '.join(m.uci() for m in x['pv'][1:1 + keep])] for x in r if x.get('pv')]


def good(best, v):
    """the puzzle's move is as good as the best one"""
    if best >= 900:
        return v >= 900 or v >= 500
    return v >= best - 6 or (v >= 40 and v >= best * .6)


out = []
with chess.engine.SimpleEngine.popen_uci(a.engine) as eng:
    eng.configure({'Threads': 1, 'Hash': 128})
    for pid, rating, themes, fen, line in rows:
        b = chess.Board(fen)
        side, pos, ok = b.turn, [], True
        for i, u in enumerate(line.split()):
            m = chess.Move.from_uci(u)
            if b.turn == side:
                every = look(eng, b, side, 2.5e6 if i == 0 else 8e5, b.legal_moves.count(), 3 if i == 0 else 1)
                mine = next(x for x in every if x[0] == u)
                top = max(x[1] for x in every)
                if not good(top, mine[1]):            # look again, only at the two moves, before it is called wrong
                    first = max(every, key=lambda x: x[1])[0]
                    two = look(eng, b, side, 6e6, 2, 3, [m, chess.Move.from_uci(first)])
                    v = {x[0]: x for x in two}
                    for x in every:
                        if x[0] in v:
                            x[1:] = v[x[0]][1:]
                    if not good(v[first][1], v[u][1]):
                        ok = False
                pos.append(every)
            else:
                pos.append(look(eng, b, side, 5e5, 4, 1))
            b.push(m)
        out.append({'id': pid, 'ok': ok, 'pos': pos})
    for pid, kind, lesson, typ, fen, move in quiet:    # every legal move; the answer is this Stockfish's move, not the file's
        b = chess.Board(fen)
        every = look(eng, b, b.turn, 3e6, b.legal_moves.count(), 3)
        out.append({'id': pid, 'ok': True, 'pos': [every], 'best': max(every, key=lambda x: x[1])[0]})
json.dump(out, open(a.out, 'w'), separators=(',', ':'))
print(len(out), 'checked,', sum(not x['ok'] for x in out), 'not the best move')
