/* Adam 2.0: the calculation, in C for WebAssembly. It holds the board, the judgement of a quiet position (weights in
 * eval-weights.h, fitted by ../tools/tune_eval.c), the full-width search (analyse) and the lines of the course's own
 * method (courseLine). ../adam-search.js calls it, and keeps an older JavaScript search as the fallback. Build: ./build.sh
 */
typedef unsigned int u32;
__attribute__((import_module("env"), import_name("now"))) extern double now(void);
#define EXPORT(n) __attribute__((export_name(#n)))
enum { P = 1, N = 2, B = 3, R = 4, Q = 5, K = 6, BLACK = 8 };
#define MATE 100000
#define INF 1000000000
static const int VALS[7] = {0, 100, 300, 300, 500, 900, 0};
static const int SEEV[7] = {0, 100, 300, 300, 500, 900, 20000};

static int KN[64][8], KNn[64], KG[64][8], KGn[64], RAY[8][64][7], RAYn[8][64];
static u32 ZP1[1024], ZP2[1024], ZC1[16], ZC2[16], ZE1[8], ZE2[8], ZS1, ZS2;
typedef unsigned long long u64;
static u64 occ[2], pawnBB[2], knightBB[2], kingBB[2], rqBB[2], bqBB[2];      /* kept in step with bd[] */
static u64 KNm[64], KGm[64], RAYm[8][64], PAWNm[2][64];                       /* PAWNm[c][s]: squares a c pawn attacks s from */
#define BIT(s) (1ULL << (s))
#define LSB(x) __builtin_ctzll(x)
static int PSTmg[7][64], PSTeg[7][64], CASTLE_MASK[64];

static int iabs(int x) { return x < 0 ? -x : x; }
static int imax(int a, int b) { return a > b ? a : b; }
static int imin(int a, int b) { return a < b ? a : b; }
static int colourOf(int p) { return p & BLACK ? 1 : 0; }
static int DIST(int a, int b) { return imax(iabs((a & 7) - (b & 7)), iabs((a >> 3) - (b >> 3))); }
static int CDIST(int i) { return imax(3 - imin(i & 7, 7 - (i & 7)), 3 - imin(i >> 3, 7 - (i >> 3))); }

static u32 seed = 0x9e3779b9u;
static u32 rnd(void) { seed ^= seed << 13; seed ^= seed >> 17; seed ^= seed << 5; return seed; }

static void init(void) {
  static int done = 0;
  if (done) return;
  done = 1;
  static const int DIRS[8][2] = {{1,0},{-1,0},{0,1},{0,-1},{1,1},{1,-1},{-1,1},{-1,-1}};
  static const int JMP[8][2] = {{1,2},{2,1},{-1,2},{-2,1},{1,-2},{2,-1},{-1,-2},{-2,-1}};
  for (int s = 0; s < 64; s++) {
    int f = s & 7, r = s >> 3;
    for (int i = 0; i < 8; i++) { int ff = f + JMP[i][0], rr = r + JMP[i][1]; if (ff >= 0 && ff < 8 && rr >= 0 && rr < 8) KN[s][KNn[s]++] = rr * 8 + ff; }
    for (int i = 0; i < 8; i++) { int ff = f + DIRS[i][0], rr = r + DIRS[i][1]; if (ff >= 0 && ff < 8 && rr >= 0 && rr < 8) KG[s][KGn[s]++] = rr * 8 + ff; }
    for (int d = 0; d < 8; d++) { int ff = f + DIRS[d][0], rr = r + DIRS[d][1]; while (ff >= 0 && ff < 8 && rr >= 0 && rr < 8) { RAY[d][s][RAYn[d][s]++] = rr * 8 + ff; ff += DIRS[d][0]; rr += DIRS[d][1]; } }
  }
  for (int s = 0; s < 64; s++) {
    for (int i = 0; i < KNn[s]; i++) KNm[s] |= BIT(KN[s][i]);
    for (int i = 0; i < KGn[s]; i++) KGm[s] |= BIT(KG[s][i]);
    for (int d = 0; d < 8; d++) for (int i = 0; i < RAYn[d][s]; i++) RAYm[d][s] |= BIT(RAY[d][s][i]);
    int f = s & 7;
    if (s >= 8) { if (f > 0) PAWNm[0][s] |= BIT(s - 9); if (f < 7) PAWNm[0][s] |= BIT(s - 7); }
    if (s < 56) { if (f > 0) PAWNm[1][s] |= BIT(s + 7); if (f < 7) PAWNm[1][s] |= BIT(s + 9); }
  }
  for (int i = 0; i < 1024; i++) { ZP1[i] = rnd(); ZP2[i] = rnd(); }
  for (int i = 0; i < 16; i++) { ZC1[i] = rnd(); ZC2[i] = rnd(); }
  for (int i = 0; i < 8; i++) { ZE1[i] = rnd(); ZE2[i] = rnd(); }
  ZS1 = rnd(); ZS2 = rnd();
  static const int K0[8] = {10, 22, 14, -6, -10, -4, 24, 14}, K1[8] = {-6, -6, -14, -24, -24, -14, -6, -6};
  for (int s = 0; s < 64; s++) {
    int f = s & 7, r = s >> 3, cd = CDIST(s), centre = 3 - cd;
    double cf = f == 3 || f == 4 ? 1 : f == 2 || f == 5 ? 0.5 : 0;
    double pm = (r - 1) * 4 + cf * (r >= 3 && r <= 4 ? 22 : r == 2 ? 8 : r >= 5 ? 14 : 0) - (f >= 5 && r >= 2 && r <= 3 ? 4 : 0);
    PSTmg[P][s] = r == 0 || r == 7 ? 0 : (int)__builtin_floor(pm + 0.5);
    PSTeg[P][s] = r == 0 || r == 7 ? 0 : (r - 1) * 9;
    PSTmg[N][s] = centre * 10 - (f == 0 || f == 7 ? 18 : 0) - (r == 0 ? 12 : 0) + (r >= 4 && r <= 5 ? 6 : 0);
    PSTeg[N][s] = centre * 8 - (f == 0 || f == 7 ? 12 : 0);
    PSTmg[B][s] = centre * 5 + (f == r || f + r == 7 ? 6 : 0) - (r == 0 ? 10 : 0);
    PSTeg[B][s] = centre * 5;
    PSTmg[R][s] = (r == 6 ? 18 : 0) + (f == 3 || f == 4 ? 4 : 0) - (f == 0 || f == 7 ? 2 : 0);
    PSTeg[R][s] = (r == 6 ? 12 : 0);
    PSTmg[Q][s] = centre * 2;
    PSTeg[Q][s] = centre * 6;
    PSTmg[K][s] = r == 0 ? K0[f] : r == 1 ? K1[f] : -40 - r * 4;
    PSTeg[K][s] = (3 - cd) * 14 - (cd == 3 ? 10 : 0);
  }
  for (int i = 0; i < 64; i++) CASTLE_MASK[i] = 15;
  CASTLE_MASK[4] = 15 & ~3; CASTLE_MASK[0] = 15 & ~2; CASTLE_MASK[7] = 15 & ~1;
  CASTLE_MASK[60] = 15 & ~12; CASTLE_MASK[56] = 15 & ~8; CASTLE_MASK[63] = 15 & ~4;
}

/* ---------- the position (one, global) ---------- */
typedef struct { int m, cap, capSq, castle, ep, half; u32 h1, h2; } Undo;
static int bd[64], stm, castle, ep, half_, ksq[2], sp;
static u32 h1_, h2_;
static Undo st[2048];

/* ---------- the learned judgement ----------
 * A small network (lab name: 768 -> NETH x 2 -> 8), taught by Adam's own games with Stockfish as the judge of every
 * position. Its numbers come from ../adam-net.js (loadNet); without them evalWhite() below judges alone. The first layer is
 * kept up to date move by move: dirty[i] says which pieces changed with move i, acc[i] is filled only when it is asked for. */
#ifndef NETH
#define NETH 256
#endif
static short netFW[768][NETH] __attribute__((aligned(64))), netFB[NETH] __attribute__((aligned(64))), netOW[8][2 * NETH] __attribute__((aligned(64)));
static int netOB[8], useNet;
typedef struct { signed char n, cross; unsigned char p[4], s[4]; signed char add[4]; } Dirty;
static Dirty dirty[2050];
static short acc[2050][2][NETH] __attribute__((aligned(64)));
static unsigned char accOk[2050][2];
#define DIRTY(pc, sq, a) { int k_ = D->n++; D->p[k_] = (pc); D->s[k_] = (sq); D->add[k_] = (a); }

