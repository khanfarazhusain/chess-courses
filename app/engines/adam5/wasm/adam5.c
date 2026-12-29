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
static int judgeCourse(void) {
  static const int PASS[8] = {0, 10, 20, 35, 60, 100, 160, 0};
  int v[2] = {0, 0}, big[2] = {0, 0}, bish[2] = {0, 0}, mat[2] = {0, 0}, pcs[32], np = 0;
  int cnt[2][10] = {{0}}, mx[2][10], mn[2][10];                 /* files shifted by one, so the edges have neighbours */
  for (int c = 0; c < 2; c++) for (int f = 0; f < 10; f++) { mx[c][f] = -1; mn[c][f] = 9; }
  for (int s = 0; s < 64; s++) {
    int p = bd[s]; if (!p) continue; int t = p & 7, c = colourOf(p);
    mat[c] += VALS[t];
    if (t == P) { int r = c ? 7 - (s >> 3) : s >> 3, f = (s & 7) + 1; cnt[c][f]++; if (r > mx[c][f]) mx[c][f] = r; if (r < mn[c][f]) mn[c][f] = r; }
    else if (t != K) { big[c] += VALS[t]; if (t == B) bish[c]++; if (np < 32) pcs[np++] = s; }
  }
  int ending = big[0] + big[1] <= 2600;
  for (int i = 0; i < np; i++) {
    int s = pcs[i], t = bd[s] & 7, c = colourOf(bd[s]), rank = c ? 7 - (s >> 3) : s >> 3, f = (s & 7) + 1;
    if (t != Q) v[c] += 4 * reach(s, t, c);
    if ((t == N || t == B) && rank == 0) v[c] -= 20;
    if (t == R && !cnt[c][f]) v[c] += cnt[!c][f] ? 15 : 30;
    if (t == R && rank == 6) v[c] += 30;
  }
  for (int s = 0; s < 64; s++) {                                /* pawns, one by one: the centre and the passed pawn */
    int p = bd[s]; if (!p || (p & 7) != P) continue;
    int c = colourOf(p), r = c ? 7 - (s >> 3) : s >> 3, f = s & 7;
    if (r >= 2 && r <= 4 && f >= 2 && f <= 5) v[c] += f == 3 || f == 4 ? 20 : 10;
    int stopped = 0; for (int g = f; g <= f + 2; g++) if (cnt[!c][g] && 7 - mn[!c][g] > r) stopped = 1;
    if (!stopped) v[c] += ending ? PASS[r] * 3 / 2 : PASS[r];
  }
  for (int c = 0; c < 2; c++) {
    int them = !c;
    v[c] += mat[c];
    if (bish[c] >= 2) v[c] += 40;
    for (int f = 1; f <= 8; f++) {
      if (!cnt[c][f]) continue;
      if (cnt[c][f] > 1) v[c] -= 20 * (cnt[c][f] - 1);
      if (!cnt[c][f - 1] && !cnt[c][f + 1]) v[c] -= 20;
    }
    int k = ksq[c], kf = k & 7, kr = c ? 7 - (k >> 3) : k >> 3;
    int df = iabs(2 * kf - 7), dr = iabs(2 * kr - 7);             /* twice the distance to the middle */
    if (ending) v[c] += 5 * (6 - imax(df, dr));
    else {
      if (kr > 1) v[c] -= 40 * (kr - 1); else if (kf >= 2 && kf <= 5) v[c] -= 30;
      for (int f = imax(0, kf - 1); f <= imin(7, kf + 1); f++) if (!(cnt[c][f + 1] && mn[c][f + 1] <= kr + 2)) v[c] -= cnt[them][f + 1] ? 20 : 35;
    }
    if (mat[them] == 0 && mat[c] >= 500) { int e = ksq[them]; v[c] += 15 * imax(iabs(2 * (e & 7) - 7), iabs(2 * (e >> 3) - 7)) + 12 * (7 - DIST(e, k)); }
  }
  /* the playbook's targets, each a round number a player can hold: the lesson is named beside it */
  int total = big[0] + big[1], king2[2] = {0, 0};
  for (int s = 0; s < 64; s++) {
    int p = bd[s]; if (!p) continue;
    int t = p & 7, c = colourOf(p), up = c ? -8 : 8, f = (s & 7) + 1, r = c ? 7 - (s >> 3) : s >> 3;
    if (t == P) {
      int beside = (f > 1 && cnt[c][f - 1]) || (f < 8 && cnt[c][f + 1]);
      if (beside && !(cnt[c][f - 1] && mn[c][f - 1] <= r) && !(cnt[c][f + 1] && mn[c][f + 1] <= r) && !cnt[!c][f] && r < 4) v[c] -= 15;   /* M115 backward pawn */
      int stopped = 0; for (int g = f - 1; g <= f + 1; g++) if (cnt[!c][g] && 7 - mn[!c][g] > r) stopped = 1;
      if (!stopped) {
        int front = s + up;
        if (front >= 0 && front < 64 && bd[front] && colourOf(bd[front]) != c) v[c] -= ending ? PASS[r] / 2 : PASS[r] / 3;           /* M117 a blockade */
        if (r >= 3 && ((cnt[c][f - 1] && mx[c][f - 1] >= r - 1) || (cnt[c][f + 1] && mx[c][f + 1] >= r - 1))) v[c] += 25;               /* M117 connected passers */
        for (int q = s - up; q >= 0 && q < 64; q -= up) if (bd[q]) { if ((bd[q] & 7) == R) v[colourOf(bd[q])] += 30; break; }          /* M169 rook behind the passer */
        int q = (c ? 0 : 56) + (s & 7), e = ksq[!c], steps = 7 - r - (r == 1);
        if (!big[!c] && DIST(e, q) - (stm != c) > steps) v[c] += 500;                                                                /* M163 the square of the pawn */
        if (ending && DIST(ksq[c], front >= 0 && front < 64 ? front : s) <= 1) v[c] += 20;                                             /* M164 key squares */
      }
    } else if (t != K) {
      if (t == N && ((s & 7) == 0 || (s & 7) == 7)) v[c] -= 15;                                                                       /* M91 knight on the rim */
      if (t == N && r >= 3 && r <= 5) {                                                                                               /* M92 outpost */
        int held = 0, chased = 0;
        for (int d = -1; d <= 1; d += 2) {
          if ((s & 7) + d < 0 || (s & 7) + d > 7) continue;
          int b = s - up + d; if (b >= 0 && b < 64 && bd[b] && (bd[b] & 7) == P && colourOf(bd[b]) == c) held = 1;
          if (cnt[!c][f + d] && 7 - mn[!c][f + d] > r) chased = 1;
        }
        if (held && !chased) v[c] += 30;
      }
      if (t == B) {                                                                                                                   /* M95 bad bishop */
        int same = 0; for (int q = 0; q < 64; q++) if (bd[q] && (bd[q] & 7) == P && colourOf(bd[q]) == c && (((q & 7) + (q >> 3)) & 1) == (((s & 7) + (s >> 3)) & 1)) same++;
        if (same > 3) v[c] -= 8 * (same - 3);
      }
      if (!ending && iabs((s & 7) - (ksq[!c] & 7)) <= 2 && iabs((s >> 3) - (ksq[!c] >> 3)) <= 3) king2[c]++;                          /* B14F count the attackers */
      if (!ending && t == Q && r > 1) { int home = 0; for (int q = 0; q < 8; q++) { int x = bd[(c ? 56 : 0) + q]; if (x && ((x & 7) == N || (x & 7) == B) && colourOf(x) == c) home++; } if (home >= 3) v[c] -= 30; }   /* B13 queen out early */
    }
  }
  for (int c = 0; c < 2; c++) {
    if (king2[c] >= 2) v[c] += 20 * (king2[c] - 1);                                                                                   /* M130, B14D */
    if (mat[c] - mat[!c] >= 200) v[c] += (6200 - total) / 100;                                                                        /* M159 ahead: trade pieces */
  }
  if (bish[0] == 1 && bish[1] == 1 && big[0] == big[1] && big[0] <= 340) {                                                            /* M97 opposite bishops draw */
    int col[2] = {0, 0}; for (int i = 0; i < np; i++) if ((bd[pcs[i]] & 7) == B) col[colourOf(bd[pcs[i]])] = ((pcs[i] & 7) + (pcs[i] >> 3)) & 1;
    if (col[0] != col[1]) { v[0] /= 2; v[1] /= 2; }
  }
  for (int c = 0; c < 2; c++) { int pawns = 0; for (int f = 1; f <= 8; f++) pawns += cnt[c][f]; if (!pawns && big[c] <= 300 && v[c] > v[!c]) v[c] = v[!c]; }
  int d = v[0] - v[1];
  return (stm ? -d : d) + 5;
}

