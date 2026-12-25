#!/bin/bash
# Adam against Adam; Stockfish 17.1 judges every position.
S=$1
if [ $S = 19 ]; then   # one machine reads Lichess's open evaluation database (CC0) instead
  gcc -O3 -march=native -w -o lidb lab/lidb.c; sudo rm -rf /usr/share/dotnet /usr/local/lib/android
  timeout 9000 curl -sS https://database.lichess.org/lichess_db_eval.jsonl.zst | zstd -dc | ./lidb li.bin; ls -l li.bin
  zstd -q -3 -T4 li.bin -o out/li.zst; exit 0
fi
curl -sSL --retry 4 -o sf.tar https://github.com/official-stockfish/Stockfish/releases/download/sf_17.1/stockfish-ubuntu-x86-64-avx2.tar && tar xf sf.tar
gcc -O3 -march=native -w -o gen lab/gen.c
for i in 0 1 2 3; do ./gen stockfish/stockfish-ubuntu-x86-64-avx2 9000 $((${OFFSET:-0}+S*4+i+1)) 3000 2500 out/g$S-$i lab/openings.txt & done; wait
cat out/*.bin > all.bin; cat out/*.txt | gzip -9 > out/games-$S.txt.gz; rm out/*.bin out/*.txt; zstd -q -10 -T4 all.bin -o out/pos-$S.zst; ls -l out
