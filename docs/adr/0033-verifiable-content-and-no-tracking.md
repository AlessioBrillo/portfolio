# ADR-0033: Verifiable Content, No Tracking

## Metadata

| Field          | Value                                          |
| -------------- | ---------------------------------------------- |
| **Status**     | Accepted                                       |
| **Date**       | 2026-12-23                                     |
| **Authors**    | AlessioBrillo                                  |
| **Supersedes** | ADR-0013, ADR-0020; in part ADR-0024, ADR-0029 |
| **Relates to** | ADR-0017, ADR-0030                             |

## Context

The site had published four studies the author could not back up, and presented a pilot
licence that did not exist. Withdrawing them (#237) fixed the text, not the cause: nothing
stopped it from happening again.

The repository also carried a cookieless analytics proxy with an edge function, a sync
check, four environment variables and a legal assessment, for a personal site with no
decision that would depend on the numbers.

## Considered options

1. **Rely on review.** Rejected: that is how the claims got in.
2. **Keep analytics switched off.** Rejected: dead code still has to be maintained and
   disclosed.
3. **State the rule, test what can be tested, remove the analytics.** Chosen.

## Decision

1. A claim ships only if a reader can check it. Project status must match that project's
   own README, including what does not work.
2. `public-claims.test.ts` fails if the withdrawn claims return. `projects.test.ts`
   requires the "not verified" statements in both languages.
3. No analytics, no edge middleware, no third-party requests. A browser test asserts it.
4. The privacy contact is the site's own address, not an alias that may not exist.

## Consequences

- Readership is unknown.
- The tests catch known phrases, not new falsehoods. The rule still needs a person.
- When a project README changes, `src/content/projects.ts` must follow.
