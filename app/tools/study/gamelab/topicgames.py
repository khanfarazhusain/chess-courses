"""All library games of every topic of the Middlegame and Endgame Lab, with the move where the topic begins (the page "All games" of a topic, app/study/allgames.js).
  python topicgames.py mid <midscan files>      python topicgames.py end <endscan files>
Writes study/<mid|end>/all/<topic>.json: {i: game numbers, each as the step from the one before; p: half move; f: one digit per game}.
Digit: 1 = the player of the lab is on the other side of the topic, 2 = he has Black (added up)."""
import json, os, sys, glob
APP = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
def main():
    kind, files = sys.argv[1], sys.argv[2:]; G = {}; D = json.load(open(f'{APP}/study/{kind}/index.json')); HERO = json.load(open(files.pop(0))); bad = 0; out = f'{APP}/study/{kind}/all'
    for f in files: G.update(json.load(open(f))['games'])
    os.makedirs(out, exist_ok=True); rows = {}
    for i, g in G.items():
        for t, q in ([(x[0], x[1]) for x in g[4]] if kind == 'end' else [(t, v[0]) for t, v in g[4].items()]):
            away = kind == 'mid' and t[-1] == '-'; rows.setdefault(t.rstrip('+-').replace(':', ''), []).append((int(i), q, away + 2 * (HERO[int(i)] == 'b')))
    for t in D['topics']:
        two = '-' in t['games']; L = sorted(x for x in rows.get(t['id'], []) if kind == 'end' or two or not x[2] & 1); last = 0; ids = []
        for i, *_ in L: ids.append(i - last); last = i
        json.dump({'i': ids, 'p': [x[1] for x in L], 'f': ''.join(str(x[2]) for x in L)}, open(f"{out}/{t['id']}.json", 'w'), separators=(',', ':'))
        if len(L) != t['all']: bad += 1; print('COUNT', t['id'], len(L), 'index says', t['all'])
        listed = {(x[0], x[1]) for l in t['games'].values() for x in l}; miss = listed - {(x[0], x[1]) for x in L}
        if miss: bad += 1; print('MISSING', t['id'], len(miss), sorted(miss)[:3])
    print(kind, len(D['topics']), 'topics,', sum(len(v) for v in rows.values()), 'entries, problems', bad)
def heroes(out):                                    # the colour of the player of the lab in every game
    import gzip; H = [''] * len(json.load(open(f'{APP}/study/data/meta.json'))['games'])
    for f in glob.glob(f'{APP}/study/labs/all/*.gz'):
        for i, e in json.loads(gzip.open(f).read()).items(): H[int(i)] = e['h']
    json.dump(H, open(out, 'w'))
if __name__ == '__main__': heroes(sys.argv[2]) if sys.argv[1] == 'heroes' else main()
