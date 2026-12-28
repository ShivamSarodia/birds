from picks import picks, skip, labels, caps, repairs, separate
from pathlib import Path
import re, shutil, json, ast, collections

D = Path("build/atlas")
dest = D / "staged"
(dest / "guide").mkdir(exist_ok=True, parents=True)
shutil.copyfile("dist/fieldmark/guide.js", dest / "guide.js")
for cover in Path("dist/fieldmark/guide").glob("*.webp"):
    shutil.copyfile(cover, dest / "guide" / cover.name)
db = json.load(open(D / "bound.json"))
idx = json.load(open(D / "index.json"))
birds = json.load(open("data/fieldmark.json"))
old = {int(p.stem) for p in (dest / "guide").glob("*.webp")}
split = json.load(open(D / "split.json"))
months = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split()
month = "(" + "|".join(months) + ")"


def dates(raw):
    raw = re.sub(r"J[jJ]+u", "Ju", raw)
    if re.search(r"any month", raw, re.I):
        return list(range(1, 13))
    m = re.search(month + r"\s*[-–]\s*" + month, raw, re.I)
    if not m:
        return None
    a, b = [months.index(x.title()) + 1 for x in m.groups()]
    return [(v - 1) % 12 + 1 for v in range(a, b + 1 + (12 if b < a else 0))]


def caption(lines):
    out = []
    for c in lines:
        s = (
            c.strip("—‘”“’ /|-.")
            .replace("♀", "female")
            .replace("♂", "male")
            .replace(" | ", " ")
            .replace("“", "")
            .replace("”", "")
            .replace("‘", "")
            .replace(" ;", ";")
            .replace("  ", " ")
        )
        s = (
            s.replace("white anks", "white flanks")
            .replace("wadgtails", "wagtails")
            .replace("baseof", "base of")
            .replace("fai nt", "faint")
            .replace("primarie ", "primaries ")
            .replace("orbital rin ", "orbital ring ")
            .replace("long straight bil", "long straight bill")
            .replace("twitttering", "twittering")
            .replace(" ;", ";")
        )
        if "nearysralg" in s or "re ck" in s.lower() or "pale th yellow" in s:
            continue
        for a, b in repairs.items():
            s = re.sub(r"(?<![A-Za-z])" + re.escape(a) + r"(?![A-Za-z])", b, s, flags=re.I)
        if (
            len(s) < 3
            or not re.search("[a-zA-Z]{3}", s)
            or len(s) > 200
            or re.search(
                r"[^a-zA-Z0-9 .,;:()’%/–\x27-]|\b(gg|ee|eea|d|al|rr|ue|rder|om|nd|ndd|ot|mm|wi|ig|ght|rn)\b|\b(the|on|by|in|with|a|to|other|and|or|of|than|like|for|is|from|more|than|at|as|very|most|but|usually|only|when|above the|not|also|some|sometimes|may|into|has|no|this|between|typical of|so|be|that|very|its|such|have|often|over|also)$",
                s,
            )
        ):
            continue
        if re.fullmatch(
            r"(?i)(\(?[0-9][srnt][tdh] year\)?|adult|juvenile|male|female|similar|[A-Z][a-z]{2}|\(all year\)|[A-Za-z]{1,2})",
            s,
        ):
            continue
        if s.count("(") != s.count(")") or s.startswith("(") and s.endswith(")"):
            continue
        if re.search(r"^[a-z] | [b-hj-z] | [a-z]$|\b[A-Z] [A-Z]\b", s):
            continue
        s = s[0].upper() + s[1:]
        if s not in out:
            out.append(s)
    return ". ".join(out) + "." if out else ""


