/* Adam 5.0's calculation in C: the same way as ../adam5-calc.js, only faster, so that more positions are counted.
 * The board and the rules of chess come from Adam 2.0's file; its search, its tuned weights and its tricks are not used. */
#include "../../adam2/wasm/adam-search.c"

/* The judgement, two choices: the course's round numbers, which a player can remember, or Adam 2.0's fitted ones. */
static const int DF[16][2] = {{1,2},{2,1},{2,-1},{1,-2},{-1,-2},{-2,-1},{-2,1},{-1,2},{1,1},{1,-1},{-1,1},{-1,-1},{1,0},{-1,0},{0,1},{0,-1}};
static int reach(int s, int t, int c) {
  int lo = t == N ? 0 : t == R ? 12 : 8, hi = t == N ? 8 : t == B ? 12 : 16, n = 0;
  for (int d = lo; d < hi; d++) {
    int f = (s & 7) + DF[d][0], r = (s >> 3) + DF[d][1];
    while (f >= 0 && f < 8 && r >= 0 && r < 8) { int q = bd[r * 8 + f]; if (q && colourOf(q) == c) break; n++; if (q || t == N) break; f += DF[d][0]; r += DF[d][1]; }
  }
  return n;
}
/* The judgement in course mode: things a player counts, each worth a round number (adam5-numbers.h: one column for the
 * middlegame, one for the ending). The computer only helped to choose how big each number is. */
#include "adam5-numbers.h"
#define NF 98
static int FT[NF];
/* more of what a strong player looks at: safe squares, threats, the attack on the king, free passers */
static u64 ATT[64], PA[2], BY[2], UNI[2][8];
static void more(void) {
  u64 all = occ[0] | occ[1], *att = ATT, *pa = PA, *by = BY;
  int units[2] = {0, 0}, hitters[2] = {0, 0};
  for (u64 o_ = all; o_; o_ &= o_ - 1) { int s = __builtin_ctzll(o_), p = bd[s];
    int t = p & 7, c = colourOf(p), sg = c ? -1 : 1, r = c ? 7 - (s >> 3) : s >> 3, up = c ? -8 : 8;
    u64 b = BIT(s);
    if (t >= 1 && t != P && t != K) {
      u64 safe = att[s] & ~occ[c] & ~pa[!c];
      FT[t == N ? 50 : t == B ? 51 : t == R ? 52 : 53] += sg * __builtin_popcountll(safe);
      u64 ring = att[s] & (KGm[ksq[!c]] | BIT(ksq[!c]));
      if (ring) { hitters[c]++; units[c] += (t == R ? 3 : t == Q ? 5 : 2) * __builtin_popcountll(ring); }
      if ((t == N || t == B) && (pa[c] & b)) FT[60] += sg;
    }
    if (t == P) {
      int q = s + up;
      if (q >= 0 && q < 64 && !bd[q] && !(by[!c] & BIT(q) & ~by[c])) {
        int f = q & 7, rr = (q >> 3) + (c ? -1 : 1);
        if (rr >= 0 && rr < 8) for (int d = -1; d <= 1; d += 2) if (f + d >= 0 && f + d < 8) { int x = bd[rr * 8 + f + d]; if (x && colourOf(x) != c && (x & 7) != P && (x & 7) != K) FT[54] += sg; }
        if (!(spanM[c][s] & pawnBB[!c])) FT[59] += sg * r;
      }
    } else if (t != K) {
      int foe = (by[!c] & b) ? 1 : 0;                        /* is it attacked, and by something worth less? */
      if (foe) for (int u = 1; u <= 6; u++) if (VALS[u] < VALS[t] && (UNI[!c][u] & b)) { foe |= 2; break; }
      if ((foe & 2) || (foe && !(by[c] & b))) FT[c == stm ? 63 : 64] += sg;
    }
  }
  for (int c = 0; c < 2; c++) {
    int sg = c ? -1 : 1;
    if (hitters[c] >= 2) { FT[56] += sg * units[c]; FT[57] += sg * units[c] * units[c] / 16; }
    FT[62] += sg * __builtin_popcountll(KGm[ksq[!c]] & by[c] & ~by[!c]);
    FT[61] += sg * __builtin_popcountll(by[c] & (c ? 0x00000000ffffffffULL : 0xffffffff00000000ULL));
    int k = ksq[!c]; u64 kn = KNm[k], bi = bishopAtt(k, all), ro = rookAtt(k, all), chk = 0, free_ = ~occ[c] & ~by[!c];
    for (u64 o_ = occ[c]; o_; o_ &= o_ - 1) { int s = __builtin_ctzll(o_), t = bd[s] & 7;
      if (t == N) chk |= att[s] & kn; else if (t == B) chk |= att[s] & bi; else if (t == R) chk |= att[s] & ro; else if (t == Q) chk |= att[s] & (bi | ro); }
    FT[58] += sg * __builtin_popcountll(chk & free_);
  }
  if (FT[63] * (stm ? -1 : 1) > 1) FT[65] += stm ? -1 : 1;
  if (FT[64] * (stm ? 1 : -1) > 1) FT[55] += stm ? 1 : -1;
}
/* the conditional rules of the course: a cramped piece, an attack with the queen, the boxed king, pins, the right minor
 * piece for the centre, and what to trade when ahead */
