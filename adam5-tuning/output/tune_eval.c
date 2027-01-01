/* Upgraded tuner for evaluate() (wasm/eval-weights.h) supporting 10M-100M+ positions:
 *   - 64-bit offsets, binary cache streaming + In-RAM fast mode when cache fits in RAM
 *   - Fast C PGN reader (--extract-pgn) + 64-bit Zobrist deduplication
 *   - SK fitting on (eval_cp, game_result), mini-batch multi-core Adam, held-back early stopping
 *
 * Build:
 *   gcc -O3 -march=native -DTRACE -Iapp/engines/adam2/wasm -o tune tune_eval.c -lm -lpthread
 *
 * Modes:
 *   ./tune --extract <max_pos> <cache.bin> <games.txt | ->
 *   ./tune --extract-pgn <max_pos> <min_elo> <min_time> <cache.bin>
 *   ./tune --fit-sk <cache.bin>
 *   ./tune --train <epochs> <sk> <cache.bin> [threads] > eval-weights.h
 */
#include <time.h>
double now(void) { struct timespec t; clock_gettime(CLOCK_MONOTONIC, &t); return t.tv_sec * 1e3 + t.tv_nsec / 1e6; }
#include "adam-search.c"
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <pthread.h>
#include <unistd.h>
#include <sys/stat.h>

#define DEFAULT_SK 0.00368208
#define DEDUP_BITS 23
#define DEDUP_SIZE (1ULL << DEDUP_BITS)
#define BATCH_POS  1000000
#define INRAM_MAX_BYTES (4ULL << 30) /* load entire cache into RAM if <= 4 GB */

typedef struct {
  short n;
  unsigned char phase;
  unsigned char held;
  float cp;
  float res; /* 0.0, 0.5, 1.0, or -1.0 if no game result */
} CacheHdr;

typedef struct {
  unsigned short idx;
  signed char val;
} CacheTerm;

typedef struct {
  long at;
  short n;
  unsigned char phase;
  unsigned char held;
  float y;
} Pos_;

static u64 *dedup_tab = NULL;
static long dedup_hits = 0;

static int seen_pos(u64 h) {
  if (!dedup_tab) {
    dedup_tab = (u64 *)calloc(DEDUP_SIZE, sizeof(u64));
    if (!dedup_tab) { fprintf(stderr, "OOM dedup_tab\n"); exit(1); }
  }
  if (!h) h = 1;
  u64 idx = h & (DEDUP_SIZE - 1);
  if (dedup_tab[idx] == h) { dedup_hits++; return 1; }
  dedup_tab[idx] = h;
  return 0;
}

static void startpos(void) {
  init();
  static const int back[8] = {R, N, B, Q, K, B, N, R};
  for (int i = 0; i < 64; i++) in[i] = 0;
  for (int f = 0; f < 8; f++) { in[f] = back[f]; in[8 + f] = P; in[48 + f] = P | BLACK; in[56 + f] = back[f] | BLACK; }
  in[64] = 0; in[65] = 15; in[66] = -1; in[67] = 0; setup();
}

static int san(const char *s) {
  int ms[256], n = legalMoves(ms, 1);
  if (s[0] == 'O') {
    int lng = !strncmp(s, "O-O-O", 5);
    for (int i = 0; i < n; i++) if (mvFlag(ms[i]) == 3 && ((mvTo(ms[i]) & 7) == 2) == lng) return ms[i];
    return 0;
  }
  const char *q = strchr("PNBRQK", s[0]);
  int pt = q && s[0] ? (int)(q - "PNBRQK") + 1 : P, l = 0, pr = 0;
  char b[12];
  if (pt != P || s[0] == 'P') s++;
  for (; *s && l < 10; s++) {
    if (*s == '=') {
      const char *pq = strchr("PNBRQK", s[1]);
      if (pq) pr = (int)(pq - "PNBRQK") + 1;
      break;
    }
    if ((*s >= 'a' && *s <= 'h') || (*s >= '1' && *s <= '8')) b[l++] = *s;
  }
  if (l < 2) return 0;
  int to = (b[l - 1] - '1') * 8 + b[l - 2] - 'a', ff = -1, fr = -1;
  for (int i = 0; i < l - 2; i++) if (b[i] >= 'a') ff = b[i] - 'a'; else fr = b[i] - '1';
  for (int i = 0; i < n; i++) {
    int f = mvFrom(ms[i]);
    if (mvTo(ms[i]) == to && (bd[f] & 7) == pt && mvPromo(ms[i]) == pr && (ff < 0 || (f & 7) == ff) && (fr < 0 || (f >> 3) == fr)) return ms[i];
  }
  return 0;
}

