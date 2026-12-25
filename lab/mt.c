/* Fast match of two builds of the calculation (shared libraries), without the course's rules.
 *   mt <a.so> <netA|-> <b.so> <netB|-> <ms per move, or -nodes> <seconds> <processes> <seed> <openings.txt>
 * Every opening (book line + 2-4 random moves, checked to be balanced) is played with both colours. */
#define _GNU_SOURCE
#include <time.h>
double now(void) { struct timespec t; clock_gettime(CLOCK_MONOTONIC, &t); return t.tv_sec * 1e3 + t.tv_nsec / 1e6; }
#include "../app/engines/adam2/wasm/adam-search.c"
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <math.h>
#include <dlfcn.h>
#include <sys/mman.h>
#include <sys/wait.h>
typedef struct { int *(*input)(void); int *(*analyse)(double, double, int, int, int); int *in; } Eng;
static Eng load(const char *so, const char *net) {
  char t[256]; sprintf(t, "/tmp/mt_%d_%d.so", getpid(), rand()); char cmd[700]; sprintf(cmd, "cp %s %s", so, t); if (system(cmd)) exit(1);
  void *h = dlopen(t, RTLD_NOW | RTLD_LOCAL); if (!h) { puts(dlerror()); exit(1); } unlink(t);
  Eng e = {dlsym(h, "input"), dlsym(h, "analyse")}; e.in = e.input();
  if (net[0] != '-') { short *(*ni)(void) = dlsym(h, "netInput"); int (*ln)(int) = dlsym(h, "loadNet"); FILE *f = fopen(net, "rb"); if (!f || fread(ni(), 1, ln(0), f) != ln(0)) { puts("bad net"); exit(1); } fclose(f); ln(1); }
  return e;
}
static u64 rs; static u64 r64(void) { rs ^= rs << 13; rs ^= rs >> 7; rs ^= rs << 17; return rs * 0x2545F4914F6CDD1DULL; }
static void uciOf(int m, char *o) { int f = mvFrom(m), t = mvTo(m); o[0] = 'a' + (f & 7); o[1] = '1' + (f >> 3); o[2] = 'a' + (t & 7); o[3] = '1' + (t >> 3); o[4] = mvPromo(m) ? " pnbrqk"[mvPromo(m)] : 0; o[5] = 0; }
static int findUci(const char *u) { int ms[256], n = legalMoves(ms, 1); char b[8]; for (int i = 0; i < n; i++) { uciOf(ms[i], b); if (!strcmp(b, u)) return ms[i]; } return 0; }
static void startpos(void) {
  init(); static const int back[8] = {R, N, B, Q, K, B, N, R};
  for (int i = 0; i < 64; i++) in[i] = 0;
  for (int f = 0; f < 8; f++) { in[f] = back[f]; in[8 + f] = P; in[48 + f] = P | BLACK; in[56 + f] = back[f] | BLACK; }
  in[64] = 0; in[65] = 15; in[66] = -1; in[67] = 0; setup();
}
static u32 hs[1200]; static int nh, op[64], nop;
static int *ask(Eng *e, double lim) {
  for (int i = 0; i < 64; i++) e->in[i] = bd[i]; e->in[64] = stm; e->in[65] = castle; e->in[66] = ep; e->in[67] = half_; e->in[1100] = -1;
  int nr = imin(nh, half_); e->in[68] = nr; for (int i = 0; i < nr; i++) e->in[69 + i] = (int)hs[nh - nr + i];
  return lim > 0 ? e->analyse(lim, 1e15, 0, 64, 1) : e->analyse(1e12, -lim, 0, 64, 1);
}
int main(int c, char **v) {
  double lim = atof(v[5]), end = now() + atof(v[6]) * 1000; int np = atoi(v[7]); static char ops[4096][256]; int nops = 0;
  FILE *f = fopen(v[9], "r"); while (nops < 4096 && fgets(ops[nops], 256, f)) nops++; fclose(f);
  volatile int *R5 = mmap(0, 4096, PROT_READ | PROT_WRITE, MAP_SHARED | MAP_ANONYMOUS, -1, 0);         /* pairs by score 0..4 */
  volatile double *dn = (double *)(R5 + 256);
  for (int k = 0; k < np; k++) if (!fork()) {
    srand(getpid()); rs = strtoull(v[8], 0, 10) * 1000003 + k * 7919 + 88172645463325252ULL; for (int i = 0; i < 20; i++) r64();
    Eng e[2] = {load(v[1], v[2]), load(v[3], v[4])};
    while (now() < end) {
      startpos(); nh = nop = 0; char t[256]; strcpy(t, ops[r64() % nops]); int bad = 0;
      for (char *q = strtok(t, " \n"); q; q = strtok(0, " \n")) { int m = findUci(q); if (!m) break; op[nop++] = m; make(m); }
      for (int i = 0, q = 2 + r64() % 3; i < q && !bad; i++) { int ms[256], n = legalMoves(ms, 1); if (!n) bad = 1; else { op[nop++] = ms[r64() % n]; make(op[nop - 1]); } }
      int ms[256]; if (bad || !legalMoves(ms, 1)) continue;
      int a = ask(&e[0], -20000)[1], b = ask(&e[1], -20000)[1]; if (iabs(a) > 120 || iabs(b) > 120) continue;
      int pair = 0;
      for (int g = 0; g < 2; g++) {
        startpos(); nh = 0; for (int i = 0; i < nop; i++) { hs[nh++] = h1_; make(op[i]); }
        int res = 0, n = 0, bigs = 0;                                                       /* for white */
        for (;; n++) {
          int k2 = legalMoves(ms, 1); if (!k2) { res = inCheck(stm) ? (stm ? 1 : -1) : 0; break; }
          int rp = 0; for (int i = nh - 2; i >= 0 && i >= nh - half_; i -= 2) if (hs[i] == h1_) rp++;
          if (half_ >= 100 || rp >= 2 || n > 400 || POP(occ[0] | occ[1]) == 2) break;
          int w = stm ^ g; int *o = ask(&e[w], lim), m = o[0], ok = 0, val = stm ? -o[1] : o[1]; for (int i = 0; i < k2; i++) ok |= ms[i] == m; if (!ok) { printf("illegal by %d\n", w); m = ms[0]; }
          bigs = val > 1000 ? (bigs > 0 ? bigs + 1 : 1) : val < -1000 ? (bigs < 0 ? bigs - 1 : -1) : 0; if (iabs(bigs) >= 6) { res = bigs > 0 ? 1 : -1; break; }
          dn[w] += o[2]; dn[2 + w]++; hs[nh++] = h1_; make(m);
        }
        pair += (g ? -res : res) + 1;
      }
      __sync_fetch_and_add(&R5[pair], 1);
    }
    _exit(0);
  }
  while (wait(0) > 0) ;
  double n = 0, s = 0, q = 0; for (int i = 0; i < 5; i++) { n += R5[i]; s += R5[i] * i / 4.; } s /= n; for (int i = 0; i < 5; i++) q += R5[i] * (i / 4. - s) * (i / 4. - s); double se = sqrt(q / n / n);
#define EL(p) (-400 * log10(1 / (p) - 1))
  printf("%.0f games  pairs %d %d %d %d %d  %.1f%%  Elo %+.0f [%+.0f, %+.0f]  depth %.1f v %.1f\n", 2 * n, R5[0], R5[1], R5[2], R5[3], R5[4], 100 * s, EL(s), EL(s - 1.96 * se), EL(s + 1.96 * se), dn[0] / dn[2], dn[1] / dn[3]);
}
