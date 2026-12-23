# CLAUDE.md

Guidance for AI assistants (and humans) working in this repository.

## What this is

**The Ascent**: the personal site of Alessio Brillo. A home page whose backdrop goes from
paper to night and back as you scroll, and one page per project. The repository is part of the portfolio, so code
and documentation count as much as the page.

## Stack

React 19, Vite 8, TypeScript 5 (strict), Tailwind CSS 4 (CSS-first `@theme`),
a layout-driven scroll handler for the tonal engine (`useSceneTonePublisher` over the pure `tonalStateAt`, ADR-0026),
MDX (case studies), React Router (case-study routes), Vitest. Package manager: **npm**. Path alias:
`@/*` maps to `src/*`.

## Non-negotiables

- **English only** for code, comments, docs and commits. Site content is Italian and English.
- **Read `docs/adr/` before changing architecture.** ADRs are immutable; a change
  of mind is a new ADR, never an in-place edit.
- **Immutability and small files** — prefer new objects over mutation; keep files
  cohesive (target under 400 lines, hard cap 800).
- **Design discipline** — hazard red is the only accent and is never diluted; motion
  respects `prefers-reduced-motion`; text contrast meets AA.
- **Signed commits, PR-only `main`** — commit signing is the machine default
  (global git config, noreply email); never override `user.email` per repo. `main`
  is protected by a ruleset: signed commits, a PR, and the four CI checks.
- **Never commit the design paper** (`*.paper.md` / `portfolio-design-plan.md` are
  git-ignored) or any private content.

## Key references

- Decisions: `docs/adr/`
- Design tokens: `src/styles/tokens.css` (`@theme`),
  `src/styles/typography.css`
- Overview (routes, content, engine, build): `docs/architecture/page-architecture.md`,
  `src/lib/flight-profile.ts`
- Look and components: `DESIGN.md`. Voice and claims: `PRODUCT.md`, `docs/content/rules.md`
- Roadmap and current phase: `docs/roadmap.md`

## Local gates

```bash
npm run typecheck && npm run lint && npm run format:check && npm test && npm run build && npm run photos:check && npm run bundle:check && npm run deploy:check
```

Husky runs typecheck + lint-staged on commit; commitlint enforces Conventional
Commits.

`npm run e2e` runs the Playwright signature harness (`playwright.config.ts`,
`e2e/`) — the only thing that actually renders the tonal crossfade in a browser.
Not part of the commit-time gate; run it after touching `TonalScene`,
`useSceneTonePublisher`, `src/lib/tonal-state.ts`, `src/lib/tone.ts`, the scene-tone context
(`tone-context`/`ToneProvider`, ADR-0011), or any section's tone/surface props.

## CI gate

GitHub Actions is not the gate. The single source of truth is `.woodpecker/ci.yml`
(steps: `npm run ci`, `npm run ci:domain`, then `npm run e2e` + `npm run e2e:preview`).

- **Local, no server:** `ci-local` from the repo root (Docker running). Exit 0 = green.
  Never run `woodpecker-cli exec` directly on the checkout: it bind-mounts the repo and
  `npm ci` would replace the host `node_modules`.
- **Server:** push the branch; check `ci/woodpecker/push/ci` with `gh pr checks <n> --watch`.
- Done / merge-ready means this gate is green on the final tree. See `~/.agents/CI.md`.

## Current state

A home of five sections (ADR-0030) in Italian at `/` and English at `/en` (ADR-0031),
five project pages, legal pages, no analytics (ADR-0033). The site is not deployed yet.

- **Only verifiable claims ship.** The author is a high-school student; flying is a
  passion and the ultralight licence a future goal. `public-claims.test.ts` enforces this.
- Project texts must match each repository's own README; motives and lessons come from the author.
- Every string needs both languages (`src/content/copy.ts` and the content modules).
- In-page links are router `Link`s, never `<a href="#id">` (ADR-0030).
- See `docs/roadmap.md` for what is next. `main` accepts only squash-merged PRs with
  signed commits and green checks.
