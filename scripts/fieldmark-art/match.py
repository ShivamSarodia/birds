import numpy as np, json, re, os, sys, math, collections
from scipy.optimize import linear_sum_assignment
from pathlib import Path

D = Path("build/atlas")
data = json.load(open(D / "index.json"))
birds = json.load(open("data/fieldmark.json"))
MONTH = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split()
mre = r"\b(" + "|".join(MONTH) + r")[a-z]*\b"
labelre = r"\b(adults?|juvenile|immature|downy|chick|1st|2nd|3rd|4th|5th|first|second|third|male|female|breeding|nonbreeding|subadult|yearling|young|fledgling|summer|winter|fall|spring|hybrid)\b"


def tidy(s):
    s = re.sub(r"[—–−‐‑]", "-", s)
    s = re.sub(r"(?i)\b(l|I|!|t)st\b", "1st", s)
    s = re.sub(r"(?i)\bnon[- ]?breeding", "nonbreeding", s)
    s = re.sub(r"(?i)\bjuv[ea]n[i1l]l[eé]\b", "juvenile", s)
    for a, b in [
        ("baseof", "base of"),
        ("Sepi", "Sep"),
        ("0ct", "Oct"),
        ("Ocl", "Oct"),
        ("Jul—", "Jul-"),
        ("AduIt", "Adult"),
        ("Aduit", "Adult"),
        ("Aduilt", "Adult"),
        ("Adukt", "Adult"),
        ("Adutt", "Adult"),
        ("=", ""),
        ("—", "-"),
        ("  ", " "),
    ]:
        s = s.replace(a, b)
    return s.strip(" *|~_")


def symbol(s, x, r, syms):
    if not syms:
        return s
    for pos, glyph in syms:
        frac = (pos - x) / max(1, r - x)
        toks = list(re.finditer(r"(?<![\w])(?:[23]|[a-zA-Z](?!\w)|[^A-Za-z0-9\s()]+)(?!\w)|[?¢°@©§¥]+", s))
        near = [
            m
            for m in toks
            if abs(m.start() / len(s) - frac) < 0.35 and m.group().lower() not in ("a", "i", "-", "s", "x")
        ]
        if near:
            m = min(near, key=lambda m: abs(m.start() / len(s) - frac))
            s = s[: m.start()] + " " + glyph + " " + s[m.end() :]
        elif frac > 0.65:
            s = s + " " + glyph
        elif frac < 0.2:
            s = glyph + " " + s
        else:
            s += " " + glyph
    return " ".join(s.split())


def blocks(k):
    lines = json.load(open(D / "text" / (k + ".json")))
    bold = [l[7] for l in lines if re.search("^(Adult|Juvenile|Immature|Downy|1st)", l[0]) and l[7] > 0]
    bold = min(9, np.median(bold)) if bold else 3.82
    groups = []
    for s, x, y, r, b, conf, syms, weight in sorted(lines, key=lambda l: (l[2], l[1])):
        s = tidy(symbol(s, x, r, syms))
        if not s or not re.search(r"[a-zA-Z]{2}|[♀♂]", s):
            continue
        if not syms and conf < 35 and not re.search(labelre + "|" + mre, s, re.I):
            continue
        if not syms and conf < 78 and len(s) < 4 and not s.islower():
            continue
        month = bool(re.search(mre, s, re.I) and ("(" in s or ")" in s or "-" in s))
        lab = bool(
            (weight >= bold * 0.79 and (len(s) <= 24 or re.search(labelre, s, re.I)))
            or re.match("^(Adult|Juvenile|Immature|Downy|[1234][snrt][tddh])", s)
        )
        if month and not re.search(labelre, s, re.I):
            lab = False
        if (
            not lab
            and not month
            and s in ["female", "male", "young", "breeding", "nonbreeding", "adult", "juvenile"]
        ):
            lab = True
        prev = None
        best = 10
        for g in groups:
            A, B, C, E = g["last"]
            h = max((E - B), (b - y), 10)
            dy = (y - E) / h
            dist = min(abs(x - A), abs(r - C), abs(x + r - A - C) * 0.57) / h
            if dy < -0.27 or dy > 0.97 or dist > 0.73:
                continue
            if g["lab"] != lab and not (month and g["lab"]):
                continue
            if (
                lab
                and re.search(r"\b(Adult|Juvenile|Immature|Downy)\b", s)
                and re.search(labelre, g["s"], re.I)
            ):
                continue
            score = abs(dy - 0.22) + dist
            if score < best:
                best = score
                prev = g
        if prev:
            prev["s"] += ("" if prev["s"][-1] == "-" else " ") + s
            prev["last"] = [x, y, r, b]
            prev["box"] = [min(prev["box"][0], x), prev["box"][1], max(prev["box"][2], r), b]
            prev["conf"] = min(prev["conf"], conf)
        else:
            groups.append({"s": s, "last": [x, y, r, b], "box": [x, y, r, b], "lab": lab, "conf": conf})
    return groups


