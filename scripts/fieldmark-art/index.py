import json, zipfile, os, re, collections, sys
from pathlib import Path
import lxml.etree as ET

root = Path("build/atlas")
import hashlib

root.mkdir(parents=True, exist_ok=True)
with open("build/guide.epub", "rb") as source:
    if (
        hashlib.file_digest(source, "sha256").hexdigest()
        != "e74ea39ed92dbce5af12ecb0873c5b165e51254a04b2a57efc98fd9b99159ae3"
    ):
        raise ValueError("Artwork selections require the same Western guide edition")
z = zipfile.ZipFile("build/guide.epub")
b = json.load(open("data/fieldmark.json"))


def xml(file):
    return ET.fromstring(
        re.sub(b' xmlns="[^"]+"', b"", z.read("OEBPS/" + file)), ET.XMLParser(recover=True, no_network=True)
    )


nav = xml("9780593536100_nav.xhtml")


def norm(s):
    return re.sub("[^a-z]", "", s.lower())


toc = {norm("".join(a.itertext())): a.get("href") for a in nav.findall(".//a") if a.get("href")}
rename = {
    6: "Taiga and Tundra Bean Goose",
    100: "Magnificent Hummingbird",
    101: "Blue-throated Hummingbird",
    135: "Lesser Sand Plover",
    142: "Whimbrel",
    182: "Willet",
    240: "Mew Gull",
    245: "Herring Gull",
    246: "Iceland Gull;Thayers Gull",
    313: "Brown Booby",
    336: "Great Egret",
    337: "Cattle Egret",
    348: "Northern Goshawk",
    363: "Barn Owl",
    407: "Red-crowned Parrot",
    408: "Lilac-crowned Parrot",
    435: "Pacific Slope Flycatcher;Cordilleran Flycatcher",
    450: "Warbling Vireo",
    456: "Gray Jay",
    461: "Western Scrub Jay",
    462: "Western Scrub Jay",
    474: "Skylark",
    490: "Arctic Warbler",
    493: "Japanese White-eye",
    512: "Marsh Wren",
    514: "House Wren",
    545: "Stonechat",
    569: "Common Redpoll;Hoary Redpoll",
    579: "McCowns Longspur",
    680: "Painted Redstart",
    681: "Slate throated Redstart",
}
files = {}
d = {}
classes = collections.Counter()
for bird in b:
    i = bird["i"]
    for ix, title in enumerate(rename.get(i, bird["name"]).split(";")):
        entry = toc.get(norm(title))
        if not entry:
            continue
        file, anchor = entry.split("#")
        if file not in files:
            files[file] = {n.get("id"): n for n in xml(file).xpath("//*[@id]")}
        p = files[file][anchor]
        figs = []
        extras = []
        lat = meas = sub = ""
        for n in p.itersiblings():
            if not isinstance(n.tag, str):
                continue
            cl = n.get("class", "")
            if "HEAD" in cl or cl.startswith("PAGE") or re.fullmatch(r"c\d+_s\d+", n.get("id", "")):
                break
            if cl == "NAM-LAT":
                lat = "".join(n.itertext())
            if cl == "h2":
                sub = " ".join("".join(n.itertext()).split())
            if cl == "MEAS":
                meas = "".join(n.itertext())
            for img in n.findall(".//img"):
                name = img.get("src").split("/")[-1]
                if "_map_" in name or "map" in img.get("id", "") or "isqueeze" in img.get("class", ""):
                    continue
                if cl in ("float_right_small", "dots1"):
                    extras.append([name, " ".join("".join(n.itertext()).split()), sub])
                    continue
                if not cl.startswith(("figure", "width_")) or "map" in n.get("id", ""):
                    classes[cl] += 1
                    continue
                label = " ".join("".join(n.itertext()).split("Back to top")[0].split())
                if label.startswith("Range Map"):
                    continue
                figs.append([name, label, sub])
        if not figs or not lat or bird["latin"].lower() != lat.lower():
            print(i, title, anchor, lat, bird["latin"], len(figs))
        for j, (src, caption, sub) in list(enumerate(figs)) + list(enumerate(extras, 80)):
            k = "%03d-%02d" % (i, j + ix * 30)
            d[k] = dict(i=i, sub=sub, entry=entry, src=src, label=caption, latin=lat, meas=meas)
json.dump(d, open(root / "index.json", "w"), indent=1)
print(
    "ignored",
    classes,
    "plates",
    len(d),
    "species",
    len(set(v["i"] for v in d.values())),
    "MB",
    sum(z.getinfo("OEBPS/images/" + v["src"]).file_size for v in d.values()) // 10**6,
)
print(
    "sizes",
    collections.Counter(
        v["src"].split("_")[0] if "_" in v["src"] else "simple" for v in d.values()
    ).most_common(5),
)
