"""Stage new statewide frequencies or December Emeryville aggregates for review."""

import argparse
import json
import time
from collections import Counter
from datetime import datetime
from pathlib import Path
from urllib.request import urlopen

root = Path(__file__).resolve().parents[2]
build = root / "build"
cli = argparse.ArgumentParser(description=__doc__)
cli.add_argument("collection", choices=["california", "emeryville"])
cli.add_argument("--cache", type=Path, default=build / "records")
cli.add_argument("--fetch", action="store_true", help="Download missing records")
args = cli.parse_args()
build.mkdir(exist_ok=True)


def read(file):
    return json.loads((root / "data" / file).read_text())


def obtain(file, url):
    path = args.cache / file
    if path.exists():
        return json.loads(path.read_text())
    if not args.fetch:
        raise FileNotFoundError(path)
    time.sleep(1.1)
    with urlopen(url, timeout=45) as response:
        data = json.load(response)
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data))
    return data


def stage(file, rows):
    (build / file).write_text(
        "[\n"
        + ",\n".join(
            json.dumps(r, separators=(",", ":"), ensure_ascii=False) for r in rows
        )
        + "\n]\n"
    )
    print("Staged", len(rows), "rows in", build / file)


def statewide():
    counts = {}
    url = "https://api.inaturalist.org/v1/observations/species_counts?quality_grade=research&taxon_id=3&place_id=14&per_page=500&page="
    page = 1
    while True:
        data = obtain(f"inat{page}", url + str(page))
        for r in data["results"]:
            if r["taxon"]["rank"] == "species":
                counts[r["taxon"]["name"]] = r["count"]
        if page * data["per_page"] >= data["total_results"]:
            break
        page += 1
    catalog = read("california.json")
    for b in catalog:
        b["observations"] = counts.get(b["queryName"], 0)
    stage("california.json", catalog)


def shore():
    lows = []
    for year in range(2020, 2026):
        url = f"https://api.tidesandcurrents.noaa.gov/api/prod/datagetter?product=predictions&begin_date={year}1130&end_date={year + 1}0101&datum=MLLW&station=9414816&time_zone=lst_ldt&units=english&interval=hilo&format=json"
        data = obtain(f"{year}.tides", url)
        lows.extend(
            (datetime.fromisoformat(row["t"]), float(row["v"]))
            for row in data["predictions"]
            if row["type"] == "L"
        )
    url = "https://api.gbif.org/v1/occurrence/search?datasetKey=4fa7b334-ce0d-4e88-aaae-2e0c138d049e&decimalLatitude=37.814,37.850&decimalLongitude=-122.336,-122.300&year=2020,2025&month=12&limit=300&offset="
    reports = {}
    latin = {}
    offset = 0
    while True:
        page = obtain(f"dec{offset}.json", url + str(offset))
        rows = page if isinstance(page, list) else page["results"]
        for row in rows:
            if (
                int(row["eventDate"][:4]) < 2020
                or not row["eventTime"]
                or not row["specificEpithet"]
            ):
                continue
            when = datetime.fromisoformat(row["eventDate"] + "T" + row["eventTime"])
            if not 6 <= when.hour < 18:
                continue
            key = row["eventID"]
            if key not in reports:
                delta, ht = min(
                    (abs((when - low).total_seconds() / 3600), ht) for low, ht in lows
                )
                reports[key] = dict(
                    names=set(), site=row["locality"], delta=delta, ht=ht
                )
            name = row["vernacularName"]
            latin[name] = row["genericName"] + " " + row["specificEpithet"]
            reports[key]["names"].add(name)
        # Original reduced cache ends after 33 pages of the older, broader query.
        if isinstance(page, list) and offset == 9600:
            break
        if len(rows) < 300 or (isinstance(page, dict) and page["endOfRecords"]):
            break
        offset += 300

    def tally(test):
        selected = [r for r in reports.values() if test(r)]
        return len(selected), Counter(name for r in selected for name in r["names"])

    all_n, all_c = tally(lambda r: True)
    low_n, low_c = tally(lambda r: r["delta"] <= 2)
    close_n, close_c = tally(lambda r: r["delta"] <= 2 and r["ht"] <= 1.5)
    # Retain stable site column order across refreshes.
    prior = ["L1801585", "L13703298", "L764558", "L622485", "L12560118", "L444754"]
    counts = Counter(r["site"] for r in reports.values())
    sites = [s for s in prior + sorted(set(counts) - set(prior)) if counts[s] >= 40]
    hot = [tally(lambda r, site=s: r["site"] == site) for s in sites]
    guide = read("fieldmark.json")
    deck = [
        b
        for b in read("california.json")
        if b["observations"] >= 1000 and "*" not in b["status"] and b["status"] != "- E"
    ]
    old = read("emeryville-counts.json")
    order = {r["reportedAs"]: i for i, r in enumerate(old)}
    result = []
    for name in sorted(all_c, key=lambda n: (order.get(n, len(order)), n)):
        b = next(
            (
                b
                for b in deck + guide
                if b["name"] == name or b["latin"] == latin[name] or name in b["other"]
            ),
            None,
        )
        result.append(
            dict(
                id=b["id"] if b else None,
                reportedAs=name,
                name=b["name"] if b else name,
                all=all_c[name],
                nearLow=low_c[name],
                nearLowerLow=close_c[name],
                sites=[c[name] for n, c in hot],
            )
        )
    stage("emeryville-counts.json", result)
    summary = json.loads((root / "scripts/emeryville.json").read_text())
    summary["totals"] = dict(
        nearLow=low_n, all=all_n, nearLowerLow=close_n, sites=[n for n, c in hot]
    )
    summary["species"] = [
        [
            r["id"],
            r["name"],
            r["nearLow"],
            r["all"],
            r["nearLowerLow"],
            max(r["sites"], default=0),
        ]
        for r in result
        if r["all"] / all_n >= 0.01
        or r["nearLow"] / low_n >= 0.01
        or r["nearLowerLow"] / close_n >= 0.01
        or any(
            value >= 2 and value / n >= 0.01 for value, (n, c) in zip(r["sites"], hot)
        )
    ]
    (build / "emeryville.json").write_text(
        json.dumps(summary, indent=1, ensure_ascii=False) + "\n"
    )
    print("Staged", len(summary["species"]), "species in", build / "emeryville.json")


if args.collection == "california":
    statewide()
else:
    shore()
