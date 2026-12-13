# Work in progress: ChessDS DSC + chess-autocomplete bots (handoff note, delete before merge)

Built on PR 6 (branch claude/project-thread-gahrbx, commit f66b75b). Earlier session had no access to huggingface.co.

Done:
- `engines/tools/dsc_to_onnx.py`: exports DSC (safetensors) to ONNX fp32 + "fp16 weights, fp32 compute" file,
  compares with PyTorch on 300 random-game positions, writes `<out>.vectors.json` (reference top-5 probs).
  Tested with RANDOM weights only (23m): fp32 100/100 top-1, fp16 100/100, max prob diff 5.5e-6. ~45 MB fp16.
  Needs `pip install torch onnx onnxruntime python-chess numpy safetensors` and `pip install --no-deps -e <chessds-dsc clone>`.
- `engines/dsc-worker.js`: WASM worker for DSC-23M-FEN, input names tokens/elo_mover/elo_opp/tc/rsys/venue/hist,
  outputs policy[16384] + wdl[3]. Repetition from optional `history` FEN list.
- `engines/autocomplete-worker.js`: WebGPU worker for chess-autocomplete `model-int8-blk128-last.onnx`
  (bin-word input, 65536 logits). Needs `ort/ort.webgpu.min.js` + `ort/ort-wasm-simd-threaded.asyncify.{mjs,wasm}`
  from onnxruntime-web 1.31.1 (not yet copied in).

To do:
1. Run `python dsc_to_onnx.py --model dsc-23m-fen --out engines/dsc/dsc-23m-fen` with real weights; commit the fp16
   ONNX (same origin, ~45 MB); record SHA-256; check vectors in browser vs worker output (add a check in test.html).
2. Pin chess-autocomplete HF commit + SHA-256 + size for 91M (`Alfredvc/chess-autocomplete-v1-91m`) and optional 350M.
   Check the ONNX input name/dtype and output shape; check legal moves on WebGPU (headless chromium may need
   --enable-unsafe-webgpu) and the clear NO_WEBGPU message where it is missing.
3. engines.js: add DEF entries dsc / ac91 / ac350 with sha per file; `remove()` must not delete files another
   downloaded engine still uses (ort wasm, chess.js); support check (WebGPU, storage/memory) before download;
   bestMove routing: dsc(fen,{whiteElo,blackElo,history,temperature}), ac needs opts.moves (UCI list from start).
4. engine-ui.js: licence/credit lines (DSC weights CC BY 4.0, Albert W. Hamood / ChessDS, converted to ONNX = changed;
   chess-autocomplete Apache-2.0 by Alfredvc); download prompt warnings; test.html engine options + bench vs Stockfish.
5. sw.js: serve dsc/, new workers and new ort files from the engine cache; bump cache version. NOTICE.md, README.
6. Phone-size Playwright check of legal moves for each bot; open PR; strength is unmeasured.
