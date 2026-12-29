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

Browsing starts at `#orders` under Aves. The compact heading shows the current scientific name, common name, rank, and filtered count of the next level. Use the back arrow for the parent taxon and the magnifier or `/` to search within the current view. Escape clears and closes search. Each `#order/Passeriformes` page leads to family pages such as `#family/Vireonidae`. Old `#grid` links open the order list. Horizontal previews and species lists sort by genus, then by common name. Search checks species names, scientific names and aliases first, falling back to broader taxonomic labels when needed. When an order or family has no matches, search temporarily shows Aves results under the same location and date filters. Searching also shows species names on order previews. Each order and family starts with three examples on phones and four on wider screens. Scroll horizontally through the remaining matching species, drag with a mouse or use the arrow keys while the row has focus. Select a preview to open its species profile or the group title and arrow to browse the next level. Open `fieldmark/#sibley` to browse illustrated species. The [illustration manifest](dist/fieldmark/variants.js) maps each taxon ID to an ordered array of views. The first is the list cover. The remaining species start on their photo galleries. Tap an image to open the full-screen gallery. Swipe between individual pictures there or between categories in the overview. See [the import notes](scripts/fieldmark-art/README.md) for source matching and seasonal metadata. `guide.js` stores approximate adult bill-to-tail lengths by checklist position and preferred preview photos. Browse thumbnails show the length in inches. Species pages show it once in the header beside the optional frequency pill.

The full 696-species catalog lives in `data/fieldmark.json`. Its photo choices are independent of the game's clues. For changes to species notes or measurements, also check the regenerated Practice guides. Preserve every local photo that either app references.

A short left swipe or keyboard focus reveals the trash button on a favorite. Swiping past the resistance point and releasing removes the item. Track touch gestures through touchend because mobile browsers can cancel pointer tracking mid-drag. The sparkle button opens a ChatGPT link only on demand. Its query contains the full saved set, including any hidden favorites, plus the active ZIP location or rounded coordinates when available. The browser tests intercept this link before it leaves the page.

### Species details

`dist/fieldmark/profile.js` renders the profile. The stable checklist indices in `dist/fieldmark/field-notes.js` connect species to shared field settings, behavior notes, specific diagnostic marks and two lookalikes. Edit the one-sentence introductions in `fieldSummaries` by taxon ID. They appear in species profiles and desktop lists. Keep the shorter `notes[0]` headings for Baybird practice. The longer `fullProfiles` records override the other shared notes. Preserve order in `data/fieldmark.json`. The profile uses the inverse BirdNET 4.1 score curve for estimated local checklist frequency. All California offers location setup instead of a number.

The [identification source index](data/fieldmark-identification-sources.json) records printed guide pages by taxon ID. The `as` field gives an older name, combined account or regional form when the guide uses different species limits. `petersonListed` records a checklist mention, and `supplement` links to an additional identification reference. Update the index when the basis for a field mark changes.

Use `pairTips` for distinctions that should appear on both species' comparison cards and in the expanded view. The key is the two checklist indices in ascending order. Include the relevant age, season or viewing angle in the text when the distinction depends on it.

Order and family links use the existing browse routes. `#genus/Vireo` filters the family exactly by genus. Species links search the family for the common name. Comparison navigation may display the selected species even when its score is below the browse cutoff. It leaves the stored filters unchanged. The comparison sparkle shares the Favorites prompt formatter, passing only the two bird keys, and opens ChatGPT only on a click.

Check with `python tests/fieldmark-profiles.py http://localhost:8088/fieldmark/`, the location and gallery tests, and `node tests/ui/fieldmark.cjs` for data coverage.

### Species gallery and photo metadata

`dist/fieldmark/gallery.js` groups the illustrations and photos. The profile checks the month in Settings, falling back to the device month. The calendar distinguishes a known plumage range from a single observation. Known ranges take precedence over observation labels. Unknown dates stay unlabeled.

- `data/fieldmark-observations.json` keys public iNaturalist observations by exact photo ID. To verify a record, request its `obs` ID from the iNaturalist observations API. Confirm the photo ID and species (including subspecies with that species as an ancestor). Use only `observed_on_details.month` and unambiguous, undisputed life stage and sex annotations. Omit ambiguous traits in group shots. File dates and upload dates are unsuitable.
- `data/fieldmark-plumages.json` contains appearance tags reviewed from individual photos. Breeding refers to visible plumage. Never deduce breeding from a sighting date. Only transfer guide months to a photo with a matching reviewed plumage or juvenile stage, one unambiguous range and no contradictory observation month.
- Run `node scripts/photos/fieldmark.cjs` to regenerate `dist/fieldmark/photo-details.js` after changing those inputs or the illustration manifest. Verify with `node scripts/photos/fieldmark.cjs --check` and `python tests/fieldmark-gallery.py http://localhost:8088/fieldmark/` against a local server.