flight = {
    0: 2,
    1: 3,
    2: 3,
    3: 3,
    4: 4,
    5: 3,
    7: 0,
    8: 2,
    9: 0,
    10: 4,
    11: 4,
    14: 2,
    20: 2,
    23: 4,
    25: 2,
    28: 4,
    29: 4,
    30: 2,
    39: 5,
    40: 5,
    43: 5,
    48: 2,
    53: 2,
    54: 2,
    55: 2,
    58: 2,
    59: 2,
    60: 2,
    63: 2,
    64: 2,
    65: 2,
    66: 2,
    67: 2,
    68: 2,
    69: 2,
    70: 2,
    98: 4,
    113: 3,
    118: 3,
    121: 2,
    123: 3,
    124: 4,
    125: 2,
    126: 3,
    131: 2,
    133: 2,
    134: 2,
    135: 3,
    137: 2,
    138: 2,
    139: 2,
    142: 4,
    148: 2,
    160: 4,
    171: 2,
    182: 2,
    195: 3,
    317: 4,
    318: 4,
    319: 4,
    320: 4,
    338: 2,
    342: 7,
    343: 6,
    350: 12,
    360: 15,
    444: 2,
    461: 1,
    462: 5,
}
# Count of consecutive flight views at the start of each species' entry.
for a, b, n in [
    (13, 53, 4),
    (71, 81, 2),
    (84, 86, 2),
    (93, 99, 6),
    (100, 111, 2),
    (144, 156, 2),
    (162, 175, 2),
    (178, 187, 2),
    (195, 207, 2),
    (207, 212, 4),
    (214, 225, 2),
    (227, 252, 4),
    (256, 261, 2),
    (317, 321, 4),
    (363, 377, 2),
    (379, 395, 2),
    (410, 453, 2),
    (468, 475, 2),
    (477, 485, 5),
    (488, 496, 2),
    (500, 524, 2),
    (526, 540, 2),
    (565, 580, 4),
    (581, 615, 2),
    (617, 630, 4),
    (630, 635, 2),
    (635, 639, 2),
    (641, 699, 2),
]:
    for i in range(a, b):
        flight.setdefault(i, n)
flight.update(
    {
        14: 2,
        20: 2,
        23: 4,
        25: 2,
        48: 2,
        56: 0,
        57: 3,
        61: 2,
        62: 2,
        74: 2,
        75: 3,
        78: 2,
        80: 5,
        81: 4,
        82: 1,
        83: 4,
        86: 5,
        87: 5,
        88: 3,
        90: 3,
        92: 3,
        96: 0,
        98: 4,
        112: 1,
        115: 2,
        116: 2,
        117: 2,
        119: 3,
        120: 4,
        122: 2,
        127: 0,
        128: 3,
        129: 3,
        130: 1,
        140: 4,
        141: 2,
        146: 3,
        153: 3,
        154: 3,
        156: 0,
        158: 2,
        159: 3,
        163: 0,
        171: 2,
        173: 2,
        175: 2,
        176: 1,
        177: 2,
        179: 0,
        184: 1,
        186: 1,
        188: 3,
        189: 3,
        190: 3,
        191: 4,
        192: 6,
        193: 7,
        194: 1,
        197: 4,
        198: 4,
        199: 4,
        200: 4,
        202: 3,
        205: 3,
        206: 4,
        217: 3,
        219: 4,
        220: 4,
        221: 4,
        223: 0,
        225: 2,
        238: 2,
        239: 5,
        241: 5,
        246: 5,
        254: 4,
        255: 4,
        256: 3,
        266: 2,
        267: 2,
        269: 3,
        270: 6,
        271: 3,
        273: 4,
        276: 3,
        279: 3,
        281: 2,
        282: 6,
        285: 2,
        286: 2,
        287: 4,
        288: 3,
        294: 2,
        297: 2,
        298: 2,
        299: 3,
        300: 2,
        301: 2,
        302: 2,
        303: 3,
        305: 3,
        306: 4,
        308: 5,
        310: 5,
        312: 4,
        314: 4,
        321: 4,
        323: 4,
        324: 4,
        325: 3,
        326: 4,
        327: 4,
        328: 2,
        329: 5,
        330: 4,
        331: 4,
        332: 3,
        333: 4,
        334: 4,
        335: 4,
        336: 3,
        337: 4,
        339: 8,
        340: 5,
        341: 5,
        345: 6,
        346: 5,
        347: 5,
        348: 5,
        349: 8,
        352: 7,
        353: 7,
        354: 8,
        355: 6,
        356: 7,
        357: 12,
        358: 13,
        359: 9,
        361: 14,
        362: 14,
        363: 3,
        366: 0,
        369: 2,
        370: 3,
        373: 2,
        377: 3,
        379: 4,
        380: 4,
        381: 2,
        383: 4,
        388: 5,
        391: 3,
        393: 3,
        395: 4,
        396: 5,
        397: 2,
        398: 7,
        399: 8,
        400: 9,
        401: 6,
        402: 6,
        403: 2,
        412: 1,
        420: 3,
        421: 3,
        422: 3,
        423: 3,
        427: 0,
        440: 4,
        453: 4,
        454: 6,
        455: 4,
        456: 4,
        457: 3,
        458: 2,
        459: 2,
        460: 2,
        463: 3,
        464: 3,
        466: 3,
        467: 6,
        475: 2,
        477: 3,
        479: 5,
        481: 6,
        482: 6,
        484: 5,
        485: 2,
        491: 2,
        494: 2,
        496: 3,
        497: 3,
        498: 4,
        499: 2,
        516: 3,
        524: 9,
        525: 4,
        531: 2,
        537: 0,
        540: 3,
        542: 2,
        545: 0,
        546: 4,
        548: 4,
        549: 4,
        550: 2,
        553: 4,
        555: 2,
        557: 0,
        558: 3,
        559: 2,
        560: 4,
        561: 0,
        562: 4,
        565: 4,
        568: 0,
        580: 4,
        587: 4,
        595: 2,
        614: 1,
        615: 2,
        616: 4,
        619: 2,
        620: 2,
        627: 1,
        629: 4,
        633: 2,
        639: 0,
        640: 0,
        641: 2,
        652: 0,
        654: 4,
        661: 4,
        662: 4,
        665: 4,
        667: 0,
        670: 0,
        683: 0,
        684: 4,
        685: 4,
        686: 4,
        688: 4,
        689: 4,
        690: 4,
        691: 4,
        692: 4,
        693: 4,
        694: 4,
        695: 0,
    }
)
detail = {
    6: [0],
    8: [13],
    9: [7, 8, 9],
    12: [1],
    29: [4],
    49: [5],
    57: [3],
    84: [2],
    132: [1],
    225: [4],
    238: [4],
    240: [7],
    241: [9],
    242: [9],
    243: [8],
    244: [8, 9],
    245: [8],
    246: [10, 11, 21],
    247: [8],
    248: [7],
    249: [8],
    250: [7],
    251: [7],
    298: [2],
    299: [3],
    306: [4],
    313: [6],
    317: [6],
    318: [6],
    319: [6],
    320: [7],
    382: [2],
    384: [5],
    388: [7],
    389: [2, 5],
    390: [2, 5],
    391: [3],
    392: [2],
    393: [4, 5],
    394: [3],
    396: [6],
    404: [0],
    405: [0],
    407: [2],
    485: [4],
    494: [5],
    495: [4],
    504: [4],
    560: [5],
    596: [7, 8],
    686: [7],
}


