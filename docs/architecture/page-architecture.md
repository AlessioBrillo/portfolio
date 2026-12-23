# Overview

How the site is put together. The home is one page of five sections; each project has a page of
its own.

> Decisions: [ADR-0030](../adr/0030-five-sections-and-direct-crossfades.md) (sections and
> fades), [ADR-0026](../adr/0026-scroll-driven-tonal-engine.md) (engine),
> [ADR-0031](../adr/0031-italian-and-english-routes.md) (languages),
> [ADR-0035](../adr/0035-one-navigation-and-project-pages.md) (navigation).

| Section  | Component                   | Rests on | Content                                               |
| -------- | --------------------------- | -------- | ----------------------------------------------------- |
| Hero     | `src/sections/Hero.tsx`     | paper    | Name, one line, the way to the projects               |
| About    | `src/sections/About.tsx`    | paper    | What I study, why I build, how I work, where to start |
| Projects | `src/sections/Projects.tsx` | night    | One card per project, with its current status         |
| Beyond   | `src/sections/Beyond.tsx`   | paper    | Flying (a goal), tennis, mountain bike                |
| Contact  | `src/sections/Contact.tsx`  | night    | What to write about, email, LinkedIn, GitHub          |

Order, fades and night sections are declared once, in `src/lib/flight-profile.ts`.
Contact paints its own night outside `TonalScene`.

## Navigation

- **Top bar** (`TopBar.tsx`): the section index, always visible. On narrow screens it
  shows the current section and opens a full-screen menu.
- It is the only navigation and appears on every page (ADR-0035). `SubPage.tsx` adds it, with
  a skip link, to every page except the home.
- In-page links must be router `Link`s, never `<a href="#id">` (ADR-0030).

## Routes

| Italian            | English               | Page                                       |
| ------------------ | --------------------- | ------------------------------------------ |
| `/`                | `/en`                 | The home                                   |
| `/{domain}/{slug}` | `/en/{domain}/{slug}` | A project page                             |
| `/privacy`         | same                  | Bilingual privacy notice                   |
| `/legal`           | same                  | Bilingual terms, credits and font licences |

## From content to page

- Texts are data in `src/content/`, in both languages, typed so that a missing translation
  does not compile. Sections and pages only lay them out.
- A project page is an MDX file per language, listed in `case-studies/registry.ts`. The
  published order there drives the previous/next links, the sitemap and the tests. The cards
  on the home follow the same order.
- Pictures are declared once in `project-images.ts`; `npm run photos:check` compares them with
  the files (ADR-0016).

## Background engine

`useSceneTonePublisher` listens to scrolling, reads where two headings are, and asks the pure
function in `src/lib/tonal-state.ts` for the background and text colours. `TonalScene` paints
them and the components read the tone from a context. Same position, same colours, no memory
(ADR-0026).

## Build

`npm run build` produces static files, then writes one HTML head per page and language so link
previews work without running scripts (ADR-0034). Vercel serves them. The gate is
`.woodpecker/ci.yml`: lint, types, tests with coverage, build, size budget (ADR-0018), image and
routing checks, then the browser tests.