static long extracted_total = 0;
static long games_total = 0;

static void extract_movetext(const char *t, double res, long id, FILE *out, long max_pos) {
  startpos(); initEval();
  int ply = 0, taken = 0;
  int held = (id % 8 == 0) ? 1 : 0;
  while (*t && taken < 10 && extracted_total < max_pos) {
    while (*t == ' ' || *t == '\t' || *t == '\n' || *t == '\r') t++;
    if (!*t || !strncmp(t, "1-0", 3) || !strncmp(t, "0-1", 3) || !strncmp(t, "1/2", 3) || *t == '*') break;
    if (*t >= '0' && *t <= '9') { while (*t && *t != ' ' && *t != '\n' && *t != '\r') t++; continue; }
    if (*t == '{') {
      const char *nx = strchr(t, '}');
      if (!nx) break;
      t = nx + 1;
      continue;
    }
    char s[16]; int l = 0;
    while (*t && *t != ' ' && *t != '\t' && *t != '\n' && *t != '\r') { if (l < 15) s[l++] = *t; t++; }
    s[l] = 0;
    int m = san(s); if (!m) return;
    make(m); ply++; if (sp > 1500) return;

    while (*t == ' ' || *t == '\t') t++;
    if (*t != '{') continue;
    const char *nx = strchr(t, '}');
    if (!nx) break;
    const char *e = strstr(t, "[%eval ");
    if (e && e < nx && e[7] != '#' && ply >= 10 && !inCheck(stm)) {
      double cp = atof(e + 7) * 100.0;
      if (fabs(cp) <= 1200.0) {
        int v = evaluate(); nodes = 0; age_ = 0; deadline = 1e18; maxNodes = 1e18; stop_ = 0;
        int sv = sp;
        int q = qs(-INF, INF, 0);
        sp = sv;
        if (iabs(q - fade(v)) == 0) {
          u64 h = ((u64)h1_) | (((u64)h2_) << 32);
          if (!seen_pos(h)) {
            memset(trace_, 0, sizeof trace_);
            evalWhite();
            CacheTerm terms[W_N];
            short nt = 0;
            for (int i = 0; i < W_N; i++) {
              if (trace_[i]) { terms[nt].idx = (unsigned short)i; terms[nt].val = (signed char)trace_[i]; nt++; }
            }
            if (nt > 0) {
              CacheHdr hdr = { nt, (unsigned char)tracePhase, (unsigned char)held, (float)cp, (float)res };
              fwrite(&hdr, sizeof(hdr), 1, out);
              fwrite(terms, sizeof(CacheTerm), nt, out);
              taken++;
              extracted_total++;
              if ((extracted_total % 250000) == 0) {
                fprintf(stderr, "[pid=%d] extracted %ld positions (%ld games, %ld dups)...\n", (int)getpid(), extracted_total, games_total, dedup_hits);
              }
            }
          }
        }
      }
    }
    t = nx + 1;
  }
}

static void extract_game(char *L, long id, FILE *out, long max_pos) {
  double res = -1.0;
  if (!strncmp(L, "1-0", 3)) res = 1.0;
  else if (!strncmp(L, "0-1", 3)) res = 0.0;
  else if (!strncmp(L, "1/2", 3)) res = 0.5;
  char *t = strchr(L, ' ');
  if (!t) return;
  extract_movetext(t + 1, res, id, out, max_pos);
}

