import json, cv2 as cv, numpy as np
from scan import D, data, init, zipfile

z = zipfile.ZipFile("build/guide.epub")


def read(k):
    return cv.imdecode(np.frombuffer(z.read("OEBPS/images/" + data[k]["src"]), np.uint8), 0)


def pieces(im, l):
    s, x1, y1, x2, y2, c = l
    offset = max(0, x1 - 6)
    top = max(0, y1 - 7)
    roi = im[top : y2 + 7, offset : x2 + 7]
    if roi.size == 0:
        return []
    n, a, stats, _ = cv.connectedComponentsWithStats((roi < 163).astype(np.uint8))
    out = []
    for j, (x, y, w, h, area) in enumerate(stats):
        if j == 0 or h < (y2 - y1) * 0.5 or w < 5:
            continue
        out.append((x + offset, y + top, w, h, area, (a[y : y + h, x : x + w] == j).astype(np.uint8)))
    return sorted(out, key=lambda r: r[0])