static void rules5(void) {
  u64 all = occ[0] | occ[1], *att = ATT, *pa = PA, *by = BY;              /* the attack squares collect() has worked out */
  int units[2] = {0, 0}, hit[2] = {0, 0}, queen[2], pawns[2], mat[2] = {0, 0}, men[2];
  int centre = __builtin_popcountll((pawnBB[0] | pawnBB[1]) & 0x3c3c3c3c3c3c3c3cULL);
  for (int c = 0; c < 2; c++) { queen[c] = (rqBB[c] & bqBB[c]) != 0; pawns[c] = __builtin_popcountll(pawnBB[c]); men[c] = __builtin_popcountll(occ[c] & ~(pawnBB[c] | kingBB[c])); }
  for (u64 o_ = all; o_; o_ &= o_ - 1) {
    int s = __builtin_ctzll(o_), p = bd[s];
    int t = p & 7, c = colourOf(p), sg = c ? -1 : 1;
    mat[c] += VALS[t];
    if (t == P || t == K) continue;
    int n = __builtin_popcountll(att[s] & ~occ[c] & ~pa[!c]);
    if (n <= 1) FT[66] += sg; else if (n <= 3) FT[67] += sg; else if (n >= 6) FT[68] += sg;
    if ((t == R || t == Q) && n >= 9) FT[69] += sg;
    u64 ring = att[s] & (KGm[ksq[!c]] | BIT(ksq[!c]));
    if (ring) { hit[c]++; units[c] += (t == R ? 3 : t == Q ? 5 : 2) * __builtin_popcountll(ring); }
    if (t == B && centre <= 2) FT[74] += sg;
    if (t == N && centre >= 4) FT[75] += sg;
    if (t == B || t == R || t == Q)                                        /* a pin: what stands behind the first piece he has on my line */
      for (int kind = 0; kind < 2; kind++) {
        if ((kind == 0 && t == R) || (kind == 1 && t == B)) continue;
        u64 near_ = (kind ? rookAtt(s, all) : bishopAtt(s, all)) & occ[!c];
        for (u64 o = near_; o; o &= o - 1) {
          int x = __builtin_ctzll(o), v = bd[x] & 7; if (v == K || v == P) continue;
          u64 more_ = (kind ? rookAtt(s, all ^ BIT(x)) : bishopAtt(s, all ^ BIT(x))) & ~(kind ? rookAtt(s, all) : bishopAtt(s, all)) & occ[!c];
          if (!more_) continue;
          int y = bd[__builtin_ctzll(more_)] & 7;
          if (y == K) FT[76] += sg; else if ((y == Q || y == R) && VALS[y] > VALS[v]) FT[77] += sg;
        }
      }
  }
  for (int c = 0; c < 2; c++) {
    int sg = c ? -1 : 1, k = ksq[c], kf = k & 7, kr = k >> 3;
    if (queen[c] && hit[c] >= 2) FT[70] += sg * imin(300, units[c] * units[c] / 8) / 10;
    if (queen[!c]) for (int f = imax(0, kf - 1); f <= imin(7, kf + 1); f++) {
      u64 mine = pawnBB[c] & fileM[f]; int any = mine != 0, near_ = 0;
      for (int d = 1; d <= 2; d++) { int r = c ? kr - d : kr + d; if (r >= 0 && r < 8 && (mine & (0xffULL << (8 * r)))) near_ = 1; }
      if (!near_) FT[71] += sg;
      if (!any) FT[72] += sg;
    }
    if (mat[c] - VALS[P] * pawns[c] >= 500 && __builtin_popcountll(KGm[ksq[!c]] & ~occ[!c] & ~by[c]) <= 1) FT[73] += sg;
    if (mat[c] - mat[!c] >= 200) { FT[78] += sg * (7 - men[!c]); FT[79] += sg * pawns[c]; }
  }
}
/* where a piece stands, in three sentences a piece: each ring nearer the middle counts, the rim costs, the back rank costs */
static void place5(void) {
  for (u64 o = occ[0] | occ[1]; o; o &= o - 1) {
    int s = __builtin_ctzll(o), t = bd[s] & 7, c = colourOf(bd[s]), sg = c ? -1 : 1, f = s & 7, r = c ? 7 - (s >> 3) : s >> 3;
    int k = t == P ? 0 : t == N ? 1 : t == B ? 2 : t == R ? 3 : t == Q ? 4 : 5;
    int df = f < 4 ? 3 - f : f - 4, dr = r < 4 ? 3 - r : r - 4;
    FT[80 + 3 * k] += sg * (3 - imax(df, dr));
    if (f == 0 || f == 7) FT[81 + 3 * k] += sg;
    if (r == 0) FT[82 + 3 * k] += sg;
  }
}
static int collect(void) {
  static const int CEN[4] = {27, 28, 35, 36};
  int big[2] = {0, 0}, bish[2] = {0, 0}, cnt[2][10] = {{0}}, mx[2][10], mn[2][10], att[2] = {0, 0}, queen[2] = {0, 0};
  u64 all = occ[0] | occ[1], by[2] = {0, 0}, pawnBy[2] = {0, 0}, minorBy[2] = {0, 0};
  for (int i = 0; i < NF; i++) FT[i] = 0;
  for (int c = 0; c < 2; c++) for (int f = 0; f < 10; f++) { mx[c][f] = -1; mn[c][f] = 9; }
  PA[0] = PA[1] = BY[0] = BY[1] = 0; __builtin_memset(UNI, 0, sizeof UNI);
  for (u64 o_ = all; o_; o_ &= o_ - 1) { int s = __builtin_ctzll(o_), p = bd[s]; int t = p & 7, c = colourOf(p), sg = c ? -1 : 1;
    int r = c ? 7 - (s >> 3) : s >> 3, f = s & 7;
    u64 a = 0;
    if (t == P) {
      cnt[c][f + 1]++; if (r > mx[c][f + 1]) mx[c][f + 1] = r; if (r < mn[c][f + 1]) mn[c][f + 1] = r;
      int rr = (s >> 3) + (c ? -1 : 1); if (rr >= 0 && rr < 8) { if (f) a |= BIT(rr * 8 + f - 1); if (f < 7) a |= BIT(rr * 8 + f + 1); }
      pawnBy[c] |= a; PA[c] |= a;
    } else if (t == N) a = KNm[s];
    else if (t == B) a = bishopAtt(s, all);
    else if (t == R) a = rookAtt(s, all);
    else if (t == Q) { a = bishopAtt(s, all) | rookAtt(s, all); queen[c] = 1; }
    else a = KGm[s];
    if (t == N || t == B) minorBy[c] |= a;
    by[c] |= a; BY[c] |= a; ATT[s] = a; UNI[c][t] |= a;
    if (t != K) FT[t == P ? 0 : t == N ? 1 : t == B ? 2 : t == R ? 3 : 4] += sg;
    if (t != P && t != K) {
      big[c] += VALS[t]; if (t == B) bish[c]++;
      FT[t == N ? 19 : t == B ? 20 : t == R ? 21 : 22] += sg * __builtin_popcountll(a & ~occ[c]);
      if (a & (KGm[ksq[!c]] | BIT(ksq[!c]))) att[c]++;
      if (t != R && f >= 2 && f <= 5 && r >= 2 && r <= 5) FT[49] += sg;                   /* a piece in the middle */
      if (r >= 4) FT[48] += sg;                                                          /* a piece in his half */
    }
  }
  int ph = 0;                                                           /* how much of the middlegame is left, 0..24 */
  for (u64 o_ = all; o_; o_ &= o_ - 1) { int t = bd[__builtin_ctzll(o_)] & 7; ph += t == N || t == B ? 1 : t == R ? 2 : t == Q ? 4 : 0; }
  for (u64 o_ = all; o_; o_ &= o_ - 1) { int s = __builtin_ctzll(o_), p = bd[s];
    int t = p & 7, c = colourOf(p), sg = c ? -1 : 1, up = c ? -8 : 8, f = (s & 7) + 1, r = c ? 7 - (s >> 3) : s >> 3;
    u64 b = BIT(s);
    if (t == P) {
      if ((f == 4 || f == 5) && (r == 3 || r == 4)) FT[5] += sg;
      else if ((f >= 3 && f <= 6) && (r == 2 || r == 3 || r == 4)) FT[6] += sg;
      if (r >= 4) FT[45] += sg;
      int beside = (f > 1 && cnt[c][f - 1]) || (f < 8 && cnt[c][f + 1]);
      if (!beside) FT[14] += sg;
      else if (!(cnt[c][f - 1] && mn[c][f - 1] <= r) && !(cnt[c][f + 1] && mn[c][f + 1] <= r) && !cnt[!c][f] && r < 4) FT[15] += sg;
      int stopped = 0; for (int g = f - 1; g <= f + 1; g++) if (cnt[!c][g] && 7 - mn[!c][g] > r) stopped = 1;
      if (!stopped && r >= 1 && r <= 6) {
        FT[6 + r] += sg;                                                                 /* 7..12: passed pawn by rank */
        int front = s + up;
        if (front >= 0 && front < 64 && bd[front] && colourOf(bd[front]) != c) FT[17] += sg;
        if (r >= 3 && ((cnt[c][f - 1] && mx[c][f - 1] >= r - 1) || (cnt[c][f + 1] && mx[c][f + 1] >= r - 1))) FT[16] += sg;
        for (int q = s - up; q >= 0 && q < 64; q -= up) if (bd[q]) { if ((bd[q] & 7) == R) FT[18] += colourOf(bd[q]) == c ? sg : -sg; break; }
        if (front >= 0 && front < 64) { FT[46] += sg * DIST(ksq[c], front); FT[47] += sg * DIST(ksq[!c], front); }
      }
    } else if (t != K) {
      if (t == N && (f == 1 || f == 8)) FT[23] += sg;
      if (t == N && r >= 3 && r <= 5) {
        int held = 0, chased = 0;
        for (int d = -1; d <= 1; d += 2) {
          if ((s & 7) + d < 0 || (s & 7) + d > 7) continue;
          int q = s - up + d; if (q >= 0 && q < 64 && bd[q] && (bd[q] & 7) == P && colourOf(bd[q]) == c) held = 1;
          if (cnt[!c][f + d] && 7 - mn[!c][f + d] > r) chased = 1;
        }
        if (held && !chased) FT[24] += sg;
      }
      if (t == B) FT[25] += sg * __builtin_popcountll(pawnBB[c] & ((((s & 7) + (s >> 3)) & 1) ? 0x55aa55aa55aa55aaULL : 0xaa55aa55aa55aa55ULL));
      if (t == R && !cnt[c][f]) FT[cnt[!c][f] ? 28 : 27] += sg;
      if (t == R && r == 6) FT[29] += sg;
      if (t == R && (by[c] & b)) FT[30] += sg;                                           /* a defended rook (rooks connected) */
      if ((t == N || t == B) && r == 0) FT[31] += sg;
      if (t == Q && r > 1) { int home = 0; for (int q = 0; q < 8; q++) { int x = bd[(c ? 56 : 0) + q]; if (x && ((x & 7) == N || (x & 7) == B) && colourOf(x) == c) home++; } if (home >= 3) FT[32] += sg; }
      if (pawnBy[!c] & b) FT[40] += sg;                                                  /* a pawn attacks a piece */
      else if ((t == R || t == Q) && (minorBy[!c] & b)) FT[41] += sg;
      else if ((by[!c] & b) && !(by[c] & b)) FT[42] += sg;
      else if (!(by[c] & b)) FT[35] += sg;                                               /* a loose piece */
    }
  }
  for (int c = 0; c < 2; c++) {
    int sg = c ? -1 : 1;
    if (bish[c] >= 2) FT[26] += sg;
    for (int f = 1; f <= 8; f++) if (cnt[c][f] > 1) FT[13] += sg * (cnt[c][f] - 1);
    int k = ksq[c], kf = k & 7, kr = c ? 7 - (k >> 3) : k >> 3;
    FT[33] += sg * imax(0, kr - 1);
    FT[34] += sg * (kr <= 1 && kf >= 3 && kf <= 4);
    for (int f = imax(0, kf - 1); f <= imin(7, kf + 1); f++) if (!(cnt[c][f + 1] && mn[c][f + 1] <= kr + 2)) { FT[36] += sg; if (!cnt[!c][f + 1]) FT[39] += sg; }
    if (att[c] >= 2) { if (queen[c]) FT[37] += sg * att[c] * (att[c] - 1) / 2; else FT[38] += sg * att[c]; }
    int df = iabs(2 * kf - 7), dr = iabs(2 * kr - 7); FT[43] += sg * (6 - imax(df, dr));
    for (int i = 0; i < 4; i++) if (by[c] & BIT(CEN[i])) FT[44] += sg;
  }
  more();
  rules5();
  place5();
  return imin(ph, 24);
}
static int judgeCourse(void) {
  int ph = collect(), d = 0, v[2] = {0, 0}, big[2] = {0, 0}, mat[2] = {0, 0}, pawns[2] = {0, 0}, bsq[2] = {0, 0}, bish[2] = {0, 0};
  for (int i = 0; i < NF; i++) d += FT[i] * (NUM[0][i] * ph + NUM[1][i] * (24 - ph));
  d /= 24;
  for (u64 o_ = occ[0] | occ[1]; o_; o_ &= o_ - 1) {
    int s = __builtin_ctzll(o_), p = bd[s], t = p & 7, c = colourOf(p);
    mat[c] += VALS[t];
    if (t == P) pawns[c]++; else if (t != K) big[c] += VALS[t];
    if (t == B) { bish[c]++; bsq[c] = ((s & 7) + (s >> 3)) & 1; }
  }
  for (int c = 0; c < 2; c++) {
    int up = c ? -8 : 8;
    if (mat[!c] == 0 && mat[c] >= 500) { int k = ksq[c], e = ksq[!c]; v[c] += 15 * imax(iabs(2 * (e & 7) - 7), iabs(2 * (e >> 3) - 7)) + 12 * (7 - DIST(e, k)); }
    if (!big[!c]) for (int s = 0; s < 64; s++) {                                        /* M163 the square of the pawn */
      if (!bd[s] || (bd[s] & 7) != P || colourOf(bd[s]) != c) continue;
      int r = c ? 7 - (s >> 3) : s >> 3, stopped = 0, q = (c ? 0 : 56) + (s & 7), steps = 7 - r - (r == 1);
      for (int w = s + up; w >= 0 && w < 64; w += up) if (bd[w]) stopped = 1;
      if (!stopped && DIST(ksq[!c], q) - (stm != c) > steps) v[c] += 500;
    }
    if (mat[c] - mat[!c] >= 200) v[c] += (6200 - big[0] - big[1]) / 100;                  /* M159 ahead: trade pieces */
  }
  d += v[0] - v[1];
  if (bish[0] == 1 && bish[1] == 1 && big[0] == big[1] && big[0] <= 340 && bsq[0] != bsq[1]) d /= 2;   /* M97 */
  for (int c = 0; c < 2; c++) if (!pawns[c] && big[c] <= 340 && (c ? d < 0 : d > 0)) d /= 4;
  return (stm ? -d : d) + (NUM[0][NF] * ph + NUM[1][NF] * (24 - ph)) / 24;
}
EXPORT(feats) int *feats(void) { static int out[NF + 1]; init(); initEval(); setup(); out[NF] = collect(); for (int i = 0; i < NF; i++) out[i] = FT[i]; return out; }
static int tuned;
/* a position reached a second time is not counted again */
static u64 seen5[1 << 16];
static int judge5(void) {
  if (tuned) return evaluate();
  u32 i = h1_ & 0xffff; u64 e = seen5[i];
  if ((u32)(e >> 32) == h2_ && e) return (int)(u32)e - 100000;
  int v = judgeCourse();
  seen5[i] = ((u64)h2_ << 32) | (u32)(v + 100000);
  return v;
}

