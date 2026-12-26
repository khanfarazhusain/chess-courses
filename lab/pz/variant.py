# runner only: a better count (python3 lab/pz/variant.py <name>)
import sys
c='app/engines/adam3/wasm/adam-method.c'
s=open(c).read()
a='static void sortDown(int *ms, int *key, int n) {'
assert a in s
helpers='''/* my pieces (not pawns, not king) that are attacked and undefended, or attacked by a pawn */
static int hanging3(int c) {
  int n = 0;
  for (int s = 0; s < 64; s++) {
    int p = bd[s];
    if (!p || colourOf(p) != c || (p & 7) == P || (p & 7) == K) continue;
    if ((PAWNm[c ^ 1][s] & pawnBB[c ^ 1]) || (attacked(s, c ^ 1) && !attacked(s, c))) n++;
  }
  return n;
}
/* squares around the king of c that the other side attacks */
static int ring3(int c) {
  int n = 0, k = ksq[c];
  for (int i = 0; i < KGn[k]; i++) n += attacked(KG[k][i], c ^ 1);
  return n;
}
static int extra3(int c) {
  int v = 0;
  if (HANG && hanging3(c) >= 2) v -= HANG;
  if (RING) v += RING * (ring3(c ^ 1) - ring3(c));
  return v;
}
'''
name=sys.argv[1]
H,R={'hang150':(150,0),'ring15':(0,15),'ring40':(0,40),'both':(150,15)}[name]
s=s.replace(a,f'#define HANG {H}\n#define RING {R}\n'+helpers+a)
b='    best = count3(c);\n'
assert b in s
s=s.replace(b,'    best = count3(c) + extra3(c);\n')
open(c,'w').write(s)
