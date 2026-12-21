# Design

Variant «claude-2»: one lens, two arcs of names.

## Direction contract

THESIS: The whole portfolio is one ring on one screen. A large round lens sits in the middle; all 15 project names stand around it in two arcs, each beside its own small round cover. Pointing at a name puts that project in the lens. It refuses the winding trail of the first spacious variant, the boxed catalog, the magazine landing and the dark scrolling strip.

OWN-WORLD: Snow ground `#f3f6f9`, a pale thread `#e2eaf2` under the small covers, ink `#16202b`, one blue `#1f74bd` for the pointed name, the ring around its cover and the Telegram action. Every shape is round: the lens, the covers, pills, two-line capsules, and a frost dome `#e6eff8` that rises under the contacts. The lens casts a soft shadow in the colour of the cover it shows.

STORY: The visitor reads who Artem is, sees every project name at once, points at the ones that look like their job, opens one, flips to the next from the same ring, and writes on Telegram or by email.

FIRST VIEWPORT: Centred name, one sentence, experience and the Telegram pill. Under them the lens, about 400px wide at a 1280px window, with eight names on its left and seven on its right at 20px. The ring is sized from the window height so it fits without scrolling on a laptop. On a phone the ring becomes a list: an 80px cover and its name on each row.

FORM: seed: none (pinned) — "closer to that spacious Claude direction: open, soft, little text, not square cards. It must not copy the first path layout. Make project names readable at a normal desktop width."

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.

## World

A client opens the site on a laptop or a phone in daylight, decides whether Artem has built something like their job, and writes. Light ground, because the covers carry all the colour and need a quiet field.

## Colors

- Snow `#f3f6f9`: the page.
- Thread `#e2eaf2`: the arcs under the small covers.
- Ink `#16202b` for text; soft ink `#566373` for second lines (5.7:1 on snow, 5.2:1 on frost).
- Blue `#1f74bd`: the pointed name (4.5:1 on snow), the ring around its cover, focus rings, the primary pill and the Telegram capsule (white text, 4.9:1).
- Frost `#e6eff8`: the contact dome and quiet hover fills.
- Tone per project (in `frontend/src/data/orbit.ts`): only for cover and lens shadows.

## Typography

Unbounded Variable at weight 300 for the name, the contact heading and project titles, tracking -0.03em to -0.035em; weight 400 for «Услуги». Onest Variable for everything else. Project names are Onest 500 at 17–21px on the ring (20px at a 1280px window) and 19px in the phone list. No uppercase labels, no eyebrows, no section numbers.

## Layout

The home page has four parts: opening, ring, services, contacts.

The ring is built from one length, `--ro`, the radius of the circle the small covers sit on. The lens is `1.59 × --ro` wide. Each name has a vertical offset `--t` and a horizontal offset `--c` on that circle (`slotFor` in `frontend/src/data/orbit.ts`), so the rows are evenly spaced and their inner edge follows the curve. Long names take the ends of each arc, where the curve leaves the most room. The thread is an SVG arc that ends under the outermost covers.

Below 1000px the lens and thread are hidden and the same list flows as rows: one column on a phone, two on a tablet.

Services are three capsules: the cover of an example project, the service, and the example's name. Contacts are two capsules on a frost dome, a circle far wider than the page, cut by the page edges.

A project page repeats the ring at a smaller size: the cover in the lens, the previous and next projects on the thread beside it, then title, kind, one summary line, features as pills and two actions. Telegram screens follow if the project has any. On a phone the neighbours move under the text.

## Motion

One moment: the lens. It cross-fades to the pointed project in 420ms, and its shadow changes colour with it. Until the visitor points or focuses, the lens steps through the projects every 3.4s. Opening a project carries the lens to its place on the project page with a view transition (560ms); the rest of the page cross-fades. Press scales pills to 0.97. Ease `cubic-bezier(0.23, 1, 0.32, 1)`. Reduced motion: no stepping, no view transition, no scaling; the lens only fades.

## Do not

No square tiles, no grid of cards, no trail across the page, no hard rules or boxes, no long paragraphs on the home page, no invented project facts, no cropped Telegram screens.
