#!/usr/bin/env bash
# Lightning-fast streaming Lichess PGN extraction + SK fitting + In-RAM mini-batch Adam
# on an Ubuntu GitHub runner (4 cores, ~14 GB free disk, < 6 hours).
# - Pure C PGN parser (no Python bottleneck)
# - Multi-threaded zstdcat (-T0) + parallel worker processes across all CPU cores
# - Never stores full .pgn.zst or extracted .pgn on disk
# - Loads cache into RAM once for 10x faster epochs
#
# Usage:
#   MAX_POS=15000000 EPOCHS=40 bash adam5-review/tuning/output/run_tuning.sh

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
TUNING_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
KIT_DIR="$TUNING_DIR/kit"
OUT_DIR="$SCRIPT_DIR"
WORK_DIR="${WORK_DIR:-/tmp/adam_tune_work}"

MAX_POS="${MAX_POS:-15000000}"   # 1.5 crore quiet positions (~1.8 GB binary cache)
EPOCHS="${EPOCHS:-40}"
MIN_ELO="${MIN_ELO:-2000}"
MIN_TIME="${MIN_TIME:-180}"      # skip bullet (< 3 min base)
CORES="$(nproc 2>/dev/null || echo 4)"
PER_WORKER=$(( (MAX_POS + CORES - 1) / CORES ))

mkdir -p "$WORK_DIR" "$OUT_DIR"

echo "=== [1/6] Checking tools (gcc, zstd, curl) ==="
if ! command -v gcc >/dev/null 2>&1 || ! command -v zstdcat >/dev/null 2>&1; then
  sudo apt-get update -qq
  sudo apt-get install -y -qq gcc zstd curl
fi

echo "=== [2/6] Compiling upgraded tune_eval.c + C round-robin PGN splitter ==="
cp "$OUT_DIR/tune_eval.c" "$WORK_DIR/tune_eval.c"
gcc -O3 -march=native -DTRACE -I"$KIT_DIR/app/engines/adam2/wasm" \
  -o "$WORK_DIR/tune" "$WORK_DIR/tune_eval.c" -lm -lpthread

cat > "$WORK_DIR/split_pgn.c" << 'EOF'
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <signal.h>

int main(int argc, char **argv) {
  signal(SIGPIPE, SIG_IGN);
  int n = argc >= 2 ? atoi(argv[1]) : 4;
  if (n < 1) n = 1;
  FILE **out = malloc(sizeof(FILE *) * n);
  for (int i = 0; i < n; i++) {
    char cmd[256];
    snprintf(cmd, sizeof cmd, "%s/tune --extract-pgn %s %s %s %s/part_%d.bin",
             argv[2], argv[3], argv[4], argv[5], argv[2], i);
    out[i] = popen(cmd, "w");
    if (!out[i]) { perror("popen"); return 1; }
    setvbuf(out[i], NULL, _IOFBF, 1 << 18);
  }
  setvbuf(stdin, NULL, _IOFBF, 1 << 20);
  static char line[1 << 16];
  int cur = 0, active = n, in_moves = 0, w_ok = 0, b_ok = 0, tc_ok = 0, res_ok = 0;
  int min_elo = atoi(argv[4]), min_time = atoi(argv[5]);
  static char hdr_buf[1 << 15];
  int hlen = 0;

  while (active > 0 && fgets(line, sizeof line, stdin)) {
    size_t len = strlen(line);
    if (len == 1 && line[0] == '\n') {
      if (in_moves) {
        if (out[cur] && (fputc('\n', out[cur]) == EOF || fflush(out[cur]) == EOF)) {
          pclose(out[cur]); out[cur] = NULL; active--;
        }
        in_moves = w_ok = b_ok = tc_ok = res_ok = hlen = 0;
        if (active > 0) { do { cur = (cur + 1) % n; } while (!out[cur]); }
      }
      continue;
    }
    if (line[0] == '[') {
      if (!strncmp(line, "[WhiteElo \"", 11)) w_ok = atoi(line + 11) >= min_elo;
      else if (!strncmp(line, "[BlackElo \"", 11)) b_ok = atoi(line + 11) >= min_elo;
      else if (!strncmp(line, "[TimeControl \"", 14)) tc_ok = atoi(line + 14) >= min_time;
      else if (!strncmp(line, "[Result \"", 9)) res_ok = (!strncmp(line + 9, "1-0", 3) || !strncmp(line + 9, "0-1", 3) || !strncmp(line + 9, "1/2", 3));
      if (hlen + (int)len < (int)sizeof(hdr_buf)) { memcpy(hdr_buf + hlen, line, len); hlen += (int)len; }
    } else {
      if (!in_moves) {
        if (!(w_ok && b_ok && tc_ok && res_ok)) {
          while (fgets(line, sizeof line, stdin)) if (line[0] == '\n') break;
          w_ok = b_ok = tc_ok = res_ok = hlen = 0;
          continue;
        }
        in_moves = 1;
        if (out[cur] && fwrite(hdr_buf, 1, hlen, out[cur]) != (size_t)hlen) {
          pclose(out[cur]); out[cur] = NULL; active--;
        }
      }
      if (out[cur] && fwrite(line, 1, len, out[cur]) != len) {
        pclose(out[cur]); out[cur] = NULL; active--;
      }
    }
  }
  for (int i = 0; i < n; i++) if (out[i]) pclose(out[i]);
  return 0;
}
EOF
gcc -O3 -march=native -o "$WORK_DIR/split_pgn" "$WORK_DIR/split_pgn.c"