### Responsive Fieldmark previews

The species viewer requests the full-size image immediately. For illustrations and photo-only covers, it displays a matching 320px preview if the original is slow or unavailable. For smaller views, [previews.js](dist/fieldmark/previews.js) measures the actual CSS box and the screen pixel ratio. It promotes an image to a larger file when needed and reuses a loaded larger version if the layout shrinks. The current WebP sizes are 160 and 320 pixels on the long edge for all illustrations, plus 480 for list covers including seasonal variants. The guide also generates all three sizes for the preferred photo of every species without an illustration. Oversized previews or missing derivatives fall back to the original.

After changing illustrations, cover photos, or the checklist, regenerate these files from local originals using Node and ImageMagick 7. Start with an empty staging directory to check for obsolete files. Review the staged previews, then copy the contents of `build/fieldmark-thumbs/` into `dist/fieldmark/thumbs/`. Keep the size choices in the generator and `previews.js` aligned. No regeneration is needed for ordinary CSS changes.

```sh
node scripts/fieldmark-art/thumbnails.cjs
python tests/fieldmark-previews.py http://localhost:8088/fieldmark/
python tests/fieldmark-favorites.py http://localhost:8088/fieldmark/
python tests/fieldmark-location.py http://localhost:8088/fieldmark/
```

Run the Python checks with Playwright and Chromium against a server rooted at `dist/` after copying the files. The size and request budgets describe the California catalog. Check them again when expanding. Search and counts always use the complete filtered data. A strip keeps only nearby links and the keyboard selection mounted. Long lists mount and release groups of cards as the viewport moves. Read `data-count` on a strip for its total. DOM link counts describe just the rendered window. The jsdom checks also cover the full-list fallback for environments without the observer APIs.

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

## Fieldmark encounter estimates

Fieldmark defaults to All California. Settings offers Here & now (GPS fixes rounded to 0.01 degree) and a fixed California ZIP or coordinate pair with a local date and time. The browser checks the local calendar every minute and device position every five minutes while visible, and checks upon return. BirdNET uses days 1–7, 8–14, 15–21 and 22–end of each month. Fieldmark reuses up to six local results within nine miles of their prediction coordinates in the same period. All California clears those records and restores the full list, including any hidden favorites. The separately cached model contains no location information.

[BirdNET Geomodel v4.1](https://github.com/birdnet-team/geomodel/releases/tag/v4.1) runs in a worker. The [published curve](https://birdnet-team.github.io/geomodel/model/scores/) converts the 0.01% checklist frequency cutoff to a score of about 0.00276. Hide birds below that cutoff. Thumbnail sizes and detail frequency pills share the same local frequency colors. Red indicates below 1%, yellow covers 1% to under 5%, and green starts at 5%. All California keeps neutral thumbnails. These broad seasonal estimates do not incorporate local conditions or time of day. For Fieldmark’s combined Arctic/Kamchatka entry, use the higher of the two scores. American Egret uses the Great Egret model output. Other name changes are listed in the builder.

In either local mode, Fieldmark promotes a full illustration whose month list includes the chosen month. Adults take priority over younger birds. Matching thumbnails and captions carry the month label, including any matching flight views and details. Undated artwork stays unmarked. The source order in `variants.js` remains the All California default.

The deployed files are already in Git. To regenerate from the published weights, use Python with numpy, onnx and onnxruntime. The builder checks the two release hashes, keeps only the required output rows, and stores dense matrices at half precision. It also generates a reference set covering 8 California locations and all 48 periods.

```sh
mkdir -p build/geo
gh release download v4.1 -R birdnet-team/geomodel -D build/geo --clobber \
  -p '*FP32.onnx' -p '*Labels.txt' -p LICENSE-MODELS.md -p ACCEPTABLE_USE.md
gh api repos/birdnet-team/geomodel/contents/LICENSE?ref=v4.1 --jq .content | base64 --decode > build/geo/LICENSE
curl -fsSL https://download.geonames.org/export/zip/US.zip -o build/geo/US.zip
python scripts/build-geomodel.py
node tests/geomodel.cjs
```

If the packed model changes, update its digest in `dist/fieldmark/geo/worker.js`, the worker URL and score cache version in `nearby.js`, and the script version in `index.html`. Verify browser behavior with Python Playwright and Chromium. Serve the site from `dist/` and run `python tests/fieldmark-location.py http://localhost:8088/fieldmark/` with the appropriate port, or supply the deployed HTTPS URL.