static void flip(int p, int s) {                                              /* put or take piece p on square s */
  int c = colourOf(p), t = p & 7; u64 b = BIT(s);
  occ[c] ^= b;
  if (t == P) pawnBB[c] ^= b;
  else if (t == N) knightBB[c] ^= b;
  else if (t == K) kingBB[c] ^= b;
  else { if (t == R || t == Q) rqBB[c] ^= b; if (t == B || t == Q) bqBB[c] ^= b; }
}
/* the squares a slider on s sees in direction d, up to and including the first piece */
static inline u64 ray(int d, int s, u64 all) {
  u64 m = RAYm[d][s], x = m & all;
  if (x) { int up = d == 0 || d == 2 || d == 4 || d == 6; int first = up ? LSB(x) : 63 - __builtin_clzll(x); m ^= RAYm[d][first]; }
  return m;
}
static void rehash(void) {
  u32 a = 0, b = 0;
  for (int s = 0; s < 64; s++) if (bd[s]) { a ^= ZP1[bd[s] * 64 + s]; b ^= ZP2[bd[s] * 64 + s]; }
  a ^= ZC1[castle]; b ^= ZC2[castle];
  if (ep >= 0) { a ^= ZE1[ep & 7]; b ^= ZE2[ep & 7]; }
  if (stm) { a ^= ZS1; b ^= ZS2; }
  h1_ = a; h2_ = b;
}
static int attacked(int s, int by) {
  if ((PAWNm[by][s] & pawnBB[by]) | (KNm[s] & knightBB[by]) | (KGm[s] & kingBB[by])) return 1;
  u64 all = occ[0] | occ[1];
  if (rqBB[by]) for (int d = 0; d < 4; d++) if (ray(d, s, all) & rqBB[by]) return 1;
  if (bqBB[by]) for (int d = 4; d < 8; d++) if (ray(d, s, all) & bqBB[by]) return 1;
  return 0;
}
static int inCheck(int c) { return ksq[c] >= 0 && attacked(ksq[c], c ^ 1); }

#define mvFrom(m) ((m) & 63)
#define mvTo(m) (((m) >> 6) & 63)
#define mvPromo(m) (((m) >> 12) & 7)
#define mvFlag(m) (((m) >> 15) & 3)
#define MK(f, t, pr, fl) ((f) | ((t) << 6) | ((pr) << 12) | ((fl) << 15))

static int gen(int *out, int capsOnly, int allPromos) {
  int n = 0, c = stm, them = c ^ 1;
  int fwd = c ? -8 : 8, startR = c ? 6 : 1, lastR = c ? 0 : 7;
  for (u64 mine = occ[c]; mine; mine &= mine - 1) {
    int s = LSB(mine), t = bd[s] & 7;
    if (t == P) {
      int one = s + fwd, f = s & 7;
      int promo = (one >> 3) == lastR;
      if (!bd[one] && (!capsOnly || promo)) {
        if (promo) { out[n++] = MK(s, one, Q, 0); out[n++] = MK(s, one, N, 0); if (allPromos) { out[n++] = MK(s, one, R, 0); out[n++] = MK(s, one, B, 0); } }
        else { out[n++] = MK(s, one, 0, 0); if ((s >> 3) == startR && !bd[one + fwd]) out[n++] = MK(s, one + fwd, 0, 1); }
      }
      for (int df = -1; df <= 1; df += 2) {
        if ((df < 0 && f == 0) || (df > 0 && f == 7)) continue;
        int to = one + df, q = bd[to];
        if (q && colourOf(q) == them) {
          if (promo) { out[n++] = MK(s, to, Q, 0); out[n++] = MK(s, to, N, 0); if (allPromos) { out[n++] = MK(s, to, R, 0); out[n++] = MK(s, to, B, 0); } }
          else out[n++] = MK(s, to, 0, 0);
        } else if (to == ep) out[n++] = MK(s, to, 0, 2);
      }
      continue;
    }
    if (t == N || t == K) {
      int cnt = t == N ? KNn[s] : KGn[s]; const int *tos = t == N ? KN[s] : KG[s];
      for (int i = 0; i < cnt; i++) { int to = tos[i], q = bd[to]; if (q ? colourOf(q) == them : !capsOnly) out[n++] = MK(s, to, 0, 0); }
      if (t == K && !capsOnly) {
        if (c == 0 && s == 4) {
          if ((castle & 1) && !bd[5] && !bd[6] && bd[7] == R && !attacked(4, 1) && !attacked(5, 1) && !attacked(6, 1)) out[n++] = MK(4, 6, 0, 3);
          if ((castle & 2) && !bd[3] && !bd[2] && !bd[1] && bd[0] == R && !attacked(4, 1) && !attacked(3, 1) && !attacked(2, 1)) out[n++] = MK(4, 2, 0, 3);
        } else if (c == 1 && s == 60) {
          if ((castle & 4) && !bd[61] && !bd[62] && bd[63] == (R | BLACK) && !attacked(60, 0) && !attacked(61, 0) && !attacked(62, 0)) out[n++] = MK(60, 62, 0, 3);
          if ((castle & 8) && !bd[59] && !bd[58] && !bd[57] && bd[56] == (R | BLACK) && !attacked(60, 0) && !attacked(59, 0) && !attacked(58, 0)) out[n++] = MK(60, 58, 0, 3);
        }
      }
      continue;
    }
    int d0 = t == B ? 4 : 0, d1 = t == R ? 4 : 8;
    for (int d = d0; d < d1; d++) {
      for (int i = 0; i < RAYn[d][s]; i++) {
        int to = RAY[d][s][i], q = bd[to];
        if (!q) { if (!capsOnly) out[n++] = MK(s, to, 0, 0); continue; }
        if (colourOf(q) == them) out[n++] = MK(s, to, 0, 0);
        break;
      }
    }
  }
  return n;
}

static void make(int m) {
  int f = mvFrom(m), t = mvTo(m), fl = mvFlag(m), pr = mvPromo(m);
  int p = bd[f], c = stm;
  int cap = bd[t], capSq = t;
  if (fl == 2) { capSq = t + (c ? 8 : -8); cap = bd[capSq]; }
  st[sp++] = (Undo){m, cap, capSq, castle, ep, half_, h1_, h2_};
  Dirty *D = &dirty[sp]; D->n = 0; D->cross = (p & 7) == K && ((f ^ t) & 4) ? 1 + c : 0; accOk[sp][0] = accOk[sp][1] = 0;
  u32 a = h1_, b = h2_;
  a ^= ZC1[castle]; b ^= ZC2[castle];
  if (ep >= 0) { a ^= ZE1[ep & 7]; b ^= ZE2[ep & 7]; }
  if (cap) { flip(cap, capSq); bd[capSq] = 0; a ^= ZP1[cap * 64 + capSq]; b ^= ZP2[cap * 64 + capSq]; }
  bd[f] = 0; a ^= ZP1[p * 64 + f]; b ^= ZP2[p * 64 + f];
  int np = pr ? (pr | (c ? BLACK : 0)) : p;
  flip(p, f); flip(np, t);
  DIRTY(p, f, 0) DIRTY(np, t, 1) if (cap) DIRTY(cap, capSq, 0)
  bd[t] = np; a ^= ZP1[np * 64 + t]; b ^= ZP2[np * 64 + t];
  if (fl == 3) {
    int rf = t > f ? f + 3 : f - 4, rt = t > f ? f + 1 : f - 1, rp = bd[rf];
    flip(rp, rf); flip(rp, rt); DIRTY(rp, rf, 0) DIRTY(rp, rt, 1)
    bd[rf] = 0; bd[rt] = rp; a ^= ZP1[rp * 64 + rf] ^ ZP1[rp * 64 + rt]; b ^= ZP2[rp * 64 + rf] ^ ZP2[rp * 64 + rt];
  }
  if ((p & 7) == K) ksq[c] = t;
  castle &= CASTLE_MASK[f] & CASTLE_MASK[t];
  ep = fl == 1 ? (f + t) >> 1 : -1;
  half_ = (p & 7) == P || cap ? 0 : half_ + 1;
  a ^= ZC1[castle]; b ^= ZC2[castle];
  if (ep >= 0) { a ^= ZE1[ep & 7]; b ^= ZE2[ep & 7]; }
  a ^= ZS1; b ^= ZS2;
  h1_ = a; h2_ = b;
  stm ^= 1;
}
static void unmake(void) {
  Undo u = st[--sp]; int m = u.m, f = mvFrom(m), t = mvTo(m), fl = mvFlag(m), pr = mvPromo(m);
  stm ^= 1;
  int c = stm, p = bd[t];
  flip(p, t);
  if (pr) p = P | (c ? BLACK : 0);
  flip(p, f);
  bd[f] = p; bd[t] = 0;
  if (u.cap) { bd[u.capSq] = u.cap; flip(u.cap, u.capSq); }
  if (fl == 3) { int rf = t > f ? f + 3 : f - 4, rt = t > f ? f + 1 : f - 1; flip(bd[rt], rt); flip(bd[rt], rf); bd[rf] = bd[rt]; bd[rt] = 0; }
  if ((p & 7) == K) ksq[c] = f;
  castle = u.castle; ep = u.ep; half_ = u.half; h1_ = u.h1; h2_ = u.h2;
}
static void makeNull(void) {
  st[sp++] = (Undo){0, 0, 0, castle, ep, half_, h1_, h2_};
  dirty[sp].n = dirty[sp].cross = 0; accOk[sp][0] = accOk[sp][1] = 0;
  u32 a = h1_, b = h2_;
  if (ep >= 0) { a ^= ZE1[ep & 7]; b ^= ZE2[ep & 7]; }
  a ^= ZS1; b ^= ZS2; h1_ = a; h2_ = b;
  ep = -1; stm ^= 1; half_++;
}
static void unmakeNull(void) { Undo u = st[--sp]; stm ^= 1; ep = u.ep; half_ = u.half; h1_ = u.h1; h2_ = u.h2; castle = u.castle; }
static int legalMoves(int *out, int all) {
  int ms[256], c = stm, n = 0, k = gen(ms, 0, all);
  for (int i = 0; i < k; i++) { make(ms[i]); if (!inCheck(c)) out[n++] = ms[i]; unmake(); }
  return n;
}
static int material(int c) {
  int n = 0;
  for (int s = 0; s < 64; s++) { int p = bd[s]; if (p) n += (colourOf(p) == c ? 1 : -1) * VALS[p & 7]; }
  return n;
}

