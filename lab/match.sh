#!/bin/bash
# The live course Adam (origin/main) against the same Adam with one new idea.   lab/match.sh <idea 1-10> <shard>
set -e
mkdir -p base new out && git fetch -q --depth 1 origin main
git archive FETCH_HEAD app/engines/adam2 app/practice/chess.js | tar x -C base
cp -r base/app new/
python3 - $1 <<'PY'
import sys
# screening: many ideas, 200 games each; only a promising one gets 1200 games. Every weight is 30 centipawns.
# c.x.f/c.x.t: from and to square (rank = s >> 3, file = s & 7), a: board before, c.b: board after
loose = "c.b.some((p, s) => p && p.c === me && 'nbrq'.includes(p.t) && c.b.some((r, i) => r && r.c === o && attacksFrom(c.b, i).includes(s)) && !c.b.some((r, i) => r && r.c === me && i !== s && attacksFrom(c.b, i).includes(s)))"
T = "a[c.x.f].t"
idea = {
 '1': f"if ({T} === 'n' && ((c.x.t & 7) === 0 || (c.x.t & 7) === 7)) q.v -= 30;",                                   # knight to the rim
 '2': f"if (phase.name === 'middlegame' && {T} === 'q') q.v -= 30;",                                                # quiet queen moves later
 '3': f"if (attacksFrom(c.b, c.x.t).some(s => c.b[s] && c.b[s].c === o && c.b[s].t !== 'k' && !c.b.some((r, i) => r && r.c === o && i !== s && attacksFrom(c.b, i).includes(s)))) q.v += 30;",   # attack an unguarded man
 '4': f"if (phase.name === 'middlegame' && queens && {T} === 'k') q.v -= 30;",                                      # king stays home with queens on
 '5': f"if ({T} === 'r' && !a.some((p, s) => p && p.t === 'p' && (s & 7) === (c.x.t & 7))) q.v += 30;",             # rook to an open file
 '6': f"if (phase.name === 'endgame' && {T} === 'p' && !a.some((p, s) => p && p.c === o && p.t === 'p' && Math.abs((s & 7) - (c.x.t & 7)) <= 1 && (me === 'w' ? (s >> 3) > (c.x.t >> 3) : (s >> 3) < (c.x.t >> 3)))) q.v += 30;",   # push the passed pawn
 '7': f"if ({T} !== 'p' && attacksFrom(a, c.x.f).some(s => a[s] && a[s].c === me && a[s].t !== 'k')) q.v -= 30;",   # a guard stays where it is
 '8': f"if (phase.name === 'opening' && 'nb'.includes({T}) && (c.x.f >> 3) === (me === 'w' ? 0 : 7)) q.v += 30;",   # develop a minor piece
 '9': f"if ({loose}) q.v -= 60;",                                                                                   # no loose piece, strong weight
 '10': f"if (phase.name === 'endgame' && {T} === 'k' && Math.max(Math.abs((c.x.t & 7) - 3.5), Math.abs((c.x.t >> 3) - 3.5)) < Math.max(Math.abs((c.x.f & 7) - 3.5), Math.abs((c.x.f >> 3) - 3.5))) q.v += 30;",   # king to the centre
}[sys.argv[1]]
p = 'new/app/engines/adam2/adam.js'
s = open(p, encoding='utf-8').read()
a = "q.v += HINT * hints.reduce((n, h) => n + h[0], 0);"
assert s.count(a) == 1
open(p, 'w', encoding='utf-8').write(s.replace(a, a + "\n        " + idea))
PY
METHOD=course FIRST=$(($2 * 50)) OUT=out/m$2.json timeout 6000 node new/app/engines/adam2/tools/match_adam.js new/app/engines/adam2 base/app/engines/adam2 50 3 3 || true
