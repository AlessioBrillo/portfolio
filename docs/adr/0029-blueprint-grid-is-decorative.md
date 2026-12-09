# ADR-0029: The Blueprint Grid Is Decorative, Never a Layout Container

## Metadata

| Field          | Value                        |
| -------------- | ---------------------------- |
| **Status**     | Accepted                     |
| **Date**       | 2026-12-09                   |
| **Authors**    | AlessioBrillo                |
| **Deciders**   | AlessioBrillo                |
| **Relates to** | ADR-0002, ADR-0008, ADR-0011 |
| **Project**    | The Ascent                   |

## Context

The design language uses a 12-column "blueprint" as a visual motif. The CSS
utility `.grid-blueprint` implemented it as `display: grid` with 12 columns and
a hairline gap, and `Band` wrapped _every section's children_ in that utility.

Grid auto-placement gave each direct child a single column. Because the first
column's min-content width was driven by long headings, the measured column
widths at 1440px were `635px + 11 × 50px` inside a 1200px container: `#who ul`
was 20px wide and `#experiences ol` 219px. `.grid-blueprint > *` also inherited
the container's grey background, painting solid slabs instead of faint lines.
Every section was broken at every breakpoint; no test caught it because the
tonal E2E harness asserted colour, never geometry.

## Decision

1. The 12-column blueprint is a **decorative overlay only**. `Band` renders an
   `aria-hidden` layer with `pointer-events: none`, painted via a repeating
   `linear-gradient` at `calc(100% / var(--grid-columns))`, using `currentColor`
   at low opacity so the lines follow the live scene tone (ADR-0011).
2. Section children live in a plain block container (`max-w-page`, `min-w-0`).
   No content is ever auto-placed into blueprint columns.
3. At `xl` the content container reserves a right gutter so the fixed altitude
   gauge cannot overlap a line of text; below `xl` the gauge collapses to the
   existing progress bar.
4. A Playwright layout harness (`e2e/layout.e2e.ts`) gates horizontal overflow,
   content width, clipped headings and gauge collisions at every breakpoint.
5. `.grid-blueprint` is removed from the codebase. The gauge's tick strip uses
   Tailwind's `grid-cols-12` directly.

## Consequences

- The visual motif remains, but cannot affect layout flow or tone legibility.
- Fluid type floors were lowered so long words fit a 320px viewport; the layout
  harness verifies this continuously.
- Any future decorative grid must be an overlay with `aria-hidden` and
  `pointer-events: none`, never a wrapper around content.
