/* Adam 3.0's counting in C: the same steps as quiet() and deep() in ../adam-method.js, only faster.
 * The board and the move generator are Adam 2.0's (included below). Build: ./build.sh */
#include "../../adam2/wasm/adam-search.c"

/* legality without playing the move when that is certain (speed only): not in check, not the king, not en passant and
 * not on a line with my king, so it cannot be pinned */
static int aligned3(int a, int b) { int x = (a & 7) - (b & 7), y = (a >> 3) - (b >> 3); return !x || !y || x == y || x == -y; }
static inline int sure3(int m, int check, int k) { int f = mvFrom(m); return !check && k >= 0 && f != k && mvFlag(m) != 2 && !aligned3(k, f); }
/* 0 only when the move certainly gives no check, so it need not be played to find out (speed only) */
static int mayCheck3(int m) {
  int f = mvFrom(m), t = mvTo(m), c = stm, k = ksq[c ^ 1], p = bd[f] & 7;
  if (k < 0 || mvFlag(m) > 1 || mvPromo(m) || aligned3(k, f)) return 1;
  if (p == P) return (t >> 3) == (k >> 3) + (c ? 1 : -1) && ((t & 7) - (k & 7) == 1 || (k & 7) - (t & 7) == 1);
  if (p == K) return 0;
  if ((KNm[k] >> t) & 1) return p != B && p != R && p != Q;
  return p != P && aligned3(k, t) && p >= B && p <= Q;
}
static int fast3(int *out, int all) {
  int ms[256], c = stm, n = 0, cnt = gen(ms, 0, all), check = inCheck(c), k = ksq[c];
  for (int i = 0; i < cnt; i++) {
    if (sure3(ms[i], check, k)) { out[n++] = ms[i]; continue; }
    make(ms[i]); if (!inCheck(c)) out[n++] = ms[i]; unmake();
  }
  return n;
}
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
  int k = ksq[c], by = c ^ 1;
  if (k < 0) return 0;
  u64 ring = KGm[k], all = occ[0] | occ[1], seen = pawnAtt(by, pawnBB[by]);
  for (u64 x = knightBB[by]; x; x &= x - 1) seen |= KNm[LSB(x)];
  for (u64 x = kingBB[by]; x; x &= x - 1) seen |= KGm[LSB(x)];
  for (u64 x = rqBB[by]; x && (ring & ~seen); x &= x - 1) seen |= rookAtt(LSB(x), all);
  for (u64 x = bqBB[by]; x && (ring & ~seen); x &= x - 1) seen |= bishopAtt(LSB(x), all);
  return __builtin_popcountll(ring & seen);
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
  /* a move is tried for legality only when it is needed (speed only) */
  int ms[256], f[256], key[256], n = gen(ms, 0, 0), k = 0, any = 0;
  for (int i = 0; i < n; i++) {
    int m = ms[i], take = check || takes3(m), maybe = 0;
    if (!take && lv5 && (bd[mvFrom(m)] & 7) == P && (mvTo(m) >> 3) == (c ? 1 : 6)) take = 1;
    if (!take && checks[c] > 0) maybe = mayCheck3(m);
    if (!take && !maybe) continue;
    if (!maybe && sure3(m, check, ksq[c])) { any = 1; f[k] = m; key[k] = (bd[mvTo(m)] & 7) * 10 - (bd[mvFrom(m)] & 7) + (mvPromo(m) ? 50 : 0); k++; continue; }
    make(m);
    if (!inCheck(c)) { any = 1; if (maybe) take = inCheck(stm); } else take = 0;
    unmake();
    if (take) { f[k] = m; key[k] = (bd[mvTo(m)] & 7) * 10 - (bd[mvFrom(m)] & 7) + (mvPromo(m) ? 50 : 0); k++; }
  }
  for (int i = 0; i < n && !any; i++) { if (sure3(ms[i], check, ksq[c])) { any = 1; break; } make(ms[i]); any = !inCheck(c); unmake(); }
  if (!any) return check ? -MATE + ply : 0;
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
    int ms[256], n = fast3(ms, 0);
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
/* try the moves that cut off before, first (speed only) */
static int hist3[2][4096]; static int mine3[128][2], theirs3[128][2];
static void order3(int *ms, int n, int *kill) {
  int key[256];
  for (int i = 0; i < n; i++) { int m = ms[i], v = bd[mvTo(m)] & 7;
    key[i] = v ? (1 << 30) + v * 16 - (bd[mvFrom(m)] & 7) : m == kill[0] ? 1 << 29 : m == kill[1] ? 1 << 28 : hist3[stm][(mvFrom(m) << 6) | mvTo(m)]; }
  sortDown(ms, key, n);
}
static void good3(int m, int n, int *kill) {
  if (bd[mvTo(m)] & 7) return;
  if (kill[0] != m) { kill[1] = kill[0]; kill[0] = m; }
  int *h = &hist3[stm][(mvFrom(m) << 6) | mvTo(m)]; *h += 1 << (2 * (n & 7)); if (*h > (1 << 24)) *h >>= 1;
}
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
  int check = inCheck(stm), all[256], cnt = fast3(all, 0), best = -INF;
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
  order3(all, cnt, mine3[ply]);
  for (int i = 0; i < cnt; i++) {
    make(all[i]);
    int worst = INF, beta = b, rs[256], nr = fast3(rs, 0);
    if (!nr) worst = inCheck(stm) ? MATE - ply : 0;
    else {
      order3(rs, nr, theirs3[ply]);
      for (int j = 0; j < nr; j++) {
        make(rs[j]);
        int v = deep3(n - 1, a, beta, ply + 2);
        unmake();
        if (v < worst) { worst = v; if (v < beta) beta = v; if (v <= a) { good3(rs[j], n, theirs3[ply]); break; } }
      }
    }
    unmake();
    if (out3) return 0;
    if (worst > best) { best = worst; if (worst > a) a = worst; if (worst >= b) { good3(all[i], n, mine3[ply]); break; } }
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
