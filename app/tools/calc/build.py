"""Builds app/calc/data/p<ply>.json from the Lichess puzzle database (database.lichess.org, CC0).
python3 app/tools/calc/build.py puzzles.csv.zst
A row: [id, rating, fen before his last move, "his move, then the solution", themes]"""
import sys, io, csv, json, random, zstandard, os
N = 1200
buckets = {k: [] for k in (1, 3, 5, 7, 9, 11, 13, 15)}
random.seed(7)
with open(sys.argv[1], 'rb') as f:
    for r in csv.DictReader(io.TextIOWrapper(zstandard.ZstdDecompressor().stream_reader(f), encoding='utf-8')):
        m = r['Moves'].split()
        ply = len(m) - 1
        k = 15 if ply >= 15 else ply
        if k not in buckets or ply % 2 == 0 or ply > 17:
            continue
        pop, plays, dev = int(r['Popularity']), int(r['NbPlays']), int(r['RatingDeviation'])
        if pop < 85 or dev > 100 or plays < (300 if k < 9 else 30):
            continue
        buckets[k].append([r['PuzzleId'], int(r['Rating']), r['FEN'], r['Moves'], r['Themes']])
out = os.path.join(os.path.dirname(__file__), '../../calc/data')
for k, L in buckets.items():
    pick = sorted(random.sample(L, min(N, len(L))), key=lambda x: x[1])
    json.dump(pick, open(f'{out}/p{k}.json', 'w'), separators=(',', ':'))
    print(k, 'found', len(L), 'kept', len(pick), pick[0][1], pick[-1][1])
