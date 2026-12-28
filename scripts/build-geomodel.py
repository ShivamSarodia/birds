"""Build the local Fieldmark edition of BirdNET Geomodel v4.1. See MAINTENANCE.md."""
import hashlib
import json
import shutil
import struct
import zipfile
from pathlib import Path

import numpy as np
import onnx
from onnx import numpy_helper

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'build/geo'
GUIDE = ROOT / 'dist/fieldmark'
OUT = GUIDE / 'geo'
PREFIX = 'BirdNET+_Geomodel_V4.1_Global_17K_'
# Differences between Fieldmark and the taxonomy bundled with this release.
ALIASES = {
    'Porphyrio martinicus': 'Porphyrio martinica',
    'Ardea egretta': 'Ardea alba',  # American population of Great Egret
    'Dryobates villosus': 'Leuconotopicus villosus',
    'Dryobates albolarvatus': 'Leuconotopicus albolarvatus',
    'Pica nuttalli': 'Pica nuttallii',
    'Coccothraustes vespertinus': 'Hesperiphona vespertina',
    'Emberiza pusilla': 'Schoeniclus pusillus',
    'Emberiza rustica': 'Schoeniclus rusticus',
    'Icterus bullockii': 'Icterus bullockiorum',
    'Phylloscopus borealis/examinandus': 'Phylloscopus borealis|Phylloscopus examinandus',
}


def checked(name, digest):
    data = (SOURCE / (PREFIX + name)).read_bytes()
    if hashlib.sha256(data).hexdigest() != digest:
        raise ValueError('Unexpected BirdNET release file: ' + name)
    return data


def build():
    OUT.mkdir(exist_ok=True)
    labels = checked('Labels.txt', 'd29ac5169565bc26c89ec406bc969937622f0e41500ef9a40b959a1ec5e83615')
    model = checked('FP32.onnx', 'c63684ee3cdfeba94abf2ac1fd6af1eddcae393f3268e224846dc844540e438f')
    names = [line.split('\t')[1] for line in labels.decode().splitlines()]
    guide = json.loads((GUIDE / 'birds.js').read_text().split('=', 1)[1].strip().rstrip(';'))
    ids, rows = [], []
    for bird in guide:
        for name in ALIASES.get(bird['latin'], bird['latin']).split('|'):
            if names.count(name) != 1:
                raise ValueError('Review model mapping for ' + name)
            ids.append(bird['id'])
            rows.append(names.index(name))
    # Preserve full-precision vector parameters and only round dense matrices.
    # No change to the shared network. Rows of the last projection are independent.
    params, data = {}, bytearray()
    for t in onnx.load_from_string(model).graph.initializer:
        a = numpy_helper.to_array(t)
        if a.shape[0] == len(names):
            a = a[rows]
        matrix = a.ndim == 2
        params[t.name.removeprefix('model.')] = [len(data), a.size, matrix]
        data.extend(a.astype('<f2' if matrix else '<f4').tobytes())
        data.extend(bytes(-len(data) % 4))
    header = json.dumps(dict(ids=ids, params=params), separators=(',', ':')).encode()
    header += b' ' * (-len(header) % 4)
    packed = struct.pack('<I', len(header)) + header + data
    (OUT / 'birdnet-4.1-ca.bin').write_bytes(packed)
    print(len(guide), 'entries,', len(rows), 'model outputs,', len(packed), 'bytes')
    print('Model SHA-256:', hashlib.sha256(packed).hexdigest())
    for name in ['LICENSE-MODELS.md', 'ACCEPTABLE_USE.md', 'LICENSE']:
        shutil.copyfile(SOURCE / name, OUT / name)
    # Keep only California ZIP centroids, rounded to 0.001 degree.
    with zipfile.ZipFile(SOURCE / 'US.zip') as z:
        places = {}
        for line in z.read('US.txt').decode().splitlines():
            r = line.split('\t')
            if r[4] == 'CA' and r[9] and r[10]:
                places[r[1]] = [r[2], round(float(r[9]), 3), round(float(r[10]), 3)]
    (OUT / 'ca-zip.json').write_text(json.dumps(places, sort_keys=True, separators=(',', ':')))
    print(len(places), 'ZIP codes')
    # Optional independent comparison of worker scores to the original release.
    import onnxruntime as ort
    ref = ort.InferenceSession(model, providers=['CPUExecutionProvider'])
    samples = [[lat, lon, w] for lat, lon in [(37.76, -122.43), (37.84, -122.28),
               (33.81, -116.55), (38.58, -121.49), (40.8, -124.16), (34.05, -118.24),
               (32.72, -117.16), (37.75, -119.59)] for w in range(1, 49)]
    scores = ref.run(None, {'input': np.array(samples, dtype=np.float32)})[0][:, rows]
    (SOURCE / 'reference.json').write_text(json.dumps([samples, scores.tolist()]))


if __name__ == '__main__':
    build()