/* ---------- the judgement ----------
 * Every term has a middlegame and an ending weight (eval-weights.h, fitted by tools/tune_eval.c on the results of
 * Lichess games). T(c, i, n) counts term i n times for colour c. */
enum {
  W_MAT = 0,                 /* P N B R Q */
  W_PST = 5,                 /* 6 pieces x 32 squares (the board folded on the d/e line) */
  W_MOBN = 197, W_MOBB = 206, W_MOBR = 220, W_MOBQ = 235,
  W_BPAIR = 263, W_ROPEN, W_RSEMI, W_OUTN, W_OUTB, W_DOUBLED, W_ISO, W_BACKW, W_IMBAL, W_UNSTOP, W_RBEHIND, W_KOPEN,
  W_THRPM, W_THRPR, W_THRPQ, W_THRMR, W_THRMQ, W_THRRQ, W_HANG, W_TEMPO,
  W_PHAL = 283, W_PROT = 291, W_PASS = 299, W_PBLOCK = 307, W_PCONN = 315, W_KDOWN = 323, W_KDTHEM = 331,
  W_SHELT = 339,             /* 4 file classes x 8 (rank of my nearest pawn, 0 = none) */
  W_STORM = 371,             /* rank of his nearest pawn, from my side, 0 = none */
  W_KATT = 379,              /* 2 (his queen off / on) x 32 units of attack on my king zone */
  W_SCHK = 443,              /* safe checks N B R Q */
  W_N = 447
};
#include "eval-weights.h"
#ifdef TRACE
static int trace_[W_N], tracePhase;   /* white count minus black count */
#define TR(c, i, n) (trace_[i] += (c) ? -(n) : (n))
#else
#define TR(c, i, n) ((void)0)
#endif
#define T(c, i, n) (mg[c] += WMG[i] * (n), eg[c] += WEG[i] * (n), TR(c, i, n))
#define FA 0x0101010101010101ULL
#define FH 0x8080808080808080ULL
#define POP(x) __builtin_popcountll(x)
static u64 fileM[8], adjM[8], aheadM[2][64], spanM[2][64], zoneM[2][64];       /* aheadM: same file in front; spanM: the three files in front */
static int lmr_[64][64];
static double ln_(double x) { double k = 0; while (x > 1.5) { x /= 2.718281828459045; k++; } double y = (x - 1) / (x + 1), z = y * y; return k + 2 * y * (1 + z / 3 + z * z / 5 + z * z * z / 7); }
static void initEval(void) {
  static int done = 0; if (done) return; done = 1;
  for (int f = 0; f < 8; f++) fileM[f] = FA << f;
  for (int f = 0; f < 8; f++) adjM[f] = (f ? fileM[f - 1] : 0) | (f < 7 ? fileM[f + 1] : 0);
  for (int s = 0; s < 64; s++) for (int c = 0; c < 2; c++) {
    u64 a = 0; for (int r = (s >> 3) + (c ? -1 : 1); r >= 0 && r < 8; r += c ? -1 : 1) a |= 0xffULL << (8 * r);
    aheadM[c][s] = a & fileM[s & 7]; spanM[c][s] = a & (fileM[s & 7] | adjM[s & 7]);
    u64 z = KGm[s] | BIT(s); zoneM[c][s] = z | (c ? z >> 8 : z << 8);
  }
  for (int d = 1; d < 64; d++) for (int m = 1; m < 64; m++) lmr_[d][m] = (int)(0.4 + ln_(d) * ln_(m) / 2.1);
}
static inline int fold(int c, int s) { int f = s & 7, r = c ? 7 - (s >> 3) : s >> 3; return r * 4 + (f > 3 ? 7 - f : f); }
static u64 bishopAtt(int s, u64 all) { return ray(4, s, all) | ray(5, s, all) | ray(6, s, all) | ray(7, s, all); }
static u64 rookAtt(int s, u64 all) { return ray(0, s, all) | ray(1, s, all) | ray(2, s, all) | ray(3, s, all); }
static u64 pawnAtt(int c, u64 p) { return c ? ((p & ~FA) >> 9) | ((p & ~FH) >> 7) : ((p & ~FA) << 7) | ((p & ~FH) << 9); }

