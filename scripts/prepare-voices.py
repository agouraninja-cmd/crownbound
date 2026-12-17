"""Rebuild public/voices from Piper en_GB VCTK medium. Needs numpy and onnx.
Run from the project root. Pass a local model and config as arguments to build offline.
"""
import hashlib
import json
from pathlib import Path
import sys
import urllib.request

import numpy as np
import onnx
from onnx import TensorProto, helper, numpy_helper

SOURCE = 'https://huggingface.co/rhasspy/piper-voices/resolve/58a8b9408e89ae616f72cdef2df05ebce43aa58d/en/en_GB/vctk/medium/en_GB-vctk-medium.onnx'
out = Path('public/voices')
out.mkdir(exist_ok=True, parents=True)


def read(index, suffix, expected):
    data = (Path(sys.argv[index]).read_bytes() if len(sys.argv) > index
            else urllib.request.urlopen(SOURCE + suffix, timeout=120).read())
    if hashlib.sha256(data).hexdigest() != expected:
        raise ValueError('Unexpected Piper file')
    return data


model = onnx.load_from_string(read(1, '', 'fc3d92d266b1a6c03af2a38215e0eee430ca7fb360f641d7c3dcb17c7670c0f3'))
config = json.loads(read(2, '.json', '8cc5a7678bf893c35cb6fde5d0812fb7e2b63e1eef54db250afd525277471f2d'))
graph = model.graph
# Feed a speaker embedding directly so blends can be made without duplicating the model.
gather = next(node for node in graph.node if 'sid' in node.input)
table = next(t for t in graph.initializer if t.name == gather.input[0])
numpy_helper.to_array(table).tofile(out / 'speakers.bin')
graph.initializer.remove(table)
graph.input.remove(next(i for i in graph.input if i.name == 'sid'))
graph.input.append(helper.make_tensor_value_info('speaker', TensorProto.FLOAT, [1, 512]))
for node in graph.node:
    for i, name in enumerate(node.input):
        if name == gather.output[0]:
            node.input[i] = 'speaker'
graph.node.remove(gather)

# Adjust individual sounds before the model generates speech. Its predicted
# durations are measured in 256-sample frames. Preserve its own timing, giving
# stressed vowels more room and punctuation a minimum breath between thoughts.
duration, = (node for node in graph.node if node.op_type == 'Ceil')
at = list(graph.node).index(duration)
for name in ('stretch', 'minimum'):
    graph.input.append(helper.make_tensor_value_info(name, TensorProto.FLOAT, [1, 1, 'phones']))
graph.node.insert(at, helper.make_node('Mul', [duration.input[0], 'stretch'], ['phrased']))
graph.node.insert(at + 1, helper.make_node('Max', ['phrased', 'minimum'], ['timed']))
duration.input[0] = 'timed'

# Store large weights at half precision. ONNX Runtime folds the casts at load time,
# keeping inference in float32 on devices that lack half-precision arithmetic.
casts = []
for tensor in graph.initializer:
    if tensor.data_type != TensorProto.FLOAT or len(tensor.raw_data) < 1024:
        continue
    name = tensor.name
    tensor.CopyFrom(numpy_helper.from_array(numpy_helper.to_array(tensor).astype('<f2'), name + '.half'))
    casts.append(helper.make_node('Cast', [tensor.name], [name], to=TensorProto.FLOAT))
for cast in reversed(casts):
    graph.node.insert(0, cast)
onnx.checker.check_model(model)
data = model.SerializeToString()
# Static hosts limit the size of an individual asset.
parts = [data[i:i+20_000_000] for i in range(0, len(data), 20_000_000)]
for i, part in enumerate(parts):
    (out / f'voice-{i}.bin').write_bytes(part)
info = dict(parts=len(parts), bytes=len(data), speakers=config['speaker_id_map'],
            symbols=config['phoneme_id_map'], clusters=[''.join(c) for c in config['vowel_clusters']])
(out / 'voice.json').write_text(json.dumps(info, ensure_ascii=False))
