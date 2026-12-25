# float net of train.c -> int16 file for loadNet: python3 quant.py in.net out.bin [H]
import sys, numpy as np
H = int(sys.argv[3]) if len(sys.argv) > 3 else 256
a = np.fromfile(sys.argv[1], dtype=np.float32); n = 768 * H
fw, fb, ow, ob = a[:n], a[n:n + H], a[n + H:n + H + 16 * H], a[n + 17 * H:]
q = lambda x, k: np.clip(np.round(x * k), -32767, 32767).astype('<i2')
o = np.round(ob * 64 * 255).astype('<i4')
open(sys.argv[2], 'wb').write(q(fw, 255).tobytes() + q(fb, 255).tobytes() + np.clip(q(ow, 64), -127, 127).astype('<i2').tobytes() + o.tobytes())
