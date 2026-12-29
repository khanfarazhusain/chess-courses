/* Adam 5.0's calculation in C: the same way as ../adam5-calc.js, only faster, so that more positions are counted.
 * The board and the rules of chess come from Adam 2.0's file; its search, its tuned weights and its tricks are not used. */
#include "../../adam2/wasm/adam-search.c"

/* The judgement: a player's feel for a quiet position, as numbers. They are Adam 2.0's, fitted by computer on game results. */
static int judge5(void) {
  return evaluate();
}

static int hist5[4096], kill5[200], line5[200], nline;
static u32 line_[200];
static int worth5(int m, int ply, int known) {
  if (m == known) return 10000000;
  int cap = bd[mvTo(m)] & 7;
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
  int c = stm, inC = inCheck(c), best = -INF;
  if (!inC) { best = judge5(); if (best >= beta || ply > 40) return best; if (best > alpha) alpha = best; }
  else if (ply > 60) return judge5();
  int ms[256], sc[256], legal = 0, n = gen(ms, !inC, 0);
  for (int i = 0; i < n; i++) sc[i] = worth5(ms[i], ply, 0);
  for (int i = 0; i < n; i++) {
    next5(ms, sc, i, n); int m = ms[i];
    if (!inC) { int cap = bd[mvTo(m)] & 7; if (!cap && mvFlag(m) != 2 && mvPromo(m) != Q) continue; if (cap && VALS[cap] < VALS[bd[mvFrom(m)] & 7] && seeMove(m) < 0) continue; }
    make(m); if (inCheck(c)) { unmake(); continue; }
    legal++; int v = -quiet5(-beta, -alpha, ply + 1); unmake();
    if (stop_) return 0;
    if (v > best) { best = v; if (v > alpha) alpha = v; if (v >= beta) break; }
  }
  return inC && !legal ? -MATE + ply : best;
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
  int a0 = alpha, best = -INF, bestM = 0, legal = 0, quiets = 0, ms[256], sc[256], n = gen(ms, 0, 0);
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
    int v;
    if (legal == 1) v = -look5(depth - 1, -beta, -alpha, ply + 1);
    else {
      int less = 0;                                                       /* the unlikely moves get a shorter look first */
      if (depth >= 3 && quietM && !inC && !check && legal > 3 && m != kill5[ply]) less = legal > 15 && depth > 5 ? 3 : legal > 6 ? 2 : 1;
      v = -look5(depth - 1 - less, -alpha - 1, -alpha, ply + 1);          /* "is it better than my best?" */
      if (!stop_ && v > alpha && less) v = -look5(depth - 1, -alpha - 1, -alpha, ply + 1);
      if (!stop_ && v > alpha && v < beta) v = -look5(depth - 1, -beta, -alpha, ply + 1);
    }
    unmake();
    if (stop_) return 0;
    if (v > best) {
      best = v; bestM = m; if (v > alpha) alpha = v;
      if (v >= beta) { if (quietM) { kill5[ply] = m; hist5[m & 4095] += depth * depth; if (hist5[m & 4095] > 700000) for (int k = 0; k < 4096; k++) hist5[k] /= 2; } break; }
    }
  }
  if (!legal) return inC ? -MATE + ply : 0;
  store(bestM, best, 0, imin(depth, 120), best >= beta ? LOWER : best <= a0 ? UPPER : EXACT, ply);
  return best;
}
/* in: the position as for analyse; in[1100] = how many moves to look at first, in[1101..] those moves (from | to<<6 | promo<<12).
 * out: depth, nodes, count, then for every move: move, value, exact. */
EXPORT(think5) int *think5(double timeMs, int gate) {
  init(); initEval();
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
    int top = -INF;
    noStop = d == 1;
    for (int i = 0; i < nr; i++) {
      make(roots[i]);
      int floor_ = top == -INF ? -INF : top - gate;
      int v = half_ >= 100 || isRep() ? 0 : -look5(d - 1, -INF, -floor_, 1);
      unmake();
      if (stop_) break;
      cv[i] = v; cx[i] = v > floor_; if (v > top) top = v;
    }
    if (stop_) break;
    for (int i = 0; i < nr; i++) { val[i] = cv[i]; ex[i] = cx[i]; }
    for (int i = 1; i < nr; i++) {                                 /* best first for the next round */
      int m = roots[i], v = val[i], x = ex[i], j = i - 1;
      while (j >= 0 && val[j] < v) { roots[j + 1] = roots[j]; val[j + 1] = val[j]; ex[j + 1] = ex[j]; j--; }
      roots[j + 1] = m; val[j + 1] = v; ex[j + 1] = x;
    }
    depthDone = d;
    if (top > MATE - 100 || now() - t0 > timeMs * 0.5) break;
  }
  out[0] = depthDone; out[1] = (int)nodes; out[2] = nr;
  for (int i = 0; i < nr; i++) { out[3 + 3 * i] = roots[i]; out[4 + 3 * i] = val[i]; out[5 + 3 * i] = ex[i]; }
  return out;
}
