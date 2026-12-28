"""Build the offline Lichess puzzle pack for the Practice tab, one file per theme.

The Lichess puzzle database is CC0 (public domain): https://database.lichess.org/#puzzles
Output: app/practice/lichess/<theme>.json = [[id, fen, "uci solution", rating], ...]
        app/practice/lichess/index.json   = {"v":..,"source":..,"themes":{theme:count}}
The FEN is the position with the SOLVER to move (the opponent's first move is already played).

Two inputs are accepted:
  python3 build_pack.py lichess_db_puzzle.csv        # full database, exact themes (best)
  python3 build_pack.py --mec ../minds-eye-chess/packs/puz
      # the 50,000-puzzle subset already in minds-eye-chess (same CC0 source, coarser themes)
Needs python-chess only for the full CSV (to play the opponent's first move).
"""
import csv, glob, hashlib, json, os, random, sys, time

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'lichess')
PER = int(os.environ.get('PER_THEME', '400'))
THEMES = {t for v in json.load(open(os.path.join(HERE, '..', 'themes.json'))).values() for t in v['themes']}
THEMES.discard('mix')

# minds-eye-chess short code -> Lichess theme keys (only where the code is one theme or a safe superset)
MEC = {'fork': ['fork'], 'pin': ['pin'], 'skewer': ['skewer'], 'disc': ['discoveredAttack'], 'dblchk': ['doubleCheck'],
       'mate1': ['mateIn1'], 'mate2': ['mateIn2'], 'mate3': ['mateIn3'], 'mate4': ['mateIn4'],
       'backrank': ['backRankMate'], 'smother': ['smotheredMate'], 'sac': ['sacrifice'], 'deflect': ['deflection'],
       'attract': ['attraction'], 'hanging': ['hangingPiece'], 'trapped': ['trappedPiece'], 'pawnadv': ['advancedPawn'],
       'endgame': ['endgame'], 'rookend': ['rookEndgame'], 'pawnend': ['pawnEndgame'], 'queenend': ['queenEndgame'],
       'defence': ['defensiveMove'], 'quiet': ['quietMove'], 'zugzwang': ['zugzwang'], 'interfere': ['interference'],
       'clearance': ['clearance'], 'xray': ['xRayAttack'], 'zwischen': ['intermezzo'], 'remdef': ['capturingDefender'],
       'opening': ['opening'], 'middle': ['middlegame'], 'ep': ['enPassant'], 'castle': ['castling']}

def from_csv(path):
    import chess
    with open(path, newline='', encoding='utf-8') as f:
        rd = csv.reader(f); head = next(rd); ix = {k: i for i, k in enumerate(head)}
        for row in rd:
            try:
                r = int(row[ix['Rating']]); rdv = int(row[ix['RatingDeviation']])
                pop = int(row[ix['Popularity']]); plays = int(row[ix['NbPlays']])
            except Exception:
                continue
            if rdv > 95 or pop < 70 or plays < 100:
                continue
            th = [t for t in row[ix['Themes']].split() if t in THEMES]
            if not th:
                continue
            mv = row[ix['Moves']].split()
            if len(mv) < 2:
                continue
            b = chess.Board(row[ix['FEN']])
            try:
                b.push(chess.Move.from_uci(mv[0]))
            except Exception:
                continue
            yield row[ix['PuzzleId']], b.fen(), ' '.join(mv[1:]), r, th

def from_mec(folder):
    for fn in sorted(glob.glob(os.path.join(folder, 'r*.json'))):
        for fen, sol, r, codes in json.load(open(fn)):
            th = sorted({t for c in codes.split(',') if c for t in MEC.get(c, []) if t in THEMES})
            if th:
                pid = 'm' + hashlib.sha1(fen.encode()).hexdigest()[:8]
                yield pid, fen, sol, r, th

def main():
    a = sys.argv[1:]
    if a and a[0] == '--mec':
        src, rows = 'minds-eye-chess packs/puz (Lichess puzzle database subset, CC0)', from_mec(a[1])
    else:
        src, rows = 'Lichess puzzle database (CC0)', from_csv(a[0] if a else 'lichess_db_puzzle.csv')
    pools = {t: [] for t in THEMES}
    for pid, fen, sol, r, th in rows:
        for t in th:
            pools[t].append([pid, fen, sol, r])
    rnd = random.Random(234)
    os.makedirs(OUT, exist_ok=True)
    for f in glob.glob(os.path.join(OUT, '*.json')):
        os.remove(f)
    idx = {'v': int(time.time()), 'source': src, 'license': 'CC0 1.0 (public domain)', 'themes': {}}
    for t, rows_ in sorted(pools.items()):
        if not rows_:
            continue
        # spread over ratings: bucket by 200 points, take round-robin
        buckets = {}
        for p in rows_:
            buckets.setdefault(p[3] // 200, []).append(p)
        for b in buckets.values():
            rnd.shuffle(b)
        out, keys = [], sorted(buckets)
        while len(out) < PER and any(buckets[k] for k in keys):
            for k in keys:
                if buckets[k] and len(out) < PER:
                    out.append(buckets[k].pop())
        out.sort(key=lambda p: p[3])
        with open(os.path.join(OUT, t + '.json'), 'w') as fo:
            json.dump(out, fo, separators=(',', ':'))
        idx['themes'][t] = len(out)
    with open(os.path.join(OUT, 'index.json'), 'w') as fo:
        json.dump(idx, fo, separators=(',', ':'))
    print(json.dumps(idx['themes']))
    print('themes with no offline puzzles:', sorted(THEMES - set(idx['themes'])))

if __name__ == '__main__':
    main()
