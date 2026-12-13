# Third-party engines in the Chess Course app

The app in `app/` is licensed under the **GNU Affero General Public License v3** (see `app/LICENSE`),
because it ships and runs the engines below. Its complete source code is at
<https://github.com/khanfarazhusain/chess-courses> (folder `app/`). The app's Settings tab and
`engines/test.html` link to that source, as AGPL section 13 asks for software used over a network.

| Component | Version | Licence | Where it is | Source |
|---|---|---|---|---|
| Stockfish (lite, single-threaded WebAssembly build, "stockfish.js") | 19 (npm `stockfish` 19.0.2) | GPL-3.0 | `engines/stockfish/` (unmodified) | <https://github.com/nmrugg/stockfish.js/tree/v19.0.2>, <https://github.com/official-stockfish/Stockfish> |
| Maia-3 23M network (University of Toronto CSSLab) | weights `UofTCSSLab/Maia3-23M` | AGPL-3.0 | downloaded on first use from Hugging Face, not stored in this repo | <https://github.com/CSSLab/maia3>, <https://huggingface.co/UofTCSSLab/Maia3-23M> |
| Maia-3 23M in ONNX format, fp16 weights (community conversion by `bqrio`) | commit `923df9a2e9396b54a09b168bb858ebbd5e5b76bc`, file `maia3-23m.fp16.onnx`, SHA-256 `c093e4c54ead1ca51a4a52135c0f21f64b8639a0469d128fea0d0cdeb6fac1c7` | AGPL-3.0 | same | <https://huggingface.co/bqrio/maia3-onnx> |
| DSC-23M-FEN weights by Albert W. Hamood / ChessDS (<https://chessds.com/>) | `dsc-23m-fen-v1`, HF commit `fe7a1cbb267da89ac6e6cd1e0d27624f4a1d1777`, source weights SHA-256 `6caf893e9b960ae0916ecf05b3ff356c9dbf6736712ba77647152363ef8ba240` | CC BY 4.0 | `engines/dsc/dsc-23m-fen.fp16.onnx` (**changed**: converted to ONNX, weights stored as 16-bit floats, computed in 32-bit; SHA-256 `958f0259050e2f8da21798daa4baaa47f8794c0391bd385c8bd58c2651de2aee`) | <https://huggingface.co/ChessDS/DSC-23M-FEN>, <https://github.com/ChessDS/chessds-dsc> (v0.1.0) |
| chess-autocomplete v1 91M, `model-int8-blk128-last.onnx`, by Alfredvc | HF commit `681beddd0d10d1d8838416e91b682ae18c25291b`, SHA-256 `7776cd67fef61fb5718cadf906af12d25edc2c2223651a8747fd9b6101dbe1fb` | Apache-2.0 | downloaded on first use from Hugging Face (unmodified) | <https://huggingface.co/Alfredvc/chess-autocomplete-v1-91m>, <https://github.com/Alfredvc/chess-autocomplete> |
| chess-autocomplete v1 350M, `model-int8-blk128-last.onnx`, by Alfredvc | HF commit `c57ff191881114ab60021031c903a7a93b056aaf`, SHA-256 `2640beea0d8d517f7b101f1317f219588cbddf68fac202655e9e5ae2e4c21fe9` | Apache-2.0 | same (unmodified) | <https://huggingface.co/Alfredvc/chess-autocomplete-v1-350m> |
| ONNX Runtime Web | 1.31.1 | MIT | `engines/ort/` (unmodified) | <https://github.com/microsoft/onnxruntime> |
| chess.js | 0.13.4 | BSD-2-Clause | `practice/chess.js` | <https://github.com/jhlywa/chess.js> |

Licence texts: GPL v3 in `engines/stockfish/COPYING.txt`, AGPL v3 in `engines/LICENSE-AGPL-3.0.txt`,
Apache 2.0 in `engines/LICENSE-Apache-2.0.txt`, CC BY 4.0 (with the ChessDS attribution note) in `engines/dsc/LICENSE.txt`,
MIT in `engines/ort/LICENSE`, BSD-2 in `practice/chess.js.LICENSE`.

How the Maia-3 input is built (`engines/maia-worker.js`) follows the official code in
CSSLab/maia3 (`maia3/dataset.py`, `maia3/utils.py`, commit `1e13597`). The ONNX file is not an official
release; the app checks its SHA-256 before saving it and again before loading it.

If you cite Maia-3: Monroe, Eilender, Chalmers, Tang, Anderson, *Chessformer: A Unified Architecture for
Chess Modeling*, ICLR 2026.

**DSC.** The DSC weights are by Albert W. Hamood / ChessDS (<https://chessds.com/>), CC BY 4.0. This app ships a
changed copy: converted to ONNX by `engines/tools/dsc_to_onnx.py`, with weights stored as 16-bit floats. The
conversion was checked against the official `chessds_dsc` v0.1.0 predictor (same most-likely move in 59 of 59
random positions, largest probability difference 0.0002) and, in the browser, against saved reference answers
(`engines/tools/dsc-23m-fen.vectors.json`). The app's input encoding (`engines/dsc-worker.js`) was written for
this app from the description in `chessds_dsc/encoding.py`; no GPL inference code from chessds-dsc is shipped.
DSC builds on the Chessformer architecture; if you cite it, cite Chessformer (above) and
*Hamood, DSC: Human Chess Move Prediction Models, ChessDS, 2026*.

**chess-autocomplete.** By Alfredvc, Apache License 2.0; the model files are used unchanged. The move encoding in
`engines/autocomplete-worker.js` was written for this app from the format description in the project's
`chess_autocomplete/protocol.py` and `chess_utils.py`, and checked word for word against that code
(`engines/tools/ac91.vectors.json`).
