import sys, re
# ideas 1-10 are read from lab/match.sh; 11+ come from FARAZ's complete analyzer and minds-eye
here = __file__.rsplit('/', 1)[0]
src = open(here + '/../match.sh', encoding='utf-8').read()
g = {'sys': sys}
exec(src[src.index('loose = '):src.index('}[sys.argv[1]]') + 1].replace('idea = {', 'idea = {', 1), g)
idea, T = g['idea'], g['T']
pawnhit = "[-1, 1].some(d => { const f = (c.x.t & 7) + d, r = (c.x.t >> 3) + (me === 'w' ? 1 : -1); return f >= 0 && f < 8 && r >= 0 && r < 8 && c.b[r * 8 + f] && c.b[r * 8 + f].c === o && c.b[r * 8 + f].t === 'p'; })"
idea.update({
 '0': "",                                                                                                              # no change: measures the noise
 '11': f"if ({T} !== 'p' && {pawnhit}) q.v -= 30;",                                                                    # not where a pawn can take it
 '12': f"if ('nb'.includes({T}) && (c.x.t >> 3) === (me === 'w' ? 0 : 7) && (c.x.f >> 3) !== (c.x.t >> 3)) q.v -= 30;",  # no retreat to the first rank
 '13': f"if (phase.name === 'endgame' && {T} === 'p') q.v += 30;",                                                     # pawn move before piece shuffle in endgame
})
p = sys.argv[2]
s = open(p, encoding='utf-8').read()
a = "q.v += HINT * hints.reduce((n, h) => n + h[0], 0);"
assert s.count(a) == 1
open(p, 'w', encoding='utf-8').write(s.replace(a, a + "\n        " + idea[sys.argv[1]]))