static int cmd_extract(long max_pos, const char *cache_path, int argc, char **argv, int start_arg) {
  FILE *out = fopen(cache_path, "wb");
  if (!out) { perror("fopen cache"); return 1; }
  setvbuf(out, NULL, _IOFBF, 1 << 20);
  static char L[1 << 17];
  for (int a = start_arg; a < argc && extracted_total < max_pos; a++) {
    FILE *f = !strcmp(argv[a], "-") ? stdin : fopen(argv[a], "r");
    if (!f) { perror(argv[a]); continue; }
    setvbuf(f, NULL, _IOFBF, 1 << 20);
    while (extracted_total < max_pos && fgets(L, sizeof L, f)) {
      if (strchr(L, '\n')) { extract_game(L, games_total++, out, max_pos); }
    }
    if (f != stdin) fclose(f);
  }
  fclose(out);
  fprintf(stderr, "DONE extract: %ld games, %ld unique quiet positions, %ld duplicates skipped\n", games_total, extracted_total, dedup_hits);
  return 0;
}

static int cmd_extract_pgn(long max_pos, int min_elo, int min_time, const char *cache_path) {
  FILE *out = fopen(cache_path, "wb");
  if (!out) { perror("fopen cache"); return 1; }
  setvbuf(out, NULL, _IOFBF, 1 << 20);
  setvbuf(stdin, NULL, _IOFBF, 1 << 20);
  static char line[1 << 16], mvbuf[1 << 18];
  int w_elo = 0, b_elo = 0, tc_base = 0, in_moves = 0, mvlen = 0;
  double res = -1.0;

  while (extracted_total < max_pos && fgets(line, sizeof line, stdin)) {
    size_t len = strlen(line);
    while (len > 0 && (line[len - 1] == '\n' || line[len - 1] == '\r')) line[--len] = 0;
    if (len == 0) {
      if (in_moves) {
        if (res >= 0.0 && w_elo >= min_elo && b_elo >= min_elo && tc_base >= min_time && strstr(mvbuf, "[%eval ")) {
          extract_movetext(mvbuf, res, games_total++, out, max_pos);
        }
        w_elo = b_elo = tc_base = in_moves = mvlen = 0;
        res = -1.0; mvbuf[0] = 0;
      }
      continue;
    }
    if (line[0] == '[') {
      if (!strncmp(line, "[WhiteElo \"", 11)) w_elo = atoi(line + 11);
      else if (!strncmp(line, "[BlackElo \"", 11)) b_elo = atoi(line + 11);
      else if (!strncmp(line, "[TimeControl \"", 14)) tc_base = atoi(line + 14);
      else if (!strncmp(line, "[Result \"", 9)) {
        if (!strncmp(line + 9, "1-0", 3)) res = 1.0;
        else if (!strncmp(line + 9, "0-1", 3)) res = 0.0;
        else if (!strncmp(line + 9, "1/2", 3)) res = 0.5;
        else res = -1.0;
      }
    } else {
      in_moves = 1;
      if (mvlen + (int)len + 2 < (int)sizeof(mvbuf)) {
        if (mvlen > 0) mvbuf[mvlen++] = ' ';
        memcpy(mvbuf + mvlen, line, len);
        mvlen += (int)len;
        mvbuf[mvlen] = 0;
      }
    }
  }
  if (in_moves && extracted_total < max_pos && res >= 0.0 && w_elo >= min_elo && b_elo >= min_elo && tc_base >= min_time && strstr(mvbuf, "[%eval ")) {
    extract_movetext(mvbuf, res, games_total++, out, max_pos);
  }
  fclose(out);
  fprintf(stderr, "DONE extract-pgn [pid=%d]: %ld games, %ld unique quiet positions, %ld duplicates skipped\n", (int)getpid(), games_total, extracted_total, dedup_hits);
  return 0;
}