def distance(box, ink):
    x, y, r, b = box
    a = np.maximum(np.maximum(x - ink[:, 0], ink[:, 0] - r), 0)
    d = np.maximum(np.maximum(y - ink[:, 1], ink[:, 1] - b), 0)
    center = ink[:, 1] - (y + b) / 2
    hor = ink[:, 0] - (r + x) / 2
    return float(np.sqrt(np.min(a * a + d * d * 1.12 + 0.1 * center**2 + 0.036 * hor**2)))


def process(k):
    entry = data[k]
    d = json.load(open(D / "meta" / (k + ".json")))
    parts = d["parts"]
    for p in parts:
        p["cap"] = []
        p["labels"] = []
        p["ink"] = np.array(p["ink"]) if p["ink"] else np.array([p["box"][:2]])
    if not parts:
        return []
    groups = blocks(k)
    labels = []
    cost = []
    for g in groups:
        s = g["s"]
        box = g["box"]
        row = [distance(box, p["ink"]) for p in parts]
        g["near"] = np.argmin(row)
        if g["lab"] and (
            re.search(labelre, s, re.I)
            or re.search("[♂♀]", s)
            or len(s) < 23
            and not re.search(" (in|on|with|of|and) ", s)
        ):
            labels.append(g)
            cost.append(row)
        else:
            if re.search(mre, s, re.I) and "(" in s and len(s) < 30:
                parts[g["near"]]["labels"].append(s)
            else:
                parts[g["near"]]["cap"].append(s)
    if len(labels):
        c = np.array(cost)
        # Avoid forcing unrelated label fragments onto a distant bird.
        c -= np.min(c, axis=1)[:, None]
        ri, ci = linear_sum_assignment(c)
        for a, v in zip(ri, ci):
            if c[a, v] < 235 and len(labels) <= len(parts):
                labels[a]["near"] = v
        for label in labels:
            parts[label["near"]]["labels"].append(label["s"])
    for p in parts:
        del p["ink"]
        p["label"] = " ".join(p.pop("labels"))
        if (
            entry["label"]
            and len(entry["label"]) < 80
            and not re.search("Back to|hybrid", entry["label"], re.I)
        ):
            if re.search(labelre, entry["label"], re.I) and not p["label"]:
                p["label"] = entry["label"]
            elif not re.search(labelre, entry["label"], re.I) and len(parts) == 1:
                p["cap"].append(entry["label"])
        p["sub"] = entry["sub"]
    return parts


def run():
    out = {}
    for k, entry in data.items():
        if not (D / "text" / (k + ".json")).exists():
            raise ValueError(k)
        try:
            ps = process(k)
        except Exception:
            print(k)
            raise
        out.setdefault(entry["i"], []).extend(ps)
    json.dump(out, open(D / "bound.json", "w"), ensure_ascii=False)


if __name__ == "__main__":
    run()
