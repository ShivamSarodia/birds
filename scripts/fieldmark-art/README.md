# Fieldmark artwork

The website reads `dist/fieldmark/variants.js` directly. No importer or source book is needed at runtime. The first entry for a taxon is its cover. `file` is relative to `dist/fieldmark/guide/`. The original 20 reviewed covers keep their filenames. Other filenames identify the source checklist position, panel and crop. `source` identifies the original plate in the supplied Western guide. Taxon IDs in the manifest are authoritative because some plates have moved to a different taxon since this edition.

Each view records a label, caption, age, sex, breeding plumage, months and view type. Null means unknown. An empty caption or label means no suitable text was matched. Dates use inclusive ordered calendar months, so September through February is [9,10,11,12,1,2]. Different plumages can overlap. Dates describe the illustrated plumage and do not indicate California presence or breeding activity. A future seasonal filter should handle undated images separately. Avoid assuming an undated juvenile is an adult or that a missing breeding tag means nonbreeding.

## Import from the same edition

The book and intermediate panels stay outside git. The pipeline reads the supplied EPUB, isolates connected components, reads labels and callouts using Tesseract, and associates them by proximity. It also checks printed male and female symbols against reference glyphs. The assignments are estimates. Check the original plate before relying on an ambiguous caption or label. The overrides in picks.py are specific to this edition, checklist order and segmentation. These include exclusions, taxonomic splits, explicitly separated adjacent paintings and corrected labels. The importer does not create replacement artwork.

Use Python 3.12 on Linux with system English Tesseract data and packages lxml, numpy, opencv-python-headless, scipy and tesserocr. The initial run used lxml 6.1.1, numpy 2.3.5, OpenCV 5.1.0.95, scipy 1.17.0 and tesserocr 2.13.0. Keep the 20 existing cover files. Put the original at `build/guide.epub`. Run from the repository root with a fresh `build/atlas` directory for a complete rebuild.

```sh
for step in index scan tag match splits export
do
  python "scripts/fieldmark-art/$step.py" || exit 1
done
diff -qr build/atlas/staged/guide dist/fieldmark/guide
diff -u dist/fieldmark/variants.js build/atlas/staged/variants.js
diff -u dist/fieldmark/guide.js build/atlas/staged/guide.js
```

The scan and tag steps cache completed panels. To make targeted label corrections edit picks.py and rerun export. Inspect differences in the staged directory and copy the approved changes to dist. Run the Fieldmark UI tests and check Snowy Plover, Killdeer, a large gallery and a photo-only species at phone widths. If the catalog changes, check the coverage assertions in tests/ui/fieldmark.cjs.
