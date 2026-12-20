"""Builds the Study page's game library from the downloaded PGN Mentor zips.

    python build_games.py "C:/path/to/gm games"

Needs <dir>/pgn_raw/*.zip, <dir>/chess-openings/*.tsv and <dir>/collect.py (its PGN reader is reused).
Writes app/study/data/meta.json (every game's header, sorted by opening) and moves/NN.json (1000 games each).
"""
import collections, glob, json, os, re, sys
from multiprocessing import Pool

SRC = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else os.path.expanduser('~/OneDrive/Desktop/gm games')
sys.path.insert(0, SRC)
import collect  # noqa: E402

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'study', 'data')
CHUNK = 1000
# fast games the PGN reader's own blitz filter misses (online speed events, armageddon, "3-0" time controls)
FAST = re.compile(r'speed ?chess|chess\.com speed|chess\.com junior speed|titled|armageddon|internet|\bICC\b|'
                  r'\d ?m\+|\b(?:1|2|3|5)[-+]\d\b|[35] ?min', re.I)


def key(name):
    """'Carlsen,M' and 'Carlsen, Magnus' are one player: surname + first initial."""
    last, _, first = name.partition(',')
    return (re.sub(r'[^a-z]', '', last.lower()), first.strip()[:1].lower())


def pretty(name):
    last, _, first = name.partition(',')
    return (last.strip() + (', ' + first.strip() if first.strip() else ''))


def main():
    collect.openings_index(collect.load_openings())
    raw = []
    with Pool() as p:
        for out, _ in p.map(collect.parse_zip, sorted(glob.glob(os.path.join(SRC, 'pgn_raw', '*.zip')))):
            raw.extend(out)
    collect.openings_index(collect.load_openings())
    seen, games = set(), []
    names = collections.defaultdict(collections.Counter)
    for hdr, sans, res, _ in raw:
        k = ' '.join(sans)
        if k in seen or FAST.search(hdr.get('Event', '')) or ':' in hdr['White'] + hdr['Black']:  # ':' = simultaneous / team games
            continue
        seen.add(k)
        best = None
        for row in collect.OPEN_BY_PREFIX.get(tuple(sans[:2]), []) + collect.OPEN_BY_PREFIX.get(tuple(sans[:1]), []):
            om = row[0]
            if tuple(sans[:len(om)]) == om and (best is None or len(om) > len(best[0])):
                best = row
        eco, opening, var = best[1:] if best else (hdr.get('ECO') or 'A00', 'Other openings', '')
        w, b = key(hdr['White']), key(hdr['Black'])
        names[w][pretty(hdr['White'])] += 1
        names[b][pretty(hdr['Black'])] += 1
        year = hdr.get('Date', '')[:4]
        games.append((opening, var, -(int(year) if year.isdigit() else 0), w, b, res, eco,
                      hdr.get('Event', ''), hdr.get('WhiteElo', ''), hdr.get('BlackElo', ''), k))
    games.sort(key=lambda g: g[:3] + (g[10],))

    players = sorted(names)
    pi = {p: i for i, p in enumerate(players)}
    # the fullest spelling among the common ones (a rare odd spelling must not name the player)
    pnames = [max((n for n, c in names[p].items() if c * 10 >= max(names[p].values())), key=len) for p in players]
    openings = sorted({g[0] for g in games})
    oi = {o: i for i, o in enumerate(openings)}
    variations = sorted({g[1] for g in games})
    vi = {v: i for i, v in enumerate(variations)}
    R = {'1-0': 0, '1/2-1/2': 1, '0-1': 2}

    os.makedirs(os.path.join(OUT, 'moves'), exist_ok=True)
    meta = {'v': 1, 'chunk': CHUNK, 'players': pnames, 'openings': openings, 'variations': variations,
            # opening, variation, white, black, result, year, eco
            'games': [[oi[g[0]], vi[g[1]], pi[g[3]], pi[g[4]], R[g[5]], -g[2], g[6]] for g in games]}
    with open(os.path.join(OUT, 'meta.json'), 'w', encoding='utf-8') as fh:
        json.dump(meta, fh, separators=(',', ':'), ensure_ascii=False)
    for n in range(0, len(games), CHUNK):
        with open(os.path.join(OUT, 'moves', '%02d.json' % (n // CHUNK)), 'w', encoding='utf-8') as fh:
            # event, white elo, black elo, moves
            json.dump([[g[7], g[8], g[9], g[10]] for g in games[n:n + CHUNK]], fh,
                      separators=(',', ':'), ensure_ascii=False)
    print('games', len(games), 'players', len(pnames), 'openings', len(openings))


if __name__ == '__main__':
    main()
