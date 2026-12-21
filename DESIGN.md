# Design — Editorial Magazine Variant

## Direction contract

THESIS: The portfolio reads like a contemporary independent print magazine (*The Blueprint*, *Strelka Press*, *Apartamento*) built as an asymmetric editorial story of Artem Kolpakov's 15 works — never equal boxed cards, never a dense slip catalog, and never a sterile minimal page. Large sculpted Cyrillic display typography, generous breathing room, short captions, and committed paper-stock shifts turn 15 technical works into a paced editorial sequence.

OWN-WORLD: Uncoated stone paper `#F3EFE9`, lithographic ink `#18171C`, signature cobalt editorial spreads `#1A2BB8` (cover feature and back cover), warm linen insert `#E7E1D6` (services and bio), and deep plum-ink spread `#1C1726` (real dark-mode Telegram screens). Display type is `Brygada 1918 Variable` (Cyrillic); body and UI captions are `Onest Variable`. Soft rounded plates (`24px`) and tactile pill actions (`999px`) replace sharp rectangular boxes.

STORY: A visitor opens a confident magazine cover showing who Artem is and his flagship e-commerce backend (Casher), scrolls into live uncropped Telegram proof (Volleyball), reads asymmetric brand stories (KROK, MTS, SBER, Dreamers), pauses on a warm linen insert for services, experience, and stack, scans the remaining projects in a spacious filterable issue index, and writes directly on Telegram (`t.me/artem_kolpakov`) or by email (`temakolpakov@gmail.com`).

FIRST VIEWPORT: Airy sticky masthead (`Артём Колпаков`, four section links, pill `Telegram`). Giant asymmetric Cyrillic display headline (`Backend на Python и Telegram-боты`) spanning columns 1–10. Below left: concise 2-line caption + cobalt pill CTA `Написать в Telegram` + `Читать выпуск`. Below right: floating signature cobalt feature plate for «Интернет-магазин Casher».

FORM: Independent print magazine with asymmetric 12-column spreads, staggered vertical offsets, and full-bleed color signatures. Informed by Taste Skill `sentence` / `type` / `print` notes, Impeccable craft floor (no eyebrows, no section numbers, no uppercase mono labels, no card grids), and Emil Kowalski's motion grammar.

FINISH: unreviewed and undocumented is unfinished; this build ends with browser verification at desktop and mobile viewports and all four required screenshots saved to the project store.

## World

Daylight reading on a laptop or phone: a client opens an issue about one backend engineer, sees real proof and brand scope without cognitive overload, and writes in one click.

## Colors

- Stone paper `#F3EFE9` — primary editorial ground.
- Litho ink `#18171C` — primary display and body text (`15.8:1` on stone).
- Muted graphite-plum `#4F4B58` — short captions and quiet metadata (`7.4:1` on stone).
- Signature cobalt `#1A2BB8` — cover feature plate, back-cover contact spread, and interactive links, paired with `#F5F2EC` text (`10:1`) and `#D8DFFF` tinted captions (`8.3:1`).
- Warm linen `#E7E1D6` — tinted paper insert for services, bio, and stack.
- Deep plum-ink `#1C1726` — dark editorial spread hosting uncropped dark-mode Telegram screenshots, paired with `#F3EFE9` text (`15.4:1`) and `#D2CADF` captions (`10.8:1`).

## Typography

- Display (`Brygada 1918 Variable`, self-hosted Cyrillic): weights 430–460, tight display tracking `-0.028em` to `-0.015em`, `text-wrap: balance`.
- Body & controls (`Onest Variable`, self-hosted Cyrillic): weights 400–550, calm reading measure (`38ch–52ch`), `tabular-nums`.
- Zero eyebrows/kickers above headings, zero section numbers (`01/02`), zero uppercase mono labels.

## Motion

- Custom easing `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`.
- Explicit property transitions only (never `transition: all`).
- Tactile press `scale(0.97)` on `:active` (120–140ms).
- Hover motions gated behind `@media (hover: hover) and (pointer: fine)`.
- Full `prefers-reduced-motion: reduce` support.
