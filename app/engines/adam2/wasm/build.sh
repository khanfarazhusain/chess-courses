#!/bin/sh
# Builds adam-search.c into ../adam-search-wasm.js (the WebAssembly is stored inside the .js, so the worker can
# load it at once with importScripts and it works offline). Needs clang and wasm-ld.
set -e
cd "$(dirname "$0")"
clang --target=wasm32 -O3 -msimd128 -nostdlib -ffreestanding -fno-builtin-memcpy -mbulk-memory \
  -Wl,--no-entry -Wl,--initial-memory=67108864 -Wl,-z,stack-size=4194304 -o adam-search.wasm adam-search.c
{
  printf '/* Built by wasm/build.sh from wasm/adam-search.c. Do not edit. */\n(function (root) { root.ADAM_WASM = "'
  base64 -w0 adam-search.wasm
  printf '"; })(typeof self !== "undefined" ? self : this);\n'
} > ../adam-search-wasm.js
rm adam-search.wasm
