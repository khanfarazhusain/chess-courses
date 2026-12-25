#!/bin/bash
# The live course Adam (origin/main) against the same Adam with one new idea.   lab/match.sh <idea 1-3> <shard>
set -e
mkdir -p base new out && git fetch -q --depth 1 origin main
git archive FETCH_HEAD app/engines/adam2 app/practice/chess.js | tar x -C base
cp -r base/app new/
python3 - $1 <<'PY'
import sys
# round 2: the loose-piece rule (+9 Elo in round 1, not proven) with weight 15, 30 and 60
loose = "if (c.b.some((p, s) => p && p.c === me && 'nbrq'.includes(p.t) && c.b.some((r, i) => r && r.c === o && attacksFrom(c.b, i).includes(s)) && !c.b.some((r, i) => r && r.c === me && i !== s && attacksFrom(c.b, i).includes(s)))) q.v -= W;"
idea = loose.replace('W', {'1': '15', '2': '30', '3': '60'}[sys.argv[1]])
p = 'new/app/engines/adam2/adam.js'
s = open(p, encoding='utf-8').read()
a = "q.v += HINT * hints.reduce((n, h) => n + h[0], 0);"
assert s.count(a) == 1
open(p, 'w', encoding='utf-8').write(s.replace(a, a + "\n        " + idea))
PY
METHOD=course FIRST=$(($2 * 60)) OUT=out/m$2.json timeout 6000 node new/app/engines/adam2/tools/match_adam.js new/app/engines/adam2 base/app/engines/adam2 60 3 3 || true
