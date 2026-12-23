# ADR-0035: One Navigation, on Every Page

## Metadata

| Field          | Value                        |
| -------------- | ---------------------------- |
| **Status**     | Accepted                     |
| **Date**       | 2026-12-23                   |
| **Authors**    | AlessioBrillo                |
| **Supersedes** | ADR-0006; in part ADR-0030   |
| **Relates to** | ADR-0005, ADR-0011, ADR-0031 |

## Context

On wide screens the home had two navigations with the same names: the top bar and
the altitude gauge. The gauge also took a gutter from every section. Project pages had
neither, only a link back, and no way to change language. That was tolerable with one
project page and stops being so when every project gets its own.

A second defect was hidden by it. The home honoured a `#section` only in the first URL
of a visit. From a project page opened directly, a link to a section could arrive before
the lazy scene had mounted and leave the reader at the top.

## Considered options

1. **Keep the gauge, drop the top bar on wide screens.** Rejected: the gauge has no room
   on narrow screens or project pages, so a second navigation would still be needed.
2. **Keep both.** Rejected: two lists of the same five names say nothing twice.
3. **The top bar alone, on every page.** Chosen.

## Decision

1. The altitude gauge, its scroll progress bar and its reserved gutter are removed.
2. The home stays short; each project has its own page (ADR-0005).
3. The top bar appears on the home, project, legal and not-found pages. Its links carry the
   home path, so they work from anywhere. A project page marks Projects.
4. The language link leads to the same page in the other language. The legal pages have
   none, because each holds both languages.
5. The home scrolls to a `#section` whenever it mounts, except on back and forward, which
   restore the previous position.
6. A project page ends with links to all projects and to the contact section.

## Consequences

- There is one component to test and one place to change.
- Wide screens no longer show scroll progress.
- Project pages gain a skip link, because the bar now precedes their content.
