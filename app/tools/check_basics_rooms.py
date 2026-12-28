"""Engine check of the middlegame lessons (basics_rooms.py).

    python3 app/tools/check_basics_rooms.py path/to/stockfish [nodes]

Taught moves ("!") and task answers must be close to the best move, moves marked "?" must be mistakes,
and every other clear mistake in a line is listed, so that the text can say so.
"""
import sys
from concurrent.futures import ThreadPoolExecutor

import chess
import chess.engine
from basics_rooms import LESSONS

SF, NODES = sys.argv[1], int(sys.argv[2]) if len(sys.argv) > 2 else 600000
jobs = []
for L in LESSONS:
    for i, w in enumerate(L['walk'], 1):
        for fen, uci, tag in w.get('_keys', []):
            jobs.append((f"{L['id']} slide {i}", fen, uci, tag))
    for e in L['ex']:
        if e['kind'] == 'move':
            jobs += [(f"{L['id']} task {e['t']}", e['fen'] + ' - - 0 1', a, '!') for a in e['ans']]


def run(part):
    out = []
    with chess.engine.SimpleEngine.popen_uci(SF) as en:
        for name, fen, uci, tag in part:
            b, m = chess.Board(fen), chess.Move.from_uci(uci)
            best = en.analyse(b, chess.engine.Limit(nodes=NODES))
            it = en.analyse(b, chess.engine.Limit(nodes=NODES), root_moves=[m])
            s = [x['score'].relative.score(mate_score=3000) for x in (best, it)]
            loss = 0 if best['pv'][0] == m else max(0, s[0] - s[1])
            bad = loss > 45 if tag == '!' else loss < 50 if tag == '?' else loss > 90
            out.append((bad, f"{'CHECK' if bad else 'ok   '} {name}: {b.san(m)}{tag} {s[1] / 100:+.2f}, best {b.san(best['pv'][0])} {s[0] / 100:+.2f}  {fen}"))
    return out


with ThreadPoolExecutor(4) as p:
    res = [r for x in p.map(run, [jobs[i::4] for i in range(4)]) for r in x]
for bad, line in sorted(res, key=lambda r: r[1]):
    if bad or '-v' in sys.argv:
        print(line)
print(len(res), 'moves checked,', sum(r[0] for r in res), 'to look at')
