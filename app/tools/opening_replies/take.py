#!/usr/bin/env python3
"""What if the other side simply takes the piece that just moved? The reply to every capture on the square of your answer.

    python take.py --engine stockfish --shard 0/20 --out take-0.json [--only slips]      (GitHub: .github/workflows/opening-take.yml)
    python take.py --build DIR                                                          (DIR holds take-*.json; writes app/learn/repertoire/take/<ID>.json)

Every answer of the repertoire (the steps of app/learn/repertoire, its trees and their mistakes) where a capture on its square is legal and is not the move
the app shows next. take-*.json: {position after the capture: [[move, centipawns for the student, [line]], ...best three]}
take/<ID>.json: { why: [sentences], at: { board after your answer: [[capture, reply, why, eval, [[move, why] of the moves after it], 1 when only this reply works]] } }
"""
import argparse
import glob
import json
import time

import chess
import chess.engine

from engine_all import MATE, TRAIN

OUT = TRAIN.parent / 'repertoire'
NODES, EASY, ONLY = 1_500_000, 30, 150                        # a plain take-back within EASY of the best is the answer; ONLY: the second move is that much worse


def key(b):
    return ' '.join(b.fen().split()[:4])


def answers(op, only=''):
    """(board after your answer, the move shown next) of one opening."""
    t = json.loads((OUT / 'tree' / f'{op}.json').read_text())
    out = []

    def walk(ns, b):
        for x in ns:
            if len(x) == 3:
                continue
            q = b.copy(stack=1)
            q.push_san(x[0])
            q.push_san(x[2])
            if x[8] or not only:
                out.append((q, x[6][0][0] if x[6] else ''))
            walk(x[5], q)
    b = chess.Board()
    for s in t['root']:
        b.push_san(s)
    walk(t['kids'], b)
    for ms, x in t['more']:
        b = chess.Board()
        for s in [*ms, x[0], x[2]]:
            b.push_san(s)
        out.append((b, x[6][0][0] if x[6] else ''))
    if only:
        return out
    for f in sorted(OUT.glob(f'{op}*.json')):
        d = json.loads(f.read_text())
        b = chess.Board()
        for ply, san in enumerate(d['line']):
            for g in (g for s in d['steps'] if s['ply'] == ply for g in s['groups']):
                for r in g['m']:
                    q = b.copy(stack=1)
                    q.push_san(r[0])
                    q.push_san(r[1])
                    out.append((q, (r[6] or '').split(' ')[0]))
            b.push_san(san)
    return out


def takes(b, shown):
    to = b.peek().to_square
    return [b.san(m) for m in b.legal_moves if m.to_square == to and b.is_capture(m) and b.san(m) != shown]


IDS = None


def ids():
    return IDS or [x[0] for x in json.loads((OUT / 'index.json').read_text())]


def search(A):
    want = {}
    for op in ids():
        for b, shown in answers(op, A.only):
            for san in takes(b, shown):
                q = b.copy(stack=1)
                q.push_san(san)
                want.setdefault(key(q), q.fen())
    k, n = map(int, A.shard.split('/'))
    mine = sorted(want)[k::n]
    en = chess.engine.SimpleEngine.popen_uci(A.engine)
    en.configure({'Threads': A.threads, 'Hash': 256})
    res, t = {}, time.time()
    for i, x in enumerate(mine):
        b = chess.Board(want[x])
        if b.is_game_over():
            continue
        r = en.analyse(b, chess.engine.Limit(nodes=NODES), multipv=3, game=object())
        res[x] = []
        for y in r:
            q, line = b.copy(), []
            for m in y['pv'][:6]:
                line.append(q.san_and_push(m))
            res[x].append([line[0], y['score'].pov(b.turn).score(mate_score=MATE), line[1:]])
        if i % 200 == 0:
            print(i, len(mine), round(time.time() - t), 's', flush=True)
    en.quit()
    json.dump(res, open(A.out, 'w'))


def build(folder):
    from build_all import reason, why
    raw = {}
    for f in glob.glob(f'{folder}/take-*.json'):
        raw.update(json.load(open(f)))
    (OUT / 'take').mkdir(exist_ok=True)
    total = 0
    for op in ids():
        says, at = {}, {}

        def say(t):
            return says.setdefault(t, len(says))
        for b, shown in answers(op):
            k = b.fen().split(' ')[0]
            rows = at.setdefault(k, {})
            to = b.peek().to_square
            for san in takes(b, shown):
                q = b.copy(stack=1)
                q.push_san(san)
                r = raw.get(key(q))
                if not r or san in rows:
                    continue
                back = [x for x in r if q.parse_san(x[0]).to_square == to and r[0][1] - x[1] <= EASY]
                x = back[0] if back else r[0]
                text, p, tail = reason(q, x[0]), q.copy(), []
                p.push_san(x[0])
                for m in x[2][:5]:
                    tail.append([m, say(why(p, p.parse_san(m)))])
                    p.push_san(m)
                rest = [y[1] for y in r if y is not x]
                only = int(len(list(q.legal_moves)) > 1 and bool(rest) and x[1] - max(rest) >= ONLY and max(rest) < 50)
                rows[san] = [san, x[0], say(text), x[1], tail, only]
                total += 1
        at = {k: sorted(v.values(), key=lambda r: r[3]) for k, v in at.items() if v}      # the most dangerous capture first
        (OUT / 'take' / f'{op}.json').write_text(json.dumps({'why': list(says), 'at': at}, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
    print(total, 'captures answered')


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--engine')
    ap.add_argument('--shard', default='0/1')
    ap.add_argument('--only', default='')
    ap.add_argument('--threads', type=int, default=4)
    ap.add_argument('--out')
    ap.add_argument('--build')
    ap.add_argument('--ids', help='only these openings, O48,G29')
    A = ap.parse_args()
    IDS = A.ids and A.ids.split(',')
    build(A.build) if A.build else search(A)
