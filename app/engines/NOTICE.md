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
| ONNX Runtime Web | 1.31.1 | MIT | `engines/ort/` (unmodified) | <https://github.com/microsoft/onnxruntime> |
| chess.js | 0.13.4 | BSD-2-Clause | `practice/chess.js` | <https://github.com/jhlywa/chess.js> |

Licence texts: GPL v3 in `engines/stockfish/COPYING.txt`, AGPL v3 in `engines/LICENSE-AGPL-3.0.txt`,
MIT in `engines/ort/LICENSE`, BSD-2 in `practice/chess.js.LICENSE`.

How the Maia-3 input is built (`engines/maia-worker.js`) follows the official code in
CSSLab/maia3 (`maia3/dataset.py`, `maia3/utils.py`, commit `1e13597`). The ONNX file is not an official
release; the app checks its SHA-256 before saving it and again before loading it.

If you cite Maia-3: Monroe, Eilender, Chalmers, Tang, Anderson, *Chessformer: A Unified Architecture for
Chess Modeling*, ICLR 2026.
