# Design

Variant «spacious»: a soft trail through the work.

## Direction contract

THESIS: One path through all 15 works. The visitor follows a single soft line from Artem's name, past round project covers, to the contact. It refuses the boxed catalog grid, the green field, the card gallery and the generic split hero.

OWN-WORLD: Snow ground `#f3f6f9`, a wide pale trail `#e2eaf2`, ink `#16202b`, one blue `#1f74bd` for the walked line and the Telegram action. Every shape is round: discs for covers, pills for controls, a large frost disc `#e6eff8` for the contact. Each disc casts a soft shadow in its own cover colour.

STORY: The visitor sees who Artem is and what he builds, walks the trail by scrolling, opens any work, steps to the next one, and writes on Telegram or by email where the trail ends.

FIRST VIEWPORT: On a wide screen the name is set large on the left, ending in a blue dot. The trail leaves that dot and reaches the first disc (МТС) on the right. Under the name: one sentence, experience, the Telegram pill and three service pills. On a phone the first disc peeks at the bottom after the word «Работы».

FORM: Taste Skill, portfolio, `proofs` (seed 1012962560): one large work, the rest reachable by sight and by name. Translated into a trail of discs of three sizes. Impeccable concept-seed did not roll: it stopped on a telemetry question that was not answered for the user. seed: none (unavailable).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.

## World

A client opens the site on a laptop or a phone in daylight, decides whether Artem has built something like their job, and writes. Light ground, because the covers carry all the colour and need a quiet field.

## Colors

- Snow `#f3f6f9`: the page.
- Trail `#e2eaf2`: the wide line under the discs.
- Ink `#16202b` for text; soft ink `#566373` for second lines (5.7:1 on snow).
- Blue `#1f74bd`: the walked part of the trail, dots, focus rings and the primary pill (white text, 5:1).
- Frost `#e6eff8`: the contact disc and quiet hover fills.
- Tone per project (in `frontend/src/data/path.ts`): only for the disc shadow.

## Typography

Unbounded Variable at weight 300 for the name, the contact heading and project titles, tracking -0.03em to -0.035em. Onest Variable for everything else. Both draw Cyrillic and ship from Fontsource. No uppercase labels, no eyebrows, no section numbers.

## Layout

The home page is one column with three parts: opening, trail, contact. Discs come in three sizes (`--d-l`, `--d-m`, `--d-s`) and sit at a horizontal position `x` from 0 to 1. The label sits beside the disc on the open side, on a snow pill so the trail can pass under it. The SVG trail is measured from the real disc centres and redrawn on resize. Volleyball carries its two Telegram screens next to its disc.

On a phone, discs alternate between the two edges and labels fill the space between.

A project page is a large disc with the title, kind, position on the trail, one summary line, features as pills, and two actions. Then screens if any, then the next work as a disc, a link back, and a row of 15 small discs for the whole trail.

## Motion

The walked line follows scroll. Discs rise 24px and fade in once as they enter. Project hero rises on open. Hover lifts a disc 6px on fine pointers only. Press scales to 0.97. Ease `cubic-bezier(0.23, 1, 0.32, 1)`. Reduced motion: the line is drawn whole, discs are shown at once, and the project hero only fades.

## Do not

No square tiles, no grid of cards, no hard rules or boxes, no long paragraphs on the home page, no invented project facts, no cropped Telegram screens.