static int hist5[2][4096], kill5[200], killb5[200], counter5[4096];
static u32 line_[200];
static int worth5(int m, int ply, int known) {
  if (m == known) return 10000000;
  int cap = bd[mvTo(m)] & 7;
  if (cap && VALS[cap] < VALS[bd[mvFrom(m)] & 7] && seeMove(m) < 0) return -1000000 + VALS[cap];   /* a capture that loses is looked at last */
  if (cap || mvFlag(m) == 2) return 1000000 + (cap ? VALS[cap] : 100) * 10 - VALS[bd[mvFrom(m)] & 7];
  if (mvPromo(m) == Q) return 900000;
  if (ply < 200 && kill5[ply] == m) return 800000;
  if (ply < 200 && killb5[ply] == m) return 790000;
  if (ply && ply < 200 && line_[ply - 1] > 1 && counter5[line_[ply - 1] & 4095] == m) return 780000;
  return hist5[stm][m & 4095];
}
static void next5(int *ms, int *sc, int i, int n) {
  int b = i; for (int j = i + 1; j < n; j++) if (sc[j] > sc[b]) b = j;
  int m = ms[i], s = sc[i]; ms[i] = ms[b]; sc[i] = sc[b]; ms[b] = m; sc[b] = s;
}
static int quiet5(int alpha, int beta, int ply) {
  nodes++; checkTime(); if (stop_) return 0;
  int c = stm, inC = inCheck(c), best = -INF, hit, known = 0, a0 = alpha, bm = 0; TT *e = probe(&hit);
  if (hit) {                                                   /* a position already judged is remembered */
    known = e->move; int v = fromTT(e->val, ply), f = e->fl & 3;
    if (iabs(v) < MATE - 1000 && (f == EXACT || (f == LOWER && v >= beta) || (f == UPPER && v <= alpha))) return v;
  }
  int ev = !inC ? (hit && e->ev != NOEV ? e->ev : judge5()) : NOEV;
  if (!inC) { best = ev; if (best >= beta || ply > 40) return best; if (best > alpha) alpha = best; }
  else if (ply > 60) return judge5();
  int ms[256], sc[256], legal = 0, n = gen(ms, !inC, 0);
  for (int i = 0; i < n; i++) sc[i] = worth5(ms[i], ply, known);
  for (int i = 0; i < n; i++) {
    next5(ms, sc, i, n); int m = ms[i];
    if (!inC) { int cap = bd[mvTo(m)] & 7; if (!cap && mvFlag(m) != 2 && mvPromo(m) != Q) continue; if (cap && VALS[cap] < VALS[bd[mvFrom(m)] & 7] && seeMove(m) < 0) continue; }
    if (!inC && mvPromo(m) != Q && ev + (bd[mvTo(m)] & 7 ? VALS[bd[mvTo(m)] & 7] : 100) + 200 <= alpha) continue;   /* even winning it is not enough */
    make(m); if (inCheck(c)) { unmake(); continue; }
    line_[ply] = m; legal++; int v = -quiet5(-beta, -alpha, ply + 1); unmake();
    if (stop_) return 0;
    if (v > best) { best = v; if (v > alpha) { alpha = v; bm = m; } if (v >= beta) break; }
  }
  if (inC && !legal) return -MATE + ply;
  store(bm, best, ev, 0, best >= beta ? LOWER : best <= a0 ? UPPER : EXACT, ply);
  return best;
}
static int look5(int depth, int alpha, int beta, int ply) {
  nodes++; checkTime(); if (stop_) return 0;
  if (half_ >= 100 || isRep()) return 0;
  int c = stm, inC = inCheck(c);
  if (inC && ply < 30) depth++;                                 /* a check is followed one move further */
  if (depth <= 0 || ply >= 90) return quiet5(alpha, beta, ply);
  int hit, known = 0; TT *e = probe(&hit);
  if (hit) {
    known = e->move; int v = fromTT(e->val, ply), f = e->fl & 3;
    if (e->depth >= depth && iabs(v) < MATE - 1000 && (f == EXACT || (f == LOWER && v >= beta) || (f == UPPER && v <= alpha))) return v;
  }
  /* GM habits, each one something a player does at the board, here only done faster */
  int pv_ = beta - alpha > 1, stand = inC ? -INF : (hit && e->ev != NOEV ? e->ev : judge5()), pieces = occ[c] & ~(pawnBB[c] | kingBB[c]) ? 1 : 0;
  if (!pv_ && !inC && iabs(beta) < MATE - 1000) {
    if (depth <= 4 && stand - 120 * depth >= beta) return stand;          /* so far ahead that he cannot make it up */
    if (depth >= 3 && pieces && stand >= beta && ply && line_[ply - 1] != 1) {   /* "what if I do nothing?" still good: stop */
      line_[ply] = 1; makeNull(); int v = -look5(depth - 3 - depth / 4 - imin(3, (stand - beta) / 180), -beta, -beta + 1, ply + 1); unmakeNull();
      if (stop_) return 0;
      if (v >= beta && v < MATE - 1000) return beta;
    }
  }
  int a0 = alpha, best = -INF, bestM = 0, legal = 0, quiets = 0, tried[64], ntried = 0, ms[256], sc[256], n = gen(ms, 0, 0);
  for (int i = 0; i < n; i++) sc[i] = worth5(ms[i], ply, known);
  for (int i = 0; i < n; i++) {
    next5(ms, sc, i, n); int m = ms[i], quietM = !bd[mvTo(m)] && mvFlag(m) != 2 && !mvPromo(m);
    make(m); if (inCheck(c)) { unmake(); continue; }
    legal++;
    int check = inCheck(stm);
    if (quietM && !check && !inC && best > -MATE + 1000) {               /* a GM does not examine every quiet move near the end */
      quiets++;
      if (!pv_ && ((depth <= 3 && quiets > 3 + depth * depth) || (depth <= 3 && stand + 150 * depth <= alpha))) { unmake(); continue; }
    }
    line_[ply] = m;
    if (quietM && ntried < 64) tried[ntried++] = m;
    int v;
    if (legal == 1) v = -look5(depth - 1, -beta, -alpha, ply + 1);
    else {
      int less = 0;                                                       /* the unlikely moves get a shorter look first */
      if (depth >= 3 && quietM && !inC && !check && legal > 3 && m != kill5[ply]) { less = 1 + (31 - __builtin_clz(depth)) * (31 - __builtin_clz(legal)) / 4; if (pv_ && less > 1) less--; if (m == kill5[ply] || m == killb5[ply]) less--; less -= hist5[c][m & 4095] / 9000; if (less < 0) less = 0; if (less > depth - 2) less = depth - 2; }
      v = -look5(depth - 1 - less, -alpha - 1, -alpha, ply + 1);          /* "is it better than my best?" */
      if (!stop_ && v > alpha && less) v = -look5(depth - 1, -alpha - 1, -alpha, ply + 1);
      if (!stop_ && v > alpha && v < beta) v = -look5(depth - 1, -beta, -alpha, ply + 1);
    }
    unmake();
    if (stop_) return 0;
    if (v > best) {
      best = v; bestM = m; if (v > alpha) alpha = v;
      if (v >= beta) {
        if (quietM) {
          if (kill5[ply] != m) { killb5[ply] = kill5[ply]; kill5[ply] = m; }
          if (ply && line_[ply - 1] > 1) counter5[line_[ply - 1] & 4095] = m;
          int b = imin(depth * depth * 16, 1600);
          hist5[c][m & 4095] += b - hist5[c][m & 4095] * b / 16384;
          for (int k = 0; k < ntried - 1; k++) hist5[c][tried[k] & 4095] -= b + hist5[c][tried[k] & 4095] * b / 16384;
        }
        break;
      }
    }
  }
  if (!legal) return inC ? -MATE + ply : 0;
  store(bestM, best, inC ? NOEV : stand, imin(depth, 120), best >= beta ? LOWER : best <= a0 ? UPPER : EXACT, ply);
  return best;
}
/* in: the position as for analyse; in[1100] = how many moves to look at first, in[1101..] those moves (from | to<<6 | promo<<12).
 * out: depth, nodes, count, then for every move: move, value, exact. */
