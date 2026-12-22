# Baybird update

This repository holds the pending photo and Practice update for [Baybird](https://baybird-sf.ssarodia.chatgpt.site). The existing ChatGPT Site contains the game, checklist and photo bank. The patch uses those files.

- **Project** `appgprj_6b21078db6e881919f50e47cb52f23f2`
- **Base** Site version 21, commit `2bc5efa05f7a2e85dc1589755de9464e247c22c5`
- **Original local update** `134488d466d7bdc079c0719157246c259bc72215`

## What changes

Practice remembers which birds have appeared in each collection and deals every eligible bird before repeating. Today's Daily bird is set aside. The Daily species schedule stays the same.

The review excludes 834 poor views and holds back 169 additional photos. The remaining 2,469 photos include 169 marked views of contrasting plumages across 93 species. Each round still shows four photos.

## Applying the update

This is a reconstruction from the recorded source changes and review notes. The original Cloud checkout was inaccessible during transfer. The review uses the original v21 photo positions to recover the photo IDs. The counts and rotation were checked using simulated data. Verify against the actual v21 source before publishing. If the original updated commit is available, prefer it.

1. Use Sites to check the existing project and source. Preserve newer changes. If the update is already live, verify it and stop.
2. Fetch `baybird-curated.patch` and `verify.cjs` from this repository with the GitHub connector. The ZIP contains the same two files and this guide.
3. From the Site checkout, use the commands below. Substitute the directory containing these files for `/path/to/birds`. The HTML and CSS edits use minimal context, so check the diff carefully. If the source has changed, reconcile the patch with it and check the roster and photo order.

```sh
git apply --check --unidiff-zero /path/to/birds/baybird-curated.patch
git apply --unidiff-zero /path/to/birds/baybird-curated.patch
git diff --check
node --check dist/game.js
node /path/to/birds/verify.cjs
```

4. Check both Practice collections, Daily, saved rounds, and wrong-guess previews. Include the new `dist/photo-review.js` in the Site commit. Publish to the existing public URL without login and verify the deployment.
