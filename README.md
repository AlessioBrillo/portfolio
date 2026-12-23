# The Ascent

The personal site of Alessio Brillo, a student who builds things to understand how they work.

![The start of the page by day, and the projects by night](docs/design/screenshot.png)

A home page that says who I am, and one short page for each project: why I started it, what
it does, what works today and what is missing. Italian at `/`, English at `/en`.

The background of the home starts light, turns dark under the projects and comes back. The
text stays readable on the way, and a browser test checks it.

**Status:** complete, not online yet. Personal photos and a domain are missing. See
[`docs/roadmap.md`](docs/roadmap.md).

## How it was built

I decide what to build, what is true and what to publish. Claude Code, an AI coding agent,
writes much of the code under my direction. Tests check what the site claims: a project
page that stops stating its limits fails the build.

## Worth reading

- [How it works and what went wrong](src/content/case-studies/work-the-ascent.mdx), the
  page about this site.
- [Overview](docs/architecture/page-architecture.md): routes, content, engine and build.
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
├─ sections/     the five sections of the home
├─ content/      texts in both languages, project pages, images, legal copy
├─ components/   backdrop, navigation, interface pieces
├─ hooks/        scroll, tone and document head
├─ lib/          pure logic, tested without a browser
├─ pages/        routes
└─ styles/       design tokens
```

## Documentation

[Design system](DESIGN.md) · [Product](PRODUCT.md) ·
[Overview](docs/architecture/page-architecture.md) ·
[Content rules](docs/content/rules.md) · [Deployment](docs/domain-runbook.md) ·
[Contributing](CONTRIBUTING.md) · [Security](SECURITY.md)

The CI gate is `.woodpecker/ci.yml`.

## Licence

Code: [MIT](LICENSE). Texts, project pages and images: all rights reserved
([CONTENT-LICENSE](CONTENT-LICENSE)). Fonts: SIL OFL 1.1
([OFL.txt](public/fonts/OFL.txt)). Credits in [NOTICE](NOTICE).