EXPORT(think5) int *think5(double timeMs, int gate, int useTuned) {
  init(); initEval(); tuned = useTuned;
  double t0 = now();
  setup();
  nrep = in[68] > 1000 ? 1000 : in[68];
  for (int i = 0; i < nrep; i++) reps[i] = (u32)in[69 + i];
  nodes = 0; maxNodes = 1e15; stop_ = 0; noStop = 0; deadline = t0 + timeMs; age_ = (age_ + 1) & 63;
  __builtin_memset(kill5, 0, sizeof kill5); __builtin_memset(killb5, 0, sizeof killb5); for (int c = 0; c < 2; c++) for (int i = 0; i < 4096; i++) hist5[c][i] /= 4; __builtin_memset(line_, 0, sizeof line_);
  static int roots[256], val[256], ex[256], cv[256], cx[256], sc[256];
  int nr = legalMoves(roots, 1);
  for (int i = 0; i < nr; i++) { sc[i] = worth5(roots[i], 0, 0); for (int j = 0; j < in[1100]; j++) if ((roots[i] & 32767) == in[1101 + j]) sc[i] += 2000000; val[i] = -INF; ex[i] = 0; }
  for (int i = 0; i < nr; i++) next5(roots, sc, i, nr);
  int depthDone = 0;
  for (int d = 1; d <= 60 && !stop_ && nr; d++) {
    int top = -INF, done = 0;
    noStop = d == 1;
    for (int i = 0; i < nr; i++) {
      line_[0] = roots[i]; make(roots[i]);
      int floor_ = top == -INF ? -INF : top - gate;
      int v = half_ >= 100 || isRep() ? 0 : -look5(d - 1, -INF, -floor_, 1);
      unmake();
      if (stop_) break;
      cv[i] = v; cx[i] = v > floor_; if (v > top) top = v; done = i + 1;
    }
    if (stop_ && !done) break;
    /* time ran out half way: keep what was finished (the old best is searched first, so a better move found now is really better) */
    for (int i = 0; i < nr; i++) if (i < done || !stop_) { val[i] = cv[i]; ex[i] = cx[i]; } else { ex[i] = 0; if (val[i] > top - gate) val[i] = top - gate; }
    for (int i = 1; i < nr; i++) {                                 /* best first for the next round */
      int m = roots[i], v = val[i], x = ex[i], j = i - 1;
      while (j >= 0 && val[j] < v) { roots[j + 1] = roots[j]; val[j + 1] = val[j]; ex[j + 1] = ex[j]; j--; }
      roots[j + 1] = m; val[j + 1] = v; ex[j + 1] = x;
    }
    if (stop_) break;
    depthDone = d;
    if (top > MATE - 100 || now() - t0 > timeMs * 0.6) break;
  }
  out[0] = depthDone; out[1] = (int)nodes; out[2] = nr;
  for (int i = 0; i < nr; i++) { out[3 + 3 * i] = roots[i]; out[4 + 3 * i] = val[i]; out[5 + 3 * i] = ex[i]; }
  return out;
}
