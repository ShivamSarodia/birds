import os

os.environ["OMP_THREAD_LIMIT"] = "1"
import numpy as np, cv2 as cv, json, zipfile, sys, time, glob, re, traceback, multiprocessing as mp
from pathlib import Path

import tesserocr as tr

cv.setNumThreads(1)
D = Path("build/atlas")
data = json.load(open(D / "index.json"))
for folder in ("raw", "parts", "meta", "text", "proof"):
    (D / folder).mkdir(exist_ok=True)


def init():
    global z, api
    z = zipfile.ZipFile("build/guide.epub")
    api = tr.PyTessBaseAPI(
        path=glob.glob("/usr/share/tesseract*/**/eng.traineddata", recursive=True)[0].rsplit("/", 1)[0],
        lang="eng",
        psm=tr.PSM.SPARSE_TEXT,
    )
    api.SetVariable("user_defined_dpi", "230")
    api.SetVariable("classify_enable_learning", "0")


def detect(k):
    src = data[k]["src"]
    raw = z.read("OEBPS/images/" + src)
    im = cv.imdecode(np.frombuffer(raw, np.uint8), 1)
    h, w = im.shape[:2]
    grey = cv.cvtColor(im, cv.COLOR_BGR2GRAY)
    _, a, stats, _ = cv.connectedComponentsWithStats((grey < 246).astype(np.uint8))
    comps = []
    for j, (x, y, dx, dy, area) in enumerate(stats):
        if (
            not j
            or area < max(1900, min(4500, w * h * 0.00155))
            or max(dx, dy) < max(88, min(150, min(h, w) * 0.102))
            or min(dx, dy) < 30
        ):
            continue
        comps.append([int(x), int(y), int(dx), int(dy), int(area), j])
    comps.sort(key=lambda c: (c[1] + c[3] * 0.48, c[0]))
    # Isolate text for reading and keep spatial coordinates in source pixels.
    text = grey.copy()
    parts = []
    for idx, (x, y, dx, dy, area, j) in enumerate(comps):
        x0, y0 = max(0, x - 11), max(0, y - 11)
        sl = np.s_[y0 : y + dy + 11, x0 : x + dx + 11]
        mask = cv.dilate((a[sl] == j).astype(np.uint8), np.ones((13, 13), np.uint8))
        text[sl][mask > 0] = 255
        # Extract original pixels around the bird. Retain interior whites and feather gaps.
        contours, _ = cv.findContours(mask, cv.RETR_EXTERNAL, cv.CHAIN_APPROX_SIMPLE)
        cv.drawContours(mask, contours, -1, 1, -1)
        crop = im[sl].copy()
        crop[mask == 0] = 255
        filename = k + "-" + str(idx)
        if max(dx, dy) > 1480:
            ratio = 1480 / max(dx, dy)
            crop = cv.resize(crop, None, fx=ratio, fy=ratio, interpolation=cv.INTER_AREA)
        cv.imwrite(str(D / "parts" / (filename + ".webp")), crop, [cv.IMWRITE_WEBP_QUALITY, 92])
        # Relative positions of ink for caption assignment
        ty, tx = np.where(mask[::12, ::12] > 0)
        parts.append(
            dict(
                id=filename,
                box=[x, y, dx, dy],
                area=area,
                ink=np.stack([tx * 12 + x0, ty * 12 + y0], axis=1).tolist(),
            )
        )
    # Group text into lines by height and gaps. Tesseract recognises only the text, no plate noise.

    words = []
    if np.sum(text < 155) > 140:
        text[text > 198] = 255
        scale = min(1.25, 1800 / max(w, h))
        if scale != 1:
            text = cv.resize(text, None, fx=scale, fy=scale, interpolation=cv.INTER_AREA)
        text = cv.copyMakeBorder(text, 30, 30, 30, 30, cv.BORDER_CONSTANT, value=255)
        api.SetImageBytes(text.tobytes(), text.shape[1], text.shape[0], 1, text.shape[1])
        api.Recognize()
        it = api.GetIterator()
        if it:
            for item in tr.iterate_level(it, tr.RIL.TEXTLINE):
                try:
                    s = item.GetUTF8Text(tr.RIL.TEXTLINE).strip()
                    conf = round(item.Confidence(tr.RIL.TEXTLINE))
                    box = [round((v - 30) / scale) for v in item.BoundingBox(tr.RIL.TEXTLINE)]
                    if s:
                        words.append([s, *box, conf])
                except RuntimeError:
                    pass
    (D / "meta" / (k + ".json")).write_text(json.dumps(dict(size=[w, h], parts=parts, lines=words)))
    return len(parts), len(words)


def work(k):
    try:
        return detect(k)
    except Exception as e:
        raise RuntimeError(k) from e


if __name__ == "__main__":
    keys = sys.argv[1:] or [k for k in data if not (D / "meta" / (k + ".json")).exists()]
    with mp.Pool(4, init) as pool:
        start = time.time()
        n = p = l = 0
        for key, (cnt, num) in zip(keys, pool.imap(work, keys)):
            n += 1
            p += cnt
            l += num
            if len(keys) <= 26:
                d = json.load(open(D / "meta" / (key + ".json")))
                print(key, [f["box"] for f in d["parts"]], [f[0] for f in d["lines"]])
            if n % 50 == 0:
                print(n, p, l, round(time.time() - start), flush=True)