/* the judgement for white, in centipawns, before the move bonus */
static int evalWhite(void) {
  int mg[2] = {0, 0}, eg[2] = {0, 0}, phase = 0;
  u64 all = occ[0] | occ[1], pa[2], att[2], attM[2], attR[2], safe[2], passed[2] = {0, 0};
  int units[2] = {0, 0}, np[2] = {0, 0}, cnt[2][7];
  u64 kn[2] = {0, 0}, bi[2] = {0, 0}, ro[2] = {0, 0}, qu[2] = {0, 0};
  for (int c = 0; c < 2; c++) {
    pa[c] = pawnAtt(c, pawnBB[c]); att[c] = pa[c] | KGm[ksq[c]]; attM[c] = attR[c] = 0;
    u64 q = rqBB[c] & bqBB[c];
    cnt[c][P] = POP(pawnBB[c]); cnt[c][N] = POP(knightBB[c]); cnt[c][B] = POP(bqBB[c] & ~q); cnt[c][R] = POP(rqBB[c] & ~q); cnt[c][Q] = POP(q); cnt[c][K] = 1;
    np[c] = 300 * (cnt[c][N] + cnt[c][B]) + 500 * cnt[c][R] + 900 * cnt[c][Q];
    phase += cnt[c][N] + cnt[c][B] + 2 * cnt[c][R] + 4 * cnt[c][Q];
  }
  if (phase > 24) phase = 24;
  for (int c = 0; c < 2; c++) {
    int them = c ^ 1, up = c ? -8 : 8;
    safe[c] = ~occ[c] & ~pa[them];
    u64 zone = zoneM[them][ksq[them]];
    for (u64 it = occ[c]; it; it &= it - 1) {
      int s = LSB(it), t = bd[s] & 7, f = s & 7, rr = c ? 7 - (s >> 3) : s >> 3;
      if (t < K) T(c, W_MAT + t - 1, 1);
      T(c, W_PST + (t - 1) * 32 + fold(c, s), 1);
      u64 a;
      if (t == P) {
        int phal = !!(pawnBB[c] & adjM[f] & (0xffULL << (s & 56))), prot = !!(pa[c] & BIT(s));
        if (phal) T(c, W_PHAL + rr, 1);
        if (prot) T(c, W_PROT + rr, 1);
        if (pawnBB[c] & aheadM[c][s]) T(c, W_DOUBLED, 1);
        if (!(pawnBB[c] & adjM[f])) T(c, W_ISO, 1);
        else if (!phal && !prot && !(pawnBB[c] & spanM[them][s] & adjM[f]) && (pa[them] & BIT(s + up))) T(c, W_BACKW, 1);
        if (!(pawnBB[them] & spanM[c][s]) && !(pawnBB[c] & aheadM[c][s])) {
          passed[c] |= BIT(s);
          T(c, W_PASS + rr, 1);
          if (phal || prot) T(c, W_PCONN + rr, 1);
          if (occ[them] & BIT(s + up)) T(c, W_PBLOCK + rr, 1);
          if (rr >= 3) { T(c, W_KDOWN + DIST(ksq[c], s + up), 1); T(c, W_KDTHEM + DIST(ksq[them], s + up), 1); }
          if (np[them] == 0) {                                                 /* U208 the rule of the square */
            int promo = c ? f : 56 + f, toGo = 7 - rr - (rr == 1), kd = DIST(ksq[them], promo) - (stm == them);
            if (kd > toGo && !(aheadM[c][s] & all)) T(c, W_UNSTOP, 1);
          }
          if ((rqBB[c] & ~bqBB[c]) & aheadM[them][s]) T(c, W_RBEHIND, 1);
        }
        continue;
      }
      if (t == K) continue;
      if (t == N) {
        a = KNm[s]; kn[c] |= a; attM[c] |= a; T(c, W_MOBN + POP(a & safe[c]), 1);
        if (rr >= 3 && rr <= 5 && (pa[c] & BIT(s)) && !(pawnBB[them] & spanM[c][s] & adjM[f])) T(c, W_OUTN, 1);
      } else if (t == B) {
        a = bishopAtt(s, all ^ (bqBB[c] & ~BIT(s))); bi[c] |= a; attM[c] |= a; T(c, W_MOBB + POP(a & safe[c]), 1);
        if (rr >= 3 && rr <= 5 && (pa[c] & BIT(s)) && !(pawnBB[them] & spanM[c][s] & adjM[f])) T(c, W_OUTB, 1);
      } else if (t == R) {
        a = rookAtt(s, all ^ (rqBB[c] & ~BIT(s))); ro[c] |= a; attR[c] |= a; T(c, W_MOBR + POP(a & safe[c]), 1);
        if (!(pawnBB[c] & fileM[f])) T(c, pawnBB[them] & fileM[f] ? W_RSEMI : W_ROPEN, 1);
      } else {
        a = bishopAtt(s, all) | rookAtt(s, all); qu[c] |= a; T(c, W_MOBQ + POP(a & safe[c]), 1);
      }
      att[c] |= a;
      if (a & zone) units[c] += (t == Q ? 3 : 2) + POP(a & zone);
    }
    if (cnt[c][B] >= 2) T(c, W_BPAIR, 1);                                      /* U144 */
    if (cnt[c][N] + cnt[c][B] - cnt[them][N] - cnt[them][B] >= 2 && cnt[them][R] > cnt[c][R]) T(c, W_IMBAL, 1);   /* M188 */
  }
  for (int c = 0; c < 2; c++) {
    int them = c ^ 1, k = ksq[c], kf = k & 7, kr = k >> 3;
    /* threats: what I attack that is worth more, and what nobody defends */
    u64 qT = rqBB[them] & bqBB[them], rT = rqBB[them] & ~qT, mT = knightBB[them] | (bqBB[them] & ~qT);
    if (pa[c] & (occ[them] & ~pawnBB[them])) {
      T(c, W_THRPM, POP(pa[c] & mT)); T(c, W_THRPR, POP(pa[c] & rT)); T(c, W_THRPQ, POP(pa[c] & qT));
    }
    T(c, W_THRMR, POP(attM[c] & rT)); T(c, W_THRMQ, POP(attM[c] & qT)); T(c, W_THRRQ, POP(attR[c] & qT));
    T(c, W_HANG, POP(att[c] & occ[them] & ~kingBB[them] & ~att[them]));
    /* king safety (U098, U181): the pawns in front of my king, his pawns coming, his pieces around it */
    u64 fr = c ? (kr < 7 ? (BIT(k + 8 - kf) - 1) : ~0ULL) : (~0ULL << (k - kf));     /* my king's rank and the ranks in front */
    for (int f = imax(0, kf - 1); f <= imin(7, kf + 1); f++) {
      u64 mine = pawnBB[c] & fileM[f] & fr, his = pawnBB[them] & fileM[f] & fr;
      int rm = !mine ? 0 : c ? 7 - ((63 - __builtin_clzll(mine)) >> 3) : LSB(mine) >> 3;
      int rh = !his ? 0 : c ? 7 - ((63 - __builtin_clzll(his)) >> 3) : LSB(his) >> 3;
      T(c, W_SHELT + imin(f, 7 - f) * 8 + rm, 1); T(c, W_STORM + rh, 1);
      if (!((pawnBB[0] | pawnBB[1]) & fileM[f])) T(c, W_KOPEN, 1);
    }
    T(c, W_KATT + (cnt[them][Q] ? 32 : 0) + imin(units[them], 31), 1);
    u64 ok = ~occ[them] & ~att[c], ba = bishopAtt(k, all), ra = rookAtt(k, all);
    if (KNm[k] & kn[them] & ok) T(c, W_SCHK, 1);
    if (ba & bi[them] & ok) T(c, W_SCHK + 1, 1);
    if (ra & ro[them] & ok) T(c, W_SCHK + 2, 1);
    if ((ba | ra) & qu[them] & ok) T(c, W_SCHK + 3, 1);
  }
  T(stm, W_TEMPO, 1);
#ifdef TRACE
  tracePhase = phase;
#endif
  for (int c = 0; c < 2; c++) {                                                /* U013-U017 mating a bare king */
    int them = c ^ 1;
    if (cnt[them][P] == 0 && np[them] == 0 && np[c] >= 500) {
      eg[c] += CDIST(ksq[them]) * 30 + (7 - DIST(ksq[0], ksq[1])) * 12;
      if (cnt[c][B] == 1 && cnt[c][N] == 1 && np[c] == 600 && !cnt[c][P]) {    /* U017 the corner of the bishop's colour */
        int bs = LSB(bqBB[c]), light = ((bs & 7) + (bs >> 3)) % 2 == 1, c0 = light ? 7 : 0, c1 = light ? 56 : 63, k = ksq[them];
        int m0 = iabs((k & 7) - (c0 & 7)) + iabs((k >> 3) - (c0 >> 3)), m1 = iabs((k & 7) - (c1 & 7)) + iabs((k >> 3) - (c1 >> 3));
        eg[c] += (14 - imin(m0, m1)) * 25;
      }
    }
  }
  int v = ((mg[0] - mg[1]) * phase + (eg[0] - eg[1]) * (24 - phase)) / 24;
  /* known draws (U220/U226) */
  int st_ = v > 0 ? 0 : 1, wk = st_ ^ 1;
  if (!cnt[0][P] && !cnt[1][P] && np[0] <= 300 && np[1] <= 300) v = 0;
  else if (!cnt[st_][P] && np[st_] <= 300) v /= 20;
  else if (!cnt[st_][P] && cnt[st_][N] == 2 && np[st_] == 600) v /= 20;
  else if (!cnt[st_][P] && np[st_] - np[wk] <= 300) v /= 4;
  else if (cnt[0][B] == 1 && cnt[1][B] == 1) {
    int b0 = LSB(bqBB[0] & ~rqBB[0]), b1 = LSB(bqBB[1] & ~rqBB[1]);
    if ((((b0 & 7) + (b0 >> 3)) ^ ((b1 & 7) + (b1 >> 3))) & 1) v = np[0] == 300 && np[1] == 300 ? v / 2 : v * 7 / 8;
  }
  return v;
}
static inline int feat(int c, int x, int p, int s) { return ((colourOf(p) ^ c) * 6 + (p & 7) - 1) * 64 + (s ^ x); }
static void refresh(int c) {                                                   /* my first layer for the position at sp */
  int x = (c ? 56 : 0) ^ ((ksq[c] & 7) > 3 ? 7 : 0), i = sp;
  short *restrict a = acc[sp][c];
  while (i > 0 && !accOk[i][c] && dirty[i].cross != 1 + c && sp - i < 8) i--;
  if (accOk[i][c]) {
    const short *restrict b = acc[i][c];
    for (int j = 0; j < NETH; j++) a[j] = b[j];
    for (i++; i <= sp; i++) for (int k = 0; k < dirty[i].n; k++) {
      const short *restrict w = netFW[feat(c, x, dirty[i].p[k], dirty[i].s[k])];
      if (dirty[i].add[k]) for (int j = 0; j < NETH; j++) a[j] += w[j]; else for (int j = 0; j < NETH; j++) a[j] -= w[j];
    }
  } else {
    for (int j = 0; j < NETH; j++) a[j] = netFB[j];
    for (u64 o = occ[0] | occ[1]; o; o &= o - 1) { int s = LSB(o); const short *restrict w = netFW[feat(c, x, bd[s], s)]; for (int j = 0; j < NETH; j++) a[j] += w[j]; }
  }
  accOk[sp][c] = 1;
}
#ifdef __wasm_simd128__
#include <wasm_simd128.h>
static int half(const short *a, const short *w) {
  v128_t z = wasm_i16x8_const_splat(0), q = wasm_i16x8_const_splat(255), t = wasm_i32x4_const_splat(0);
  for (int j = 0; j < NETH; j += 8) { v128_t v = wasm_i16x8_min(wasm_i16x8_max(wasm_v128_load(a + j), z), q); t = wasm_i32x4_add(t, wasm_i32x4_dot_i16x8(wasm_i16x8_mul(v, wasm_v128_load(w + j)), v)); }
  return wasm_i32x4_extract_lane(t, 0) + wasm_i32x4_extract_lane(t, 1) + wasm_i32x4_extract_lane(t, 2) + wasm_i32x4_extract_lane(t, 3);
}
#else
static int half(const short *a, const short *w) {
  int t = 0;
  for (int j = 0; j < NETH; j++) { short v = a[j] < 0 ? 0 : a[j] > 255 ? 255 : a[j], u = (short)(v * w[j]); t += (int)u * v; }
  return t;
}
#endif
static int evalNet(void) {                                                     /* for the side to move, in centipawns */
  for (int c = 0; c < 2; c++) if (!accOk[sp][c]) refresh(c);
  int b = (POP(occ[0] | occ[1]) - 1) / 4;
  long long t = half(acc[sp][stm], netOW[b]) + (long long)half(acc[sp][stm ^ 1], netOW[b] + NETH);
  return (int)((t / 255 + netOB[b]) * 272 / (255 * 64));
}
static int evaluate(void) {
  initEval();
  if (useNet) {
    u64 all = occ[0] | occ[1], pw = pawnBB[0] | pawnBB[1];
    if (POP(all) > 6) return imax(-9000, imin(9000, evalNet()));
    if (occ[0] != kingBB[0] && occ[1] != kingBB[1] && pw) return imax(-9000, imin(9000, evalNet()));
    /* few men, or no pawns left: the exact knowledge of evalWhite (mating a bare king, known draws) */
  }
  int v = evalWhite();
  return stm ? -v : v;
}
/* nearer to the fifty-move draw, an advantage is worth less */
static int fade(int v) { return v * (220 - imin(half_, 100)) / 220; }

