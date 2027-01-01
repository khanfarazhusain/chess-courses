#!/usr/bin/env python3
"""Burger Technique: turn the annotated PGN files into one puzzle list (needs: pip install chess).

    python3 app/tools/burger/merge.py FILE.pgn ... > writes puzzles.tsv.gz next to this script

One line per position, each once: id, rating, themes, fen, moves (uci, the solver moves first).
The positions and lines are Lichess puzzles (CC0). Notes in the PGN are not used: the app works them out itself (burger/scan.js).
"""
import gzip, pathlib, sys
import chess.pgn

seen = {}
for name in sys.argv[1:]:
    with open(name, encoding='utf-8') as fh:
        while (g := chess.pgn.read_game(fh)) is not None:
            if g.errors:
                sys.exit(f'{name}: {g.headers["Site"]}: {g.errors}')
            h, pid = g.headers, g.headers['Site'].rsplit('/', 1)[1]
            row = (pid, h['LichessRating'], h['Themes'], h['FEN'], ' '.join(m.uci() for m in g.mainline_moves()))
            if seen.setdefault(pid, row)[3:] != row[3:]:
                sys.exit(f'{pid}: two different positions')
out = pathlib.Path(__file__).with_name('puzzles.tsv.gz')
rows = sorted(seen.values(), key=lambda r: (int(r[1]), r[0]))
with open(out, 'wb') as raw, gzip.GzipFile(fileobj=raw, mode='wb', mtime=0) as z:
    z.write('\n'.join('\t'.join(r) for r in rows).encode())
print(len(rows), 'puzzles', out.stat().st_size, 'bytes')
