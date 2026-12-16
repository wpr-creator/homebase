# Homebase visual identity

Use the editorial style of https://wpr-creator.github.io/APG/ with Homebase's O'Farrell colors.

- Headings: Newsreader, weight 500, sentence case, tight spacing.
- Body and controls: Public Sans, weights 400–700.
- Small navigation labels and metadata: IBM Plex Mono, weight 500.
- Navy: `#17365d`; deep navy/ink: `#102946`.
- Gold: `#e3ad35`; red: `#bb2649`.
- White paper, pale blue-gray secondary surfaces, fine `#d8e1ec` dividers.
- Prefer flat sections and square controls over shadows, decorative gradients, or rounded dashboard cards.

`homebase-theme.css` is shared by the homepage, high school organization/AVID check, elementary organization activity, and end-of-year quote project. Link it after page-specific styles. Preserve activity behavior, content, and status colors.

The separate Apps Script Grade Check uses the same fonts and palette in its embedded HTML. Its classroom display retains the requested brown desks, amber-yellow bulbs, dark pegboard, and status-only access rules; surrounding typography follows this identity. Update the Apps Script HTML when changing the shared identity so both experiences stay consistent.

Branding is text-only: do not reintroduce a school logo on any page. Detention subheadings use Newsreader; descriptions use Public Sans. Classroom names must stay on one line, using container-relative sizing. The classroom display uses a black pegboard with discrete amber glass LEDs above the student names. Do not reintroduce desk artwork. Keep the glow restrained and names on one line.

## Homepage daily workspace (December 16, 2026)

The homepage now uses Public Sans throughout, with bold practical headings, readable schedule times and full-width action rows. `homepage.css` is scoped to the homepage and loads last; it supersedes the editorial homepage rules above. Preserve O'Farrell navy/gold/red. Keep the schedule prominent, date and status labels readable, and student actions easy to scan. Preserve the enlarged live schedule modal. Activity pages and the separate Grade Check retain their existing designs until separately requested.

## Homepage refinement (December 16, 2026)

Keep the manageable two-column workspace, with open student action rows on white rather than bordered white panels. Use Barlow Condensed for the compact masthead and Public Sans for readable actions, schedule and controls. The navy schedule surface has restrained rounded corners, white text, gold current-period accents and a gold Enlarge button. Reminders sit below a fine divider without another container. Preserve phone ordering, all existing links and the enlarged schedule. This refines the homepage only and supersedes its earlier all-Public-Sans direction.
