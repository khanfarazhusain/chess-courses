#!/bin/sh
# Builds adam5.c into ../adam5-wasm.js (stored inside the .js so it loads at once and works offline). Needs clang and wasm-ld.
set -e
cd "$(dirname "$0")"
clang --target=wasm32 -O3 -nostdlib -ffreestanding -fno-builtin-memcpy -mbulk-memory \
  -Wl,--no-entry -Wl,--initial-memory=50331648 -Wl,-z,stack-size=4194304 -o adam5.wasm adam5.c
{
  printf '/* Built by wasm/build.sh from wasm/adam5.c. Do not edit. */\n(function (root) { root.ADAM5_WASM = "'
  base64 -w0 adam5.wasm
  printf '"; })(typeof self !== "undefined" ? self : this);\n'
} > ../adam5-wasm.js
rm adam5.wasm