static int cmd_fit_sk(const char *cache_path) {
  FILE *f = fopen(cache_path, "rb");
  if (!f) { perror("fopen cache"); return 1; }
  setvbuf(f, NULL, _IOFBF, 1 << 20);
  double sk = DEFAULT_SK;
  CacheHdr hdr;
  CacheTerm terms[W_N];
  for (int it = 0; it < 20; it++) {
    fseek(f, 0, SEEK_SET);
    double g = 0, h = 0, loss = 0;
    long n = 0;
    while (fread(&hdr, sizeof(hdr), 1, f) == 1) {
      if (fread(terms, sizeof(CacheTerm), hdr.n, f) != (size_t)hdr.n) break;
      if (hdr.res < 0) continue;
      double s = 1.0 / (1.0 + exp(-sk * hdr.cp));
      double d = s - hdr.res;
      double ds = s * (1.0 - s) * hdr.cp;
      loss += d * d;
      g += 2.0 * d * ds;
      h += 2.0 * ds * ds;
      n++;
    }
    if (!n || h <= 0) break;
    double step = g / h;
    sk -= step;
    if (sk < 0.001) sk = 0.001;
    if (sk > 0.01) sk = 0.01;
    if (fabs(step) < 1e-8) break;
    if (it == 19) fprintf(stderr, "SK fit on %ld positions: MSE=%.6f\n", n, loss / n);
  }
  fclose(f);
  printf("%.8f\n", sk);
  return 0;
}

/* ---------- Mini-batch Multi-threaded Adam (In-RAM fast path + disk streaming fallback) ---------- */
static Pos_ *ps = NULL;
static long np_ = 0, capP = 0;
static unsigned short *fi = NULL;
static signed char *fn = NULL;
static long nf = 0, capF = 0;

static int nthreads = 4;
static double sk_val = DEFAULT_SK;
static double w[2][W_N], w0[2][W_N], best_w[2][W_N], m1[2][W_N], m2[2][W_N];
static double **g_thr = NULL;
static double *err_thr = NULL;
static long *cnt_thr = NULL;

static long slice_lo = 0, slice_hi = 0;

static void *worker_grad(void *arg) {
  int k = (int)(long)arg;
  memset(g_thr[k], 0, sizeof(double) * 2 * W_N);
  err_thr[k * 2] = err_thr[k * 2 + 1] = 0.0;
  cnt_thr[k * 2] = cnt_thr[k * 2 + 1] = 0;
  long total = slice_hi - slice_lo;
  long lo = slice_lo + total * k / nthreads;
  long hi = slice_lo + total * (k + 1) / nthreads;
  for (long i = lo; i < hi; i++) {
    Pos_ *p = &ps[i];
    double a1 = p->phase / 24.0, a2 = 1.0 - a1, v = 0.0;
    long end = p->at + p->n;
    for (long j = p->at; j < end; j++) {
      int idx = fi[j];
      v += fn[j] * (w[0][idx] * a1 + w[1][idx] * a2);
    }
    double s = 1.0 / (1.0 + exp(-sk_val * v));
    double d = s - p->y;
    err_thr[k * 2 + p->held] += d * d;
    cnt_thr[k * 2 + p->held]++;
    if (!p->held) {
      double c = d * s * (1.0 - s);
      double c1 = c * a1, c2 = c * a2;
      double *g0 = g_thr[k], *g1 = g_thr[k] + W_N;
      for (long j = p->at; j < end; j++) {
        int idx = fi[j];
        signed char val = fn[j];
        g0[idx] += c1 * val;
        g1[idx] += c2 * val;
      }
    }
  }
  return NULL;
}

