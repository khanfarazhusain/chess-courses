/* Adam 3.0's counting in C: the same steps as quiet() and deep() in ../adam-method.js, only faster.
 * The board and the move generator are Adam 2.0's (included below). Build: ./build.sh */
/* included above */
/* the same answers as playing the move and asking, worked out without playing it (speed only) */
static u64 DG[64];                                                            /* the diagonals through a square */
static inline u64 ortho3(int s) { return (0x0101010101010101ULL << (s & 7)) | (0xffULL << (s & 56)); }
static inline u64 rooks3(int s, u64 all, u64 who) { return (who & ortho3(s)) ? rookAtt(s, all) & who : 0; }
static inline u64 bishops3(int s, u64 all, u64 who) { return (who & DG[s]) ? bishopAtt(s, all) & who : 0; }
static int material3(int c) {
  int v[2];
  for (int i = 0; i < 2; i++) v[i] = VALS[P] * __builtin_popcountll(pawnBB[i]) + VALS[N] * __builtin_popcountll(knightBB[i]) + VALS[B] * __builtin_popcountll(bqBB[i] & ~rqBB[i])
    + VALS[R] * __builtin_popcountll(rqBB[i] & ~bqBB[i]) + VALS[Q] * __builtin_popcountll(rqBB[i] & bqBB[i]) + VALS[K] * __builtin_popcountll(kingBB[i]);
  return v[c] - v[c ^ 1];
}
static inline int inCheck3(int c) {
  int k = ksq[c], by = c ^ 1;
  if (k < 0) return 0;
  if ((PAWNm[by][k] & pawnBB[by]) | (KNm[k] & knightBB[by]) | (KGm[k] & kingBB[by])) return 1;
  u64 all = occ[0] | occ[1];
  return (rooks3(k, all, rqBB[by]) | bishops3(k, all, bqBB[by])) != 0;
}
#define inCheck inCheck3
static int legal3(int m) {                                                    /* my king is safe after m */
  int f = mvFrom(m), t = mvTo(m), c = stm, by = c ^ 1, fl = mvFlag(m);
  if (fl == 3) { make(m); int ok = !inCheck(c); unmake(); return ok; }
  int k = f == ksq[c] ? t : ksq[c];
  if (k < 0) return 1;
  u64 gone = fl == 2 ? BIT(t + (c ? 8 : -8)) : 0, keep = ~(BIT(t) | gone);
  u64 all = ((occ[0] | occ[1]) & ~(BIT(f) | gone)) | BIT(t);
  return !(((PAWNm[by][k] & pawnBB[by]) | (KNm[k] & knightBB[by]) | (KGm[k] & kingBB[by]) | rooks3(k, all, rqBB[by] & keep) | bishops3(k, all, bqBB[by] & keep)) & keep);
}
static int gives3(int m) {                                                    /* m checks their king */
  int f = mvFrom(m), t = mvTo(m), c = stm, fl = mvFlag(m), k = ksq[c ^ 1], p = bd[f] & 7;
  if (k < 0) return 0;
  if (fl > 1 || mvPromo(m)) { make(m); int x = inCheck(stm); unmake(); return x; }
  u64 F = ~BIT(f), T = BIT(t), all = ((occ[0] | occ[1]) & F) | T;
  u64 pw = (pawnBB[c] & F) | (p == P ? T : 0), kn = (knightBB[c] & F) | (p == N ? T : 0);
  u64 rq = (rqBB[c] & F) | (p == R || p == Q ? T : 0), bq = (bqBB[c] & F) | (p == B || p == Q ? T : 0);
  return ((PAWNm[c][k] & pw) | (KNm[k] & kn) | rooks3(k, all, rq) | bishops3(k, all, bq)) != 0;
}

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
    if (legal3(ms[i])) out[n++] = ms[i];
  }
  return n;
}
static int lv5 = 1, out3, killer3[64];
static double end3;
static int depth4;
static unsigned ticks;
static int takes3(int m) { return bd[mvTo(m)] || mvFlag(m) == 2 || mvPromo(m); }
static const int PP3[8] = {0, 0, 0, 0, 40, 90, 250, 0};
static int passed3(int i, int side);
static int count3(int c) {
  int v = material3(c);
  if (!lv5) return v;
  for (int side = 0; side < 2; side++)
    for (u64 x = pawnBB[side] & (side ? 0x00000000ffffffffULL : 0xffffffff00000000ULL); x; x &= x - 1) {
      int i = LSB(x), r = side ? 7 - (i >> 3) : i >> 3;
      if (r < 7 && passed3(i, side)) v += side == c ? PP3[r] : -PP3[r];
    }
  int pcs = __builtin_popcountll(knightBB[0] | rqBB[0] | bqBB[0] | knightBB[1] | rqBB[1] | bqBB[1]);
  if (pcs == 0 && v > 0) v += 8;
  if (pcs <= 2) {
    for (int side = 0; side < 2; side++) {
      int k = ksq[side];
      if (k >= 0) {
        int d = (abs((k & 7) - 3) + abs((k >> 3) - 3));
        v += side == c ? (6 - d) * 4 : -(6 - d) * 4;
      }
    }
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
  u64 files = 0x0101010101010101ULL << (i & 7);
  files |= ((files << 1) & ~0x0101010101010101ULL) | ((files >> 1) & ~0x8080808080808080ULL);
  u64 ahead = side ? BIT(i & ~7) - 1 : (i >> 3) == 7 ? 0 : ~0ULL << ((i | 7) + 1);
  return !(pawnBB[side ^ 1] & files & ahead);
}
/* the rule of the square: a passed pawn their bare king cannot catch */
static int square3(int c) {
  int v = 0;
  for (u64 x = pawnBB[0] | pawnBB[1]; x; x &= x - 1) {
    int i = LSB(x), p = bd[i];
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
/* captures and promotions, then only the quiet moves that can give check */
static int genChk(int *out) {
  int c = stm, n = gen(out, 1, 0), k = ksq[c ^ 1];
  u64 all = occ[0] | occ[1], empty = ~all;
  u64 rl = rookAtt(k, all), bl = bishopAtt(k, all);
  for (u64 x = occ[c]; x; x &= x - 1) {
    int s = LSB(x), p = bd[s] & 7, dis = aligned3(k, s);
    if (p == P) {
      int t = s + (c ? -8 : 8), last = c ? 0 : 7;
      if ((t >> 3) == last || bd[t]) continue;
      if (mayCheck3(MK(s, t, 0, 0)) || lv5) out[n++] = MK(s, t, 0, 0);
      if ((s >> 3) == (c ? 6 : 1) && !bd[t + (c ? -8 : 8)]) out[n++] = MK(s, t + (c ? -8 : 8), 0, 1);
      continue;
    }
    u64 to = p == N ? KNm[s] : p == K ? KGm[s] : p == B ? bishopAtt(s, all) : p == R ? rookAtt(s, all) : rookAtt(s, all) | bishopAtt(s, all);
    to &= empty;
    if (!dis) to &= p == N ? KNm[k] : p == K ? 0 : p == B ? bl : p == R ? rl : rl | bl;
    for (; to; to &= to - 1) out[n++] = MK(s, LSB(to), 0, 0);
  }
  return n;
}
static int quiet3(int alpha, int beta, int ply, int *checks) {
  int c = stm, check = inCheck(c), best = -INF;
  if (!check) {
    best = count3(c) + (lv5 ? square3(c) : 0);
    int rw = (__builtin_popcountll(knightBB[0] | rqBB[0] | bqBB[0] | knightBB[1] | rqBB[1] | bqBB[1]) <= 2) ? 10 : 20;
    if (lv5 && best - 8 * rw >= beta) return best - 8 * rw;
    if (lv5) best += rw * (ring3(c ^ 1) - ring3(c));
    if (best >= beta || ply > 16) return best;
    if (best > alpha) alpha = best;
  } else if (ply > 24) return count3(c);
  /* a move is tried for legality only when it is needed (speed only) */
  /* with no quiet check left to try, only captures, promotions and pawns to the seventh are needed */
  int few = !check && checks[c] <= 0;
  int ms[256], f[256], key[256], n, k = 0, any = 0;
  if (!check && !few && k >= 0 && ksq[c ^ 1] >= 0 && !(castle & (c ? 12 : 3))) { n = genChk(ms); few = 2; }
  else n = gen(ms, few, 0);
  if (few == 1 && lv5) for (u64 x = pawnBB[c] & (c ? 0x0000000000ff0000ULL : 0x0000ff0000000000ULL); x; x &= x - 1) { int s = LSB(x), t = s + (c ? -8 : 8); if (!bd[t]) ms[n++] = MK(s, t, 0, 0); }
  for (int i = 0; i < n; i++) {
    int m = ms[i], take = check || takes3(m), maybe = 0;
    if (!take && lv5 && (bd[mvFrom(m)] & 7) == P && (mvTo(m) >> 3) == (c ? 1 : 6)) take = 1;
    if (!take && checks[c] > 0) maybe = mayCheck3(m);
    if (!take && !maybe) continue;
    if (!maybe && sure3(m, check, ksq[c])) { any = 1; f[k] = m; key[k] = (bd[mvTo(m)] & 7) * 10 - (bd[mvFrom(m)] & 7) + (mvPromo(m) ? 50 : 0); k++; continue; }
    if (legal3(m)) { any = 1; if (maybe) take = gives3(m); } else take = 0;
    if (take) { f[k] = m; key[k] = (bd[mvTo(m)] & 7) * 10 - (bd[mvFrom(m)] & 7) + (mvPromo(m) ? 50 : 0); k++; }
  }
  for (int i = 0; i < n && !any; i++) { any = sure3(ms[i], check, ksq[c]) || legal3(ms[i]); }
  if (!any && few) { int all2[256]; n = gen(all2, 0, 0); for (int i = 0; i < n && !any; i++) any = legal3(all2[i]); }
  if (!any) return check ? -MATE + ply : 0;
  sortDown(f, key, k);
  for (int i = 0; i < k; i++) {
    int m = f[i], quietCheck = !check && !takes3(m) && !(lv5 && (bd[mvFrom(m)] & 7) == P);
    int givesCheck = !check && !quietCheck && ply <= 5 && checks[c] > 0 && gives3(m);
    if (!check && !quietCheck && !givesCheck && !mvPromo(m) && seeMove(m) < 0) continue;
    if (quietCheck || givesCheck) checks[c]--;
    make(m);
    int v = -quiet3(-beta, -alpha, ply + 1, checks);
    unmake();
    if (quietCheck || givesCheck) checks[c]++;
    if (v > best) { best = v; if (v > alpha) alpha = v; if (v >= beta) break; }
  }
  return best;
}
static int isAtt3(int sq, int by) {
  u64 all = occ[0] | occ[1], b = BIT(sq);
  if (pawnAtt(by ^ 1, b) & pawnBB[by]) return 1;
  if (KNm[sq] & knightBB[by]) return 1;
  if (KGm[sq] & kingBB[by]) return 1;
  if (rookAtt(sq, all) & rqBB[by]) return 1;
  if (bishopAtt(sq, all) & bqBB[by]) return 1;
  return 0;
}
static u64 pieceAtt3(int pt, int sq, int side, u64 all) {
  if (pt == P) return pawnAtt(side, BIT(sq));
  if (pt == N) return KNm[sq];
  if (pt == K) return KGm[sq];
  if (pt == B) return bishopAtt(sq, all);
  if (pt == R) return rookAtt(sq, all);
  return bishopAtt(sq, all) | rookAtt(sq, all);
}
static int sharp3(int m) {
  if (takes3(m)) return 1;
  if ((bd[mvFrom(m)] & 7) == P && passed3(mvTo(m), stm)) return 1;
  make(m);
  int x = inCheck(stm);
  if (!x) {
    int ek = ksq[stm], mto = mvTo(m), pt = bd[mto] & 7, me = stm ^ 1;
    u64 all = occ[0] | occ[1];
    u64 att = pieceAtt3(pt, mto, me, all);
    if (ek >= 0 && (att & KGm[ek])) x = 1;
    if (!x && ek >= 0 && pt >= N) {
      u64 chkSq = pieceAtt3(pt, ek, stm, all) & ~occ[me];
      if (att & chkSq) x = 1;
    }
    if (!x && ek >= 0 && pt == N) {
      for (u64 t = att & ~occ[me]; t; t &= t - 1) if (KNm[LSB(t)] & KGm[ek]) { x = 1; break; }
    }
    if (!x && ek >= 0 && pt >= B) {
      u64 xray = (pt == B) ? bishopAtt(ek, 0) : (pt == R) ? rookAtt(ek, 0) : (bishopAtt(ek, 0) | rookAtt(ek, 0));
      if (xray & BIT(mto)) x = 1;
    }
    if (!x) {
      for (u64 t = att & occ[stm]; t; t &= t - 1) {
        int sq = LSB(t), vp = bd[sq] & 7;
        if (vp > pt || !isAtt3(sq, stm)) { x = 1; break; }
      }
    }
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
#define HM (1 << 18)
static u32 hmk[HM]; static int hmm[HM];
static void keep3(int m) { hmk[h1_ & (HM - 1)] = h2_; hmm[h1_ & (HM - 1)] = m; }
static void order3(int *ms, int n, int *kill) {
  int key[256], first = hmk[h1_ & (HM - 1)] == h2_ ? hmm[h1_ & (HM - 1)] : 0;
  for (int i = 0; i < n; i++) { int m = ms[i], v = bd[mvTo(m)] & 7;
    key[i] = m == first ? 0x7fffffff : v ? (1 << 30) + v * 16 - (bd[mvFrom(m)] & 7) : gives3(m) ? (1 << 29) + (1 << 28) : m == kill[0] ? 1 << 29 : m == kill[1] ? 1 << 28 : hist3[stm][(mvFrom(m) << 6) | mvTo(m)]; }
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
  if (n == 0) { int kchk = ply >= 5 ? 1 : 2; int checks[2] = {kchk, kchk}; return quiet3(a, b, ply, checks); }
  if (out3 || (!(++ticks & 63) && now() > end3)) { out3 = 1; return 0; }
  int check = inCheck(stm), all[256], cnt = fast3(all, 0), best = -INF;
  if (!cnt) return check ? -MATE + ply : 0;
  if (n == 1 && depth4 && !check) {
    int none[2] = {1, 1};
    best = quiet3(a, b, ply, none);
    if (best >= b) return best;
    if (best > a) a = best;
    int k = 0;
    for (int i = 0; i < cnt; i++) if (sharp3(all[i])) all[k++] = all[i];
    cnt = k;
  }
  order3(all, cnt, mine3[ply]);
  for (int i = 0; i < cnt; i++) {
    if (n == 1 && !check && !depth4 && i >= 5 && !takes3(all[i]) && !gives3(all[i]) && !sharp3(all[i])) continue;
    make(all[i]);
    int worst = INF, beta = b, rs[256], nr = fast3(rs, 0);
    int m = n - 1 + (inCheck(stm) && (ply <= 5));
    if (i >= 4 && m >= 3 && !check && !takes3(all[i]) && !gives3(all[i]) && !sharp3(all[i])) m -= 2;
    else if (i >= 5 && m >= 2 && !check && !takes3(all[i]) && !gives3(all[i])) m--;
    if (!nr) worst = inCheck(stm) ? MATE - ply : 0;
    else {
      order3(rs, nr, theirs3[ply]);
      for (int j = 0; j < nr; j++) {
        make(rs[j]);
        int inChk = inCheck(stm);
        int v, w = m + ((inChk && ply <= 7 && m == n - 1) || (nr <= 2 && ply <= 9 && m == n - 1));
        int red = (j >= 4 && w >= 2 && !inChk && !takes3(rs[j])) ? 1 : 0;
        if (j && w > 0 && beta < INF && beta - a > 1) {
          v = deep3(w - red, beta - 1, beta, ply + 2);
          if (v < beta && red && !out3) v = deep3(w, beta - 1, beta, ply + 2);
          if (v < beta && v > a && !out3) v = deep3(w, a, beta, ply + 2);
        } else {
          v = deep3(w - red, a, beta, ply + 2);
          if (v < beta && red && !out3) v = deep3(w, a, beta, ply + 2);
        }
        unmake();
        if (v < worst) { worst = v; if (v < beta) beta = v; if (v <= a) { good3(rs[j], n, theirs3[ply]); keep3(rs[j]); break; } }
      }
    }
    unmake();
    if (out3) return 0;
    if (worst > best) { best = worst; if (worst > a) a = worst; if (worst >= b) { good3(all[i], n, mine3[ply]); keep3(all[i]); break; } }
  }
  return best;
}
static void diag3(void) { if (!DG[0]) for (int i = 0; i < 64; i++) DG[i] = RAYm[4][i] | RAYm[5][i] | RAYm[6][i] | RAYm[7][i]; }
/* the position is in input(). quietLine: captures and checks only */
EXPORT(quietLine) int quietLine(int alpha, int beta, int ply, int checksEach, int level5) {
  init(); setup(); diag3(); lv5 = level5;
  int checks[2] = {checksEach, checksEach};
  return quiet3(alpha, beta, ply, checks);
}
/* n moves of mine ahead; INT_MIN when the time (ms from now) ran out */
EXPORT(deepLine) int deepLine(int n, int alpha, int beta, int ply, double ms, int level5) {
  init(); setup(); diag3(); lv5 = level5; out3 = 0; end3 = now() + ms;
  depth4 = n >= 3;                              /* from the third step on, the last move is checks, captures and threats only */
  int v = deep3(n, alpha, beta, ply);
  return out3 ? -2147483647 - 1 : v;
}
