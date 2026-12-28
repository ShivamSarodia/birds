# Baybird and Fieldmark

[Play Baybird](https://shivamsarodia.github.io/birds/) · [Browse Fieldmark](https://shivamsarodia.github.io/birds/fieldmark/)

Fieldmark covers all 696 species on the California checklist. Both apps deploy together. Baybird links to species profiles using relative URLs such as [Snow Goose](https://shivamsarodia.github.io/birds/fieldmark/#bird/558426).

Identify a California bird in six guesses from four photos. The Daily bird changes at 4 a.m. Pacific time. Practice keeps separate shuffled cycles for 286 California birds and 117 birds from Emeryville at low tide.

## Development

See [Maintaining Baybird](MAINTENANCE.md) for the generators, editable source data, offline map rebuild, photo review process and UI tests. [AGENTS.md](AGENTS.md) gives the next coding agent a starting point.

## Run the game

The complete static application lives in [dist](dist). No build step is required to play. For data changes, edit the generator inputs and review the staged outputs before updating the site.

```sh
python3 -m http.server 3000 --directory dist
```

Open [Baybird](http://localhost:3000/) or [Fieldmark](http://localhost:3000/fieldmark/). Some photographs load from iNaturalist Open Data, so the full game requires an internet connection. [Photo and data credits](dist/licenses.html) are also available from the game's help screen.

## Verify changes

Run these checks from the repository root with Node.js 22 or newer.

```sh
node scripts/build.cjs --check
node verify.cjs
node tests/rounds.cjs
```

The checks cover the 2,469-photo bank, contrasting views, four distinct clues, Daily scheduling, Pacific time changes, saved rounds, Practice cycles and local asset references. The review in `dist/photo-review.js` uses the version 21 checklist and photo order. Preserve that order when updating data or remap the review first.

## GitHub Pages

The [Publish Baybird workflow](.github/workflows/pages.yml) checks the game and uploads only `dist/`. Select **GitHub Actions** in [Pages settings](https://github.com/ShivamSarodia/birds/settings/pages). Run **Publish Baybird** on `main` for the first deployment. Later pushes that change the game or its checks trigger the workflow automatically. The `gh-pages` branch is a static snapshot of the initial migration.

Shared results point to the origin and directory where the game is running. Browser storage belongs to each origin, so a new host starts with separate scores and saved rounds.

## Original update

The application was recovered from [Baybird version 21](https://baybird-sf.ssarodia.chatgpt.site/) and updated with the curated photo review and Practice changes. The original patch and [update ZIP](Baybird-update.zip) are retained for reference. The patch has already been applied. The saved-round repair also prioritizes contrasting replacements without moving surviving clues.
