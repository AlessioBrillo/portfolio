# ADR-0036: The Visual Style Is Settled: Less Decoration, Readable Text

## Metadata

| Field          | Value                                  |
| -------------- | -------------------------------------- |
| **Status**     | Accepted                               |
| **Date**       | 2026-12-23                             |
| **Authors**    | AlessioBrillo                          |
| **Supersedes** | ADR-0032; in part ADR-0021, ADR-0022   |
| **Relates to** | ADR-0009, ADR-0023, ADR-0026, ADR-0034 |

## Context

The palette and typefaces of ADR-0021 and ADR-0022 hold up. What was laid over them did
not: blueprint lines, corner brackets, two layers of grain, scanlines, a hidden
constellation, numbers and square brackets around labels. With photographs and project
images on the way, they would compete with the content.

Introductions, links and buttons were small, monospaced and in capitals, which is slow to
read. Three pairs of colours were below WCAG AA for text:

| Pair                       | Ratio        |
| -------------------------- | ------------ |
| Ink on the red button      | about 4.4:1  |
| Red links on paper         | about 4.2:1  |
| Inline code on a half grey | well below 4 |

## Considered options

1. **Redesign.** Rejected: the identity works, and the backdrop engine is tested.
2. **Keep the decoration and only fix contrast.** Rejected: it leaves the noise.
3. **Keep palette, typefaces and backdrop; remove the rest.** Chosen.

## Decision

1. Grid lines, corner brackets, grain, scanlines, the constellation, label brackets and
   section numbers are removed. The only effect is the backdrop.
2. Body text is 16 to 18px. Interface text and introductions use Archivo in sentence case.
   JetBrains Mono is for data: status, year, stack, captions, code.
3. Red marks the primary button, the current position, focus and the underline of links.
   It never sets text.
4. The label on red is pure white (4.65:1). Links in long text are ink with a red underline.
5. Corners are square everywhere and lines have one weight for borders, 1px.
6. Sections are closer together, and the hero leaves the next section in sight. A section
   followed by a fade fills at least the viewport, or it would come to rest on the blend.

## Consequences

- `tokens.test.ts` computes the contrast of every text pair and fails if red sets text.
- Unused tokens are gone, so a token in `tokens.css` is a token in use.
- The site has less visual texture. Images are expected to carry that weight.