static long load_chunk(FILE *f, double sk, long limit) {
  np_ = 0; nf = 0;
  CacheHdr hdr;
  CacheTerm terms[W_N];
  while ((limit <= 0 || np_ < limit) && fread(&hdr, sizeof(hdr), 1, f) == 1) {
    if (fread(terms, sizeof(CacheTerm), hdr.n, f) != (size_t)hdr.n) break;
    if (np_ >= capP) {
      capP = capP ? capP * 2 : BATCH_POS;
      ps = (Pos_ *)realloc(ps, sizeof(Pos_) * capP);
      if (!ps) { fprintf(stderr, "OOM ps\n"); exit(1); }
    }
    while (nf + hdr.n > capF) {
      capF = capF ? capF * 2 : (1L << 26);
      fi = (unsigned short *)realloc(fi, sizeof(unsigned short) * capF);
      fn = (signed char *)realloc(fn, sizeof(signed char) * capF);
      if (!fi || !fn) { fprintf(stderr, "OOM fi/fn\n"); exit(1); }
    }
    double s_cp = 1.0 / (1.0 + exp(-sk * hdr.cp));
    double y = (hdr.res >= 0.0f) ? (0.65 * s_cp + 0.35 * hdr.res) : s_cp;
    ps[np_++] = (Pos_){ nf, hdr.n, hdr.phase, hdr.held, (float)y };
    for (int i = 0; i < hdr.n; i++) {
      fi[nf] = terms[i].idx;
      fn[nf] = terms[i].val;
      nf++;
    }
  }
  return np_;
}

