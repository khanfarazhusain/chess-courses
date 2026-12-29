#!/usr/bin/env python3
"""Burger Technique: the theory endings of endgames.txt, checked move by move with the Syzygy tablebase.
    python3 app/tools/burger/endgames.py --tb tb --out endgames.json       (needs: pip install chess)
{ id: {"result": 1 win, 0 draw, -1 loss for the side to move, "steps": [[fen, [every move that keeps the result], the move shown]]} }"""
import argparse, json, pathlib
import chess, chess.syzygy

ap = argparse.ArgumentParser()
ap.add_argument('--tb', required=True)
ap.add_argument('--out', required=True)
a = ap.parse_args()
tb = chess.syzygy.open_tablebase(a.tb)
sign = lambda x: (x > 0) - (x < 0)


def value(b, m):
    """result of the move for the side that plays it, and a number to choose by (bigger is better)"""
    zero = b.is_zeroing(m)
    b.push(m)
    try:
        if b.is_checkmate():
            return 1, 10000
        if b.is_stalemate() or b.is_insufficient_material():
            return 0, 0
        w, d = tb.probe_wdl(b), tb.probe_dtz(b)
        r = -sign(w) if abs(w) == 2 else 0
        if r > 0:
            return r, (5000 if zero else 1000 - abs(d))
        return r, (abs(d) if r < 0 else 0)
    finally:
        b.pop()


def centre(m):
    return -abs(chess.square_file(m.to_square) - 3.5) - abs(chess.square_rank(m.to_square) - 3.5)


out = {}
for line in pathlib.Path(__file__).with_name('endgames.txt').read_text().split('\n'):
    if not line.strip():
        continue
    id_, fen, book, piece = line.split('|')
    b, book, steps, result = chess.Board(fen), book.split(), [], sign(tb.probe_wdl(chess.Board(fen)) // 2 * 2)
    for i in range(6):
        if b.is_game_over():
            break
        v = {m: value(b, m) for m in b.legal_moves}
        top = max(r for r, _ in v.values())
        keep = [m for m, x in v.items() if x[0] == top]
        best = max(keep, key=lambda m: (len(book) > i and m.uci() == book[i], b.piece_at(m.from_square).symbol().upper() == piece, v[m][1], centre(m)))
        steps.append([b.fen(), [m.uci() for m in keep], best.uci()])
        b.push(best)
        if b.is_game_over():
            break
        v = {m: value(b, m) for m in b.legal_moves}
        top = max(r for r, _ in v.values())
        his = max((m for m, x in v.items() if x[0] == top), key=lambda m: (v[m][1], centre(m)))
        b.push(his)
        steps[-1].append(his.uci())
    out[id_] = {'result': result, 'steps': steps}
    print(id_, result, [(len(s[1]), s[2]) for s in steps])
json.dump(out, open(a.out, 'w'), separators=(',', ':'))
