# Design

## World

A dark viewing room for a freelance backend developer. The visitor is deciding whether to write, so one project cover is shown large and whole, and the name sits under it like a title card. The pale proof sheet was too quiet for that decision. This world keeps the same facts and lets the covers carry the color.

## Type

- Display: Unbounded, with Cyrillic. Used for the name and section titles.
- Text: Onest, with Cyrillic. Used for body, navigation, and controls.
- Taste Skill assigned the feature opening and named Figtree. Figtree does not carry the Russian copy, so the Cyrillic faces stay.

## Color

- Ground: `#14110e`
- Raised ground: `#1d1915`
- Plate behind covers: `#f6f1e8`
- Ink: `#f6f1e8`
- Secondary ink: `#d9cfc2`
- Rule: `#3a332c`
- Action: `#f0b429`
- Action text: `#1a140c`

Covers sit on a light plate because several marks, including Casher, are black on transparency. The plate is part of showing the image whole, not a card decoration.

## Layout

Opening follows the feature direction: role and the selected project on one side, the full cover on the other, the name as the title, and a strip of six covers that changes the large image. Later sections keep the existing copy: about, services, stack, one project at a closer scale, the full index, then contact.

Every project image uses `object-fit: contain` inside a fixed frame. Nothing is cropped to fill a shape.

## Motion

Choosing a cover replaces the large image. Press scales a control to 0.97. Hover underline only on fine pointers. Reduced motion skips smooth scrolling.

## Do not

No eyebrow labels, no section numbers, no nested cards, no invented project links. Do not crop project covers.
