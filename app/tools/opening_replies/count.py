#!/usr/bin/env python3
"""How often people really play each opening move: counts move sequences in rated Lichess games (CC0, database.lichess.org).

    curl .../lichess_db_standard_rated_YYYY-MM.pgn.zst | zstd -dc | python count.py --seconds 300 --out counts.json

Reads PGN from stdin for a fixed time. Rated blitz, rapid and classical games, both players 1000-2000, starting with 1.e4.
Writes {"games": n, "seq": {"e4 e5 Nf3": games that began like this}} for the first PLIES half-moves, rare ones left out.
"""
import argparse
import json
import re
import sys
import time
from collections import Counter

PLIES = 14
CLEAN = re.compile(r'\{[^}]*\}|\d+\.+|[?!]+|\$\d+|\s(?:1-0|0-1|1/2-1/2|\*)\s*$')
SPEED = re.compile(r'\[Event "Rated (Blitz|Rapid|Classical)')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--seconds', type=int, default=300)
    ap.add_argument('--least', type=int, default=5)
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
        elif ln.startswith('1. e4') and ok and len(elo) == 2 and all(1000 <= e <= 2000 for e in elo):
            mv = CLEAN.sub(' ', ln[:1200]).split()[:PLIES]
            games += 1
            for i in range(1, len(mv) + 1):
                seq[' '.join(mv[:i])] += 1
    json.dump({'games': games, 'seq': {k: v for k, v in seq.items() if v >= A.least}}, open(A.out, 'w'))
    print(n, 'read', games, 'used')


if __name__ == '__main__':
    main()
