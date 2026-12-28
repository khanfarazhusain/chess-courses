"""Store an fp32 ONNX model's big weights as fp16 and cast them back to fp32 when the model loads.
The download is about half the size; ORT folds the Cast nodes at load, so it still runs in fp32.
Usage: python3 f16_storage.py in.onnx out.onnx"""
import sys, onnx, numpy as np
from onnx import numpy_helper, helper, TensorProto
m = onnx.load(sys.argv[1]); g = m.graph
new_inits, casts = [], []
for t in g.initializer:
    a = numpy_helper.to_array(t)
    if a.dtype == np.float32 and a.size >= 256:
        h = numpy_helper.from_array(a.astype(np.float16), t.name + '_f16')
        new_inits.append(h)
        casts.append(helper.make_node('Cast', [h.name], [t.name], to=TensorProto.FLOAT, name=t.name + '_cast'))
    else:
        new_inits.append(t)
del g.initializer[:]; g.initializer.extend(new_inits)
nodes = list(g.node); del g.node[:]; g.node.extend(casts + nodes)
onnx.checker.check_model(m)
onnx.save(m, sys.argv[2])
print(len(casts), 'weights stored as fp16')
