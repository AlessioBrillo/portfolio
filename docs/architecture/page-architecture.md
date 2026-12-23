# Page Architecture

> Decisions: [ADR-0030](../adr/0030-five-sections-and-direct-crossfades.md) (sections and
> fades), [ADR-0026](../adr/0026-scroll-driven-tonal-engine.md) (engine),
> [ADR-0031](../adr/0031-italian-and-english-routes.md) (languages),
> [ADR-0035](../adr/0035-one-navigation-and-project-pages.md) (navigation).

| Section     | Component                   | Rests on | Content                                         |
| ----------- | --------------------------- | -------- | ----------------------------------------------- |
| 00 Hero     | `src/sections/Hero.tsx`     | paper    | Name, one line, the way to the projects         |
| 01 About    | `src/sections/About.tsx`    | paper    | What I study, how I work, where I am heading    |
| 02 Projects | `src/sections/Projects.tsx` | night    | Real repositories, each with its current status |
| 03 Beyond   | `src/sections/Beyond.tsx`   | paper    | Flying (a goal), tennis, mountain bike          |
| 04 Contact  | `src/sections/Contact.tsx`  | night    | Email, LinkedIn, GitHub                         |

Order, fades and night sections are declared once, in `src/lib/flight-profile.ts`.
Contact paints its own night outside `TonalScene`.

## Navigation

- **Top bar** (`TopBar.tsx`): the numbered index, always visible. On narrow screens it
  shows the current section and opens a full-screen menu.
- It is the only navigation and appears on every page (ADR-0035). `SubPage.tsx` adds it, with
  a skip link, to every page except the home.
- In-page links must be router `Link`s, never `<a href="#id">` (ADR-0030).

## Routes

| Italian            | English               | Page                                       |
| ------------------ | --------------------- | ------------------------------------------ |
| `/`                | `/en`                 | The single page                            |
| `/{domain}/{slug}` | `/en/{domain}/{slug}` | A case study                               |
| `/privacy`         | same                  | Bilingual privacy notice                   |
| `/legal`           | same                  | Bilingual terms, credits and font licences |
