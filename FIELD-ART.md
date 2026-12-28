# Fieldmark illustration process

[The vireo sample](dist/fieldmark/vireos.png) was generated as a single original 2 × 2 image with ChatGPT image generation. The output is 1254 × 1254 px. It is separate from the photos and the earlier SVG renderer. The artwork was prompted with a written description of the desired medium and species-specific field marks. No guide pages were supplied to the generator.

## Prompt for the vireo sample

Create an original museum-quality ornithological field guide plate, a SQUARE sheet divided by whitespace into FOUR equal quadrants (2 birds above, 2 below). Exactly four adult vireos, side-on facing LEFT, at the level of detail of the user's painted shorebird reference. Each is an individually hand-painted full-body natural-history portrait, isolated on pure white paper, standing on its own two fine gray-blue feet with anatomically accurate curved dark claws visible, in natural, very slightly differing perching postures; no branches, shadows, ground, labels, letters, numerals, boxes, dividers, symbols, or typography. Use a consistent realistic transparent watercolor and fine opaque gouache technique with dry brush feather edging, thousands of hair-fine tapered brushstrokes, painted eyes with a tiny catchlight in a deep brown iris, feather tracts delineated sensitively, downy edges, natural soft volume, lifelike proportions, short subtly hook-tipped dark gray vireo bill. Accurate folded flight feather edges, visible tertials, two wingbars on each. Full tails extend diagonally to the right. Give each animal a comfortable even white margin on ALL sides including the central gutters so the quadrants can be separated into four usable square images. Minimize wasted space. All four are small, anatomically true North American songbirds. NO cartoon, flat graphics, vector, decorative outlines or background. Avoid photographic texture. The authentic distinctions between these four species are essential:

TOP LEFT Hutton's Vireo (Vireo huttoni), compact, quite small, short primary projection, stout slightly hooked short bill, olive gray crown blending into muted mossy olive back, faint buff-olive wash on off-white belly, dark brown wings with two cream wing bars. Narrow pale eye ring BROKEN over the top, pale lores between eye and bill, no bold eyebrow.

TOP RIGHT Cassin's Vireo (Vireo cassinii), softer medium gray hood blending into olive green back, clearly defined broad white spectacles including pale lores, softer transition along edges of cheek and whitish throat, two pale wing bars, soft lemon-yellow flanks, white center belly.

BOTTOM LEFT Blue-headed Vireo (Vireo solitarius), distinct deep slate-blue-gray crown and cheeks with sharp margin against pure white throat, bold thick unbroken white eye ring connected to white lores as clear spectacles. Yellow-green back, dark gray wings with two clear white wingbars and broad olive feather edges, yellow-washed sides on otherwise white underparts. Do not make the head bright blue.

BOTTOM RIGHT Plumbeous Vireo (Vireo plumbeus), lead-gray crown, slate-gray back, neutral grey wings with whitish feather edging and two white wing bars. Pure gray and white throughout, NO olive and NO yellow. Broad white spectacles joined by white lores over the base of the bill. Very pale ash sides to white underparts.

This is original artwork for close study of real species, and all 4 must look like the same painter made them in a single publication. Square page with white margins.

## Review and integration

Generation is nondeterministic. Check markings and proportions against multiple reliable references before treating an illustration as diagnostic. Check all four boundaries, including bills, feet and tails. In [app.js](dist/fieldmark/app.js), the sheet registration maps species IDs to quadrants in reading order. CSS displays just the assigned quadrant. Size estimates come from the guide's separate plumage table. The originals remain available under Photos.
