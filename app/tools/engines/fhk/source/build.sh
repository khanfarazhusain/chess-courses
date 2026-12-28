#!/bin/sh
# Builds app/engines/fhk/fhk.wasm from eng.c (needs clang and lld). Then put the new sha256 into app/engines/fhk/VERSION.json.
# eng.c and pst.h: minds-eye-chess, branch engine-lab, tools/lab/gen/, flags of tools/lab/loop.json. One change here: go() stops at a
# mate only when the whole mate has been searched. fhk-net.bin: tools/lab/nets/current.bin of that branch, stored as int16.
cd "$(dirname "$0")" && clang --target=wasm32 -O3 -msimd128 -nostdlib -fno-builtin \
  -DNNH=512 -DPARTIAL -DHLMR=5000 -DSE=8 -DIMPR1 -DHNEG=5000 -DCMOVE -DBBATT -DSEEBB -DGENBB -DIIR=4 -DTTEV -DRAZOR=250 -DQTTS \
  -Wl,--no-entry -Wl,--export-all -Wl,--allow-undefined -Wl,-z,stack-size=1048576 eng.c -o ../../../../engines/fhk/fhk.wasm
