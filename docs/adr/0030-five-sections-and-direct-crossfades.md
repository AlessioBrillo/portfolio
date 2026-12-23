# ADR-0030: Five Sections, Two Direct Crossfades, an Index That Stays

## Metadata

| Field          | Value                                                    |
| -------------- | -------------------------------------------------------- |
| **Status**     | Accepted                                                 |
| **Date**       | 2026-12-23                                               |
| **Authors**    | AlessioBrillo                                            |
| **Supersedes** | ADR-0019; in part ADR-0006, ADR-0010, ADR-0014, ADR-0028 |
| **Relates to** | ADR-0012, ADR-0023, ADR-0026                             |

## Context

The page had eight sections. Several repeated the same links, and after the
unverifiable studies were withdrawn (#237) there was not enough to fill them.

The backdrop crossed two intermediate greys, `foschia` and `alba`. Each fade
completed when a heading reached the viewport centre, so the Who and Sky & Sport
sections came to rest on a grey where secondary text measured about 2:1. The
browser harness stayed green because it measured headings.

The top bar hid on scroll-down, the gauge used names of its own (`OPS LOG`,
`CRUISE`), and in-page links were native `#id` anchors. The router treats those as
back/forward steps and restored the previous scroll position, so a link could
leave the reader where they already were.

## Considered options

1. **Keep eight sections and rewrite them.** Rejected: more structure than content.
2. **Keep the greys and darken secondary text.** Rejected: no single colour is
   readable on paper, mid-grey and night.
3. **Five sections and two direct fades.** Chosen.

## Decision

1. Sections are `hero`, `about`, `projects`, `beyond`, `contact`. The archive route,
   the mosaic and the resume slot are removed.
2. The backdrop fades paper to night into Projects and night to paper into Beyond.
   A section reached by scroll or by link rests on a committed tone.
3. Every section has one name, used by the top bar, the gauge, the footer and the
   eyebrow. The top bar never hides; on narrow screens it shows the current section
   and opens a menu.
4. The current section is the one under a line 40% down the viewport.
5. In-page links are router `Link`s. The home page honours a `#section` in the first
   URL once the lazy scene has mounted.

## Consequences

- The harness asserts that each section reached by link rests on paper or night with
  secondary text at 4.5:1 or better.
- During a fade, secondary text still drops to a low contrast for part of the way
  (ADR-0012). This remains a known limit while scrolling, not at rest.
- The metaphor of the ascent stays; its aviation vocabulary leaves the interface.
