"""Recompute selected density layers from the original GBIF tile manifest."""

import argparse
import json
import time
from pathlib import Path
from urllib.request import urlopen

import numpy as np
from mapbox_vector_tile.Mapbox import vector_tile_pb2 as vt
from render import inputs, months, root
from scipy import ndimage as ndi

cli = argparse.ArgumentParser(description=__doc__)
cli.add_argument(
    "indexes", type=int, nargs="*", help="Zero-based indices from data/maps/roster.json"
)
cli.add_argument("--all", action="store_true")
cli.add_argument("--cache", type=Path, default=root / "build/tiles")
cli.add_argument("--fetch", action="store_true", help="Request missing tiles from GBIF")
args = cli.parse_args()
if not args.all and not args.indexes:
    cli.error("Select one or more roster indices or --all")
gb = args.cache / "gb"
tiles = args.cache / "tiles"
manifest = json.loads((inputs / "sources.json").read_text())
base = "https://api.gbif.org/v2/map/occurrence/"


def obtain(file, url):
    if file.exists():
        return
    if not args.fetch:
        raise FileNotFoundError(file)
    file.parent.mkdir(exist_ok=True, parents=True)
    time.sleep(0.35)
    with urlopen(url, timeout=45) as response:
        data = response.read()
    vt.tile().ParseFromString(data)
    file.write_bytes(data)


def dense(k):
    a = np.zeros((512, 1024), np.float32)
    for x in [0, 1]:
        t = vt.tile()
        t.ParseFromString((gb / f"{k}_{x}.mvt").read_bytes())
        for l in t.layers:
            assert l.extent == 512
            total = list(l.keys).index("total")
            vals = [v.sint_value for v in l.values]
            for f in l.features:
                xx, yy = f.geometry[1:3]
                if (xx | yy) & 1 or max(xx, yy) >= 1024:
                    continue
                a[yy >> 1, (xx >> 1) + 512 * x] += vals[
                    f.tags[1 + 2 * f.tags[::2].index(total)]
                ]
    return a


def season(files, m):
    ar = np.zeros((128, 256), np.float32)
    for f in files:
        if f.stem.split("_")[2] != m:
            continue
        X, Y = map(int, f.name.split("_")[1])
        t = vt.tile()
        t.ParseFromString(f.read_bytes())
        for l in t.layers:
            assert l.extent == 1024
            vals = [v.sint_value for v in l.values]
            for g in l.features:
                x, y = (((v >> 1) ^ -(v & 1)) // 16 for v in g.geometry[1:3])
                if not (0 <= x < 64 and 0 <= y < 64):
                    continue
                ar[y + Y * 64, x + X * 64] += vals[g.tags[1]]
    return ar


layers = dict(np.load(inputs / "density.npz", allow_pickle=False))
for i in map(int, manifest) if args.all else args.indexes:
    source = manifest[str(i)]
    k = source["gbif"]
    if source["id"] != json.loads((inputs / "roster.json").read_text())[i % 300]["id"]:
        raise ValueError(f"Wrong species for index {i}")
    for x in [0, 1]:
        obtain(
            gb / f"{k}_{x}.mvt",
            base + f"density/0/{x}/0.mvt?taxonKey={k}&srs=EPSG:4326",
        )
    layers[f"annual{i}"] = dense(k)
    files = []
    for suffix in source["tiles"]:
        (x, y), m = suffix.split("_")
        file = tiles / f"{i}_{suffix}.mvt"
        obtain(file, base + f"adhoc/1/{x}/{y}.mvt?taxonKey={k}&srs=EPSG:4326&month={m}")
        files.append(file)
    for n, m in enumerate(months(i % 300)):
        layers[f"season{i}_{n}"] = season(files, m)
layers["effort"] = ndi.gaussian_filter(
    sum(layers[f"annual{i}"] for i in range(286)), 2.75
)
with np.load(inputs / "density.npz", allow_pickle=False) as previous:
    changed = [k for k in layers if not np.array_equal(previous[k], layers[k])]
target = root / "build/density.npz"
target.parent.mkdir(exist_ok=True)
np.savez_compressed(target, **layers)
print("Staged", target, "with", len(changed), "different grids", changed[:10])
