# Working on Baybird

Start with [the maintenance guide](MAINTENANCE.md). The game on this branch already includes the curated-photo patch and additional saved-round fixes. The root ZIP and patch are historical. Keep newer game changes when refreshing data.

- Run the game locally from `dist/` as described in the README. Keep asset paths relative so GitHub Pages works under `/birds/`.
- Edit game behavior in `dist/game.js`, layout in `dist/index.html`, and styling in `dist/style.css`. Keep photo IDs, taxon IDs and the `baybird.v1` save format stable across edits. The Daily calendar is based on Pacific time with a 4 a.m. boundary.
- For generated data, edit the source inputs and stage a rebuild with `node scripts/build.cjs`. Review differences before copying outputs from `build/generated/`. Map generation has its own command. Hand-edited field lessons live under `scripts/practice/`.
- Run `node scripts/build.cjs --check`, `node verify.cjs` and `node tests/rounds.cjs`. The maintenance guide lists UI and map checks. Review photo content visually before including new views.
- Check the current deployment target for each request. The Pages workflow publishes changes to `dist/` on main. Fieldmark lives in the separate `ShivamSarodia/fieldmark` repository and deploys at `/fieldmark/`. Keep the Baybird Practice lesson inputs and generated guide JSON in this repository. The older ChatGPT Sites deploy independently.
