"""Prepare extra iNaturalist photos for one taxon. No game files are overwritten."""

import argparse
import json
import re
from io import BytesIO
from pathlib import Path
from urllib.request import urlopen

from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
HOST = "https://inaturalist-open-data.s3.amazonaws.com/photos/"
LICENSES = {"cc0", "cc-by", "cc-by-sa", "cc-by-nc", "cc-by-nc-sa"}
FIELDS = (
    "quality_grade,captive,taxon.id,taxon.ancestor_ids,photos.id,photos.url,"
    "photos.original_dimensions.width,photos.original_dimensions.height,"
    "photos.license_code,photos.attribution"
)


def read(name):
    return json.loads((ROOT / "data" / (name + ".json")).read_text())


def candidates(records, taxon, used):
    """Keep one reusable photo per research-grade observation of this taxon."""
    found = {}
    for record in records:
        t = record.get("taxon") or {}
        if record.get("quality_grade") != "research" or record.get("captive"):
            continue
        if taxon not in [t.get("id"), *t.get("ancestor_ids", [])]:
            continue
        photos = record.get("photos") or []
        if any(p["id"] in used or p["id"] in found for p in photos):
            continue
        for p in photos:
            dims = p.get("original_dimensions") or {}
            w, h = dims.get("width", 0), dims.get("height", 0)
            if w < 540 or h < 340 or not 0.8 <= w / h <= 2.8:
                continue
            url = p["url"].replace("/square.", "/large.")
            if p.get("license_code") not in LICENSES or not url.startswith(
                f"{HOST}{p['id']}/"
            ):
                continue
            who = re.sub(
                r"^\(c\) |, some rights reserved.*|, no rights reserved.*",
                "",
                p["attribution"],
            ).strip()
            if not who:
                continue
            score = abs(1.53 - w / h) + 0.6 * (w < 840) + 0.45 * url.endswith("png")
            found[p["id"]] = (score, [p["id"], who, p["license_code"], url])
            break
    return [row for score, row in sorted(found.values(), key=lambda pair: pair[0])]


def fingerprint(blob):
    with Image.open(BytesIO(blob)) as im:
        if im.width < 500 or im.height < 325:
            raise ValueError("Small photo")
        im.draft("L", (64, 64))
        thumb = im.convert("L").resize((13, 12))
        values = list(thumb.tobytes())
        return sum(
            (values[i + 1] > value) << i
            for i, value in enumerate(values)
            if i % 13 < 12
        )


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument(
        "taxon", type=int, help="iNaturalist ID from data/maps/roster.json"
    )
    cli.add_argument(
        "--fetch",
        action="store_true",
        help="Download missing candidate records and photos",
    )
    args = cli.parse_args()
    taxon = args.taxon
    folder = ROOT / "build" / "photos" / str(taxon)
    extras = dict(read("photo-bank"))[taxon]
    catalog = {b["id"]: b for b in read("fieldmark")}
    catalog.update(
        {
            b["id"]: b
            for b in read("california")
            if b["observations"] >= 1000
            and "*" not in b["status"]
            and b["status"] != "- E"
        }
    )
    current = catalog[taxon]["photos"] + extras
    folder.mkdir(parents=True, exist_ok=True)

    def obtain(url, name):
        file = folder / name
        if not file.exists():
            if not args.fetch:
                raise FileNotFoundError(
                    f"{name} is missing. Use --fetch to populate the local cache."
                )
            with urlopen(url, timeout=25) as response:
                file.write_bytes(response.read())
        return file.read_bytes()

    def image(row):
        if len(row) == 3:
            return (ROOT / "dist" / "photos" / f"{row[0]}.webp").read_bytes()
        if not row[3].startswith(f"{HOST}{row[0]}/"):
            raise ValueError("Unexpected image source")
        return obtain(row[3], str(row[0]))

    api = (
        "https://api.inaturalist.org/v2/observations?quality_grade=research&per_page=28"
        "&order_by=votes&photo_license=cc-by,cc-by-sa,cc0,cc-by-nc,cc-by-nc-sa"
        f"&taxon_id={taxon}&fields={FIELDS}"
    )
    records = json.loads(obtain(api, "observations.json"))["results"]
    choices = candidates(records, taxon, {p[0] for p in current})
    authors = {p[1].lower() for p in current}
    hashes, picks = [], []
    for row in current:
        try:
            hashes.append(fingerprint(image(row)))
        except (OSError, ValueError) as e:
            print("Could not compare", row[0], e)
    for reused in [False, True]:
        for row in choices:
            author = row[1].lower()
            if (author in authors) != reused or row in picks or len(picks) >= 8:
                continue
            try:
                value = fingerprint(image(row))
            except (OSError, ValueError) as e:
                print("Skipped", row[0], e)
                continue
            if any((previous ^ value).bit_count() < 19 for previous in hashes):
                continue
            hashes.append(value)
            authors.add(author)
            picks.append(row)
    (folder / "candidates.json").write_text(
        json.dumps(picks, indent=2, ensure_ascii=False) + "\n"
    )
    print("Review", len(picks), "candidates in", folder)


if __name__ == "__main__":
    main()