/* ---------- the exchange count ---------- */
static int seeMove(int m) {
  int gain[40], d = 0, f = mvFrom(m), t = mvTo(m), side = stm, pt = bd[f] & 7;
  u64 o = (occ[0] | occ[1]) ^ BIT(f);
  gain[0] = mvFlag(m) == 2 ? 100 : SEEV[bd[t] & 7];
  if (mvFlag(m) == 2) o ^= BIT(t + (side ? 8 : -8));
  u64 bq = bqBB[0] | bqBB[1], rq = rqBB[0] | rqBB[1];
  u64 at = (PAWNm[0][t] & pawnBB[0]) | (PAWNm[1][t] & pawnBB[1]) | (KNm[t] & (knightBB[0] | knightBB[1])) | (KGm[t] & (kingBB[0] | kingBB[1])) | (bishopAtt(t, o) & bq) | (rookAtt(t, o) & rq);
  for (;;) {
    d++;
    gain[d] = SEEV[pt] - gain[d - 1];
    side ^= 1;
    at &= o;
    u64 mine = at & occ[side], x;
    if (!mine) break;
    if (pt == K) { gain[d] = -20000; break; }
    if ((x = mine & pawnBB[side])) pt = P;
    else if ((x = mine & knightBB[side])) pt = N;
    else if ((x = mine & bqBB[side] & ~rqBB[side])) pt = B;
    else if ((x = mine & rqBB[side] & ~bqBB[side])) pt = R;
    else if ((x = mine & rqBB[side])) pt = Q;
    else { x = mine; pt = K; }
    o ^= x & -x;
    if (pt == P || pt == B || pt == Q) at |= bishopAtt(t, o) & bq;
    if (pt == R || pt == Q) at |= rookAtt(t, o) & rq;
    if (d > 30) break;
  }
  while (--d > 0) gain[d - 1] = -imax(-gain[d - 1], gain[d]);
  return gain[0];
}

/* ---------- the search ---------- */
#define TT_SIZE (1 << 20)
#define EXACT 1
#define LOWER 2
#define UPPER 3
#define NOEV -32000
typedef struct { u32 key; int move, val; short ev; signed char depth; unsigned char fl; } TT;     /* fl: flag | age << 2 */
static TT tt[TT_SIZE];
static int age_;
static double nodes, maxNodes, deadline;
static int stop_, killers[162][2], hist_[2][4096], pv[162][200], pvn[162], nrep, evs[162], cur_[162], rootDepth, noStop;
static short cont_[16 * 64][16 * 64], capH[16 * 64][8];
static int counter_[16 * 64];
static u32 reps[1100];

