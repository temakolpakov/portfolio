# Design

## World

A contents sheet. The visitor is choosing a freelancer by the work, so the first screen is the catalogue itself: fifteen project names set as the index, and the chosen cover shown whole at the size of the screen. The person's name stays a line, not a poster. A dark page, a giant name, a thumbnail strip and a yellow button read as a standard portfolio. This sheet keeps the same facts and lets the work carry the opening.

## Type

- Display: Unbounded, with Cyrillic. Used for the selected project name, section titles, and the current name in the index.
- Text: Onest, with Cyrillic. Used for body, the other index names, navigation, and controls.
- The personal name on the first screen is set in the text size of the role, so the project names and the cover can lead.

## Color

- Sheet: `#f3efe6`
- Plate behind covers: `#fffdf8`
- Ink: `#1c1915`
- Secondary ink: `#5c564c`
- Rule: `#ddd4c6`
- Action: `#1c1915`
- Action text: `#f3efe6`

Covers sit on a white plate because several marks, including Casher, are black on transparency. The plate is part of showing the image whole. The plate on the first screen runs to the edge of the sheet so the cover is the largest object, not a card.

## Layout

The opening is a contents sheet. The identity line states the name, the role, and the existing sentence about Python, Telegram bots, and backend work. All 15 project names form the index. Choosing a name replaces the cover. The selected name and brief sit under the plate, and the write action sits where that choice lands.

Every project image uses `object-fit: contain` inside a fixed frame. Nothing is cropped to fill a shape.

On a phone the cover, the selected name, and the write action come before the index, so the work is visible before the list. Further down, the project index is a field of whole covers, three across on a wide screen and two on a phone.

## Motion

Choosing a project brings the cover in from the index. Arrow keys move the selection. Press scales a control to 0.97. Hover underline only on fine pointers. Reduced motion shows the new cover immediately.

## Do not

No eyebrow labels, no section numbers, no nested cards, no invented project links, no drawn figure beside the project covers. Do not crop project covers. Do not open with a giant personal name.
