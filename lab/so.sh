#!/bin/sh
# so.sh out.so [flags]: the calculation as a native library, for mt.c
o=$1; shift; f=${SRC:-$(dirname "$0")/../app/engines/adam2/wasm/adam-search.c}
printf '#include <time.h>\ndouble now(void) { struct timespec t; clock_gettime(CLOCK_MONOTONIC, &t); return t.tv_sec * 1e3 + t.tv_nsec / 1e6; }\n#include "%s"\n' "$(realpath $f)" > $o.c
gcc -O3 -march=native -w -shared -fPIC -fvisibility=default "$@" -o $o $o.c && rm $o.c