static void checkTime(void) { if (((long long)nodes & 1023) == 0 && !noStop && (now() > deadline || nodes > maxNodes)) stop_ = 1; }
static int isRep(void) {
  int lim = imin(sp, half_);
  for (int i = sp - 2; i >= sp - lim && i >= 0; i -= 2) if (st[i].h1 == h1_ && st[i].h2 == h2_) return 1;
  if (half_ >= lim) for (int i = 0; i < nrep; i++) if (reps[i] == h1_) return 1;
  return 0;
}
static TT *probe(int *hit) {
  TT *e = &tt[h1_ & (TT_SIZE - 2)];
  for (int i = 0; i < 2; i++) if (e[i].key == h2_ && e[i].fl) { *hit = 1; return e + i; }
  *hit = 0;
  int s0 = (e[0].fl >> 2) == age_ ? e[0].depth + 100 : e[0].depth, s1 = (e[1].fl >> 2) == age_ ? e[1].depth + 100 : e[1].depth;
  return s0 <= s1 ? e : e + 1;
}
static int fromTT(int v, int ply) { return v >= MATE - 1000 ? v - ply : v <= -MATE + 1000 ? v + ply : v; }
static int toTT(int v, int ply) { return v >= MATE - 1000 ? v + ply : v <= -MATE + 1000 ? v - ply : v; }
static void store(int m, int v, int ev, int depth, int fl, int ply) {
  int hit; TT *e = probe(&hit);
  if (hit && !m) m = e->move;
  if (hit && fl != EXACT && depth + 3 < e->depth && (e->fl >> 2) == age_) return;
  e->key = h2_; e->move = m; e->val = toTT(v, ply); e->ev = (short)ev; e->depth = (signed char)depth; e->fl = (unsigned char)(fl | age_ << 2);
}
static void bump(int *h, int b) { *h += b - *h * iabs(b) / 16384; }
static void bumpS(short *h, int b) { *h = (short)(*h + b - *h * iabs(b) / 16384); }
/* a score for every move: the table's move, winning captures, killers, then quiet moves by their history, losing captures last */
static int quietScore(int m, int ply) {
  int pt = bd[mvFrom(m)] * 64 + mvTo(m), s = hist_[stm][m & 4095];
  if (ply >= 1 && cur_[ply - 1]) s += cont_[cur_[ply - 1]][pt];
  if (ply >= 2 && cur_[ply - 2]) s += cont_[cur_[ply - 2]][pt];
  return s;
}
static void score(const int *ms, int *sc, int n, int ttm, int ply) {
  int cm = ply >= 1 && cur_[ply - 1] ? counter_[cur_[ply - 1]] : 0;
  for (int i = 0; i < n; i++) {
    int m = ms[i], cap = bd[mvTo(m)] & 7, pr = mvPromo(m);
    if (m == ttm) sc[i] = 100000000;
    else if (cap || mvFlag(m) == 2) {
      if (!cap) cap = P;
      int at = bd[mvFrom(m)] & 7, bad = VALS[cap] < VALS[at] && seeMove(m) < 0;
      sc[i] = (bad ? -10000000 : 10000000) + VALS[cap] * 32 - VALS[at] / 4 + capH[bd[mvFrom(m)] * 64 + mvTo(m)][cap] / 8 + (pr == Q ? 30000 : 0);
    } else if (pr) sc[i] = pr == Q ? 9000000 : -9000000;
    else if (m == killers[ply][0]) sc[i] = 8000000;
    else if (m == killers[ply][1]) sc[i] = 7000000;
    else if (m == cm) sc[i] = 6000000;
    else sc[i] = quietScore(m, ply);
  }
}
static int pickNext(int *ms, int *sc, int i, int n) {
  int b = i; for (int j = i + 1; j < n; j++) if (sc[j] > sc[b]) b = j;
  int m = ms[b], s = sc[b]; ms[b] = ms[i]; sc[b] = sc[i]; ms[i] = m; sc[i] = s;
  return m;
}
static void setPv(int ply, int m) {
  if (ply >= 159) return;
  int n = pvn[ply + 1]; if (n > 198) n = 198;
  pv[ply][0] = m; for (int i = 0; i < n; i++) pv[ply][i + 1] = pv[ply + 1][i];
  pvn[ply] = n + 1;
}
static int qs(int alpha, int beta, int ply) {
  nodes++; checkTime(); if (stop_) return 0;
  if (ply < 159) pvn[ply] = 0;
  if (ply >= 155) return evaluate();
  int c = stm, check = inCheck(c), best = -INF, ev = NOEV, isPv = beta - alpha > 1, a0 = alpha, bestM = 0;
  int hit; TT *e = probe(&hit); int ttm = 0;
  if (hit) {
    ttm = e->move;
    int v = fromTT(e->val, ply), fl = e->fl & 3;
    if (!isPv && (fl == EXACT || (fl == LOWER && v >= beta) || (fl == UPPER && v <= alpha))) return v;
  }
  if (!check) {
    ev = hit && e->ev != NOEV ? e->ev : evaluate();
    int stand = fade(ev);
    if (stand >= beta) return stand;
    if (stand > alpha) alpha = stand;
    best = stand;
  }
  int ms[256], sc[256], n = gen(ms, !check, 0), legal = 0;
  if (ttm && !check && !(bd[mvTo(ttm)] || mvPromo(ttm) || mvFlag(ttm) == 2)) ttm = 0;
  score(ms, sc, n, ttm, ply);
  for (int i = 0; i < n; i++) {
    int m = pickNext(ms, sc, i, n);
    if (!check) {
      int cap = bd[mvTo(m)] & 7;
      if (sc[i] < 0) break;                                                    /* a losing capture is not a capture */
      if (mvPromo(m) != Q && best > -MATE + 1000 && fade(ev) + (cap ? VALS[cap] : 100) + 180 <= alpha) continue;
    } else if (legal && sc[i] < 6000000 && best > -MATE + 1000) break;          /* in check: one quiet answer is enough once not mated */
    make(m);
    if (inCheck(c)) { unmake(); continue; }
    legal++;
    cur_[ply] = bd[mvTo(m)] * 64 + mvTo(m);
    int v = -qs(-beta, -alpha, ply + 1);
    unmake();
    if (stop_) return 0;
    if (v > best) { best = v; if (v > alpha) { alpha = v; bestM = m; setPv(ply, m); if (v >= beta) break; } }
  }
  if (check && !legal) return -MATE + ply;
  store(bestM, best, ev, 0, best >= beta ? LOWER : best > a0 && isPv ? EXACT : UPPER, ply);
  return best;
}
static int directCheck(int m) {
  int t = mvTo(m), k = ksq[stm ^ 1];
  switch (bd[mvFrom(m)] & 7) {
    case P: return !!(PAWNm[stm][k] & BIT(t));
    case N: return !!(KNm[k] & BIT(t));
    case B: return !!(bishopAtt(k, occ[0] | occ[1]) & BIT(t));
    case R: return !!(rookAtt(k, occ[0] | occ[1]) & BIT(t));
    case Q: return !!((bishopAtt(k, occ[0] | occ[1]) | rookAtt(k, occ[0] | occ[1])) & BIT(t));
  }
  return 0;
}
static int search(int depth, int alpha, int beta, int ply, int nullOk, int cut, int excl) {
  int c = stm;
  if (ply < 159) pvn[ply] = 0;
  if (half_ >= 100 || isRep()) return 0;
  int ma = imax(alpha, -MATE + ply), mb = imin(beta, MATE - ply - 1);
  if (ma >= mb) return ma;
  int check = inCheck(c);
  if (check && ply < 2 * rootDepth + 10 && !excl) depth++;                       /* a check must be answered: look one move further */
  if (depth <= 0 || ply >= 150) return qs(alpha, beta, ply);
  nodes++; checkTime(); if (stop_) return 0;
  int isPv = beta - alpha > 1;
  int hit; TT *e = probe(&hit);
  int ttm = 0, ttv = 0, ttd = -1, ttf = 0;
  if (hit) { ttm = e->move; ttv = fromTT(e->val, ply); ttd = e->depth; ttf = e->fl & 3; }
  if (hit && !isPv && !excl && ttd >= depth && (ttf == EXACT || (ttf == LOWER && ttv >= beta) || (ttf == UPPER && ttv <= alpha))) return ttv;
  int raw = NOEV, ev = -INF;
  if (!check) {
    raw = hit && e->ev != NOEV ? e->ev : evaluate();
    ev = fade(raw);
    if (hit && !excl && (ttf == EXACT || (ttf == LOWER && ttv > ev) || (ttf == UPPER && ttv < ev)) && iabs(ttv) < MATE - 1000) ev = ttv;
  }
  evs[ply] = check ? -INF : ev;
  int improving = !check && ply >= 2 && evs[ply - 2] != -INF && ev > evs[ply - 2];
  if (!isPv && !check && !excl) {
    /* so far ahead (or behind) that a shallow look decides */
    if (depth <= 7 && ev - 60 * (depth - improving) >= beta && iabs(beta) < MATE - 1000 && ev < MATE - 1000) return ev;
    if (depth <= 3 && ev + 220 * depth + 80 < alpha) { int v = qs(alpha, alpha + 1, ply); if (stop_) return 0; if (v <= alpha) return v; }
    /* null move: if even passing keeps me above beta, this position is good enough (pieces on the board) */
    if (nullOk && depth >= 3 && ev >= beta && (occ[c] & ~(pawnBB[c] | kingBB[c]))) {
      int R_ = 3 + depth / 4 + imin(3, (ev - beta) / 180);
      cur_[ply] = 0;
      makeNull();
      int v = -search(depth - R_, -beta, -beta + 1, ply + 1, 0, !cut, 0);
      unmakeNull();
      if (stop_) return 0;
      if (v >= beta) {
        if (v >= MATE - 1000) v = beta;
        if (depth < 10) return v;
        int w = search(depth - R_, beta - 1, beta, ply, 0, 0, 0);                /* deep in the tree: prove it without passing (zugzwang) */
        if (stop_) return 0;
        if (w >= beta) return v;
      }
    }
  }
  if (!ttm && depth >= 4 && (isPv || cut) && !excl) depth--;
  int ms[256], sc[256], n = gen(ms, 0, 0);
  score(ms, sc, n, ttm, ply);
  if (ply + 2 < 162) killers[ply + 1][0] = killers[ply + 1][1] = 0;
  int best = -INF, bestM = 0, legal = 0, a0 = alpha, tried[64], nt = 0, caps[32], nc = 0, skipQ = 0;
  for (int i = 0; i < n; i++) {
    int m = pickNext(ms, sc, i, n);
    if (m == excl) continue;
    int capt = bd[mvTo(m)] & 7, quiet = !capt && !mvPromo(m) && mvFlag(m) != 2, sci = sc[i];
    int from = bd[mvFrom(m)] * 64 + mvTo(m);
    int h = quiet ? (sci >= 6000000 ? quietScore(m, ply) : sci) : 0;
    int red = lmr_[imin(depth, 63)][imin(legal + 1, 63)];
    if (best > -MATE + 1000 && (occ[c] & ~(pawnBB[c] | kingBB[c]))) {
      int ld = imax(depth - 1 - red + (h > 8000) - (h < -8000), 0);
      if (quiet && !check) {
        if (skipQ && !directCheck(m)) continue;
        if (!isPv && legal >= (3 + depth * depth) / (improving ? 1 : 2) * 2 / 3 + 2) skipQ = 1;
        if (ld <= 6 && ev + 110 + 85 * ld <= alpha && !directCheck(m)) { skipQ = 1; continue; }
        if (ld <= 3 && h < -4000 * (ld + 1)) continue;
        if (ld <= 6 && seeMove(m) < -25 * ld * ld - 20) continue;
      } else if (!quiet && depth <= 6 && sci < 0 && seeMove(m) < -90 * depth) continue;
    }
    int ext = 0;
    if (m == ttm && depth >= 7 && !excl && ttd >= depth - 3 && ttf != UPPER && iabs(ttv) < MATE - 1000 && ply < 2 * rootDepth) {
      int sb = ttv - 2 * depth;                                                 /* is this the only good move? then look further */
      int v = search((depth - 1) / 2, sb - 1, sb, ply, 0, cut, m);
      if (stop_) return 0;
      if (v < sb) ext = 1; else if (sb >= beta) return sb; else if (ttv >= beta) ext = -1;
      pvn[ply] = 0;
    }
    make(m);
    if (inCheck(c)) { unmake(); continue; }
    legal++;
    cur_[ply] = from;
    int v, nd = depth - 1 + ext;
    if (legal == 1) v = -search(nd, -beta, -alpha, ply + 1, 1, isPv ? 0 : !cut, 0);
    else {
      int r = 0;
      if (depth >= 3 && legal > 1 + isPv && (quiet || sci < 0)) {
        r = red - isPv + !improving + cut - (sci >= 6000000) - h / 9000;
        if (check || inCheck(stm)) r--;
        if (!quiet) r--;
        r = imax(0, imin(r, nd - 1));
      }
      v = -search(nd - r, -alpha - 1, -alpha, ply + 1, 1, 1, 0);
      if (!stop_ && v > alpha && r) v = -search(nd, -alpha - 1, -alpha, ply + 1, 1, !cut, 0);
      if (!stop_ && v > alpha && v < beta) v = -search(nd, -beta, -alpha, ply + 1, 1, 0, 0);
    }
    unmake();
    if (stop_) return 0;
    if (v > best) {
      best = v;
      if (v > alpha) {
        alpha = v; bestM = m;
        setPv(ply, m);
        if (v >= beta) {
          int b = imin(depth * depth * 12 + 60 * depth, 2400);
          if (quiet) {
            if (killers[ply][0] != m) { killers[ply][1] = killers[ply][0]; killers[ply][0] = m; }
            if (ply >= 1 && cur_[ply - 1]) counter_[cur_[ply - 1]] = m;
            bump(&hist_[c][m & 4095], b);
            for (int k = 1; k <= 2; k++) if (ply >= k && cur_[ply - k]) bumpS(&cont_[cur_[ply - k]][from], b);
            for (int j = 0; j < nt; j++) {
              int q = tried[j], qf = bd[mvFrom(q)] * 64 + mvTo(q);
              bump(&hist_[c][q & 4095], -b);
              for (int k = 1; k <= 2; k++) if (ply >= k && cur_[ply - k]) bumpS(&cont_[cur_[ply - k]][qf], -b);
            }
          } else bumpS(&capH[from][capt ? capt : P], b);
          for (int j = 0; j < nc; j++) { int q = caps[j], qc = bd[mvTo(q)] & 7; bumpS(&capH[bd[mvFrom(q)] * 64 + mvTo(q)][qc ? qc : P], -b); }
          break;
        }
      }
    }
    if (quiet) { if (nt < 64) tried[nt++] = m; } else if (nc < 32) caps[nc++] = m;
  }
  if (best == -INF) {
    if (excl) return alpha;
    if (!legal) { int k = 0; for (int i = 0; i < n && !k; i++) { make(ms[i]); if (!inCheck(c)) k = 1; unmake(); } if (!k) return check ? -MATE + ply : 0; }
    return alpha;
  }
  if (!excl) store(bestM, best, raw, depth, best >= beta ? LOWER : best > a0 ? EXACT : UPPER, ply);
  return best;
}