def make(i, j, p):
    key = p["id"][:6]
    e = idx[key]
    s = (
        p["label"]
        .replace("2breeding", "breeding")
        .replace("Adulté", "Adult")
        .replace("White flan s", "")
        .replace("6 ♂", "♂")
        .replace("<♂", "♂")
        .replace("°", "")
        .replace("”", "")
        .replace('"ape', "")
    )
    s = re.sub(r"breedin\b", "breeding", s)
    if s in ("gg", "dult"):
        s = ""
    if i == 481 and j == 6:
        s = "Juvenile"
    if i == 239 and j == 7:
        s = "Adult nonbreeding (Aug-Feb)"
    if i == 0 and j == 2:
        s = "Juvenile (Jun-Nov)"
    age = None
    match = re.search(
        r"\b(downy|fledgling|juvenile|subadult|adult|immature|chick|[1-5](?:st|nd|rd|th))\b", s, re.I
    )
    if match:
        age = match[0].lower()
    if age and age[0].isdigit():
        age = "immature"
    sex = None
    if ("♂" in s) != ("♀" in s):
        sex = "male" if "♂" in s else "female"
    if "♂" in s and "♀" in s and "1st" in s:
        age = None
    breeding = False if "nonbreeding" in s.lower() else True if re.search(r"\bbreeding\b", s, re.I) else None
    view = (
        "detail"
        if j in detail.get(i, [])
        else "flight" if j < flight.get(i, 0) or key.endswith("-80") and i != 388 else None
    )
    if (i == 23 and j in [9, 10]) or (i == 412 and j == 2) or (i == 273 and j in [2, 3, 5, 6]):
        view = "flight"
    if i == 160 and 6 <= j <= 9:
        view = "flight"
    if i == 246 and 12 <= j <= 16:
        view = "flight"
    if i == 96 and j >= 1:
        view = "flight"
    if i == 595 and j in (8, 9, 10, 14, 15, 16, 17, 20, 21, 25, 26):
        view = "flight"
    if i == 569 and 7 <= j <= 10:
        view = "flight"
    if i == 360 and 15 <= j <= 18:
        view = None
    if i == 360 and j in (19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 33, 34, 35, 36):
        view = "flight"
    if i == 6:
        s = ""
    if i == 132:
        s = "Adult ♂ breeding (Mar-Sep)"
    if i == 313:
        s = "Adult ♂"
    sub = p["sub"]
    if i == 246 and j >= 12:
        sub = "Thayer’s"
    if i == 160:
        sub = "Pribilof" if j < 6 else "Aleutian"
    if i == 113 and j == 5:
        sub = "Lesser"
    if i in [23, 619]:
        sub = ""
    title = re.sub(r"\([^)]*(?:\)|$)", "", s).replace("♀", "female").replace("♂", "male")
    title = " ".join(title.split()).strip(" ,.-")
    title = re.sub(
        "(?i)^adult (male |female )?(nonbreeding|breeding)$",
        lambda m: m[2].title() + " " + (m[1] or "") + "adult",
        title,
    )
    title = re.sub("^(Nonbreeding|Breeding) (male|female) adult$", r"\1 \2", title)
    title = title[:1].upper() + title[1:]
    if view:
        title += (" · " if title else "") + view.title()
    if sub and sub.lower() not in title.lower():
        title += (" · " if title else "") + sub
    if i == 23 and j == 8:
        title = "Drake-plumaged female"
    if i == 139 and j == 1:
        title = "Juvenile · Wing detail"
        view = "detail"
    if i == 131 and j == 5:
        title = "Adult · Rufous coverts"
    if i == 23 and j in [7]:
        raise ValueError()
    if not title and j == picks.get(i):
        title = "Overview"
    return dict(
        file=str(i // 50) + "/" + p["id"] + ".webp",
        label=title,
        age=age,
        sex=sex,
        breeding=breeding,
        months=dates(s),
        view=view,
        caption=caption(p["cap"]),
        source=e["src"],
    )


art = {}
lens = {}
rows = []
for key, ps in db.items():
    i = int(key)
    if picks.get(i) is None:
        continue
    for j, p in enumerate(ps):
        if j in skip.get(i, []) and not (i == 23 and j >= 9):
            continue
        actual = 274 if i == 273 and j == 5 else 24 if i == 23 and j >= 9 else 618 if i == 619 else i
        bird = birds[actual]
        bid = bird["id"]
        p["label"] = labels.get(i, {}).get(j, p["label"])
        p["cap"] = caps.get((i, j), p["cap"])
        if p["id"].endswith("-80-0") and i != 388:
            p["label"] = ""
        is_split = key in split and split[key][0]["id"][:-1] == p["id"]
        for a in range(2 if is_split else 1):
            q = p.copy()
            if is_split:
                q.update(**split[key][a], label=separate[i][a], cap=separate[i][a + 2])
            v = make(i, j, q)
            first = j == (5 if actual == 274 else 12 if actual == 24 else picks[i]) and (
                not is_split or a == (0 if i == 57 else 1)
            )
            if first and bid in old:
                v["file"] = str(bid) + ".webp"
            rank = (
                0
                if first
                else (
                    (2 if v["breeding"] == False else 1)
                    if v["age"] == "adult"
                    else 4 if v["age"] in ["juvenile", "downy", "fledgling"] else 3 if v["age"] else 5
                )
            )
            if v["view"] and not first:
                rank += 0.4
            art.setdefault(bid, []).append((rank, v))
            m = re.match(r"^l\s*([0-9.]+)", idx[p["id"][:6]]["meas"], re.I)
            if m and 2.5 <= float(m[1]) <= 70 and actual != 24:
                lens[actual] = float(m[1])
            rows.append((actual, j, v))
for k, items in art.items():
    if sum(r == 0 for r, v in items) != 1:
        raise ValueError(("cover selection", k))
    art[k] = [v for _, v in sorted(items, key=lambda item: item[0])]
for i, j, v in rows:
    name = dest / "guide" / v["file"]
    if "/" in v["file"]:
        name.parent.mkdir(exist_ok=True, parents=True)
        shutil.copyfile(D / "parts" / name.name, name)
    assert name.is_file()
out = dest / "variants.js"
out.write_text(
    "// Keyed by Fieldmark taxon ID. First view is the cover. Months are inclusive, ordered, 1–12. Null means unknown.\nconst guideArt={\n"
    + ",\n".join(
        " "
        + str(k)
        + ":[\n  "
        + ",\n  ".join(json.dumps(v, ensure_ascii=False, separators=(",", ":")) for v in vs)
        + "\n ]"
        for k, vs in art.items()
    )
    + "\n};\n"
)
p = dest / "guide.js"
s = p.read_text()
arr = ast.literal_eval(s.split("const lengths=")[1].split(";")[0])
for i, n in lens.items():
    arr[i] = int(n) if n.is_integer() else n
p.write_text(
    s[: s.index("const lengths=")]
    + "const lengths=[\n"
    + ",\n".join(" " + ",".join(map(str, arr[a : a + 20])) for a in range(0, len(arr), 20))
    + "\n];\n"
    + s[s.index("const examplePhotos") :]
)
print(
    "birds",
    len(art),
    "views",
    len(rows),
    "lengths",
    len(lens),
    {
        k: sum(v[k] is not None and v[k] != "" for i, j, v in rows)
        for k in ["caption", "months", "age", "breeding", "sex", "label"]
    },
)
json.dump(rows, open(D / "rows.json", "w"), ensure_ascii=False)
