/* Adam against Adam, with Stockfish judging every position.
 *   gen <stockfish> <seconds> <seed> <adamNodes> <sfNodes> <out prefix> [openings.txt]
 * <prefix>.bin: one record per position (Rec); <prefix>.txt: one line per game: result, first ply of play, moves, Stockfish values. */
#include <time.h>
double now(void) { struct timespec t; clock_gettime(CLOCK_MONOTONIC, &t); return t.tv_sec * 1e3 + t.tv_nsec / 1e6; }
#include "../app/engines/adam2/wasm/adam-search.c"
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <signal.h>
#pragma pack(push, 1)
typedef struct { u64 occ; unsigned char pc[16]; short sc; signed char res; unsigned char flags; unsigned short ply; unsigned char castle, ep; } Rec;   /* 32 bytes; sc, res from white; flags: 1 black to move, 2 check, 4 best move takes or promotes, 8 the move played takes */
#pragma pack(pop)
static FILE *fi, *fo;
static u64 rs;
static u64 r64(void) { rs ^= rs << 13; rs ^= rs >> 7; rs ^= rs << 17; return rs * 0x2545F4914F6CDD1DULL; }
static void uciOf(int m, char *o) { int f = mvFrom(m), t = mvTo(m); o[0] = 'a' + (f & 7); o[1] = '1' + (f >> 3); o[2] = 'a' + (t & 7); o[3] = '1' + (t >> 3); o[4] = mvPromo(m) ? " pnbrqk"[mvPromo(m)] : 0; o[5] = 0; }
static void fenOf(char *o) {
  for (int r = 7; r >= 0; r--) { int e = 0; for (int f = 0; f < 8; f++) { int p = bd[r * 8 + f]; if (!p) { e++; continue; } if (e) { *o++ = '0' + e; e = 0; } char c = " pnbrqk"[p & 7]; *o++ = p & 8 ? c : c - 32; } if (e) *o++ = '0' + e; if (r) *o++ = '/'; }
  *o++ = ' '; *o++ = stm ? 'b' : 'w'; *o++ = ' ';
  if (!castle) *o++ = '-'; else { if (castle & 1) *o++ = 'K'; if (castle & 2) *o++ = 'Q'; if (castle & 4) *o++ = 'k'; if (castle & 8) *o++ = 'q'; }
  *o++ = ' '; if (ep < 0) *o++ = '-'; else { *o++ = 'a' + (ep & 7); *o++ = '1' + (ep >> 3); }
  sprintf(o, " %d 1", half_);
}
static void startSf(const char *path) {
  int a[2], b[2]; if (pipe(a) || pipe(b)) exit(1);
  if (!fork()) { dup2(a[0], 0); dup2(b[1], 1); close(a[1]); close(b[0]); execl(path, path, (char *)0); _exit(1); }
  close(a[0]); close(b[1]); fo = fdopen(a[1], "w"); fi = fdopen(b[0], "r");
  fprintf(fo, "uci\nsetoption name Hash value 32\nisready\n"); fflush(fo);
  char l[8192]; while (fgets(l, sizeof l, fi)) if (!strncmp(l, "readyok", 7)) break;
}
/* Stockfish's value for the side to move (mate = 32000 - plies), and its best move */
static int askSf(int nodesN, char *best) {
  char f[128], l[8192]; fenOf(f); fprintf(fo, "position fen %s\ngo nodes %d\n", f, nodesN); fflush(fo);
  int v = 0;
  while (fgets(l, sizeof l, fi)) {
    char *s = strstr(l, " score "); if (s && !strstr(l, "bound")) { s += 7; if (*s == 'c') v = atoi(s + 3); else { int m = atoi(s + 5); v = m > 0 ? 32000 - 2 * m : -32000 - 2 * m; } }
    if (!strncmp(l, "bestmove", 8)) { sscanf(l + 9, "%7s", best); break; }
  }
  return v;
}
static int findUci(const char *u) { int ms[256], n = legalMoves(ms, 1); char b[8]; for (int i = 0; i < n; i++) { uciOf(ms[i], b); if (!strcmp(b, u)) return ms[i]; } return 0; }
static int snapB[64], sS, sC, sE, sH;
static void toIn(void) { for (int i = 0; i < 64; i++) in[i] = bd[i]; in[64] = stm; in[65] = castle; in[66] = ep; in[67] = half_; in[1100] = -1; }
static void startpos(void) {
  init(); static const int back[8] = {R, N, B, Q, K, B, N, R};
  for (int i = 0; i < 64; i++) in[i] = 0;
  for (int f = 0; f < 8; f++) { in[f] = back[f]; in[8 + f] = P; in[48 + f] = P | BLACK; in[56 + f] = back[f] | BLACK; }
  in[64] = 0; in[65] = 15; in[66] = -1; in[67] = 0; setup();
}
static Rec recs[1024]; static int mv_[1024], sf_[1024], nh; static u32 hs[1024];
int main(int argc, char **argv) {
  double end = now() + atof(argv[2]) * 1000; rs = strtoull(argv[3], 0, 10) * 0x9E3779B97F4A7C15ULL + 88172645463325252ULL; for (int i = 0; i < 20; i++) r64();
  int an = atoi(argv[4]), sn = atoi(argv[5]); char nm[512];
  static char ops[4096][256]; int nops = 0;
  if (argc > 7) { FILE *f = fopen(argv[7], "r"); while (nops < 4096 && fgets(ops[nops], 256, f)) nops++; fclose(f); }
  snprintf(nm, 512, "%s.bin", argv[6]); FILE *fb = fopen(nm, "wb"); snprintf(nm, 512, "%s.txt", argv[6]); FILE *ft = fopen(nm, "w");
  startSf(argv[1]);
  long total = 0, games = 0;
  while (now() < end) {
    startpos(); nh = 0; int n = 0; char best[8], u[8];
    if (nops && r64() % 3) { char t[256]; strcpy(t, ops[r64() % nops]); for (char *q = strtok(t, " \n"); q; q = strtok(0, " \n")) { int m = findUci(q); if (!m) break; hs[nh++] = h1_; mv_[n] = m; sf_[n++] = 0; make(m); } }
    int rnd_ = nh ? 1 + r64() % 3 : 5 + r64() % 5, bad = 0;
    for (int i = 0; i < rnd_; i++) { int ms[256], k = legalMoves(ms, 1); if (!k) { bad = 1; break; } int m = ms[r64() % k]; hs[nh++] = h1_; mv_[n] = m; sf_[n++] = 0; make(m); }
    if (bad) continue;
    { int ms[256]; if (!legalMoves(ms, 1)) continue; }
    int first = n, v0 = askSf(sn, best); if (v0 > 250 || v0 < -250) continue;
    int res = 0, big = 0, drawn = 0;
    for (;;) {
      int ms[256], k = legalMoves(ms, 1);
      if (!k) { res = inCheck(stm) ? (stm ? 1 : -1) : 0; break; }
      int reps_ = 0; for (int i = nh - 2; i >= 0 && i >= nh - half_; i -= 2) if (hs[i] == h1_) reps_++;
      if (half_ >= 100 || reps_ >= 2 || n >= 500) break;
      if (POP(occ[0] | occ[1]) == 2 || (POP(occ[0] | occ[1]) == 3 && (knightBB[0] | knightBB[1] | ((bqBB[0] | bqBB[1]) & ~(rqBB[0] | rqBB[1]))))) break;
      int v = askSf(sn, best), wv = stm ? -v : v;
      big = v > 1200 || v < -1200 ? big + 1 : 0;
      drawn = n > 100 && v > -8 && v < 8 ? drawn + 1 : 0;
      if (big >= 6) { res = wv > 0 ? 1 : -1; break; }
      if (drawn >= 16) break;
      Rec *r = &recs[n]; memset(r, 0, 32); r->occ = occ[0] | occ[1]; int j = 0;
      for (u64 o = r->occ; o; o &= o - 1, j++) r->pc[j >> 1] |= bd[LSB(o)] << (j & 1 ? 4 : 0);
      r->sc = wv; r->ply = n; r->castle = castle; r->ep = ep < 0 ? 255 : ep;
      int bm = findUci(best); r->flags = (stm ? 1 : 0) | (inCheck(stm) ? 2 : 0) | (bm && (bd[mvTo(bm)] || mvPromo(bm) || mvFlag(bm) == 2) ? 4 : 0);
      toIn(); int nr = imin(nh, half_); in[68] = nr; for (int i = 0; i < nr; i++) in[69 + i] = (int)hs[nh - nr + i];
      int *o = analyse(1e12, an + (int)(r64() % (an / 2 + 1)), 0, 64, 1), m = o[0];
      setup();
      if (!m) m = bm;
      if (bd[mvTo(m)]) r->flags |= 8;
      mv_[n] = m; sf_[n] = wv; hs[nh++] = h1_; n++; make(m);
    }
    for (int i = first; i < n; i++) { recs[i].res = res; }
    fwrite(recs + first, 32, n - first, fb); total += n - first; games++;
    fprintf(ft, "%d %d", res, first); for (int i = 0; i < n; i++) { uciOf(mv_[i], u); fprintf(ft, " %s", u); if (i >= first) fprintf(ft, ",%d", sf_[i]); } fputc('\n', ft);
  }
  fprintf(fo, "quit\n"); fflush(fo); fclose(fb); fclose(ft);
  fprintf(stderr, "%ld games %ld positions\n", games, total); (void)snapB; (void)sS; (void)sC; (void)sE; (void)sH;
  return 0;
}
