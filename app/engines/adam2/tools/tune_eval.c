/* Fits the weights of evaluate() (wasm/eval-weights.h) to Lichess games: the game results and the evaluations Lichess
 * publishes with its analysed games.
 *   gcc -O3 -march=native -DTRACE -I../wasm -o tune tune_eval.c -lm -lpthread && ./tune <epochs> games1.txt [games2.txt...] > eval-weights.h
 * One game per line: "1-0 1. e4 { [%eval 0.3] ... } ...". Every 8th game is held back to measure the fit. */
#include <time.h>
double now(void) { struct timespec t; clock_gettime(CLOCK_MONOTONIC, &t); return t.tv_sec * 1e3 + t.tv_nsec / 1e6; }
#include "adam-search.c"
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <pthread.h>
typedef struct { int at; short n; unsigned char phase, held; float y; } Pos_;      /* y: wanted score for white, 0..1 */
static Pos_ *ps; static int np_, capP; static unsigned short *fi; static signed char *fn; static long nf, capF;
static double w[2][W_N], g_[4][2][W_N], m1[2][W_N], m2[2][W_N];
#define SK 0.00368208
static void startpos(void) {
  init(); static const int back[8] = {R, N, B, Q, K, B, N, R};
  for (int i = 0; i < 64; i++) in[i] = 0;
  for (int f = 0; f < 8; f++) { in[f] = back[f]; in[8 + f] = P; in[48 + f] = P | BLACK; in[56 + f] = back[f] | BLACK; }
  in[64] = 0; in[65] = 15; in[66] = -1; in[67] = 0; setup();
}
static int san(const char *s) {
  int ms[256], n = legalMoves(ms, 1);
  if (s[0] == 'O') { int lng = !strncmp(s, "O-O-O", 5); for (int i = 0; i < n; i++) if (mvFlag(ms[i]) == 3 && ((mvTo(ms[i]) & 7) == 2) == lng) return ms[i]; return 0; }
  const char *q = strchr("PNBRQK", s[0]); int pt = q && s[0] ? (int)(q - "PNBRQK") + 1 : P, l = 0, pr = 0; char b[12];
  if (pt != P || s[0] == 'P') s++;
  for (; *s && l < 10; s++) { if (*s == '=') { pr = (int)(strchr("PNBRQK", s[1]) - "PNBRQK") + 1; break; } if ((*s >= 'a' && *s <= 'h') || (*s >= '1' && *s <= '8')) b[l++] = *s; }
  if (l < 2) return 0;
  int to = (b[l - 1] - '1') * 8 + b[l - 2] - 'a', ff = -1, fr = -1;
  for (int i = 0; i < l - 2; i++) if (b[i] >= 'a') ff = b[i] - 'a'; else fr = b[i] - '1';
  for (int i = 0; i < n; i++) { int f = mvFrom(ms[i]); if (mvTo(ms[i]) == to && (bd[f] & 7) == pt && mvPromo(ms[i]) == pr && (ff < 0 || (f & 7) == ff) && (fr < 0 || (f >> 3) == fr)) return ms[i]; }
  return 0;
}
static void add(double y, int held) {
  memset(trace_, 0, sizeof trace_); evalWhite();
  if (np_ == capP) ps = realloc(ps, sizeof(Pos_) * (capP = capP ? capP * 2 : 1 << 20));
  if (nf + W_N > capF) { capF = capF ? capF * 2 : 1 << 26; fi = realloc(fi, capF * 2); fn = realloc(fn, capF); }
  Pos_ *p = &ps[np_++]; p->at = (int)nf; p->n = 0; p->phase = tracePhase; p->held = held; p->y = y;
  for (int i = 0; i < W_N; i++) if (trace_[i]) { fi[nf] = i; fn[nf++] = trace_[i]; p->n++; }
}
static void game(char *L, int id) {
  double res = !strncmp(L, "1-0", 3) ? 1 : !strncmp(L, "0-1", 3) ? 0 : 0.5;
  startpos(); initEval(); int ply = 0; char *t = strchr(L, ' ') + 1;
  while (*t) {
    while (*t == ' ') t++;
    if (!*t || *t == '\n' || !strncmp(t, "1-0", 3) || !strncmp(t, "0-1", 3) || !strncmp(t, "1/2", 3)) break;
    if (*t >= '0' && *t <= '9') { while (*t && *t != ' ') t++; continue; }
    if (*t == '{') { t = strchr(t, '}'); if (!t) break; t++; continue; }
    char s[16]; int l = 0; while (*t && *t != ' ' && *t != '\n') { if (l < 15) s[l++] = *t; t++; } s[l] = 0;
    int m = san(s); if (!m) return;
    make(m); ply++; if (sp > 1500) return;
    char *e = strstr(t, "[%eval "), *nx = strchr(t, '}'); if (!e || !nx || e > nx) continue;
    if (e[7] == '#' || ply < 10 || 0 || inCheck(stm)) continue;
    double cp = atof(e + 7) * 100; if (fabs(cp) > 1200) continue;
    int v = evaluate(); nodes = 0; age_ = 0; deadline = 1e18; maxNodes = 1e18; stop_ = 0;
    for (int i = 0; i < 1; i++) { int sv = sp; st[0] = st[0]; int q = qs(-INF, INF, 0); sp = sv; if (iabs(q - fade(v)) > 0) goto skip; }   /* quiet positions only */
    add(0.65 / (1 + exp(-SK * cp)) + 0.35 * res, id % 8 == 0);
    skip:;
  }
}
static double err[4][2]; static long cntE[4][2]; static int grad;
static void *lane(void *a) {
  int k = (int)(long)a; memset(g_[k], 0, sizeof g_[k]); err[k][0] = err[k][1] = 0; cntE[k][0] = cntE[k][1] = 0;
  for (int i = (long)np_ * k / 4; i < (long)np_ * (k + 1) / 4; i++) {
    Pos_ *p = &ps[i]; double a1 = p->phase / 24.0, a2 = 1 - a1, v = 0;
    for (int j = p->at; j < p->at + p->n; j++) v += fn[j] * (w[0][fi[j]] * a1 + w[1][fi[j]] * a2);
    double s = 1 / (1 + exp(-SK * v)), d = s - p->y; err[k][p->held] += d * d; cntE[k][p->held]++;
    if (!p->held) { double c = d * s * (1 - s); for (int j = p->at; j < p->at + p->n; j++) { g_[k][0][fi[j]] += c * a1 * fn[j]; g_[k][1][fi[j]] += c * a2 * fn[j]; } }
  }
  return 0;
}
int main(int argc, char **argv) {
  int epochs = atoi(argv[1]); static char L[1 << 17]; int id = 0;
  for (int a = 2; a < argc; a++) { FILE *f = fopen(argv[a], "r"); while (fgets(L, sizeof L, f)) if (strchr(L, '\n')) game(L, id++); fclose(f); }
  fprintf(stderr, "%d games, %d quiet positions, %.1f terms each\n", id, np_, (double)nf / np_);
  static double w0[2][W_N];
  for (int i = 0; i < W_N; i++) { w0[0][i] = w[0][i] = WMG[i]; w0[1][i] = w[1][i] = WEG[i]; }
  for (int e = 1; e <= epochs; e++) {
    pthread_t th[4]; for (long k = 0; k < 4; k++) pthread_create(&th[k], 0, lane, (void *)k); for (int k = 0; k < 4; k++) pthread_join(th[k], 0);
    double E[2] = {0, 0}; long C[2] = {0, 0}; for (int k = 0; k < 4; k++) for (int h = 0; h < 2; h++) { E[h] += err[k][h]; C[h] += cntE[k][h]; }
    double lr = e < epochs / 2 ? 2.0 : e < epochs * 3 / 4 ? 0.7 : 0.2;
    for (int q = 0; q < 2; q++) for (int i = 0; i < W_N; i++) {
      double g = 0; for (int k = 0; k < 4; k++) g += g_[k][q][i];
      g = g / C[0] + 1e-9 * (w[q][i] - w0[q][i]);
      m1[q][i] = 0.9 * m1[q][i] + 0.1 * g; m2[q][i] = 0.999 * m2[q][i] + 0.001 * g * g;
      w[q][i] -= lr * (m1[q][i] / (1 - pow(0.9, e))) / (sqrt(m2[q][i] / (1 - pow(0.999, e))) + 1e-9);
    }
    if (e == 1 || e % 50 == 0) fprintf(stderr, "epoch %d fit %.6f held-back %.6f\n", e, E[0] / C[0], E[1] / C[1]);
  }
  for (int q = 0; q < 2; q++) { printf("static const short %s[W_N] = {", q ? "WEG" : "WMG"); for (int i = 0; i < W_N; i++) printf("%s%d", i ? "," : "", (int)lround(w[q][i])); printf("};\n"); }
}
