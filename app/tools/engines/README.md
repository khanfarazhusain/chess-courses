# How the extra engines were built and checked

## Patricia 5.1 → WebAssembly (`patricia/`)

1. `git clone https://github.com/Adam-Kulju/Patricia` (commit `7b5efc365306221c3e21754b91f326c63b0b5e2a`).
2. Install emsdk (tested with emscripten 7.0.5) and `source emsdk_env.sh`.
3. `EXTRA="-msimd128 -mavx2" ./build.sh /path/to/Patricia ../../engines/patricia`

`-mavx2 -msimd128` lets Patricia's AVX2 NNUE code run as WebAssembly SIMD: about 3x faster than the plain build
(depth 12 from the start position: 150 ms vs 430 ms in Node). Same node counts, so the same moves.

## Lc0 network → ONNX (`lc0/`)

1. Build lc0 (`meson setup build/release -Dbuild_backends=false && ninja -C build/release`).
2. `lc0 leela2onnx --input=t1-256x10-distilled-swa-2432500.pb.gz --output=t1-f32.onnx`
3. `python3 f16_storage.py t1-f32.onnx ../../engines/lc0/t1-256x10-distilled-swa-2432500.onnx`
   (weights kept as fp16 to halve the download; ONNX Runtime folds them back to fp32 when it loads).

Check of the encoder: `node cmp_moves.js lc0/src/neural/encoder.cc` (our 1858-move list equals lc0's), then
`node enc_dump.js ../.. cases.json /tmp/enc.json && python3 pol.py <model.onnx> /tmp/enc.json`, and compare with
`lc0 --weights=... --verbose-move-stats` (`go nodes 1`) built with the Eigen backend. All 7 test positions (start, after
castling, Black to move with castling rights, promotion, en passant, both sides castling) gave the same top moves and
probabilities within 0.05%.
