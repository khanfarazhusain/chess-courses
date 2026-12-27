#define _CRT_SECURE_NO_WARNINGS
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <time.h>
#define EXPORT(n)

static double now(void) {
    return (double)clock() * 1000.0 / (double)CLOCKS_PER_SEC;
}

#include "board_msvc.c"
#include "method_msvc.c"

static int parse_fen(const char *fen) {
    memset(in, 0, sizeof(int) * 68);
    int r = 7, f = 0;
    const char *p = fen;
    while (*p && *p != ' ') {
        if (*p == '/') { r--; f = 0; }
        else if (*p >= '1' && *p <= '8') { f += *p - '0'; }
        else {
            int col = (*p >= 'a' && *p <= 'z') ? BLACK : 0;
            char ch = (*p >= 'a' && *p <= 'z') ? (*p - 'a' + 'A') : *p;
            int pt = 0;
            if (ch == 'P') pt = P;
            else if (ch == 'N') pt = N;
            else if (ch == 'B') pt = B;
            else if (ch == 'R') pt = R;
            else if (ch == 'Q') pt = Q;
            else if (ch == 'K') pt = K;
            if (pt && r >= 0 && r < 8 && f >= 0 && f < 8) {
                in[r * 8 + f] = pt | col;
            }
            f++;
        }
        p++;
    }
    if (*p == ' ') p++;
    in[64] = (*p == 'b') ? 1 : 0;
    while (*p && *p != ' ') p++;
    if (*p == ' ') p++;
    int cas = 0;
    while (*p && *p != ' ') {
        if (*p == 'K') cas |= 1;
        else if (*p == 'Q') cas |= 2;
        else if (*p == 'k') cas |= 4;
        else if (*p == 'q') cas |= 8;
        p++;
    }
    in[65] = cas;
    if (*p == ' ') p++;
    if (*p == '-') { in[66] = -1; p++; }
    else if (p[0] >= 'a' && p[0] <= 'h' && p[1] >= '1' && p[1] <= '8') {
        in[66] = (p[1] - '1') * 8 + (p[0] - 'a');
        p += 2;
    } else in[66] = -1;
    while (*p == ' ') p++;
    in[67] = atoi(p);
    return 1;
}

static void uci_str(int m, char *buf) {
    int f = mvFrom(m), t = mvTo(m), pr = mvPromo(m);
    buf[0] = 'a' + (f & 7);
    buf[1] = '1' + (f >> 3);
    buf[2] = 'a' + (t & 7);
    buf[3] = '1' + (t >> 3);
    if (pr) {
        const char *pc = " pnbrqk";
        buf[4] = pc[pr];
        buf[5] = 0;
    } else buf[4] = 0;
}

static const char *dbg_target = NULL;
/* Simple root solver matching adam-method.js worstOf + iterative deepening */
static int worst_of(int m, int floor_v, int ceil_v, int n, double end_t) {
    make(m);
    int rs[256], nr = fast3(rs, 0);
    int worst = ceil_v, best_r = 0;
    if (!nr) worst = inCheck(stm) ? MATE : 0;
    else {
        order3(rs, nr, theirs3[1]);
        for (int j = 0; j < nr; j++) {
            make(rs[j]);
            int v = deep3(n, floor_v - 1, worst, 3);
            unmake();
            if (out3) { unmake(); return -2147483647 - 1; }
            if (v < worst) {
                worst = v;
                best_r = rs[j];
                if (v < floor_v) break;
            }
        }
    }
    if (dbg_target) {
        char u[16], ru[16] = "none"; uci_str(m, u);
        if (best_r) uci_str(best_r, ru);
        if (strcmp(u, dbg_target) == 0)
            fprintf(stderr, "      worst_of(%s, n=%d, fl=%d) = %d via reply %s\n", u, n, floor_v, worst, ru);
    }
    unmake();
    return worst;
}

