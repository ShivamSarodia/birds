from scan import cv, np, json, D, data
from symbol import z

db = json.load(open(D / "bound.json"))


def split(i, j):
    p = db[str(i)][j]
    k = p["id"].rsplit("-", 1)[0]
    raw = z.read("OEBPS/images/" + data[k]["src"])
    im = cv.imdecode(np.frombuffer(raw, np.uint8), 1)
    g = cv.cvtColor(im, cv.COLOR_BGR2GRAY)
    _, a, _, _ = cv.connectedComponentsWithStats((g < 246).astype("uint8"))
    x, y, w, h = p["box"]
    labs, n = np.unique(a[y : y + h, x : x + w], return_counts=True)
    lab = labs[np.flatnonzero(n == p["area"])[0]]
    best = None
    for t in [245, 241, 237, 232, 225, 215, 205, 195, 185, 175]:
        _, m, st, _ = cv.connectedComponentsWithStats(((g < t) & (a == lab)).astype("uint8"))
        group = [(v, idx) for idx, v in enumerate(st) if idx and v[4] > 0.175 * p["area"]]
        if len(group) > 1:
            best = (t, m, group)
            break
    if best:
        t, m, group = best
        # Rejoin light edges to the closest bird after separating touching perches.
        seed = np.ones_like(g)
        for v, l in group:
            seed[m == l] = 0
        _, nn = cv.distanceTransformWithLabels(seed, cv.DIST_L2, 5, labelType=cv.DIST_LABEL_CCOMP)
        extra = []
        for idx, (v, l) in enumerate(group):
            target = nn[m == l][0]
            keep = ((a == lab) & (nn == target)).astype("uint8")
            keep = cv.dilate(keep, np.ones((11, 11), np.uint8))
            contours, _ = cv.findContours(keep, cv.RETR_EXTERNAL, cv.CHAIN_APPROX_SIMPLE)
            cv.drawContours(keep, contours, -1, 1, -1)
            crop = im.copy()
            crop[keep == 0] = 255
            X, Y, W, H = cv.boundingRect(keep)
            name = p["id"] + "ab"[idx]
            cv.imwrite(
                str(D / "parts" / (name + ".webp")), crop[Y : Y + H, X : X + W], [cv.IMWRITE_WEBP_QUALITY, 92]
            )
            extra.append(dict(id=name, box=[X, Y, W, H]))
        return extra
    raise ValueError((i, j))


if __name__ == "__main__":
    out = {
        str(i): split(i, j)
        for i, j in [
            (57, 5),
            (113, 5),
            (171, 3),
            (382, 4),
            (383, 4),
            (385, 3),
            (388, 8),
            (391, 7),
            (512, 2),
            (623, 5),
            (655, 3),
        ]
    }
    im = cv.imdecode(np.frombuffer(z.read("OEBPS/images/" + data["012-00"]["src"]), np.uint8), 1)
    cv.imwrite(str(D / "parts/012-00-1.webp"), im, [cv.IMWRITE_WEBP_QUALITY, 92])
    json.dump(out, open(D / "split.json", "w"))
