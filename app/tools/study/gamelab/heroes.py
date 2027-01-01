#!/usr/bin/env python3
"""study/labs/heroes.txt: one letter for each library game, w or b: the side whose chair the Game Lab takes. With it the lessons of the Middlegame and Endgame Labs
need no lab file, so they open on a PC copy without study/labs/all.   python heroes.py   (after pack.py)"""
import glob, gzip, json, os
A = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../../study/labs')); H = {}
for f in glob.glob(A + '/all/*.gz'): H.update({int(k): v['h'] for k, v in json.load(gzip.open(f)).items()})
assert sorted(H) == list(range(len(H))) and set(H.values()) <= {'w', 'b'}
open(A + '/heroes.txt', 'w').write(''.join(H[i] for i in range(len(H)))); print(len(H), 'games')
