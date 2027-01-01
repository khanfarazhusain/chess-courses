#!/usr/bin/env python3
"""Game Lab, step 3: puts the games of explain.py into files of 50 for the app (study/labs/all/<n>.gz, gzip JSON {"<id>": game}) and writes study/labs/phrases.json.
  python pack.py <dir of lab-*.json.gz> [--phrases-only]"""
import glob, gzip, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from phrases import P, RULES
from openings import plan
from explain import APP, KEYS
OUT = f'{APP}/study/labs'; meta = json.load(open(f'{APP}/study/data/meta.json'))
json.dump({'t': [P[k] if k in P else RULES[k[2:]] for k in KEYS], 'plans': {n: plan(n) for n in meta['openings'] + ['']}}, open(f'{OUT}/phrases.json', 'w'), separators=(',', ':'), ensure_ascii=False)
if '--phrases-only' not in sys.argv:
    G = {}
    for f in glob.glob(os.path.join(sys.argv[1], '*.json.gz')): G.update(json.load(gzip.open(f)))
    os.makedirs(f'{OUT}/all', exist_ok=True); size = 0
    for n in sorted({int(i) // 50 for i in G}):
        b = json.dumps({str(i): G[str(i)] for i in range(n * 50, n * 50 + 50) if str(i) in G}, separators=(',', ':'), ensure_ascii=False).encode(); z = gzip.compress(b, 9, mtime=0); size += len(z); open(f'{OUT}/all/{n}.gz', 'wb').write(z)
    print(len(G), 'games,', size, 'bytes, missing:', len(meta['games']) - len(G))
