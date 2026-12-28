from symbol import cv, np, read, pieces, data, json
import time, re
from pathlib import Path

cv.setNumThreads(1)
D = Path("build/atlas")


def norm(img):
    return cv.resize(img.astype(np.float32), (18, 26), interpolation=cv.INTER_AREA)


def refs():
    im = read("023-00")
    xs = [pieces(im, l) for l in json.load(open(D / "meta/023-00.json"))["lines"] if l[0].startswith("Adult")]
    return [("♀", norm(xs[0][5][-1])), ("♂", norm(xs[1][5][-1]))]


refs = refs()


def tag(im, l):
    s, x, y, r, b, c = l
    # Include symbols that the OCR may have missed at the end of a line.
    p = pieces(im, [s, x, y, r + int(0.97 * (b - y)), b, c])
    symbols = []
    bold = []
    for xx, yy, w, h, a, mask in p:
        if 0.48 < w / h < 0.84 and 0.10 < a / (w * h) < 0.40:
            metric, sym = min((np.abs(norm(mask) - ref).mean(), label) for label, ref in refs)
            if metric < 0.145:
                symbols.append((int(xx), sym))
                continue
        if xx > r - 5 or w < 7:
            continue
        dist = cv.distanceTransform(
            cv.copyMakeBorder(mask, 1, 1, 1, 1, cv.BORDER_CONSTANT, value=0), cv.DIST_L2, 3
        )
        bold.append(np.percentile(dist[dist > 0], 86))
    return [s, x, y, r, b, c, symbols, round(float(np.median(bold)), 2) if bold else 0]


for k in data:
    if (D / "text" / (k + ".json")).exists():
        continue
    d = json.load(open(D / "meta" / (k + ".json")))
    im = read(k)
    d["lines"] = [tag(im, l) for l in d["lines"]]
    json.dump(d["lines"], open(D / "text" / (k + ".json"), "w"))
