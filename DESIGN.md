---
name: The Ascent
description: One page whose backdrop climbs from paper to night and back, in Swiss Industrial Print.
colors:
  accent: '#E61919'
  paper: '#F4F4F0'
  paper-elevated: '#FFFFFF'
  ink: '#050505'
  ink-soft: '#48453F'
  hairline-light: '#0000001A'
  night: '#0A0A0A'
  phosphor: '#EAEAEA'
  phosphor-dim: '#8D8D8D'
  hairline-dark: '#FFFFFF1A'
typography:
  display:
    fontFamily: 'Archivo Black, Archivo, ui-sans-serif, system-ui, sans-serif'
    fontSize: 'clamp(2.25rem, 9vw, 15rem)'
    fontWeight: 900
    lineHeight: 0.85
    letterSpacing: '-0.06em'
    textTransform: 'uppercase'
  headline:
    fontFamily: 'Archivo Black, Archivo, ui-sans-serif, system-ui, sans-serif'
    fontSize: 'clamp(1.75rem, 4vw, 5rem)'
    fontWeight: 900
    lineHeight: 1.1
    letterSpacing: '-0.04em'
    textTransform: 'none'
  title:
    fontFamily: 'Archivo, ui-sans-serif, system-ui, sans-serif'
    fontSize: 'clamp(1.25rem, 1.1rem + 0.5vw, 1.5rem)'
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: 'normal'
    textTransform: 'none'
  body:
    fontFamily: 'Archivo, ui-sans-serif, system-ui, sans-serif'
    fontSize: 'clamp(1rem, 0.95rem + 0.25vw, 1.125rem)'
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 'normal'
    textTransform: 'none'
  label:
    fontFamily: "'JetBrains Mono', ui-monospace, monospace"
    fontSize: '0.8125rem'
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 'normal'
    textTransform: 'none'
rounded:
  none: '0'
spacing:
  section: 'clamp(5rem, 4rem + 5vw, 9rem)'
  unit: '4px'
components:
  button-primary:
    backgroundColor: '{colors.accent}'
    textColor: '{colors.paper-elevated}'
    typography: '{typography.body}'
    rounded: '0'
    padding: '1rem 2rem'
  button-primary-hover:
    backgroundColor: '{colors.accent}'
    textColor: '{colors.paper-elevated}'
  eyebrow:
    textColor: '{colors.ink-soft}'
    typography: '{typography.label}'
  card:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.ink}'
    rounded: '0'
    padding: '1.5rem'
  ghost-link:
    textColor: 'currentColor'
    typography: '{typography.body}'
---

# Design System

Swiss Industrial Print: heavy sans titles, plain readable text, hairlines, one red.
`src/styles/tokens.css` holds the values and wins if this file disagrees. Decisions:
[ADR-0021](docs/adr/0021-palette-shift-brutalist.md) (palette),
[ADR-0022](docs/adr/0022-typography-overhaul.md) (type),
[ADR-0030](docs/adr/0030-five-sections-and-direct-crossfades.md) (backdrop),
[ADR-0036](docs/adr/0036-settled-visual-style.md) (the settled style).

## Colour

| Role           | On paper  | On night  |
| -------------- | --------- | --------- |
| Background     | `#F4F4F0` | `#0A0A0A` |
| Text           | `#050505` | `#EAEAEA` |
| Secondary text | `#48453F` | `#8D8D8D` |
| Accent         | `#E61919` | `#E61919` |

- **One accent.** Red marks the primary button, the current position, focus and the
  underline of links. If it decorates, remove it. It never sets text.
- **Two backgrounds, nothing in between.** A section rests on paper or on night. The
  blend exists only while scrolling.
- Text on the red button is pure white. Ink on red is below AA.

## Type

| Role    | Family         | Size token      | Notes                                |
| ------- | -------------- | --------------- | ------------------------------------ |
| Name    | Archivo Black  | `--text-macro`  | Hero only, uppercase                 |
| Section | Archivo Black  | `--text-sector` | One per section, sentence case       |
| Title   | Archivo Black  | `--text-h3`     | Cards and statements                 |
| Body    | Archivo        | `--text-body`   | At most 65 to 75 characters a line   |
| Lead    | Archivo        | `--text-lead`   | The hero line, section introductions |
| Data    | JetBrains Mono | `--text-micro`  | Status, year, stack, captions        |

Monospace is for data only. Links, buttons and section names use Archivo in sentence case.
Fonts are self-hosted (ADR-0007).

## Space and shape

`--space-section` separates sections, a 4px step everything else. Content is at most
`--container-page` wide. Corners are square. No shadows: depth comes from tone, space
and hairlines. There are no textures or ornaments.

## Components

| Component          | Use                                                           |
| ------------------ | ------------------------------------------------------------- |
| `ButtonLink`       | The one primary action of a section                           |
| `GhostLink`        | Secondary links, underlined on hover                          |
| `SectionHeader`    | Section name, title, rule, optional one-line introduction     |
| `EntryCard`        | A project: title, status, year, what works. The first is wide |
| `ImageBlock`       | A photo with its ratio reserved. No photo, no frame           |
| `Band`             | Section shell; `scene` shows the backdrop, `solid` paints it  |
| `TonalScene`       | The backdrop and the text tone that follows it                |
| `TopBar`, `Footer` | Navigation, with one name per section                         |

## Motion and access

- The backdrop is the only large movement. Cards lift slightly on hover.
- With reduced motion the backdrop switches at once and entrances are off. With forced
  colours the system palette applies.
- Text meets WCAG AA wherever a section rests. During a blend secondary text takes the main
  colour (ADR-0034), and contrast can drop to about 4:1 (ADR-0023).
- Targets are at least 44px high in the top bar, the menu and the calls to action. The
  menu traps focus and closes with Escape.