static int tuned;
static int judge5(void) {
  return tuned ? evaluate() : judgeCourse();
}

static int hist5[4096], kill5[200], line5[200], nline;
static u32 line_[200];
static int worth5(int m, int ply, int known) {
  if (m == known) return 10000000;
  int cap = bd[mvTo(m)] & 7;
  if (cap && VALS[cap] < VALS[bd[mvFrom(m)] & 7] && seeMove(m) < 0) return -1000000 + VALS[cap];   /* a capture that loses is looked at last */
  if (cap || mvFlag(m) == 2) return 1000000 + (cap ? VALS[cap] : 100) * 10 - VALS[bd[mvFrom(m)] & 7];
  if (mvPromo(m) == Q) return 900000;
  if (ply < 200 && kill5[ply] == m) return 800000;
  return hist5[m & 4095];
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
  if (!inC) { best = judge5(); if (best >= beta || ply > 40) return best; if (best > alpha) alpha = best; }
  else if (ply > 60) return judge5();
  int ms[256], sc[256], legal = 0, n = gen(ms, !inC, 0);
  for (int i = 0; i < n; i++) sc[i] = worth5(ms[i], ply, known);
  for (int i = 0; i < n; i++) {
    next5(ms, sc, i, n); int m = ms[i];
    if (!inC) { int cap = bd[mvTo(m)] & 7; if (!cap && mvFlag(m) != 2 && mvPromo(m) != Q) continue; if (cap && VALS[cap] < VALS[bd[mvFrom(m)] & 7] && seeMove(m) < 0) continue; }
    make(m); if (inCheck(c)) { unmake(); continue; }
    legal++; int v = -quiet5(-beta, -alpha, ply + 1); unmake();
    if (stop_) return 0;
    if (v > best) { best = v; if (v > alpha) { alpha = v; bm = m; } if (v >= beta) break; }
  }
  if (inC && !legal) return -MATE + ply;
  store(bm, best, 0, 0, best >= beta ? LOWER : best <= a0 ? UPPER : EXACT, ply);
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
  int pv_ = beta - alpha > 1, stand = inC ? -INF : judge5(), pieces = occ[c] & ~(pawnBB[c] | kingBB[c]) ? 1 : 0;
  if (!pv_ && !inC && iabs(beta) < MATE - 1000) {
    if (depth <= 4 && stand - 120 * depth >= beta) return stand;          /* so far ahead that he cannot make it up */
    if (depth >= 3 && pieces && stand >= beta && ply && line_[ply - 1] == 0) {   /* "what if I do nothing?" still good: stop */
      line_[ply] = 1; makeNull(); int v = -look5(depth - 3 - depth / 4, -beta, -beta + 1, ply + 1); unmakeNull();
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
    line_[ply] = 0;
    if (quietM && ntried < 64) tried[ntried++] = m;
    int v;
    if (legal == 1) v = -look5(depth - 1, -beta, -alpha, ply + 1);
    else {
      int less = 0;                                                       /* the unlikely moves get a shorter look first */
      if (depth >= 3 && quietM && !inC && !check && legal > 3 && m != kill5[ply]) { less = 1 + (31 - __builtin_clz(depth)) * (31 - __builtin_clz(legal)) / 4; if (pv_ && less > 1) less--; if (hist5[m & 4095] > 2000 && less > 1) less--; if (less > depth - 2) less = depth - 2; }
      v = -look5(depth - 1 - less, -alpha - 1, -alpha, ply + 1);          /* "is it better than my best?" */
      if (!stop_ && v > alpha && less) v = -look5(depth - 1, -alpha - 1, -alpha, ply + 1);
      if (!stop_ && v > alpha && v < beta) v = -look5(depth - 1, -beta, -alpha, ply + 1);
    }
    unmake();
    if (stop_) return 0;
    if (v > best) {
      best = v; bestM = m; if (v > alpha) alpha = v;
      if (v >= beta) { if (quietM) { kill5[ply] = m; hist5[m & 4095] += depth * depth; for (int k = 0; k < ntried - 1; k++) hist5[tried[k] & 4095] -= depth * depth; if (hist5[m & 4095] > 700000) for (int k = 0; k < 4096; k++) hist5[k] /= 2; } break; }
    }
  }
  if (!legal) return inC ? -MATE + ply : 0;
  store(bestM, best, 0, imin(depth, 120), best >= beta ? LOWER : best <= a0 ? UPPER : EXACT, ply);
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
  __builtin_memset(kill5, 0, sizeof kill5); __builtin_memset(hist5, 0, sizeof hist5); __builtin_memset(line_, 0, sizeof line_);
  static int roots[256], val[256], ex[256], cv[256], cx[256], sc[256];
  int nr = legalMoves(roots, 1);
  for (int i = 0; i < nr; i++) { sc[i] = worth5(roots[i], 0, 0); for (int j = 0; j < in[1100]; j++) if ((roots[i] & 32767) == in[1101 + j]) sc[i] += 2000000; val[i] = -INF; ex[i] = 0; }
  for (int i = 0; i < nr; i++) next5(roots, sc, i, nr);
  int depthDone = 0;
  for (int d = 1; d <= 60 && !stop_ && nr; d++) {
    int top = -INF, done = 0;
    noStop = d == 1;
    for (int i = 0; i < nr; i++) {
      make(roots[i]);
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
