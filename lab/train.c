/* Trains Adam's new judgement: (768, board mirrored so that my king is on a-d) -> H x 2 -> 8 outputs by number of men.
 *   train <out.net> <millions of positions> <lr0> <lr1> <lambda> <init.net|-> <li.bin> <share of sp> <sp.bin>
 * Data: 32-byte records (gen.c). Targets: Stockfish's value as a winning chance, mixed with the game's result where there is one. */
#define _GNU_SOURCE
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <pthread.h>
#include <sys/mman.h>
#include <sys/stat.h>
#include <fcntl.h>
#include <time.h>
#ifndef H
#define H 256
#endif
#define NB 8
#define KS 0.00368208f
#define BATCH 16384
#define MAXT 16
typedef unsigned long long u64;
#pragma pack(push, 1)
typedef struct { u64 occ; unsigned char pc[16]; short sc; signed char res; unsigned char flags; unsigned short ply; unsigned char castle, ep; } Rec;
#pragma pack(pop)
#define NP (768 * H + H + 2 * H * NB + NB)
typedef struct { float fw[768][H], fb[H], ow[NB][2 * H], ob[NB]; } Net;
static Net net, m1, m2; static Net *gr[MAXT];
static double lossT[MAXT];
static int nth = 4; static float lam = 0.8f;
static const Rec *batch[BATCH];
static inline int feats(const Rec *r, int (*ix)[32], int *nn) {
  int k[2] = {0, 0}, n = 0, sq[32], pc[32];
  for (u64 o = r->occ; o; o &= o - 1, n++) { sq[n] = __builtin_ctzll(o); pc[n] = r->pc[n >> 1] >> (n & 1 ? 4 : 0) & 15; if ((pc[n] & 7) == 6) k[pc[n] >> 3] = sq[n]; }
  int stm = r->flags & 1;
  for (int s = 0; s < 2; s++) {
    int c = s ? stm ^ 1 : stm, x = (c ? 56 : 0) ^ ((k[c] & 7) > 3 ? 7 : 0);
    for (int i = 0; i < n; i++) ix[s][i] = (((pc[i] >> 3) ^ c) * 6 + (pc[i] & 7) - 1) * 64 + (sq[i] ^ x);
  }
  *nn = n; return (n - 1) / 4;
}
static float target(const Rec *r, float *w) {
  float y = 1 / (1 + expf(-KS * r->sc)); *w = 1;
  if (r->res != 2) y = lam * y + (1 - lam) * (r->res + 1) * 0.5f;
  return r->flags & 1 ? 1 - y : y;
}
static double one(const Rec *r, Net *g) {
  int ix[2][32], n; int b = feats(r, ix, &n);
  float a[2 * H] __attribute__((aligned(64))), d[2 * H] __attribute__((aligned(64)));
  for (int s = 0; s < 2; s++) { float *q = a + s * H; memcpy(q, net.fb, sizeof net.fb); for (int i = 0; i < n; i++) { const float *w = net.fw[ix[s][i]]; for (int j = 0; j < H; j++) q[j] += w[j]; } }
  float o = net.ob[b]; const float *ow = net.ow[b];
  for (int j = 0; j < 2 * H; j++) { float v = a[j] < 0 ? 0 : a[j] > 1 ? 1 : a[j]; d[j] = v; o += v * v * ow[j]; }
  float w, y = target(r, &w), p = 1 / (1 + expf(-o)), e = p - y; double L = e * e;
  if (!g) return L;
  float go = 2 * e * p * (1 - p); g->ob[b] += go; float *gw = g->ow[b];
  for (int j = 0; j < 2 * H; j++) { float v = d[j]; gw[j] += go * v * v; d[j] = v > 0 && v < 1 ? go * ow[j] * 2 * v : 0; }
  for (int s = 0; s < 2; s++) { float *q = d + s * H; for (int j = 0; j < H; j++) g->fb[j] += q[j]; for (int i = 0; i < n; i++) { float *z = g->fw[ix[s][i]]; for (int j = 0; j < H; j++) z[j] += q[j]; } }
  return L;
}
static pthread_barrier_t b0, b1, b2; static int quit; static float lr; static long step;
static void *work(void *v) {
  int t = (int)(long)v;
  for (;;) {
    pthread_barrier_wait(&b0); if (quit) return 0;
    Net *g = gr[t]; memset(g, 0, sizeof *g); double L = 0;
    for (int i = BATCH * t / nth; i < BATCH * (t + 1) / nth; i++) L += one(batch[i], g);
    lossT[t] = L; pthread_barrier_wait(&b1);
    float *P = (float *)&net, *A = (float *)&m1, *B = (float *)&m2; int lo = (long)NP * t / nth, hi = (long)NP * (t + 1) / nth;
    float c1 = 1 - powf(0.9f, step), c2 = 1 - powf(0.999f, step), l = lr / c1, ic = 1 / c2; const int cl = 769 * H, ce = 769 * H + 2 * H * NB;
    for (int i = lo; i < hi; i++) {
      float s = 0; for (int k = 0; k < nth; k++) s += ((float *)gr[k])[i]; s /= BATCH;
      A[i] = 0.9f * A[i] + 0.1f * s; B[i] = 0.999f * B[i] + 0.001f * s * s;
      float x = P[i] - l * A[i] / (sqrtf(B[i] * ic) + 1e-8f);
      if (i < ce || i < cl) x = x > 1.98f ? 1.98f : x < -1.98f ? -1.98f : x; P[i] = x;
    }
    pthread_barrier_wait(&b2);
  }
}
typedef struct { const Rec *r; long n, at; } Src;
static Src openF(const char *f) { int fd = open(f, O_RDONLY); struct stat s; fstat(fd, &s); Src q = {mmap(0, s.st_size, PROT_READ, MAP_SHARED, fd, 0), s.st_size / 32, 0}; madvise((void *)q.r, s.st_size, MADV_SEQUENTIAL); return q; }
static u64 rs = 88172645463325252ULL; static u64 r64(void) { rs ^= rs << 13; rs ^= rs >> 7; rs ^= rs << 17; return rs; }
static double nowS(void) { struct timespec t; clock_gettime(CLOCK_MONOTONIC, &t); return t.tv_sec + t.tv_nsec / 1e9; }
static void save(const char *f) { FILE *o = fopen(f, "wb"); fwrite(&net, sizeof net, 1, o); fclose(o); }
int main(int c, char **v) {
  long steps = (long)(atof(v[2]) * 1e6 / BATCH); float l0 = atof(v[3]), l1 = atof(v[4]); lam = atof(v[5]);
  Src li = openF(v[7]), sp = {0}; double ps = c > 8 ? atof(v[8]) : 0; if (ps > 0) sp = openF(v[9]);
  if (getenv("THREADS")) nth = atoi(getenv("THREADS"));
  if (v[6][0] != '-') { FILE *f = fopen(v[6], "rb"); if (fread(&net, sizeof net, 1, f) != 1) return 1; fclose(f); }
  else { float *P = (float *)&net; for (int i = 0; i < 768 * H; i++) P[i] = ((r64() >> 40) / 16777216.f - .5f) * 0.2f; for (int b = 0; b < NB; b++) for (int j = 0; j < 2 * H; j++) net.ow[b][j] = ((r64() >> 40) / 16777216.f - .5f) * 0.1f; }
  const long HV = li.n > 4000000 ? 262144 : li.n / 10; li.at = HV; long hs = sp.n > 2000000 ? 131072 : sp.n / 10; sp.at = hs;
  long nsp = (long)(BATCH * ps);
  for (int i = 0; i < nth; i++) gr[i] = aligned_alloc(64, sizeof(Net) + 64);
  pthread_barrier_init(&b0, 0, nth + 1); pthread_barrier_init(&b1, 0, nth); pthread_barrier_init(&b2, 0, nth + 1);
  pthread_t th[MAXT]; for (long i = 0; i < nth; i++) pthread_create(&th[i], 0, work, (void *)i);
  double t0 = nowS(), L = 0; long ln = 0;
  for (step = 1; step <= steps; step++) {
    lr = l0 * powf(l1 / l0, (float)step / steps); if (step < 200) lr *= step / 200.f;
    for (int i = 0; i < BATCH; i++) { Src *s = i < nsp ? &sp : &li; for (;;) { const Rec *r = &s->r[s->at++]; if (s->at >= s->n) s->at = s == &sp ? hs : HV; if (s == &sp && (r->flags & 6 || r->sc > 2500 || r->sc < -2500)) continue; batch[i] = r; break; } }
    pthread_barrier_wait(&b0); pthread_barrier_wait(&b2);
    for (int i = 0; i < nth; i++) L += lossT[i]; ln += BATCH;
    if (step % (steps / 40 + 1) == 0 || step == steps) {
      double V = 0, W = 0; long nw = 0; for (long i = 0; i < HV; i += 4) V += one(&li.r[i], 0); for (long i = 0; i < hs; i += 2) if (!(sp.r[i].flags & 6)) W += one(&sp.r[i], 0), nw++;
      printf("%5.1fM lr %.5f train %.6f held %.6f sp %.6f %.2fM/s\n", step * (double)BATCH / 1e6, lr, L / ln, V / (HV / 4), nw ? W / nw : 0, step * (double)BATCH / 1e6 / (nowS() - t0)); fflush(stdout); L = ln = 0; save(v[1]);
    }
  }
  quit = 1; pthread_barrier_wait(&b0); return 0;
}
