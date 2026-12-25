/* Lichess's open evaluation database (CC0) -> quiet positions in gen.c's record format: zstd -dc | lidb out.bin */
double now(void) { return 0; }
#include "../app/engines/adam2/wasm/adam-search.c"
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#pragma pack(push, 1)
typedef struct { u64 occ; unsigned char pc[16]; short sc; signed char res; unsigned char flags; unsigned short ply; unsigned char castle, ep; } Rec;
#pragma pack(pop)
static char buf[1 << 20];
int main(int c, char **v) {
  FILE *o = fopen(v[1], "ab"); long n = 0, kept = 0; init(); static char ob[1 << 22]; setvbuf(o, ob, _IOFBF, sizeof ob);
  while (fgets(buf, sizeof buf, stdin)) {
    n++; char *s = strstr(buf, "\"fen\":\""); if (!s) continue; s += 7;
    for (int i = 0; i < 64; i++) in[i] = 0;
    int r = 7, f = 0, pcs = 0;
    for (; *s && *s != ' '; s++) { if (*s == '/') { r--; f = 0; } else if (*s <= '8') f += *s - '0'; else { char l = *s | 32; int t = l == 'p' ? P : l == 'n' ? N : l == 'b' ? B : l == 'r' ? R : l == 'q' ? Q : K; if (f > 7 || r < 0) break; in[r * 8 + f++] = t | (*s >= 'a' ? BLACK : 0); pcs++; } }
    if (*s != ' ' || pcs > 32 || pcs < 4) continue;
    s++; in[64] = *s == 'b'; s += 2; in[65] = 0; for (; *s && *s != ' '; s++) in[65] |= *s == 'K' ? 1 : *s == 'Q' ? 2 : *s == 'k' ? 4 : *s == 'q' ? 8 : 0;
    s++; in[66] = *s == '-' ? -1 : (s[1] - '1') * 8 + s[0] - 'a'; in[67] = 0;
    /* the deepest evaluation: its first line */
    int bd_ = -1, cp = 0, ok = 0; char mv[8] = "";
    for (char *e = strstr(s, "{\"pvs\":["); e; ) {
      char *nx = strstr(e + 8, "{\"pvs\":["), *d = strstr(e, "\"depth\":"); if (!d) break;
      int dep = atoi(d + 8);
      if (dep > bd_) { bd_ = dep; char *q = e + 9; ok = 0; if (!strncmp(q, "\"cp\":", 5)) { cp = atoi(q + 5); ok = 1; } char *l = strstr(q, "\"line\":\""); if (l) { l += 8; int i = 0; for (; i < 5 && l[i] != ' ' && l[i] != '"'; i++) mv[i] = l[i]; mv[i] = 0; } }
      e = nx;
    }
    if (!ok || cp > 2500 || cp < -2500) continue;
    setup(); if (ksq[0] < 0 || ksq[1] < 0 || inCheck(stm) || inCheck(stm ^ 1)) continue;
    int to = (mv[3] - '1') * 8 + mv[2] - 'a'; if (mv[4] || to < 0 || to > 63) continue;
    int fr = (mv[1] - '1') * 8 + mv[0] - 'a'; int castles = (bd[fr] & 7) == K && bd[to] && colourOf(bd[to]) == stm;
    if (bd[to] && !castles) continue;
    Rec R_; memset(&R_, 0, 32); R_.occ = occ[0] | occ[1]; int j = 0; for (u64 x = R_.occ; x; x &= x - 1, j++) R_.pc[j >> 1] |= bd[LSB(x)] << (j & 1 ? 4 : 0);
    R_.sc = cp; R_.res = 2; R_.flags = stm; R_.ply = bd_; R_.castle = in[65]; R_.ep = in[66] < 0 ? 255 : in[66];
    fwrite(&R_, 32, 1, o); if (!(++kept & 0xfffff)) { fprintf(stderr, "%ld read %ld kept\n", n, kept); }
  }
  fprintf(stderr, "end: %ld read %ld kept\n", n, kept); return 0;
}
