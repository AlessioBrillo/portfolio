# The Ascent

The personal site of Alessio Brillo.

> Student building open-source software and firmware, curious about AI, physics
> and flight.

![The hero on paper and the projects on night](docs/design/screenshot.png)

One page whose background starts as paper, turns to night under the projects and returns
to paper before the end. The text stays readable on the way, and a browser test checks it.
Italian at `/`, English at `/en`.

**Status:** working, not deployed yet. Photographs and a domain are missing. See
[`docs/roadmap.md`](docs/roadmap.md).

## Worth reading

- [How it works and what went wrong](src/content/case-studies/work-the-ascent.mdx), the
  case study on the site.
- [`src/lib/tonal-state.ts`](src/lib/tonal-state.ts), the background as a pure function of
  scroll position.
- [`e2e/signature.e2e.ts`](e2e/signature.e2e.ts), the contrast checks in a real browser.
- [`docs/adr/`](docs/adr/), every decision with the options that lost.

## Run it

Node 24 or later.

```bash
npm install
npm run dev        # http://localhost:5173
```

| Command                              | What it does                                       |
| ------------------------------------ | -------------------------------------------------- |
| `npm run ci`                         | Lint, format, types, tests, build, artifact checks |
| `npm run ci:domain`                  | The same build as if a domain were configured      |
| `npm run e2e`, `npm run e2e:preview` | Browser tests on the dev server and on the build   |
| `npm run images`                     | Optimise photos into `public/photos/`              |
| `npm run og`, `npm run icon`         | Render the social card and the touch icon          |

## Built with

React 19, TypeScript, Vite 8, Tailwind CSS 4, MDX, React Router, Vitest, Playwright. No
animation library, no analytics, no cookies.

```
src/
├─ sections/     the five sections of the page
├─ content/      texts in both languages, case studies, legal copy
├─ components/   backdrop, navigation, interface pieces
├─ hooks/        scroll, tone and document head
├─ lib/          pure logic, tested without a browser
├─ pages/        routes
└─ styles/       design tokens
```

## Documentation

[Design system](DESIGN.md) · [Product](PRODUCT.md) ·
[Page architecture](docs/architecture/page-architecture.md) ·
[Content rules](docs/content/rules.md) · [Deployment](docs/domain-runbook.md) ·
[Contributing](CONTRIBUTING.md) · [Security](SECURITY.md)

The CI gate is `.woodpecker/ci.yml`.

## Licence

Code: [MIT](LICENSE). Texts, case studies and images: all rights reserved
([CONTENT-LICENSE](CONTENT-LICENSE)). Fonts: SIL OFL 1.1
([OFL.txt](public/fonts/OFL.txt)). Credits in [NOTICE](NOTICE).
