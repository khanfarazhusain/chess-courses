#!/usr/bin/env python3
"""Dream states of the Burger course: is the position at the end of a line won or drawn? (needs: pip install chess, a folder with the Syzygy 3-4-5 WDL tables)

    python3 app/tools/burger/dreams.py --engine stockfish --tb syzygy --class KRPvKR --out KRPvKR.json      random endings, half won and half drawn (tablebase)
    python3 app/tools/burger/dreams.py --engine stockfish --tb syzygy --class cards --out cards.json         the positions of dreams.txt (id, fen): value and best line

White is the side that wants to win. A row: [fen, 1 won / 0 drawn for White, best line in uci]
"""
import argparse, json, pathlib, random
import chess, chess.engine, chess.syzygy

ap = argparse.ArgumentParser()
for x in ('--engine', '--tb', '--class', '--out'):
    ap.add_argument(x, required=True)
ap.add_argument('--n', type=int, default=240)
a = vars(ap.parse_args())
kind, rnd = a['class'], random.Random(a['class'])
tb = chess.syzygy.open_tablebase(a['tb'])
eng = chess.engine.SimpleEngine.popen_uci(a['engine'])
eng.configure({'Threads': 1, 'Hash': 256, 'SyzygyPath': a['tb']} if kind != 'cards' else {'Threads': 4, 'Hash': 256})
won = lambda b: tb.probe_wdl(b) * (1 if b.turn == chess.WHITE else -1)
FILES = range(8)


def place(kind):
    b, (w, k) = chess.Board(None), kind.split('v')
    for side, men in ((True, w), (False, k)):
        for t in men:
            rows = range(8)
            if t == 'P':                                  # advanced enough to matter
                rows = range(2, 7) if side else range(0 if len(k) < 2 else 1, 5)
                if kind == 'KQvKP' and not side:
                    rows = [1]
                rows = [r for r in rows if 0 < r < 7]
            f = rnd.choice([0, 7]) if (kind == 'KBPvK' and t == 'P') else rnd.choice(FILES)
            s = chess.square(f, rnd.choice(list(rows)))
            if b.piece_at(s):
                return None
            b.set_piece_at(s, chess.Piece.from_symbol(t if side else t.lower()))
    b.turn = rnd.random() < .5
    return b if b.is_valid() and not b.is_check() and not b.is_game_over() else None


def quiet(b):
    """nothing hangs at once: the result comes from the idea, not from a free piece"""
    return not any(b.piece_at(m.to_square).piece_type != chess.PAWN for m in b.legal_moves if b.is_capture(m) and b.piece_at(m.to_square))


def line(b, sec):
    r = eng.analyse(b, chess.engine.Limit(time=sec))
    return r, ' '.join(m.uci() for m in r['pv'][:9])


out = []
if kind == 'cards':
    for l in pathlib.Path(__file__).with_name('dreams.txt').read_text().splitlines():
        if not l.strip() or l[0] == '#':
            continue
        id_, fen = l.split(None, 1)
        b = chess.Board(fen)
        if not b.is_valid():
            raise SystemExit(f'{id_}: not a legal position')
        r, pv = line(b, 12)
        w = won(b) if chess.popcount(b.occupied) <= 5 else None
        out.append([id_, fen.strip(), w, str(r['score'].white()), pv])
        print(*out[-1], flush=True)
else:
    want, seen = {0: a['n'] // 2, 1: a['n'] // 2}, set()
    for _ in range(4000000):
        if not any(want.values()):
            break
        b = place(kind)
        if not b or not quiet(b) or b.fen() in seen:
            continue
        v = won(b)
        r = 1 if v == 2 else 0 if v == 0 else -1
        if r < 0 or not want[r]:
            continue
        want[r] -= 1
        seen.add(b.fen())
        out.append([b.fen(), r, line(b, .12)[1]])
    print(kind, len(out), want)
eng.quit()
json.dump(out, open(a['out'], 'w'), separators=(',', ':'))
