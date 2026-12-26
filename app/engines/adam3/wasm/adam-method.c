/* Adam 3.0's counting in C: the same steps as quiet() and deep() in ../adam-method.js, only faster.
 * The board and the move generator are Adam 2.0's (included below). Build: ./build.sh */
#include "../../adam2/wasm/adam-search.c"

static int lv5 = 1, out3, killer3[64];
static double end3;
static int depth4;
static unsigned ticks;
static int takes3(int m) { return bd[mvTo(m)] || mvFlag(m) == 2 || mvPromo(m); }
static const int PP3[8] = {0, 0, 0, 0, 50, 150, 350, 0};
static int count3(int c) {
  int v = material(c);
  if (!lv5) return v;
  for (int i = 8; i < 56; i++) {
    int p = bd[i];
    if ((p & 7) != P) continue;
    int side = colourOf(p), r = side ? 7 - (i >> 3) : i >> 3, step = side ? -8 : 8, passed = 1;
    if (r < 4) continue;
    for (int j = i + step; passed && j >= 0 && j < 64; j += step)
      for (int d = -1; d <= 1; d++) { if ((j & 7) + d < 0 || (j & 7) + d > 7) continue; int q = bd[j + d]; if ((q & 7) == P && colourOf(q) != side) passed = 0; }
    if (passed) v += side == c ? PP3[r] : -PP3[r];
  }
  return v;
}
/* level 5: every square next to a king that the other side attacks counts 0.6 */
static int ring3(int c) {
  int n = 0, k = ksq[c];
  if (k < 0) return 0;
  for (int i = 0; i < KGn[k]; i++) n += attacked(KG[k][i], c ^ 1);
  return n;
}
static int passed3(int i, int side) {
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
static void sortDown(int *ms, int *key, int n) {                               /* stable, biggest key first */
  for (int i = 1; i < n; i++) {
    int m = ms[i], k = key[i], j = i - 1;
    while (j >= 0 && key[j] < k) { ms[j + 1] = ms[j]; key[j + 1] = key[j]; j--; }
    ms[j + 1] = m; key[j + 1] = k;
  }
}
static int quiet3(int alpha, int beta, int ply, int *checks) {
  int c = stm, check = inCheck(c), best = -INF;
  if (!check) {
    best = count3(c) + (lv5 ? 60 * (ring3(c ^ 1) - ring3(c)) + square3(c) : 0);
    if (best >= beta || ply > 16) return best;
    if (best > alpha) alpha = best;
  } else if (ply > 24) return count3(c);
  int ms[256], f[256], key[256], n = legalMoves(ms, 0), k = 0;
  if (!n) return check ? -MATE + ply : 0;
  for (int i = 0; i < n; i++) {
    int m = ms[i], take = check || takes3(m);
    if (!take && lv5 && (bd[mvFrom(m)] & 7) == P && (mvTo(m) >> 3) == (c ? 1 : 6)) take = 1;
    if (!take && checks[c] > 0) { make(m); take = inCheck(stm); unmake(); }
    if (take) { f[k] = m; key[k] = (bd[mvTo(m)] & 7) * 10 - (bd[mvFrom(m)] & 7) + (mvPromo(m) ? 50 : 0); k++; }
  }
  sortDown(f, key, k);
  for (int i = 0; i < k; i++) {
    int m = f[i], quietCheck = !check && !takes3(m) && !(lv5 && (bd[mvFrom(m)] & 7) == P);
    if (!check && !quietCheck && !mvPromo(m) && seeMove(m) < 0) continue;
    if (quietCheck) checks[c]--;
    make(m);
    int v = -quiet3(-beta, -alpha, ply + 1, checks);
    unmake();
    if (quietCheck) checks[c]++;
    if (v > best) { best = v; if (v > alpha) alpha = v; if (v >= beta) break; }
  }
  return best;
}
static int sharp3(int m) {
  if (takes3(m)) return 1;
  make(m);
  int x = inCheck(stm);
  if (!x) {
    makeNull();
    int ms[256], n = legalMoves(ms, 0);
    for (int i = 0; i < n && !x; i++) x = takes3(ms[i]) && (bd[mvTo(ms[i])] & 7) > (bd[mvFrom(ms[i])] & 7);
    unmakeNull();
  }
  unmake();
  return x;
}
static void byCapture(int *ms, int n) { int key[256]; for (int i = 0; i < n; i++) key[i] = bd[mvTo(ms[i])] & 7; sortDown(ms, key, n); }
/* positions already counted are remembered (speed only): same position, same depth and ply give the same value */
typedef struct { u32 k1, k2; int v, info; } Seen3;
#define SEEN3 (1 << 19)
static Seen3 seen3[SEEN3];
static int deepRaw(int n, int a, int b, int ply);
static int deep3(int n, int a, int b, int ply) {
  if (out3) return 0;
  u32 k1 = h1_, k2 = h2_;
  int tag = (n << 10) | (ply << 4) | (depth4 << 3) | (lv5 << 2);
  Seen3 *e = &seen3[(k1 ^ (u32)tag * 2654435761u) & (SEEN3 - 1)];
  if (e->k1 == k1 && e->k2 == k2 && (e->info & ~3) == tag) {
    int f = e->info & 3;
    if (f == 3 || (f == 1 && e->v >= b) || (f == 2 && e->v <= a)) return e->v;
  }
  int v = deepRaw(n, a, b, ply);
  if (!out3) *e = (Seen3){k1, k2, v, tag | (v >= b ? 1 : v <= a ? 2 : 3)};
  return v;
}
static int deepRaw(int n, int a, int b, int ply) {
  if (n == 0) { int checks[2] = {2, 2}; return quiet3(a, b, ply, checks); }
  if (out3 || (!(++ticks & 63) && now() > end3)) { out3 = 1; return 0; }
  int check = inCheck(stm), all[256], cnt = legalMoves(all, 0), best = -INF;
  if (!cnt) return check ? -MATE + ply : 0;
  if (n == 1 && depth4 && !check) {
    int none[2] = {0, 0};
    best = quiet3(a, b, ply, none);
    if (best >= b) return best;
    if (best > a) a = best;
    int k = 0;
    for (int i = 0; i < cnt; i++) if (sharp3(all[i])) all[k++] = all[i];
    cnt = k;
  }
  byCapture(all, cnt);
  for (int i = 0; i < cnt; i++) {
    make(all[i]);
    int worst = INF, beta = b, rs[256], nr = legalMoves(rs, 0);
    if (!nr) worst = inCheck(stm) ? MATE - ply : 0;
    else {
      byCapture(rs, nr);
      for (int j = 1; j < nr; j++) if (rs[j] == killer3[ply]) { int r = rs[j]; for (; j > 0; j--) rs[j] = rs[j - 1]; rs[0] = r; break; }
      for (int j = 0; j < nr; j++) {
        make(rs[j]);
        int v = deep3(n - 1, a, beta, ply + 2);
        unmake();
        if (v < worst) { worst = v; if (v < beta) beta = v; if (v <= a) { killer3[ply] = rs[j]; break; } }
      }
    }
    unmake();
    if (out3) return 0;
    if (worst > best) { best = worst; if (worst > a) a = worst; if (worst >= b) break; }
  }
  return best;
}
/* the position is in input(). quietLine: captures and checks only */
EXPORT(quietLine) int quietLine(int alpha, int beta, int ply, int checksEach, int level5) {
  init(); setup(); lv5 = level5;
  int checks[2] = {checksEach, checksEach};
  return quiet3(alpha, beta, ply, checks);
}
/* n moves of mine ahead; INT_MIN when the time (ms from now) ran out */
EXPORT(deepLine) int deepLine(int n, int alpha, int beta, int ply, double ms, int level5) {
  init(); setup(); lv5 = level5; out3 = 0; end3 = now() + ms;
  depth4 = n == 3;
  int v = deep3(n, alpha, beta, ply);
  return out3 ? -2147483647 - 1 : v;
}
