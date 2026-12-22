"""Rebuild the seasonal range overlays offline using the frozen observation grids."""

import argparse
import gzip
import json
from pathlib import Path

import contourpy
import numpy as np
import scipy.ndimage as ndi
import shapely as sh

root = Path(__file__).resolve().parents[2]
inputs = root / "data/maps"
birds = json.loads((inputs / "roster.json").read_text())
out = root / "build/maps"
folder = out / "seasonal"


def layer(name):
    # Open inside the worker so several processes never share a ZIP cursor.
    with np.load(inputs / "density.npz", allow_pickle=False) as archive:
        return archive[name]


def annual(i):
    return layer(f"annual{i}")


def season(i, m):
    return layer(f"season{i}_{months(i % 300).index(m)}")


def hawk():
    return layer("hawk")


def block(a):
    return a.reshape(128, 4, 256, 4).sum(axis=(1, 3))


resident = {
    29,
    30,
    31,
    32,
    33,
    34,
    40,
    44,
    45,
    46,
    55,
    99,
    113,
    127,
    130,
    140,
    141,
    142,
    146,
    149,
    150,
    151,
    152,
    153,
    155,
    160,
    161,
    162,
    163,
    172,
    176,
    180,
    181,
    182,
    183,
    184,
    186,
    187,
    188,
    189,
    190,
    197,
    198,
    199,
    200,
    204,
    205,
    209,
    210,
    212,
    213,
    214,
    218,
    222,
    230,
    231,
    232,
    257,
    258,
    267,
    270,
}


def months(i):
    return [
        "6"
        if (
            63 <= i <= 86
            or i
            in [
                49,
                52,
                53,
                89,
                93,
                168,
                169,
                170,
                171,
                178,
                192,
                193,
                194,
                195,
                196,
                275,
                280,
                282,
            ]
        )
        else "6,7",
        "12&month=1",
    ]


palette = ["#8653ae", "#ec7332", "#f7cc39", "#347fc4"]


def path(xy, closed=True):
    a = np.round(xy, 2)
    return "M" + " ".join("%g,%g" % tuple(pt) for pt in a) + ("Z" if closed else "")


svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 512">'


def geography():
    layers = []
    for name in ["land", "borders", "states"]:
        pieces = []
        for geometry in json.loads(
            gzip.decompress((inputs / (name + ".json.gz")).read_bytes())
        ):
            geom = sh.from_geojson(json.dumps(geometry)).simplify(
                0.075, preserve_topology=False
            )
            for g in sh.get_parts(geom):
                if name == "land" and g.area < 0.025:
                    continue
                for obj in sh.get_rings(g) if name == "land" else [g]:
                    xy = (sh.get_coordinates(obj) + [180, -90]) * [
                        1024 / 360,
                        -512 / 180,
                    ]
                    if len(xy) > 1:
                        pieces.append(path(xy, name == "land"))
        layers.append("".join(pieces))
    (out / "world.svg").write_text(
        svg
        + '<rect width="1024" height="512" fill="#cfe8ec"/><path fill="#f9f6e9" fill-rule="evenodd" d="'
        + layers[0]
        + '"/></svg>'
    )
    (out / "boundaries.svg").write_text(
        svg
        + '<g stroke="#254741" fill="none" stroke-linejoin="round">'
        + "".join(
            f'<path stroke-width="{w}" opacity="{op}" d="{p}"/>'
            for p, w, op in zip(layers, [0.37, 0.36, 0.23], [0.48, 0.4, 0.27])
        )
        + "</g></svg>"
    )


def smooth(a, sigma):
    return ndi.gaussian_filter(a.astype("f"), sigma, mode=("constant", "wrap"))


# Aligned 1.40625-degree cells from GBIF monthly queries. Limit the weight of hotspots.
def scaled(v):
    return ndi.zoom(v, 4, order=1, mode="nearest", grid_mode=True)