static int cmd_train(int epochs, double sk, const char *cache_path, int threads) {
  nthreads = threads > 0 ? threads : (int)sysconf(_SC_NPROCESSORS_ONLN);
  if (nthreads < 1) nthreads = 1;
  if (nthreads > 64) nthreads = 64;
  sk_val = sk;

  g_thr = (double **)malloc(sizeof(double *) * nthreads);
  for (int k = 0; k < nthreads; k++) g_thr[k] = (double *)malloc(sizeof(double) * 2 * W_N);
  err_thr = (double *)malloc(sizeof(double) * nthreads * 2);
  cnt_thr = (long *)malloc(sizeof(long) * nthreads * 2);

  for (int i = 0; i < W_N; i++) {
    best_w[0][i] = w0[0][i] = w[0][i] = WMG[i];
    best_w[1][i] = w0[1][i] = w[1][i] = WEG[i];
  }

  struct stat st_buf;
  int in_ram = 0;
  if (stat(cache_path, &st_buf) == 0 && (unsigned long long)st_buf.st_size <= INRAM_MAX_BYTES) {
    in_ram = 1;
  }

  FILE *f = fopen(cache_path, "rb");
  if (!f) { perror("fopen cache"); return 1; }
  setvbuf(f, NULL, _IOFBF, 1 << 20);

  if (in_ram) {
    load_chunk(f, sk, 0);
    fclose(f);
    f = NULL;
    fprintf(stderr, "Loaded %ld positions (%ld terms) into RAM for fast training\n", np_, nf);
  }

  double init_held = 0.0, best_held = 1e9;
  int best_epoch = 0, no_improve = 0;
  long step = 0;
  pthread_t *th = (pthread_t *)malloc(sizeof(pthread_t) * nthreads);

  for (int e = 1; e <= epochs; e++) {
    if (f) fseek(f, 0, SEEK_SET);
    double E[2] = {0.0, 0.0};
    long C[2] = {0, 0};
    double lr = e <= epochs / 2 ? 2.0 : e <= epochs * 3 / 4 ? 0.7 : 0.2;
    long offset = 0;

    for (;;) {
      if (in_ram) {
        if (offset >= np_) break;
        slice_lo = offset;
        slice_hi = offset + BATCH_POS;
        if (slice_hi > np_) slice_hi = np_;
        offset = slice_hi;
      } else {
        if (load_chunk(f, sk, BATCH_POS) <= 0) break;
        slice_lo = 0;
        slice_hi = np_;
      }

      for (long k = 0; k < nthreads; k++) pthread_create(&th[k], NULL, worker_grad, (void *)k);
      for (int k = 0; k < nthreads; k++) pthread_join(th[k], NULL);

      double bE[2] = {0.0, 0.0};
      long bC[2] = {0, 0};
      for (int k = 0; k < nthreads; k++) {
        for (int h = 0; h < 2; h++) {
          bE[h] += err_thr[k * 2 + h];
          bC[h] += cnt_thr[k * 2 + h];
        }
      }
      E[0] += bE[0]; E[1] += bE[1];
      C[0] += bC[0]; C[1] += bC[1];

      if (bC[0] > 0) {
        step++;
        double b1c = 1.0 - pow(0.9, (double)step);
        double b2c = 1.0 - pow(0.999, (double)step);
        for (int q = 0; q < 2; q++) {
          for (int i = 0; i < W_N; i++) {
            double g = 0.0;
            for (int k = 0; k < nthreads; k++) g += g_thr[k][q * W_N + i];
            g = g / (double)bC[0] + 1e-9 * (w[q][i] - w0[q][i]);
            m1[q][i] = 0.9 * m1[q][i] + 0.1 * g;
            m2[q][i] = 0.999 * m2[q][i] + 0.001 * g * g;
            w[q][i] -= lr * (m1[q][i] / b1c) / (sqrt(m2[q][i] / b2c) + 1e-9);
          }
        }
      }
    }

    double fit_mse = C[0] ? E[0] / C[0] : 0.0;
    double held_mse = C[1] ? E[1] / C[1] : 0.0;
    if (e == 1) init_held = held_mse;
    fprintf(stderr, "epoch %d (threads=%d, pos=%ld, ram=%d) fit=%.6f held-back=%.6f\n", e, nthreads, C[0] + C[1], in_ram, fit_mse, held_mse);

    if (held_mse < best_held - 1e-7) {
      best_held = held_mse;
      best_epoch = e;
      no_improve = 0;
      memcpy(best_w, w, sizeof(w));
    } else {
      no_improve++;
      if (no_improve >= 8 && e >= 12) {
        fprintf(stderr, "Early stopping at epoch %d (best epoch=%d, held-back=%.6f)\n", e, best_epoch, best_held);
        break;
      }
    }
  }

  if (f) fclose(f);
  fprintf(stderr, "SUMMARY: sk=%.8f init_held=%.6f best_held=%.6f best_epoch=%d\n", sk, init_held, best_held, best_epoch);

  for (int q = 0; q < 2; q++) {
    printf("static const short %s[W_N] = {", q ? "WEG" : "WMG");
    for (int i = 0; i < W_N; i++) printf("%s%d", i ? "," : "", (int)lround(best_w[q][i]));
    printf("};\n");
  }
  return 0;
}

int main(int argc, char **argv) {
  if (argc < 2) {
    fprintf(stderr, "Usage:\n  %s --extract <max_pos> <cache.bin> <games.txt|->...\n  %s --extract-pgn <max_pos> <min_elo> <min_time> <cache.bin>\n  %s --fit-sk <cache.bin>\n  %s --train <epochs> <sk> <cache.bin> [threads]\n", argv[0], argv[0], argv[0], argv[0]);
    return 1;
  }
  if (!strcmp(argv[1], "--extract") && argc >= 5) {
    return cmd_extract(atol(argv[2]), argv[3], argc, argv, 4);
  }
  if (!strcmp(argv[1], "--extract-pgn") && argc >= 6) {
    return cmd_extract_pgn(atol(argv[2]), atoi(argv[3]), atoi(argv[4]), argv[5]);
  }
  if (!strcmp(argv[1], "--fit-sk") && argc >= 3) {
    return cmd_fit_sk(argv[2]);
  }
  if (!strcmp(argv[1], "--train") && argc >= 5) {
    return cmd_train(atoi(argv[2]), atof(argv[3]), argv[4], argc >= 6 ? atoi(argv[5]) : 0);
  }
  return 1;
}
