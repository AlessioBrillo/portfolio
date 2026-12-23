# Security Policy

This is a static site with no backend, authentication, forms, cookies, local storage or
analytics. It makes no third-party requests. The hosting provider receives the usual
request metadata, as described on the Privacy page.

## Reporting a vulnerability

If you find a security issue (for example in a dependency, the build, or the
deployment configuration), please report it privately by email to
**alessio@ilcassero.it** rather than opening a public issue.

Please include enough detail to reproduce the problem. You can expect an
acknowledgement within a reasonable timeframe.

## Scope notes

- No secrets belong in this repository. The only deploy variable, `VITE_SITE_URL`, is
  public.
- The Content Security Policy lives in `vercel.json` and allows no other origin.

## Known, accepted hardening debt

- `vercel.json` ships `style-src 'self' 'unsafe-inline'`. The inline allowance
  was introduced for the GSAP tonal engine (ADR-0003). The current engine
  (ADR-0026) writes the backdrop colour through the CSSOM, which `style-src`
  does not govern, and React sets `aspect-ratio` reservations (ADR-0009) the same
  way, so the allowance is probably removable. It stays until a dedicated pass
  (strict policy + the full E2E harness) proves nothing else needs it. This is
  documented debt, not an oversight. The rest of
  the policy is strict: `script-src 'self'` (no inline scripts, no eval), no
  third-party origins, `object-src 'none'`, `frame-ancestors 'none'`.
- The SPA fallback rewrites unknown paths to `index.html` (ADR-0005's deep
  links), so a nonexistent `/{domain}/{slug}` returns HTTP 200 with a
  client-rendered 404 page. Acceptable for a personal site; revisit if the
  site ever needs precise crawler signalling for invalid URLs.
