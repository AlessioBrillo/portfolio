# ADR-0031: Italian at the Root, English Under `/en`

## Metadata

| Field          | Value              |
| -------------- | ------------------ |
| **Status**     | Accepted           |
| **Date**       | 2026-12-23         |
| **Authors**    | AlessioBrillo      |
| **Relates to** | ADR-0005, ADR-0024 |

## Context

The site was English only. Its readers are Italian as often as not.

## Considered options

1. **A language toggle in client state.** Rejected: a page would not have a URL per
   language, so it could not be shared or indexed.
2. **An i18n library.** Rejected: two languages and a few dozen strings do not need
   plurals, namespaces or async loading.
3. **A path prefix and typed objects.** Chosen.

## Decision

Italian pages live at `/` and `/{domain}/{slug}`, English ones under `/en`. The route
layout provides the locale through React context and sets `<html lang>`. Interface
strings live in `src/content/copy.ts`, typed so that a missing translation does not
compile. Content modules and case studies take a locale. The sitemap links the two
versions with `hreflang`. Code, commits and repository documents stay in English.

## Consequences

- Every published study needs an Italian edition; `registry.test.ts` enforces it.
- `index.html` is static, so link previews are in Italian for `/en` too.
- The legal pages stay one bilingual document each, without an `/en` variant.
- The error fallback of a study that fails to load is in English only.
