# Adam 5.0 Evaluation Tuning Report

## Data & Extraction
- **Source:** `https://database.lichess.org/standard/lichess_db_standard_rated_2026-10.pgn.zst`
- **Pipeline:** Pure C parallel streaming (`zstdcat -T0 | split_pgn | 4 x tune --extract-pgn`), zero PGN stored on disk.
- **Filters:** Both players >= 2000 Elo, TimeControl base >= 180s (no bullet), `[%eval]` present, `ply >= 10`, not in check, `|eval| <= 1200 cp`, `qs == fade(v)` (quiet only), max 10 positions/game, 64-bit Zobrist deduplication, every 8th game held back.
- **Positions:** `Loaded 10184362 positions (332933280 terms) into RAM for fast training`
- **Binary Cache Size:** 1.4G

## Tuning Results
- **Threads / Cores:** 4
- **Epochs Requested:** 40 (with held-back early stopping)
- **Summary:** `SUMMARY: sk=0.00307733 init_held=0.033311 best_held=0.033142 best_epoch=34`

## Exact Commands Run
```bash
gcc -O3 -march=native -DTRACE -Iapp/engines/adam2/wasm -o tune tune_eval.c -lm -lpthread
curl -sL "https://database.lichess.org/standard/lichess_db_standard_rated_2026-10.pgn.zst" | zstdcat -T0 | ./split_pgn 4 . 3750000 2000 180
cat part_*.bin > cache.bin
SK=$(./tune --fit-sk cache.bin)
./tune --train 40 $SK cache.bin 4 > eval-weights.h
```
