/* Adam 2.0: the full-width search of ../adam-search.js (analyse), ported to C for WebAssembly.
 * A line-by-line port: same move order, same judgement, same table, so that at the same depth it gives the same
 * moves, values, node counts and lines as the JavaScript. Change both together. Build: ./build.sh
 */
typedef unsigned int u32;
__attribute__((import_module("env"), import_name("now"))) extern double now(void);
#define EXPORT(n) __attribute__((export_name(#n)))
enum { P = 1, N = 2, B = 3, R = 4, Q = 5, K = 6, BLACK = 8 };
#define MATE 100000
#define INF 1000000000
static const int VALS[7] = {0, 100, 300, 300, 500, 900, 0};
static const int SEEV[7] = {0, 100, 300, 300, 500, 900, 20000};
static const int PHASEW[7] = {0, 0, 1, 1, 2, 4, 0};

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
  u32 a = h1_, b = h2_;
  a ^= ZC1[castle]; b ^= ZC2[castle];
  if (ep >= 0) { a ^= ZE1[ep & 7]; b ^= ZE2[ep & 7]; }
  if (cap) { flip(cap, capSq); bd[capSq] = 0; a ^= ZP1[cap * 64 + capSq]; b ^= ZP2[cap * 64 + capSq]; }
  bd[f] = 0; a ^= ZP1[p * 64 + f]; b ^= ZP2[p * 64 + f];
  int np = pr ? (pr | (c ? BLACK : 0)) : p;
  flip(p, f); flip(np, t);
  bd[t] = np; a ^= ZP1[np * 64 + t]; b ^= ZP2[np * 64 + t];
  if (fl == 3) {
    int rf = t > f ? f + 3 : f - 4, rt = t > f ? f + 1 : f - 1, rp = bd[rf];
    flip(rp, rf); flip(rp, rt);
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

/* ---------- the judgement ---------- */
static const int EVMG[7] = {0, 45, 231, 290, 338, 860, 0}, EVEG[7] = {0, 155, 458, 452, 792, 1381, 0};
static const double PSMG[7] = {0, 0.705, 1.034, 0.664, 1.922, 1.254, 1.0}, PSEG[7] = {0, 0.915, 2.176, 2.318, 2.471, 1.831, 1.782};
static int evaluate(void) {
  int mg[2] = {0, 0}, eg[2] = {0, 0}, phase = 0;
  int pawnsF[2][8] = {{0}}, minA[2][8], maxA[2][8];
  for (int c = 0; c < 2; c++) for (int f = 0; f < 8; f++) { minA[c][f] = 9; maxA[c][f] = -1; }
  int bishops[2] = {0, 0}, nonPawn[2] = {0, 0}, pawnCount[2] = {0, 0}, minors[2] = {0, 0}, rooks[2] = {0, 0};
  u64 all = occ[0] | occ[1];
  for (u64 it = all; it; it &= it - 1) {
    int s = LSB(it), p = bd[s];
    int c = colourOf(p), t = p & 7, i = c ? (7 - (s >> 3)) * 8 + (s & 7) : s;
    mg[c] += EVMG[t] + (int)__builtin_floor(PSTmg[t][i] * PSMG[t] + 0.5); eg[c] += EVEG[t] + (int)__builtin_floor(PSTeg[t][i] * PSEG[t] + 0.5);
    phase += PHASEW[t];
    if (t == P) { int f = s & 7, r = s >> 3; pawnsF[c][f]++; pawnCount[c]++; if (r < minA[c][f]) minA[c][f] = r; if (r > maxA[c][f]) maxA[c][f] = r; }
    else if (t != K) { nonPawn[c] += VALS[t]; if (t == B) bishops[c]++; if (t == B || t == N) minors[c]++; else if (t == R) rooks[c]++; }
  }
  if (phase > 24) phase = 24;
#define CANCHASE(pc, ff, r) (pawnsF[pc][ff] > 0 && ((pc) == 1 ? maxA[1][ff] > (r) : minA[0][ff] < (r)))
  u64 att[2];                                                                 /* squares the pawns of each colour attack */
  att[0] = ((pawnBB[0] & ~0x0101010101010101ULL) << 7) | ((pawnBB[0] & ~0x8080808080808080ULL) << 9);
  att[1] = ((pawnBB[1] & ~0x0101010101010101ULL) >> 9) | ((pawnBB[1] & ~0x8080808080808080ULL) >> 7);
  for (u64 it = all & ~(pawnBB[0] | pawnBB[1] | kingBB[0] | kingBB[1]); it; it &= it - 1) {
    int s = LSB(it), p = bd[s], t = p & 7;
    int c = colourOf(p), them = c ^ 1, mob = 0;
    if (t == N) {
      mob = __builtin_popcountll(KNm[s] & ~occ[c] & ~att[them]);
      mg[c] += (mob - 4) * 6; eg[c] += (mob - 4) * 6;
    } else {
      u64 see = 0;
      int d0 = t == B ? 4 : 0, d1 = t == R ? 4 : 8;
      for (int d = d0; d < d1; d++) see |= ray(d, s, all);
      mob = __builtin_popcountll(see & ~occ[c] & ~att[them]);
      if (t == B) { mg[c] += (mob - 6) * 9; eg[c] += (mob - 6) * 7; }
      else if (t == R) { mg[c] += (mob - 7) * 3; eg[c] += (mob - 7) * 7; }
      else { mg[c] += (mob - 13) * 3; eg[c] += (mob - 13) * 2; }
    }
    if (t == R) {
      int f = s & 7;
      if (!pawnsF[c][f]) { int open = !pawnsF[them][f]; mg[c] += open ? 43 : 19; eg[c] += open ? 16 : 8; }
    }
    if (t == N) {
      int r = s >> 3, rr = c ? 7 - r : r, f = s & 7;
      if (rr >= 3 && rr <= 5 && (att[c] & BIT(s)) && !(f > 0 && CANCHASE(them, f - 1, r)) && !(f < 7 && CANCHASE(them, f + 1, r))) { mg[c] += 42; eg[c] += 14; }
    }
  }
  static const int BMG[8] = {0, 5, 7, 11, 28, 52, 76, 0}, BEG[8] = {0, 10, 12, 40, 88, 145, 219, 0};
  for (int c = 0; c < 2; c++) {
    int them = c ^ 1;
    if (bishops[c] >= 2) { mg[c] += 28; eg[c] += 91; }
    if (minors[c] - minors[them] >= 2 && rooks[them] > rooks[c]) { mg[c] += 130; eg[c] += 90; }
    for (int f = 0; f < 8; f++) {
      int n = pawnsF[c][f]; if (!n) continue;
      if (n > 1) { mg[c] += (-7) * (n - 1); eg[c] += (-21) * (n - 1); }
      int iso = (f == 0 || !pawnsF[c][f - 1]) && (f == 7 || !pawnsF[c][f + 1]);
      if (iso) { mg[c] += (-14) * n; eg[c] += (-22) * n; }
      int R0 = c ? minA[1][f] : maxA[0][f], rr = c ? 7 - R0 : R0, passed = 1;
      for (int ff = f - 1; ff <= f + 1 && passed; ff++) { if (ff < 0 || ff > 7 || !pawnsF[them][ff]) continue; if (c == 0 ? maxA[1][ff] > R0 : minA[0][ff] < R0) passed = 0; }
      if (passed) {
        mg[c] += BMG[rr]; eg[c] += BEG[rr];
        if (nonPawn[them] == 0) {
          int s = R0 * 8 + f, promo = c ? f : 56 + f;
          int toGo = 7 - rr - (rr == 1 ? 1 : 0), kd = DIST(ksq[them], promo) - (stm == them ? 1 : 0);
          if (kd > toGo) eg[c] += 400;
          eg[c] += (DIST(ksq[them], s) - DIST(ksq[c], s)) * 6;
        }
      }
    }
    if (nonPawn[them] >= 1300) {
      int k = ksq[c], kf = k & 7, kr = c ? 7 - (k >> 3) : k >> 3;
      if (kr <= 1) {
        for (int f = imax(0, kf - 1); f <= imin(7, kf + 1); f++) {
          int r0 = !pawnsF[c][f] ? 9 : c ? 7 - maxA[1][f] : minA[0][f];
          if (r0 > 2) mg[c] += r0 == 9 ? (-35) : (-9);
          if (!pawnsF[them][f] && !pawnsF[c][f]) mg[c] += (-14);
        }
      }
      int near = 0;
      for (int i = 0; i < KGn[k]; i++) if (attacked(KG[k][i], them)) near++;
      mg[c] += (-23) * near;
    }
  }
  for (int c = 0; c < 2; c++) {
    int them = c ^ 1;
    if (pawnCount[them] == 0 && nonPawn[them] == 0 && nonPawn[c] >= 500) {
      eg[c] += CDIST(ksq[them]) * 30 + (7 - DIST(ksq[0], ksq[1])) * 12;
      int bs = -1, nn = 0, other = 0;
      for (int s = 0; s < 64; s++) { int p = bd[s]; if (!p || colourOf(p) != c) continue; int t = p & 7; if (t == B) bs = s; else if (t == N) nn++; else if (t != K) other++; }
      if (bs >= 0 && nn == 1 && !other && !pawnCount[c]) {
        int light = ((bs & 7) + (bs >> 3)) % 2 == 1, c0 = light ? 7 : 0, c1 = light ? 56 : 63, k = ksq[them];
        int m0 = iabs((k & 7) - (c0 & 7)) + iabs((k >> 3) - (c0 >> 3)), m1 = iabs((k & 7) - (c1 & 7)) + iabs((k >> 3) - (c1 >> 3));
        eg[c] += (14 - imin(m0, m1)) * 25;
      }
    }
  }
  double v = (double)((mg[0] - mg[1]) * phase + (eg[0] - eg[1]) * (24 - phase)) / 24;
  if (!pawnCount[0] && !pawnCount[1] && nonPawn[0] <= 300 && nonPawn[1] <= 300) v = 0;
  else if (v > 0 && !pawnCount[0] && nonPawn[0] <= 300) v = v * 0.05;
  else if (v < 0 && !pawnCount[1] && nonPawn[1] <= 300) v = v * 0.05;
  else if (nonPawn[0] == 300 && nonPawn[1] == 300 && bishops[0] == 1 && bishops[1] == 1) {
    int lw = -1, lb = -1;
    for (int s = 0; s < 64; s++) { int p = bd[s]; if ((p & 7) == B) { int l = ((s & 7) + (s >> 3)) % 2; if (colourOf(p)) lb = l; else lw = l; } }
    if (lw != lb) v *= 0.5;
  }
  int iv = (int)__builtin_floor(v + 0.5);
  return (stm == 0 ? iv : -iv) + 4;
}

/* ---------- the exchange count ---------- */
static int leastAttacker(const int *b, int s, int c) {
  int best = -1, bv = INF, base = c ? BLACK : 0, f = s & 7;
  if (c == 0) { if (s >= 8) { if (f > 0 && b[s - 9] == P) return s - 9; if (f < 7 && b[s - 7] == P) return s - 7; } }
  else if (s < 56) { if (f > 0 && b[s + 7] == (P | BLACK)) return s + 7; if (f < 7 && b[s + 9] == (P | BLACK)) return s + 9; }
  for (int i = 0; i < KNn[s]; i++) if (b[KN[s][i]] == (N | base)) return KN[s][i];
  for (int d = 0; d < 8; d++) {
    for (int i = 0; i < RAYn[d][s]; i++) {
      int p = b[RAY[d][s][i]]; if (!p) continue;
      if (colourOf(p) == c) { int t = p & 7; if ((t == Q || (d < 4 ? t == R : t == B)) && SEEV[t] < bv) { bv = SEEV[t]; best = RAY[d][s][i]; } }
      break;
    }
  }
  if (best >= 0) return best;
  for (int i = 0; i < KGn[s]; i++) if (b[KG[s][i]] == (K | base)) return KG[s][i];
  return -1;
}
static int seeMove(int m) {
  int b[64], gain[40], d = 0, f = mvFrom(m), t = mvTo(m);
  for (int i = 0; i < 64; i++) b[i] = bd[i];
  gain[0] = mvFlag(m) == 2 ? 100 : SEEV[b[t] & 7];
  int piece = b[f], side = stm;
  if (mvFlag(m) == 2) b[t + (side ? 8 : -8)] = 0;
  b[f] = 0;
  for (;;) {
    d++;
    gain[d] = SEEV[piece & 7] - gain[d - 1];
    b[t] = piece; side ^= 1;
    int at = leastAttacker(b, t, side);
    if (at < 0) break;
    if ((piece & 7) == K) { gain[d] = -20000; break; }
    piece = b[at]; b[at] = 0;
    if (d > 30) break;
  }
  while (--d > 0) gain[d - 1] = -imax(-gain[d - 1], gain[d]);
  return gain[0];
}

/* ---------- the search ---------- */
#define TT_SIZE (1 << 20)
#define TT_MASK (TT_SIZE - 1)
#define EXACT 1
#define LOWER 2
#define UPPER 3
static u32 ttKey[TT_SIZE]; static int ttMove[TT_SIZE], ttVal[TT_SIZE]; static signed char ttDepth[TT_SIZE]; static unsigned char ttFlag[TT_SIZE];
static double nodes, maxNodes, deadline;
static int stop_, killers[128][2], hist_[4096], pv[162][200], pvn[162], nrep;
static u32 reps[1100];

static void checkTime(void) { if (((long long)nodes & 1023) == 0 && (now() > deadline || nodes > maxNodes)) stop_ = 1; }
static int isRep(void) {
  int lim = imin(sp, half_);
  for (int i = sp - 2; i >= sp - lim && i >= 0; i -= 2) if (st[i].h1 == h1_) return 1;
  if (half_ >= lim) for (int i = 0; i < nrep; i++) if (reps[i] == h1_) return 1;
  return 0;
}
static void order(int *ms, int n, int ttm, int ply) {
  int k0 = ply < 128 ? killers[ply][0] : 0, k1 = ply < 128 ? killers[ply][1] : 0, sc[256];
  for (int i = 0; i < n; i++) {
    int m = ms[i], s;
    if (m == ttm) s = 10000000;
    else {
      int cap = bd[mvTo(m)] & 7, pr = mvPromo(m);
      if (cap || mvFlag(m) == 2) s = 1000000 + (cap ? VALS[cap] : 100) * 10 - VALS[bd[mvFrom(m)] & 7] / 10;
      else if (pr == Q) s = 900000;
      else if (m == k0) s = 800000; else if (m == k1) s = 700000;
      else s = hist_[mvFrom(m) * 64 + mvTo(m)];
    }
    int j = i - 1;                                        /* stable insertion sort, best first */
    while (j >= 0 && sc[j] < s) { sc[j + 1] = sc[j]; ms[j + 1] = ms[j]; j--; }
    sc[j + 1] = s; ms[j + 1] = m;
  }
}
static void setPv(int ply, int m) {
  if (ply >= 159) return;
  int n = pvn[ply + 1]; if (n > 198) n = 198;
  pv[ply][0] = m; for (int i = 0; i < n; i++) pv[ply][i + 1] = pv[ply + 1][i];
  pvn[ply] = n + 1;
}
static int qs(int alpha, int beta, int ply, int qply) {
  nodes++; checkTime(); if (stop_) return 0;
  if (ply < 159) pvn[ply] = 0;
  int c = stm, check = inCheck(c), best = -INF;
  if (!check) {
    int stand = evaluate();
    if (stand >= beta) return stand;
    if (stand > alpha) alpha = stand;
    best = stand;
    if (qply > 8) return stand;
  }
  int ms[256], n = gen(ms, !check, 0);
  order(ms, n, 0, imin(ply, 127));
  int legal = 0;
  for (int i = 0; i < n; i++) {
    int m = ms[i];
    if (!check) {
      int cap = bd[mvTo(m)] & 7;
      if (!cap && mvPromo(m) != Q && mvFlag(m) != 2) continue;
      if (cap && VALS[cap] < VALS[bd[mvFrom(m)] & 7] && seeMove(m) < 0) continue;
    }
    make(m);
    if (inCheck(c)) { unmake(); continue; }
    legal++;
    int v = -qs(-beta, -alpha, ply + 1, qply + 1);
    unmake();
    if (stop_) return 0;
    if (v > best) { best = v; if (v > alpha) { alpha = v; setPv(ply, m); if (v >= beta) return v; } }
  }
  if (check && !legal) return -MATE + ply;
  return best;
}
static int search(int depth, int alpha, int beta, int ply, int nullOk) {
  int c = stm;
  if (ply < 159) pvn[ply] = 0;
  if (ply > 0) {
    if (half_ >= 100 || isRep()) return 0;
    int ma = imax(alpha, -MATE + ply), mb = imin(beta, MATE - ply - 1);
    if (ma >= mb) return ma;
  }
  int check = inCheck(c);
  if (check) depth++;
  if (depth <= 0 || ply >= 150) return qs(alpha, beta, ply, 0);
  nodes++; checkTime(); if (stop_) return 0;
  int isPv = beta - alpha > 1;
  int slot = h1_ & TT_MASK, ttm = 0;
  if (ttKey[slot] == h2_ && ttFlag[slot]) {
    ttm = ttMove[slot];
    if (!isPv && ttDepth[slot] >= depth && ply > 0) {
      int raw = ttVal[slot], v = raw >= MATE - 1000 ? raw - ply : raw <= -MATE + 1000 ? raw + ply : raw, fl = ttFlag[slot];
      if (fl == EXACT || (fl == LOWER && v >= beta) || (fl == UPPER && v <= alpha)) return v;
    }
  }
  if (nullOk && !isPv && !check && depth >= 3) {
    int pieces = (occ[c] & ~(pawnBB[c] | kingBB[c])) != 0;
    if (pieces && evaluate() >= beta) {
      makeNull();
      int v = -search(depth - 3, -beta, -beta + 1, ply + 1, 0);
      unmakeNull();
      if (stop_) return 0;
      if (v >= beta && v < MATE - 1000) return beta;
    }
  }
  int ms[256], n = gen(ms, 0, 0);
  order(ms, n, ttm, ply);
  int best = -INF, bestM = 0, legal = 0, a0 = alpha;
  for (int i = 0; i < n; i++) {
    int m = ms[i];
    int quietMove = !bd[mvTo(m)] && !mvPromo(m) && mvFlag(m) != 2;
    make(m);
    if (inCheck(c)) { unmake(); continue; }
    legal++;
    int v;
    if (legal == 1) v = -search(depth - 1, -beta, -alpha, ply + 1, 1);
    else {
      int red = 0;
      if (depth >= 3 && quietMove && !check && legal > 3 && !inCheck(stm)) red = legal > 8 ? 2 : 1;
      v = -search(depth - 1 - red, -alpha - 1, -alpha, ply + 1, 1);
      if (!stop_ && v > alpha && red) v = -search(depth - 1, -alpha - 1, -alpha, ply + 1, 1);
      if (!stop_ && v > alpha && v < beta) v = -search(depth - 1, -beta, -alpha, ply + 1, 1);
    }
    unmake();
    if (stop_) return 0;
    if (v > best) {
      best = v; bestM = m;
      if (v > alpha) {
        alpha = v;
        setPv(ply, m);
        if (v >= beta) {
          if (quietMove && ply < 128) { if (killers[ply][0] != m) { killers[ply][1] = killers[ply][0]; killers[ply][0] = m; } hist_[mvFrom(m) * 64 + mvTo(m)] += depth * depth; }
          break;
        }
      }
    }
  }
  if (!legal) return check ? -MATE + ply : 0;
  ttKey[slot] = h2_; ttMove[slot] = bestM; ttVal[slot] = best >= MATE - 1000 ? best + ply : best <= -MATE + 1000 ? best - ply : best; ttDepth[slot] = (signed char)depth;
  ttFlag[slot] = best >= beta ? LOWER : best > a0 ? EXACT : UPPER;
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

EXPORT(analyse) int *analyse(double timeMs, double nodeLimit, int gate, int maxDepth, int minDepth) {
  init();
  double t0 = now();
  for (int s = 0; s < 64; s++) bd[s] = in[s];
  stm = in[64]; castle = in[65]; ep = in[66]; half_ = in[67]; sp = 0;
  ksq[0] = ksq[1] = -1;
  for (int s = 0; s < 64; s++) if ((bd[s] & 7) == K) ksq[colourOf(bd[s])] = s;
  for (int c = 0; c < 2; c++) occ[c] = pawnBB[c] = knightBB[c] = kingBB[c] = rqBB[c] = bqBB[c] = 0;
  for (int s = 0; s < 64; s++) if (bd[s]) flip(bd[s], s);
  rehash();
  nrep = in[68] > 1000 ? 1000 : in[68];
  for (int i = 0; i < nrep; i++) reps[i] = (u32)in[69 + i];
  nodes = 0; stop_ = 0; deadline = t0 + timeMs; maxNodes = nodeLimit;
  __builtin_memset(killers, 0, sizeof killers); __builtin_memset(hist_, 0, sizeof hist_); __builtin_memset(pvn, 0, sizeof pvn);

  static int roots[256], val[256], exact_[256], ord[256], cv[256], cx[256], seen[256];
  int nr = legalMoves(roots, 1);
  if (in[1100] >= 0) {
    int k = 0;
    for (int i = 0; i < nr; i++) for (int j = 0; j < in[1100]; j++) if (roots[i] == in[1101 + j]) { roots[k++] = roots[i]; break; }
    nr = k;
  }
  if (!nr) { out[0] = 0; out[1] = inCheck(stm) ? -MATE : 0; out[2] = 0; out[3] = 0; out[4] = 0; return out; }
  order(roots, nr, 0, 0);
  for (int i = 0; i < nr; i++) { ord[i] = i; val[i] = -INF; exact_[i] = 0; lineN[i] = 0; }
  int haveDone = 0, doneBest = 0, doneValue = 0, depthDone = 0;
  for (int depth = 1; depth <= maxDepth; depth++) {
    int best = -INF, bestI = -1, size = 0;
    for (int i = 0; i < nr; i++) seen[i] = 0;
    for (int i = 0; i < nr; i++) {
      int r = ord[i], m = roots[r];
      make(m);
      int v, rep0 = half_ >= 100;
      if (!rep0) for (int x = 0; x < nrep; x++) if (reps[x] == h1_) { rep0 = 1; break; }
      if (rep0) v = 0;
      else if (i == 0) v = -search(depth - 1, -INF, INF, 1, 1);
      else {
        int lo = best - gate;
        v = -search(depth - 1, -lo - 1, -lo, 1, 1);
        if (!stop_ && v > lo) v = -search(depth - 1, -INF, -lo, 1, 1);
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
