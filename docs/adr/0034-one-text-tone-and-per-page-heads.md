# ADR-0034: One Text Tone While Blending, One HTML Head per Page

## Metadata

| Field          | Value                                |
| -------------- | ------------------------------------ |
| **Status**     | Accepted                             |
| **Date**       | 2026-12-23                           |
| **Authors**    | AlessioBrillo                        |
| **Supersedes** | In part ADR-0011, ADR-0012, ADR-0031 |
| **Relates to** | ADR-0023, ADR-0030                   |

## Context

ADR-0012 gave secondary text its own flip line. No line helps: its two shades have
nearly the same luminance, so on the greys in between both fall to about 1:1.

ADR-0031 left one static `index.html`, so a shared `/en` or case-study link previewed the
Italian home page.

## Considered options

1. **Different secondary shades.** Rejected: any shade dim enough to read as secondary at
   rest is unreadable somewhere in the blend.
2. **Hide secondary text while blending.** Rejected: text would disappear while someone
   reads it.
3. **Give it the main text colour while blending.** Chosen.

For link previews, server rendering was rejected: the crawlers need five values, not the
whole page.

## Decision

1. The scene publishes one text tone. While the backdrop is between its two colours the
   scene root carries `data-blending`, and CSS gives secondary text the main colour.
2. After the build, `scripts/generate-page-heads.mjs` writes one HTML file per page with
   its own language, title and description. Unknown URLs still get the shell.

## Consequences

- All text stays at about 4:1 or better during a blend and meets AA at rest. The browser
  harness checks both.
- Secondary text loses its hierarchy for the length of a blend.
- A new page must be listed in the script; `npm run ci:domain` fails if a sitemap page has
  no head of its own.