/* ---------- in and out ---------- */
/* in:  [0..63] squares, 64 stm, 65 castle, 66 ep, 67 half, 68 number of earlier positions, then their hashes;
 *      [1100] number of root moves wanted (-1 = all), then those moves.
 * out: best, value, depth, nodes, count; then per root move: move, value, exact, mat0, mat1, n, line...       */
static int in[1400];
static int out[20000];
EXPORT(input) int *input(void) { init(); return in; }

static int lines[256][200], lineN[256];
static int curLines[256][200], curLineN[256];

/* the expected line, then the captures that make it quiet; writes into dst, returns its length */
static int pvLine(int first, const int *rest, int n, int *dst, int *mat0, int *mat1) {
  int made = 1, len = 0;
  dst[len++] = first; make(first);
  for (int i = 0; i < n; i++) {
    int legal[256], k = legalMoves(legal, 1), ok = 0;
    for (int j = 0; j < k; j++) if (legal[j] == rest[i]) { ok = 1; break; }
    if (!ok) break;
    make(rest[i]); made++; dst[len++] = rest[i];
  }
  for (int i = 0; i < 8; i++) {
    int ms[256], k = legalMoves(ms, 0), bm = 0, bv = 0;
    for (int j = 0; j < k; j++) { int m = ms[j]; if (!(bd[mvTo(m)] || mvFlag(m) == 2 || mvPromo(m))) continue; int g = seeMove(m) + (mvPromo(m) ? 800 : 0); if (g > bv) { bv = g; bm = m; } }
    if (!bm || bv < 100) break;
    make(bm); made++; dst[len++] = bm;
  }
  *mat0 = material(0); *mat1 = material(1);
  for (int i = 0; i < made; i++) unmake();
  return len;
}

