# runner only: one human endgame term in the count (python3 lab/pz/variant.py <name>)
import sys
c='app/engines/adam3/wasm/adam-method.c'
s=open(c).read()
def sub(a,b):
    global s
    assert a in s,a; s=s.replace(a,b)
helpers='''static int passed3(int i, int side) {
  int step = side ? -8 : 8;
  for (int j = i + step; j >= 0 && j < 64; j += step)
    for (int d = -1; d <= 1; d++) { if ((j & 7) + d < 0 || (j & 7) + d > 7) continue; int q = bd[j + d]; if ((q & 7) == P && colourOf(q) != side) return 0; }
  return 1;
}
/* the rule of the square: a passed pawn their bare king cannot catch */
static int square3(int c) {
  int v = 0;
  for (int i = 8; i < 56; i++) {
    int p = bd[i];
    if ((p & 7) != P) continue;
    int side = colourOf(p), them = side ^ 1;
    if (knightBB[them] | rqBB[them] | bqBB[them] || ksq[them] < 0 || !passed3(i, side)) continue;
    int to = (side ? 0 : 56) + (i & 7), d = side ? i >> 3 : 7 - (i >> 3);
    if (d == 6) d = 5;
    if (bd[i + (side ? -8 : 8)]) continue;
    if (DIST(ksq[them], to) - (c == them) > d) v += side == c ? 500 : -500;
  }
  return v;
}
static int noQueens(void) { for (int i = 0; i < 64; i++) if ((bd[i] & 7) == Q) return 0; return 1; }
static int passers3(int c) {
  if (!noQueens()) return 0;
  int v = 0;
  for (int i = 8; i < 56; i++) {
    int p = bd[i];
    if ((p & 7) != P) continue;
    int side = colourOf(p), r = side ? 7 - (i >> 3) : i >> 3;
    if (r >= 3 && passed3(i, side)) v += side == c ? 30 * (r - 2) : -30 * (r - 2);
  }
  return v;
}
/* in the ending the king that is nearer to their pawns counts */
static int active3(int c) {
  if (!noQueens()) return 0;
  int near[2] = {7, 7};
  for (int i = 8; i < 56; i++) {
    int p = bd[i];
    if ((p & 7) != P) continue;
    int k = colourOf(p) ^ 1;
    if (ksq[k] >= 0) near[k] = imin(near[k], DIST(ksq[k], i));
  }
  return 20 * (near[c ^ 1] - near[c]);
}
static void sortDown(int *ms, int *key, int n) {'''
sub('static void sortDown(int *ms, int *key, int n) {',helpers)
old='best = count3(c) + (lv5 ? 60 * (ring3(c ^ 1) - ring3(c)) : 0);'
extra={'square':'square3(c)','passers':'passers3(c)','active':'active3(c)'}[sys.argv[1]]
sub(old,f'best = count3(c) + (lv5 ? 60 * (ring3(c ^ 1) - ring3(c)) + {extra} : 0);')
open(c,'w').write(s)
