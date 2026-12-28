#!/bin/bash
# Builds Patricia for the browser. Usage: build.sh <Patricia checkout> <out dir>
set -e
P=$1; OUT=$2; HERE=$(cd "$(dirname "$0")" && pwd)
W=$(mktemp -d); cp -r "$P/engine/src" "$W/src"; cp -r "$P/engine/nets" "$W/nets"
# The only change to Patricia's code: wasm has no .incbin, so embed the three nets with C23 #embed instead.
python3 - "$W/src/nnue.h" <<'PY'
import sys,re
f=sys.argv[1]; s=open(f).read()
def rep(m):
    name,path=m.group(1),m.group(2)
    return f'alignas(64) static const unsigned char g_{name}Data[] = {{\n#embed "../{path}"\n}};'
s,n=re.subn(r'INCBIN\((\w+), "([^"]+)"\);',rep,s); assert n==3
open(f,'w').write(s)
PY
cp "$HERE/patricia_wasm.cpp" "$W/src/"
mkdir -p "$OUT"
em++ "$W/src/patricia_wasm.cpp" "$W/src/fathom/src/tbprobe.c" -I"$W/src" $EXTRA \
  -O3 -std=c++20 -ffast-math -DNDEBUG -Wno-c23-extensions -Wno-everything \
  -sENVIRONMENT=worker -sMODULARIZE=1 -sEXPORT_NAME=Patricia -sALLOW_MEMORY_GROWTH=1 -sINITIAL_MEMORY=64MB \
  -sSTACK_SIZE=4MB -sEXPORTED_FUNCTIONS=_patricia_cmd,_main -sEXPORTED_RUNTIME_METHODS=ccall \
  -sFILESYSTEM=0 -o "$OUT/patricia.js"
ls -la "$OUT"
