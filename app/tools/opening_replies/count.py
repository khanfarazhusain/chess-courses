#!/usr/bin/env python3
"""How often people really play each opening move: counts move sequences in rated Lichess games (CC0, database.lichess.org).

    curl .../lichess_db_standard_rated_YYYY-MM.pgn.zst | zstd -dc | python count.py --seconds 300 --out counts.json

Reads PGN from stdin for a fixed time. Rated blitz, rapid and classical games, both players 1000-2000.
Writes {"games": n, "seq": {"e4 e5 Nf3": games that began like this}} for the first --plies half-moves, rare ones left out.
With many half-moves nearly every game is new at the end, so long sequences seen once are dropped every DROP games to keep the memory small.
"""
import argparse
import json
import re
import sys
import time
from collections import Counter

LONG, DROP = 12, 200_000
CLEAN = re.compile(r'\{[^}]*\}|\d+\.+|[?!]+|\$\d+|\s(?:1-0|0-1|1/2-1/2|\*)\s*$')
SPEED = re.compile(r'\[Event "Rated (Blitz|Rapid|Classical)')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--seconds', type=int, default=300)
    ap.add_argument('--least', type=int, default=8)
    ap.add_argument('--plies', type=int, default=14)
    ap.add_argument('--out', required=True)
    A = ap.parse_args()
    end, seq, games, n, ok, elo = time.time() + A.seconds, Counter(), 0, 0, False, []
    for ln in sys.stdin:
        if ln.startswith('[Event '):
            ok, elo, n = bool(SPEED.match(ln)), [], n + 1
            if n % 2000 == 0 and time.time() > end:
                break
        elif ln.startswith(('[WhiteElo', '[BlackElo')):
            v = ln.split('"')[1]
            elo.append(int(v) if v.isdigit() else 0)
        elif ln.startswith('1. ') and ok and len(elo) == 2 and all(1000 <= e <= 2000 for e in elo):
            mv = CLEAN.sub(' ', ln[:2400]).split()[:A.plies]
            games += 1
            for i in range(1, len(mv) + 1):
                seq[' '.join(mv[:i])] += 1
            if games % DROP == 0:
                for k in [k for k, v in seq.items() if v == 1 and k.count(' ') >= LONG]:
                    del seq[k]
    json.dump({'games': games, 'seq': {k: v for k, v in seq.items() if v >= A.least}}, open(A.out, 'w'))
    print(n, 'read', games, 'used')


if __name__ == '__main__':
    main()