lat, lon = np.ogrid[89.82421875:-90:-0.3515625, -179.82421875:180:0.3515625]
# Long-distance migrants with little to no year-round overlap.
separated = {
    0,
    1,
    2,
    3,
    4,
    6,
    8,
    12,
    13,
    20,
    21,
    22,
    23,
    24,
    27,
    49,
    52,
    63,
    65,
    67,
    68,
    69,
    70,
    71,
    72,
    73,
    74,
    75,
    76,
    77,
    78,
    80,
    81,
    82,
    83,
    84,
    85,
    86,
    89,
    93,
    95,
    97,
    104,
    105,
    106,
    137,
    164,
    167,
    168,
    169,
    170,
    171,
    175,
    177,
    178,
    193,
    196,
    219,
    226,
    233,
    246,
    247,
    250,
    251,
    256,
    259,
    261,
    265,
    272,
    273,
    275,
    277,
    278,
    279,
    280,
    281,
    282,
    283,
    285,
}
# Arctic and boreal shorebirds may oversummer on their wintering grounds.
north = {
    0: 51,
    1: 54,
    2: 51,
    3: 57,
    4: 49,
    6: 53,
    22: 48,
    63: 59,
    65: 45,
    67: 49,
    70: 51,
    71: 52,
    72: 51,
    73: 62,
    74: 48,
    75: 48,
    76: 54,
    77: 46,
    78: 57,
    81: 49,
    82: 48,
    84: 46,
    86: 48,
    95: 45,
    97: 47,
    104: 48,
    105: 52,
}
north[288] = 62  # Red Knot in the Emeryville collection
separated.add(288)


def data(i):
    a = annual(i)
    b, c = [season(i, m) for m in months(i)]
    if i in [66, 83, 124]:
        # Include pre-split records in the Americas, excluding the Atlantic breeding population of Willet.
        west = (lon < -33) & (lon > -171)
        if i == 83:
            west = west & ((lon < -92) | (lat < 36))
        a = a + annual(i + 300) * west
        for j, (s, m) in enumerate(zip([b, c], months(i))):
            s += season(i + 300, m) * west[::4, ::4]
    if i == 216:
        a *= lon < -98  # Western Marsh-Wren only
    if i == 217:
        a *= lat > 7
    return a, b, c


def classify(i, a, b, c):
    if i in resident:
        return np.ones(a.shape, dtype="u1")
    if not b.any() or not c.any():
        raise ValueError(f"seasons missing {i}")
    total = np.maximum(block(a), b + c)
    weight = total.clip(max=220) ** 0.6
    sigma = 0.78 if i in separated else 1.05
    den = smooth(weight, sigma)
    fracs = [
        scaled(smooth(weight * n / total.clip(min=1), sigma) / (den + 0.001))
        for n in (b, c)
    ]
    summer, winter = fracs
    if months(i)[0] == "6":
        summer *= 2
    # Passage is inferred where neither of the two core seasons accounts for many records.
    sb = (summer > 0.063) & (summer > winter * 0.17)
    wb = (winter > 0.061) & (winter > summer * 0.17)
    if i in separated:
        sb &= summer > 0.112
        wb &= winter > 0.098
    if i == 133:
        # The GBIF taxon lacks recent seasonal coverage. Supplement with iNaturalist.
        su, wi = [smooth(layer, 4) for layer in hawk()]
        sb = (su > 4) & (su > wi * 0.19)
        wb = (wi > 4) & (wi > su * 0.19)
    if i in north:
        sb &= lat >= north[i]
    if i in separated or i in north:
        sb &= summer >= winter
        wb &= ~sb
    if i == 83:
        sb &= (lat > 36) & (lon < -91)
    if i == 108:  # Sooty Shearwater breeds on southern islands and visits northern seas
        return np.where((lat < -37) & wb, 2, np.where((lat > 20) & sb, 4, 3)).astype(
            "u1"
        )
    if (
        i == 96
    ):  # Heermann's Gull nests mostly in the Gulf of California, disperses north after breeding.
        return np.where((lat < 31) & (lat > 22) & (lon > -115), 2, 4).astype("u1")
    if i in [
        9,
        35,
        58,
        60,
        64,
        66,
        90,
        92,
        94,
        114,
        116,
        118,
        120,
        121,
        122,
        123,
        124,
        125,
        126,
        128,
        129,
        143,
        156,
        158,
        165,
        174,
        195,
    ]:
        # Southern populations can have the opposite breeding calendar.
        sb, wb = np.where(lat < -12, wb, sb), np.where(lat < -12, sb, wb)
    return np.where(sb, np.where(wb, 1, 2), np.where(wb, 4, 3)).astype("u1")


effort = layer("effort")


