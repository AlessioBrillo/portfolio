# Status and Open Inputs

This file is a snapshot, not a build diary. For the reasoning behind a choice,
read the [ADR index](adr/README.md).

## Done

- **Phases 0–3 — foundations and signature.** Vite + React + strict TypeScript,
  `@theme` tokens, self-hosted fonts, the eight-band flight profile and the
  layout-driven tonal engine (ADR-0010, ADR-0026). Both crossfades and their
  text-flip lines are asserted by the Playwright harness, including
  `prefers-reduced-motion` and forced colours (ADR-0011, ADR-0012, ADR-0023).
- **Phase 4 — routes.** Case studies are real `/{domain}/{slug}` routes with
  their own document head, code-split MDX bodies, error boundaries and exact
  scroll restoration (ADR-0005). The SPA-fallback contract is gated by
  `npm run deploy:check`.
- **Phase 5 — content.** One published study, `the-ascent`. Four earlier studies
  were withdrawn because they did not describe work the author could back up;
  `public-claims.test.ts` guards against those claims returning. The experiences
  archive is a real route (ADR-0019).
- **Phase 6 — finishing.** Bundle budget (ADR-0018), photo-asset contract
  (ADR-0016), strict CSP/HSTS, OG card, canonical URLs and sitemap gated on
  `VITE_SITE_URL`, cookieless Plausible proxy (ADR-0013, ADR-0024), and the
  public Privacy/Legal pages with an explicit content licence (ADR-0029).

## Now

The content is being rebuilt around verifiable work: fewer bands, two languages,
real photographs. Open inputs from the owner:

| Input                                | Where it lands                                                |
| ------------------------------------ | ------------------------------------------------------------- |
| Buy and configure the domain         | `VITE_SITE_URL` in the Vercel project                         |
| Create the `privacy@` alias          | Derived automatically from the canonical origin               |
| Publish the CV PDF                   | `RESUME_PDF` in `src/lib/site.ts` (ADR-0028)                  |
| Supply real photographs              | `npm run images -- --src photos-src` (docs/content/photos.md) |
| Confirm DPA acceptance and retention | `docs/legal/analytics-assessment.md`                          |

## Gates

`npm run ci` and `npm run ci:domain` are the local commands; the Woodpecker
pipeline in `.woodpecker/ci.yml` is the single gate, followed by the dev and
preview E2E harnesses. GitHub Actions mirrors those steps but is not the source
of truth. See [`CLAUDE.md`](../CLAUDE.md) and the local CI policy at `~/.agents/CI.md`.

## Deferred

A private area, an interactive performance calculator, and a narrower CSP
(removing `style-src 'unsafe-inline'`) are deliberately out of scope until a
dedicated pass proves them. Each needs its own ADR before implementation.