echo "=== [3/6] Resolving Lichess standard rated monthly PGN URL ==="
if [ -z "${PGN_URL:-}" ]; then
  PGN_URL="$(curl -sL https://database.lichess.org/standard/list.txt | grep -E 'lichess_db_standard_rated_202[4-9]-[0-9]{2}\.pgn\.zst$' | head -n 2 | tail -n 1)"
fi
echo "Streaming from: $PGN_URL (workers=$CORES, target=$MAX_POS)"

echo "=== [4/6] Parallel C streaming & extraction (zero PGN on disk) ==="
set +o pipefail
curl -sL "$PGN_URL" \
  | zstdcat -T0 -q \
  | "$WORK_DIR/split_pgn" "$CORES" "$WORK_DIR" "$PER_WORKER" "$MIN_ELO" "$MIN_TIME" 2>&1 | tee "$WORK_DIR/extract.log"
set -o pipefail

cat "$WORK_DIR"/part_*.bin > "$WORK_DIR/cache.bin"
rm -f "$WORK_DIR"/part_*.bin
CACHE_SIZE="$(du -h "$WORK_DIR/cache.bin" | cut -f1)"
echo "Combined cache size on disk: $CACHE_SIZE"

echo "=== [5/6] Fitting SK & In-RAM Training ($EPOCHS epochs, $CORES threads) ==="
SK="$("$WORK_DIR/tune" --fit-sk "$WORK_DIR/cache.bin" 2>"$WORK_DIR/train.log")"
echo "Fitted SK = $SK"

"$WORK_DIR/tune" --train "$EPOCHS" "$SK" "$WORK_DIR/cache.bin" "$CORES" \
  > "$OUT_DIR/eval-weights.h" 2>> "$WORK_DIR/train.log"

echo "=== [6/6] Writing REPORT.md ==="
TRAIN_SUMMARY="$(grep 'SUMMARY:' "$WORK_DIR/train.log" || echo 'N/A')"
TOTAL_POS="$(grep 'Loaded ' "$WORK_DIR/train.log" || echo 'N/A')"

cat > "$OUT_DIR/REPORT.md" << EOF
# Adam 5.0 Evaluation Tuning Report

## Data & Extraction
- **Source:** \`$PGN_URL\`
- **Pipeline:** Pure C parallel streaming (\`zstdcat -T0 | split_pgn | $CORES x tune --extract-pgn\`), zero PGN stored on disk.
- **Filters:** Both players >= $MIN_ELO Elo, TimeControl base >= ${MIN_TIME}s (no bullet), \`[%eval]\` present, \`ply >= 10\`, not in check, \`|eval| <= 1200 cp\`, \`qs == fade(v)\` (quiet only), max 10 positions/game, 64-bit Zobrist deduplication, every 8th game held back.
- **Positions:** \`$TOTAL_POS\`
- **Binary Cache Size:** $CACHE_SIZE

## Tuning Results
- **Threads / Cores:** $CORES
- **Epochs Requested:** $EPOCHS (with held-back early stopping)
- **Summary:** \`$TRAIN_SUMMARY\`

## Exact Commands Run
\`\`\`bash
gcc -O3 -march=native -DTRACE -Iapp/engines/adam2/wasm -o tune tune_eval.c -lm -lpthread
curl -sL "$PGN_URL" | zstdcat -T0 | ./split_pgn $CORES . $PER_WORKER $MIN_ELO $MIN_TIME
cat part_*.bin > cache.bin
SK=\$(./tune --fit-sk cache.bin)
./tune --train $EPOCHS \$SK cache.bin $CORES > eval-weights.h
\`\`\`
EOF

echo "DONE! Output written to: $OUT_DIR/eval-weights.h and $OUT_DIR/REPORT.md"