def extent(i, a):
    if i == 181:
        return ((lon + 119.73) ** 2 + (lat - 34.01) ** 2) < 0.35
    n = np.count_nonzero(a)
    density = np.log1p(np.minimum(a, 16)) / np.log(17)
    s = 1.5 if n < 800 else 2.25
    support = smooth(density, s)
    # Less surveying near the poles. Bridge nearby records in under-sampled regions.
    threshold = np.where(abs(lat) > 54, 0.029, 0.097)
    mask = (support >= threshold) | ((abs(lat) > 54) & (smooth(density, 4) > 0.043))
    if i in [66, 83, 124]:
        mask = support > 0.045
    if i == 108:
        mask = smooth(density, 4) > 0.027
    # Reject patches supported only by occasional vagrants in heavily surveyed regions.
    if n > 250:
        freq = smooth(a, 2.75) / (effort + 150)
        threshold = np.percentile(freq[a > 0], 70) * 0.035
        mask &= (freq > threshold) | (effort < 220)
    if i == 282:
        mask &= ~((lon > -100) & (lat > 26) & (freq < 0.00045))
    if i == 52:
        mask &= (lon < -102) | (freq > 0.0004) | ((lon < -90) & (lat < 32))
    if i == 133:
        mask |= smooth(sum(hawk()), 3) > 8
    if i == 178:
        mask &= lon < -86
    mask = (
        ndi.binary_fill_holes(mask)
        if i in [127, 181]
        else ndi.binary_closing(mask, iterations=2, border_value=0)
    )
    labels, num = ndi.label(mask, np.ones((3, 3)))
    scores = ndi.sum(a > 0, labels, np.arange(num + 1))
    totals = ndi.sum(a, labels, np.arange(num + 1))
    keep = (scores >= min(14, max(3, n // 180))) | ((scores >= 2) & (totals >= 150))
    keep[0] = False
    return keep[labels] if keep.any() else mask


def curves(mask):
    lines = contourpy.contour_generator(z=np.pad(smooth(mask, 1.12), 1)).lines(0.45)
    parts = []
    for curve in lines:
        line = sh.LineString(curve - 0.5).simplify(0.4, preserve_topology=False)
        if len(line.coords) >= 4:
            parts.append(path(line.coords))
    return "".join(parts)


def render(i):
    a, b, c = data(i)
    mask = extent(i, a)
    classes = classify(i, a, b, c)
    # Smooth the season boundaries before outlining the regions.
    values = np.stack([smooth((classes == j) & mask, 2.35) for j in range(1, 5)])
    classes = values.argmax(0) + 1
    used = []
    regions = []
    for j, color in enumerate(palette, 1):
        selected = (classes == j) & mask
        if not selected.any():
            continue
        d = curves(selected)
        if not d:
            continue
        regions.append(
            f'<path fill="{color}" stroke="{color}" stroke-width=".48" fill-rule="evenodd" d="{d}"/>'
        )
        used.append(j)
    assert used, i
    body = "".join(regions)
    (folder / f"{birds[i]['id']}.svg").write_text(svg + body + "</svg>")
    # Focus on the American range, retaining the whole world in the scrollable map.
    focus = mask & (lon < -45) & (lon > -178) & (lat > -22)
    if i == 108:
        focus = mask & (lon < -60) & (lon > -176)
    if not focus.any():
        focus = mask
    ys, xs = np.where(focus)
    x0, x1 = np.percentile(xs, [0.5, 99.5])
    y0, y1 = np.percentile(ys, [0.5, 99.5])
    cx = (x0 + x1) / 2048
    cy = (y0 + y1) / 1024
    w = max(0.07, (x1 - x0) / 1024 * 1.22)
    h = max(0.09, (y1 - y0) / 512 * 1.19)
    return [round(float(n), 4) for n in [cx, cy, w, h]] + [used]


if __name__ == "__main__":
    from multiprocessing import Pool

    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--workers", type=int, default=3)
    cli.add_argument(
        "--check", action="store_true", help="Compare generated files with dist"
    )
    args = cli.parse_args()
    folder.mkdir(parents=True, exist_ok=True)
    geography()
    with Pool(args.workers) as workers:
        views = workers.map(render, range(len(birds)))
    info = {b["id"]: v for b, v in zip(birds, views)}
    (out / "worldwide.js").write_text(
        "// Range center, span in world coordinates, and seasons present.\nconst ranges="
        + json.dumps(info, separators=(",", ":"))
        + ";\n"
    )
    print("Rendered", len(info), "seasonal maps to", out)
    if args.check:
        for file in [
            out / "world.svg",
            out / "boundaries.svg",
            out / "worldwide.js",
        ] + [folder / f"{b['id']}.svg" for b in birds]:
            target = root / "dist" / file.relative_to(out)
            if file.read_bytes() != target.read_bytes():
                raise SystemExit(f"{target} differs from generated output")
        print("All generated maps and the index match dist")
