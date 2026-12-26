# runner only: one more term in the count (python3 lab/pz/variant.py <name>)
import sys
c='app/engines/adam3/wasm/adam-method.c'
s=open(c).read()
def sub(a,b):
    global s
    assert a in s,a; s=s.replace(a,b)
helpers='''static int loose3(int c) {   /* pieces of c attacked with no defender */
  int n = 0;
  for (int s = 0; s < 64; s++) { int p = bd[s]; if (p && colourOf(p) == c && (p & 7) != P && (p & 7) != K && attacked(s, c ^ 1) && !attacked(s, c)) n++; }
  return n;
}
static int flight3(int c) {  /* squares the king of c could step to */
  int n = 0, k = ksq[c];
  if (k < 0) return 8;
  for (int i = 0; i < KGn[k]; i++) { int t = KG[k][i]; if ((!bd[t] || colourOf(bd[t]) != c) && !attacked(t, c ^ 1)) n++; }
  return n;
}
static void sortDown(int *ms, int *key, int n) {'''
sub('static void sortDown(int *ms, int *key, int n) {',helpers)
old='best = count3(c) + (lv5 ? 60 * (ring3(c ^ 1) - ring3(c)) : 0);'
extra={'fl10':'60 * (ring3(c ^ 1) - ring3(c)) + 10 * (flight3(c) - flight3(c ^ 1))',
 'fl15':'60 * (ring3(c ^ 1) - ring3(c)) + 15 * (flight3(c) - flight3(c ^ 1))',
 'ring90':'90 * (ring3(c ^ 1) - ring3(c))',
 'flight':'60 * (ring3(c ^ 1) - ring3(c)) + 30 * (flight3(c) - flight3(c ^ 1))',
 'loose':'60 * (ring3(c ^ 1) - ring3(c)) + 40 * (loose3(c ^ 1) - loose3(c))',
 'nofl':'60 * (ring3(c ^ 1) - ring3(c)) + (flight3(c ^ 1) == 0 ? 80 : 0) - (flight3(c) == 0 ? 80 : 0)'}[sys.argv[1]]
sub(old,f'best = count3(c) + (lv5 ? {extra} : 0);')
open(c,'w').write(s)
