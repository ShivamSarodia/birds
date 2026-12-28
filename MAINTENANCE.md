# Maintaining Baybird

The application runs directly from `dist/`. The generators below reproduce the data used by the GitHub migration at `aae7da2`. A checkout includes the inputs for an offline rebuild. No sibling Fieldmark project, private API key, original Cloud workspace or bulk download is needed.

## Quick checks

From the repository root, use Node 22 or newer.

```sh
node scripts/build.cjs --check
node verify.cjs
node tests/rounds.cjs
```

The first command stages seven generated files in `build/generated/` and compares them byte for byte with `dist/`. Omit `--check` while editing. Review each difference, copy the intended files into `dist/`, then rerun the checks. Update the script or stylesheet version query in `dist/index.html` and the matching references in `dist/licenses.html` when needed.

Optional UI tests use jsdom and local fixtures to simulate mobile and desktop interactions under the Pages path. They cover collection switches, hints, map controls, wrong guesses, keyboard selection, saved games and the Pacific clock. For visual checks, also use a real browser.

```sh
npm ci --prefix tests/ui --ignore-scripts
sh tests/ui/run.sh
```

## Where to edit

| Output under dist | Inputs and generator |
| --- | --- |
| fieldmark/birds.js | [Complete guide catalog](data/fieldmark.json) and [catalog generator](scripts/build.cjs) |
| birds.js | [California checklist](data/california.json) and [roster filter](scripts/build.cjs) |
| emeryville.js | [Collection definition](scripts/emeryville.json), [counts](data/emeryville-counts.json) and [Fieldmark records](data/fieldmark.json) |
| fieldmark.json, emeryville-guide.json | [Guide builder](scripts/build-fieldmark.cjs), Fieldmark notes and [Practice lessons](scripts/practice/) |
| photo-bank.js | [Extra photos](data/photo-bank.json) in species order |
| photo-review.js | [Review decisions by photo ID](data/photo-review.json) and [client template](scripts/photos/review.template.js) |
| seasonal/*.svg, worldwide.js, world.svg, boundaries.svg | [Range renderer](scripts/maps/render.py) and [map inputs](data/maps/) |

The older `dist/ranges/` files are historical. The game uses `dist/seasonal/`. The artwork, fonts, interface and license page are maintained separately from these generators.

## Fieldmark

The original guide was imported from Fieldmark v6 (source commit `4c331ea41e595e5f5649a888ea9207077e30af9a`). Edit the interface in `dist/fieldmark/`. Both applications use the fonts in `dist/fonts/` and the WebP files in `dist/photos/`. Keep URLs relative to the appropriate app directory. A profile URL ends in `fieldmark/#bird/<taxon ID>`. Search, browse and deep-link tests are in `tests/ui/fieldmark.cjs`.

Browsing starts at `#orders`. Each `#order/Passeriformes` page leads to family pages such as `#family/Vireonidae`. Old `#grid` links open the order list. In `dist/fieldmark/app.js`, `exampleChoices` lists the preferred checklist indices for each group. The first three examples appear on phones and a fourth fits on wider screens. The guide uses the original painted sample sheet `dist/fieldmark/vireos.png` for Hutton’s, Cassin’s, Blue-headed and Plumbeous Vireos. Register each square two-by-two sheet in `app.js` with the four taxon IDs in reading order. The browser displays a single quadrant in both list and profile. Other species still use the SVG illustrations. The Photos control on each species page opens the four existing images.

`dist/fieldmark/plumage.js` has one compact record per stable checklist index, ten per line. Each record starts with approximate adult bill-to-tail length in whole inches, followed by four palette keys for head, wing, breast and belly. These are hand-set field estimates and representative plumages, often breeding males. They simplify markings and are not a scale drawing or a complete plumage reference. The five bars in `app.js` step up at 5, 8, 13 and 23 inches. They are a Fieldmark convention.

`dist/fieldmark/plate.js` draws the bird using the plumage record, family and species adjustments, and available measurements for proportions. Optional lower-case keys followed by a color add marks. Keys include crown (c), brow (b), mask (m), throat (t), ring (r), spectacles (v), cheek (g), forehead (f), malar stripe (j), streaks (s), spots (d), barring (h), wing bars (w), shoulder (a), neck band (n), second band (q), flank (o), tail (u), legs (l), eye (i) and bill (p). When adding species, update both the plumage table and drawing rules. Verify the artwork visually as well as running the guide tests.

The full 696-species catalog lives in `data/fieldmark.json`. Its photo choices are independent of the game's clues. For changes to species notes or measurements, also check the regenerated Practice guides. Preserve every local photo that either app references.

## Editing photos

There are 3,472 source views and 2,469 active views in the migration. The review lists 834 rejected views, 169 withheld views and 169 contrasting views across 93 species. A contrasting appearance can reflect sex, season, age or a different morph. These are visual judgments.

1. Look up the iNaturalist taxon ID in [the roster](data/maps/roster.json). The four original tuples for statewide birds live in `data/california.json`. The four Emeryville-only species use `data/fieldmark.json`. Each extra bank entry is a pair of taxon ID and a list of photo tuples.
2. Each tuple holds the numeric photo ID, credit, license code and optionally an iNaturalist Open Data URL. Without a URL the renderer expects `dist/photos/<id>.webp`. Keep photographer and license information with each photo. The license page reads the generated data.
3. Create a review sheet with `node scripts/photos/sheet.cjs 558426` and open the printed HTML file. It includes excluded views. Remote thumbnails require connectivity.
4. Edit the taxon's `reject`, `withhold` or `variation` arrays in `data/photo-review.json`. An unmarked photo is a normal clue. Each ID belongs to at most one list. The generator validates references and translates decisions into the game's current column codes. When removing a photo, remove any corresponding review entry. Keep four to twelve photos per species and at least four usable views.
5. Rebuild the bank and review together. Verify any intentional changes to the totals in `verify.cjs` and `tests/` before adjusting expectations. Retest saved games with withdrawn views.

To source additional photos, use Python 3.12 in a virtual environment and run the following for one species at a time.

```sh
python -m pip install -r scripts/photos/requirements.txt
python scripts/photos/candidates.py 558426 --fetch
node scripts/photos/sheet.cjs 558426
```

The helper requests research-grade observations with reusable licenses, checks dimensions, prefers different photographers and filters near duplicates using a grayscale fingerprint. It writes candidate tuples and downloads under `build/photos/<id>/`. Inspect them for bird visibility, species, focus and plumage diversity before replacing selected entries. The final selection is curated by hand. Live API ranking can change. Use the checked-in photo metadata for an exact rebuild.

## Checklists and field lessons

The 696-row California catalog follows the California Bird Records Committee checklist. The December 2026 snapshot uses statewide research-grade iNaturalist counts, including older scientific names in `queryName`. The filter keeps at least 1,000 observations, excludes starred entries and excludes status `- E`. This produces 286 species. Changing membership or order affects the Daily calendar, which steps by 73 from the Western Tanager anchor. Review the calendar, species migrations, map order, field lessons, photo coverage and tests together when changing the roster.

Emeryville uses December 2020–25 reports matched to Berkeley low tides. The source definition records the area, rule and denominators. Site columns count detections at each qualifying location in the same order as `totals.sites`. The 117 species include four extras outside the statewide list. The stored figures are checklist frequencies, not forecasts.

The optional refresh commands stage new records under `build/`. Use a fresh cache directory for a fresh query. Examine unmatched names, checklist changes and totals before adopting any output. California refreshes observation counts against the saved taxonomy. Emeryville reads eBird observations through GBIF and NOAA tide predictions. The original reduced cache covered 33 pages of a broader query. Live requests use the 2020–25 interval directly, so results may vary.

```sh
python scripts/collections/refresh.py california --cache build/ca-new --fetch
python scripts/collections/refresh.py emeryville --cache build/shore-new --fetch
```

Fieldmark's `i` field is a stable index used by the handwritten comparison rules. Preserve the order of `data/fieldmark.json`. Edit species notes and sizes there. Edit taxon descriptions in `taxon-notes.js`, field distinctions in `compare.js` and `groups.js`, and the large hint categories in `field-groups.cjs`. The guide builder merges by taxon ID, preserving Baybird's own family assignments. When adding birds to the game, review their guide photos and supply the extra clues, review decisions and seasonal map data separately.

## Seasonal range maps

With Python 3.12 and the pinned packages, the offline renderer stages 290 overlays, basemap, borders and the view index in `build/maps/`. It checks every output when passed `--check`.

```sh
python -m venv .venv
. .venv/bin/activate
python -m pip install -r scripts/maps/requirements.txt
python scripts/maps/render.py --check
```

`density.npz` contains numeric annual and seasonal density grids, survey effort, and two supplementary iNaturalist layers for Cooper's Hawk. The compressed geometry files contain Natural Earth shapes. Grid keys and species-specific adjustments use **zero-based roster indices**, distinct from iNaturalist IDs. Indices 366, 383 and 424 hold pre-split records for 66, 83 and 124. Seasonal classes estimate year-round, breeding, passage and nonbreeding areas from relative observations. They include species-specific adjustments and should be treated as estimates.

For an optional GBIF refresh, install `scripts/maps/refresh-requirements.txt` and run `python scripts/maps/refresh.py 7 --fetch` for index 7. It stages `build/density.npz` with that species refreshed and effort recalculated. Review changes before replacing the snapshot and rerendering. The manifest preserves the original tile coverage and GBIF taxon keys. New ranges or taxonomy may require editing it. The `--all` option requests thousands of tiles on an empty cache. Refresh only the layers needed. This tool retains the supplementary hawk and geography inputs.

## Sources and publishing

See [the license page](dist/licenses.html) for iNaturalist photo credits, California checklist data, AVONET measurements, GBIF, eBird, NOAA and Natural Earth sources. Local observation caches and candidate downloads stay out of Git. The Pages workflow uploads only `dist/`. The update ZIP and patch in the repository root predate subsequent GitHub fixes and should be kept as history.
