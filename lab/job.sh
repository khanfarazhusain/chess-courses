#!/bin/bash
# Adam against Adam; Stockfish 17.1 judges every position.
S=$1
curl -sSL --retry 4 -o sf.tar https://github.com/official-stockfish/Stockfish/releases/download/sf_17.1/stockfish-ubuntu-x86-64-avx2.tar && tar xf sf.tar
gcc -O3 -march=native -w -o gen lab/gen.c
for i in 0 1 2 3; do ./gen stockfish/stockfish-ubuntu-x86-64-avx2 9000 $((S*4+i+1)) 3000 2500 out/g$S-$i lab/openings.txt & done; wait
cat out/*.bin > all.bin; cat out/*.txt | gzip -9 > out/games-$S.txt.gz; rm out/*.bin out/*.txt; zstd -q -10 -T4 all.bin -o out/pos-$S.zst; ls -l out
