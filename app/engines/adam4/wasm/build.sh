#!/bin/sh
# Builds adam-method.c into ../adam-method-wasm.js (the WebAssembly is stored inside the .js). Needs clang and wasm-ld.
set -e
cd "$(dirname "$0")"
clang --target=wasm32 -O3 -nostdlib -ffreestanding -fno-builtin-memcpy -mbulk-memory \
  -Wl,--no-entry -Wl,--initial-memory=50331648 -Wl,-z,stack-size=4194304 -o adam-method.wasm adam-method.c
{
  printf '/* Built by wasm/build.sh from wasm/adam-method.c. Do not edit. */\n(function (root) { root.ADAM3_WASM = "'
  base64 -w0 adam-method.wasm
  printf '"; })(typeof self !== "undefined" ? self : this);\n'
} > ../adam-method-wasm.js
rm adam-method.wasm
