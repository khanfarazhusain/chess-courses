"""Convert a ChessDS DSC model (safetensors, CC BY 4.0 weights) to ONNX for the phone app, and check it.

Needs: pip install torch onnx onnxruntime onnxconverter-common python-chess numpy safetensors
       pip install "git+https://github.com/ChessDS/chessds-dsc.git@v0.1.0"   (GPL-3.0-or-later; used only here)

    python dsc_to_onnx.py --model dsc-23m-fen --out dsc-23m-fen          # downloads the weights from ChessDS on Hugging Face
    python dsc_to_onnx.py --weights dsc-23m-fen-v1.safetensors --out ...  # or use a local copy
    python dsc_to_onnx.py --random 23m --out /tmp/rand                    # pipeline test with random weights

Writes <out>.fp32.onnx and <out>.fp16.onnx (fp16 weights, fp32 inputs and outputs), compares both with the
PyTorch model on positions from random legal games, and writes <out>.vectors.json: reference move
probabilities the browser test page (engines/test.html?dsc-check) compares against.

The ONNX graph is the DSC network without the legal-move mask (the app masks illegal moves itself):
  inputs   tokens float32 [B,64,104]  elo_mover, elo_opp float32 [B]  tc, rsys, venue, hist int64 [B]
  outputs  policy float32 [B,16384] (raw logits, index (from*64+to)*4+promo in mover orientation)
           wdl float32 [B,3] (mover-relative loss, draw, win logits)
"""
import argparse, hashlib, json, random, sys

import chess
import numpy as np
import torch

from chessds_dsc import encoding as enc
from chessds_dsc.model import DSCConfig, DSCModel


class Exported(torch.nn.Module):
    def __init__(self, m):
        super().__init__(); self.m = m

    def forward(self, tokens, elo_mover, elo_opp, tc, rsys, venue, hist):
        m = self.m
        cond = m.conditioning(elo_mover, elo_opp, tc, rsys, venue, hist)
        feats = tokens * m.token_scale
        w_tok, w_cond = m.in_proj.weight[:, :enc.TOKEN_DIM], m.in_proj.weight[:, enc.TOKEN_DIM:]
        x = torch.nn.functional.linear(feats, w_tok, m.in_proj.bias) + torch.nn.functional.linear(cond, w_cond).unsqueeze(1)
        x = x + m.square_emb
        for b in m.blocks:
            x = b(x, m.gab_shared)
        x = m.ln_f(x)
        return m.policy(x).float(), m.wdl(x).float()


def load(args):
    if args.random:
        torch.manual_seed(0)
        m = DSCModel(DSCConfig.preset(args.random))
        with torch.no_grad():                       # random but not all-zero, so the check means something
            for p in m.parameters():
                p.copy_(torch.randn_like(p) * 0.05)
        return m.eval(), {'model_id': 'random-' + args.random, 'mode': 'strict', 'weights_sha256': None}
    from chessds_dsc.checkpoint import load_model
    if args.weights:
        return load_model(args.weights)
    from chessds_dsc import DSC
    d = DSC.load(args.model, device='cpu')
    return d.model.eval(), d.config


def positions(n, seed=1):
    rnd = random.Random(seed); out = []
    while len(out) < n:
        b = chess.Board()
        for _ in range(rnd.randint(0, 120)):
            mv = list(b.legal_moves)
            if not mv: break
            b.push(rnd.choice(mv))
        if any(b.legal_moves):
            out.append(b.fen())
    out[:4] = [chess.STARTING_FEN, 'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4',
               '8/P7/8/8/8/8/6k1/4K3 w - - 0 1', 'rnbqkbnr/ppp1p1pp/8/3pPp2/8/8/PPPP1PPP/RNBQKBNR w KQkq f6 0 3']
    return out


def feeds(fen, we, be):
    b = chess.Board(fen); white = b.turn == chess.WHITE
    t = enc.encode_position([b], repetition=(False, False)).astype(np.float32)[None]
    em, eo = (we, be) if white else (be, we)
    return b, {'tokens': t, 'elo_mover': np.array([em], np.float32), 'elo_opp': np.array([eo], np.float32),
               'tc': np.array([4], np.int64), 'rsys': np.array([1], np.int64), 'venue': np.array([1], np.int64),
               'hist': np.array([0], np.int64)}


def legal_probs(b, logits):
    pairs = enc.legal_indices(b)
    x = np.array([logits[i] for _, i in pairs], np.float64); x = np.exp(x - x.max()); x /= x.sum()
    return dict(sorted(zip([u for u, _ in pairs], x.tolist()), key=lambda kv: -kv[1]))