static int solve_pos(const char *fen, double ms_limit, char *best_uci) {
    init();
    parse_fen(fen);
    setup();
    diag3();
    lv5 = 1;
    out3 = 0;
    end3 = now() + ms_limit;

    int ms[256], cnt = fast3(ms, 0);
    if (cnt == 0) { strcpy(best_uci, "0000"); return 0; }
    if (cnt == 1) { uci_str(ms[0], best_uci); return 1; }

    /* Endgame extra depth */
    int pieces = __builtin_popcountll(knightBB[0] | rqBB[0] | bqBB[0] | knightBB[1] | rqBB[1] | bqBB[1]);
    int max_n = pieces == 0 ? 8 : (pieces <= 2 ? 6 : 5);

    int cand[256], is_sh[256], nc = cnt;
    int score[256];
    for (int i = 0; i < cnt; i++) { cand[i] = ms[i]; score[i] = -INF; is_sh[i] = sharp3(ms[i]); }

    int best_m = cand[0];
    for (int n = 0; n <= max_n; n++) {
        depth4 = (n >= 3);
        int best_v = -INF;
        for (int i = 0; i < nc; i++) {
            int fl = (best_v == -INF) ? -INF : (n >= 3 ? best_v + 1 : n == 2 ? best_v - 25 : best_v - 50);
            int cl = (i == 0 && n >= 2 && score[0] > -MATE + 100 && score[0] < MATE - 100) ? score[0] + 80 : INF;
            int v = worst_of(cand[i], fl, cl, n, end3);
            if (!out3 && cl < INF && v >= cl) v = worst_of(cand[i], fl, INF, n, end3);
            if (out3) break;
            score[i] = v;
            if (v > best_v) best_v = v;
            if (getenv("DBG")) {
                char u[16]; uci_str(cand[i], u);
                if (strcmp(u, "h8h5") == 0 || strcmp(u, "a3a2") == 0)
                    fprintf(stderr, "    target %s at n=%d got v=%d (best_v=%d)\n", u, n, v, best_v);
            }
        }
        if (out3) break;
        /* Sort candidates by score descending (tie-break: check > capture > sharp3) */
        for (int i = 0; i < nc; i++) {
            for (int j = i + 1; j < nc; j++) {
                int swap = score[j] > score[i];
                if (score[j] == score[i]) {
                    int kj = (gives3(cand[j]) ? 4 : 0) + (takes3(cand[j]) ? 2 : 0) + is_sh[j];
                    int ki = (gives3(cand[i]) ? 4 : 0) + (takes3(cand[i]) ? 2 : 0) + is_sh[i];
                    if (kj > ki) swap = 1;
                }
                if (swap) {
                    int ts = score[i]; score[i] = score[j]; score[j] = ts;
                    int tm = cand[i]; cand[i] = cand[j]; cand[j] = tm;
                    int th = is_sh[i]; is_sh[i] = is_sh[j]; is_sh[j] = th;
                }
            }
        }
        best_m = cand[0];
        if (dbg_target) {
            char u[16]; uci_str(best_m, u);
            int tr = -1, tv = -INF;
            for (int i = 0; i < nc; i++) {
                char cu[16]; uci_str(cand[i], cu);
                if (strcmp(cu, dbg_target) == 0) { tr = i; tv = score[i]; break; }
            }
            fprintf(stderr, "  n=%d nc=%d best=%s(%d) target=%s@%d(%d) out=%d\n", n, nc, u, best_v, dbg_target, tr, tv, out3);
        }
        if (best_v >= MATE - 50) break;
        /* Pruning like adam3-current-logic.md + GM candidate filter */
        int cut = (n <= 1) ? 500 : 250;
        int nk = 0;
        for (int i = 0; i < nc; i++) {
            if (n >= 1 && nk >= (n == 1 ? 16 : 8) && !gives3(cand[i])) continue;
            if (score[i] >= best_v - cut) {
                if (n >= 1 && i >= 10 && !gives3(cand[i]) && !is_sh[i]) continue;
                cand[nk] = cand[i];
                is_sh[nk] = is_sh[i];
                nk++;
            }
            if (n >= 2 && nk >= (n >= 3 ? 5 : 10)) break;
        }
        nc = nk;
        if (nc <= 1) break;
    }
    uci_str(best_m, best_uci);
    return 1;
}

int main(int argc, char **argv) {
    if (argc < 2) return 1;
    double ms = argc >= 3 ? atof(argv[2]) : 5000.0;
    FILE *f = fopen(argv[1], "r");
    if (!f) { fprintf(stderr, "Cannot open %s\n", argv[1]); return 1; }
    char line[1024];
    int idx = 0, solved = 0;
    while (fgets(line, sizeof(line), f)) {
        /* Format: id|target_uci|fen */
        char *p1 = strchr(line, '|');
        if (!p1) continue;
        *p1 = 0;
        char *p2 = strchr(p1 + 1, '|');
        if (!p2) continue;
        *p2 = 0;
        char *fen = p2 + 1;
        size_t len = strlen(fen);
        while (len > 0 && (fen[len - 1] == '\n' || fen[len - 1] == '\r')) fen[--len] = 0;
        char got[16];
        dbg_target = getenv("DBG_FAIL") ? (p1 + 1) : NULL;
        if (dbg_target) fprintf(stderr, "=== %s (target %s) ===\n", line, dbg_target);
        solve_pos(fen, ms, got);
        int ok = strcmp(got, p1 + 1) == 0;
        if (ok) solved++;
        printf("%s|%s|%s|%s\n", line, p1 + 1, got, ok ? "OK" : "FAIL");
        fflush(stdout);
        idx++;
    }
    fprintf(stderr, "Solved: %d / %d\n", solved, idx);
    fclose(f);
    return 0;
}