/* the judgement of the position in the input, from the side to move (the JavaScript asks for it, so both use one scale) */
static void setup(void) {
  for (int s = 0; s < 64; s++) bd[s] = in[s];
  stm = in[64]; castle = in[65]; ep = in[66]; half_ = in[67]; sp = 0;
  ksq[0] = ksq[1] = -1;
  for (int s = 0; s < 64; s++) if ((bd[s] & 7) == K) ksq[colourOf(bd[s])] = s;
  for (int c = 0; c < 2; c++) occ[c] = pawnBB[c] = knightBB[c] = kingBB[c] = rqBB[c] = bqBB[c] = 0;
  for (int s = 0; s < 64; s++) if (bd[s]) flip(bd[s], s);
  rehash(); accOk[0][0] = accOk[0][1] = 0; dirty[0].n = dirty[0].cross = 0;
}
/* the network's numbers: JavaScript writes them (int16) into netInput(), then calls loadNet() */
static short netIn[769 * NETH + 16 * NETH + 16];
EXPORT(netInput) short *netInput(void) { return netIn; }
EXPORT(loadNet) int loadNet(int on) {
  const short *q = netIn;
  if (on) {
    __builtin_memcpy(netFW, q, sizeof netFW); q += 768 * NETH; __builtin_memcpy(netFB, q, sizeof netFB); q += NETH;
    __builtin_memcpy(netOW, q, sizeof netOW); q += 16 * NETH;
    for (int i = 0; i < 8; i++) netOB[i] = (int)((q[2 * i] & 0xffff) | ((u32)(q[2 * i + 1] & 0xffff) << 16));
  }
  useNet = on; return (int)sizeof netIn;
}
EXPORT(evalpos) int evalpos(void) { init(); setup(); return evaluate(); }
EXPORT(analyse) int *analyse(double timeMs, double nodeLimit, int gate, int maxDepth, int minDepth) {
  init(); initEval();
  double t0 = now();
  setup();
  nrep = in[68] > 1000 ? 1000 : in[68];
  for (int i = 0; i < nrep; i++) reps[i] = (u32)in[69 + i];
  nodes = 0; stop_ = 0; deadline = t0 + timeMs; maxNodes = nodeLimit;
  __builtin_memset(killers, 0, sizeof killers); __builtin_memset(pvn, 0, sizeof pvn); __builtin_memset(cur_, 0, sizeof cur_);
  __builtin_memset(counter_, 0, sizeof counter_);
  for (int c = 0; c < 2; c++) for (int i = 0; i < 4096; i++) hist_[c][i] /= 4;
  for (int i = 0; i < 1024; i++) for (int j = 0; j < 1024; j++) cont_[i][j] /= 4;
  for (int i = 0; i < 1024; i++) for (int j = 0; j < 8; j++) capH[i][j] /= 4;
  age_ = (age_ + 1) & 63;

  static int roots[256], val[256], exact_[256], ord[256], cv[256], cx[256], seen[256];
  int nr = legalMoves(roots, 1);
  if (in[1100] >= 0) {
    int k = 0;
    for (int i = 0; i < nr; i++) for (int j = 0; j < in[1100]; j++) if (roots[i] == in[1101 + j]) { roots[k++] = roots[i]; break; }
    nr = k;
  }
  if (!nr) { out[0] = 0; out[1] = inCheck(stm) ? -MATE : 0; out[2] = 0; out[3] = 0; out[4] = 0; return out; }
  { static int sc[256]; int hit; TT *e = probe(&hit); score(roots, sc, nr, hit ? e->move : 0, 0); for (int i = 0; i < nr; i++) pickNext(roots, sc, i, nr); }
  for (int i = 0; i < nr; i++) { ord[i] = i; val[i] = -INF; exact_[i] = 0; lineN[i] = 0; }
  int haveDone = 0, doneBest = 0, doneValue = 0, depthDone = 0;
  for (int depth = 1; depth <= maxDepth; depth++) {
    rootDepth = depth; noStop = depth <= minDepth && now() < t0 + timeMs * 8;
    evs[0] = inCheck(stm) ? -INF : fade(evaluate());
    int best = -INF, bestI = -1, size = 0;
    for (int i = 0; i < nr; i++) seen[i] = 0;
    for (int i = 0; i < nr; i++) {
      int r = ord[i], m = roots[r];
      int from = bd[mvFrom(m)] * 64 + mvTo(m);
      make(m);
      cur_[0] = from;
      int v, rep0 = half_ >= 100;
      if (!rep0) for (int x = 0; x < nrep; x++) if (reps[x] == h1_) { rep0 = 1; break; }
      if (rep0) v = 0;
      else if (i == 0) {
        /* start with a narrow window round the last value and open it only when the answer falls outside */
        int d = 25, lo = depth >= 5 ? val[r] - d : -INF, hi = depth >= 5 ? val[r] + d : INF;
        for (;;) {
          v = -search(depth - 1, -hi, -lo, 1, 1, 0, 0);
          if (stop_) break;
          if (v <= lo && lo > -INF) lo = d > 400 ? -INF : v - d; else if (v >= hi && hi < INF) hi = d > 400 ? INF : v + d; else break;
          d *= 3;
        }
      } else {
        int lo = best - gate;
        v = -search(depth - 1, -lo - 1, -lo, 1, 1, 1, 0);
        if (!stop_ && v > lo) {                                                 /* inside the gate: an exact value */
          int d = 30, hi = imax(best, v) + d;
          for (;;) { v = -search(depth - 1, -hi, -lo, 1, 1, 0, 0); if (stop_ || v < hi || hi >= INF) break; d *= 4; hi = d > 400 ? INF : v + d; }
        }
      }
      unmake();
      if (stop_ && depth > minDepth) break;
      int ex = i == 0 || v > best - gate;
      seen[r] = 1; size++; cv[r] = v; cx[r] = ex; curLineN[r] = 0;
      if (ex && !rep0) { curLineN[r] = pvn[1]; for (int k = 0; k < pvn[1]; k++) curLines[r][k] = pv[1][k]; }
      if (v > best) { best = v; bestI = r; }
    }
#define TAKE(r) { val[r] = cv[r]; exact_[r] = cx[r]; lineN[r] = curLineN[r]; for (int k = 0; k < curLineN[r]; k++) lines[r][k] = curLines[r][k]; }
    if (stop_ && depth > minDepth && size < nr) {
      if (haveDone && size && bestI >= 0 && cv[bestI] > val[doneBest]) {
        for (int r = 0; r < nr; r++) if (seen[r]) TAKE(r)
        doneBest = bestI; doneValue = best;
      }
      break;
    }
    for (int r = 0; r < nr; r++) if (seen[r]) TAKE(r)
    depthDone = depth; haveDone = 1; doneBest = bestI < 0 ? 0 : bestI; doneValue = best;
    for (int i = 1; i < nr; i++) { int r = ord[i], j = i - 1; while (j >= 0 && val[ord[j]] < val[r]) { ord[j + 1] = ord[j]; j--; } ord[j + 1] = r; }
    if (iabs(best) >= MATE - 1000 && depth >= 4) break;
    if (stop_) break;
    if (now() - t0 > timeMs * 0.55 && depth >= minDepth) break;
  }
  int o = 5;
  for (int i = 0; i < nr; i++) {
    int r = ord[i], m = roots[r], mat0, mat1, len = 1, tmp[220];
    if (exact_[r]) len = pvLine(m, lines[r], lineN[r], tmp, &mat0, &mat1);
    else { tmp[0] = m; make(m); mat0 = material(0); mat1 = material(1); unmake(); }
    if (o + 6 + len >= 20000) len = 1;
    out[o++] = m; out[o++] = val[r]; out[o++] = exact_[r]; out[o++] = mat0; out[o++] = mat1; out[o++] = len;
    for (int k = 0; k < len; k++) out[o++] = tmp[k];
  }
  out[0] = haveDone ? roots[doneBest] : 0; out[1] = haveDone ? doneValue : -INF; out[2] = depthDone; out[3] = (int)nodes; out[4] = nr;
  return out;
}

/* ---------- one line of the course's own method (analyseCourse in ../adam-search.js) ----------
 * The position in the input comes after my candidate move and one of his answers. I go on only with checks and captures
 * (or stop), he always gets every answer, and the line ends at a quiet position. mine < 0: only the captures. */
static int courseNode(int mine, int alpha, int beta, int ply, int me) {
  int c = stm, best = -INF, check;
  if (ply < 159) pvn[ply] = 0;
  if (half_ >= 100 || isRep()) return 0;
  nodes++; checkTime(); if (stop_) return 0;
  check = inCheck(c);
  if (ply > 30 || (c == me ? !check && mine <= 0 : mine < 0)) return qs(alpha, beta, ply);
  if (c == me && !check) {
    int stand = evaluate();                                                    /* I may stop here: the position is judged */
    if (stand >= beta) return stand;
    best = stand; if (stand > alpha) alpha = stand;
  }
  int ms[256], sc[256], n = gen(ms, 0, 0), legal = 0;
  score(ms, sc, n, 0, ply);
  for (int i = 0; i < n; i++) {
    int m = pickNext(ms, sc, i, n), forcing = bd[mvTo(m)] || mvPromo(m) || mvFlag(m) == 2, from = bd[mvFrom(m)] * 64 + mvTo(m);
    make(m);
    if (inCheck(c)) { unmake(); continue; }
    legal++;
    if (c == me && !check && !forcing && !inCheck(stm)) { unmake(); continue; }
    cur_[ply] = from;
    int v = -courseNode(c == me ? mine - 1 : mine, -beta, -alpha, ply + 1, me);
    unmake();
    if (stop_) return 0;
    if (v > best) { best = v; if (v > alpha) { alpha = v; setPv(ply, m); if (v >= beta) break; } }
  }
  if (!legal) return check ? -MATE + ply : 0;
  return best;
}
/* out: finished, value, nodes, length of the line, the line */
EXPORT(courseLine) int *courseLine(int mine, int beta, double timeMs, int me) {
  init(); initEval(); setup();
  nrep = in[68] > 1000 ? 1000 : in[68];
  for (int i = 0; i < nrep; i++) reps[i] = (u32)in[69 + i];
  nodes = 0; stop_ = 0; noStop = 0; deadline = now() + timeMs; maxNodes = 3e6; rootDepth = 30;
  for (int i = 0; i < 162; i++) cur_[i] = pvn[i] = 0;
  int v = mine < 0 ? qs(-INF, beta, 2) : courseNode(mine, -INF, beta, 2, me);
  out[0] = !stop_; out[1] = v; out[2] = (int)nodes; out[3] = pvn[2];
  for (int i = 0; i < pvn[2]; i++) out[4 + i] = pv[2][i];
  return out;
}