def fp16_weights(model):
    """Store the large weight tensors as float16 and cast them back to float32 inside the graph: half the
    download, while every operation still runs in float32 (no float16 overflow in LayerNorm or attention)."""
    from onnx import TensorProto, helper, numpy_helper
    g = model.graph; casts = []; keep = []
    for init in g.initializer:
        a = numpy_helper.to_array(init)
        if init.data_type == TensorProto.FLOAT and a.size >= 1024:
            name = init.name
            keep.append(numpy_helper.from_array(a.astype(np.float16), name + '__fp16'))
            casts.append(helper.make_node('Cast', [name + '__fp16'], [name], to=TensorProto.FLOAT, name=name + '__cast'))
        else:
            keep.append(init)
    del g.initializer[:]; g.initializer.extend(keep)
    nodes = casts + list(g.node); del g.node[:]; g.node.extend(nodes)
    return model


def sha(path):
    h = hashlib.sha256()
    with open(path, 'rb') as f:
        for c in iter(lambda: f.read(1 << 20), b''): h.update(c)
    return h.hexdigest()


def main():
    ap = argparse.ArgumentParser()
    g = ap.add_mutually_exclusive_group(required=True)
    g.add_argument('--model'); g.add_argument('--weights'); g.add_argument('--random')
    ap.add_argument('--out', required=True); ap.add_argument('--n', type=int, default=300)
    args = ap.parse_args()
    model, config = load(args)
    wrap = Exported(model).eval()
    _, f0 = feeds(chess.STARTING_FEN, 2500, 2500)
    ex = tuple(torch.from_numpy(f0[k]) for k in ('tokens', 'elo_mover', 'elo_opp', 'tc', 'rsys', 'venue', 'hist'))
    names = ['tokens', 'elo_mover', 'elo_opp', 'tc', 'rsys', 'venue', 'hist']
    fp32 = args.out + '.fp32.onnx'
    torch.onnx.export(wrap, ex, fp32, input_names=names, output_names=['policy', 'wdl'], opset_version=17,
                      dynamic_axes={n: {0: 'batch'} for n in names + ['policy', 'wdl']}, dynamo=False)
    import onnx
    m16 = fp16_weights(onnx.load(fp32))
    fp16 = args.out + '.fp16.onnx'
    onnx.save(m16, fp16)
    import onnxruntime as ort
    sess = {k: ort.InferenceSession(p, providers=['CPUExecutionProvider']) for k, p in (('fp32', fp32), ('fp16', fp16))}
    stats = {k: {'top1_agree': 0, 'max_prob_diff': 0.0, 'max_logit_diff': 0.0} for k in sess}
    vectors = []
    rnd = random.Random(7)
    fens = positions(args.n)
    for i, fen in enumerate(fens):
        we, be = rnd.choice([1800, 2200, 2500, 2700]), rnd.choice([1800, 2200, 2500, 2700])
        b, f = feeds(fen, we, be)
        with torch.no_grad():
            pt, wdl = wrap(*(torch.from_numpy(f[k]) for k in names))
        ref = legal_probs(b, pt[0].numpy())
        legal_idx = [i2 for _, i2 in enc.legal_indices(b)]
        for k, s in sess.items():
            pol, _ = s.run(None, f)
            got = legal_probs(b, pol[0])
            st = stats[k]
            st['top1_agree'] += next(iter(got)) == next(iter(ref))
            st['max_prob_diff'] = max(st['max_prob_diff'], max(abs(got[u] - ref[u]) for u in ref))
            st['max_logit_diff'] = max(st['max_logit_diff'], float(np.abs(pol[0][legal_idx] - pt[0].numpy()[legal_idx]).max()))
        if i < 40:
            w = torch.softmax(wdl[0], -1).tolist()
            vectors.append({'fen': fen, 'white_elo': we, 'black_elo': be, 'top': list(ref.items())[:5],
                            'wdl_loss_draw_win': w})
    for k in stats: stats[k]['top1_agree'] = f"{stats[k]['top1_agree']}/{len(fens)}"
    report = {'model_id': config.get('model_id'), 'source_weights_sha256': config.get('weights_sha256'),
              'fp32': {'file': fp32, 'sha256': sha(fp32), **stats['fp32']},
              'fp16': {'file': fp16, 'sha256': sha(fp16), **stats['fp16']}, 'positions': len(fens)}
    json.dump({'report': report, 'vectors': vectors}, open(args.out + '.vectors.json', 'w'), indent=1)
    print(json.dumps(report, indent=1))


if __name__ == '__main__':
    sys.exit(main())
