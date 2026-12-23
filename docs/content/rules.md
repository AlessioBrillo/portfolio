# Content Rules

- **Only what can be checked.** What the site says about a project must match that
  repository's own README, including what does not work yet. Every number needs a source the
  reader can open. `public-claims.test.ts` blocks withdrawn claims and fails if a project
  page stops stating its limits.
- **Plain words.** Say what the thing is, what works, what is missing. No adjectives
  about the author.
- **Motives and lessons come from the author.** Never write one for them.
- **Flying is a passion and the licence a future goal**, never a credential.
- **Both languages, same facts.** Interface strings are in `src/content/copy.ts`, entries
  in `who.ts`, `start.ts`, `projects.ts` and `sky.ts`, project pages in
  `src/content/case-studies/`.
- **No placeholders.** A section without a photo shows only its text. To add photos see
  [`photos.md`](photos.md).

## Adding a project page

1. Write `src/content/case-studies/<domain>-<slug>.mdx` in English and
   `<domain>-<slug>.it.mdx` in Italian, 250 to 400 words, in this order: why I started it,
   what it does, what I understood, what works today, what is missing, links. Leave out a
   part that has nothing true to say.
2. Register it in `src/content/case-studies/registry.ts`, with title, role and summary in
   both languages. The key is `{domain}/{slug}` and becomes the URL (ADR-0005).
3. Without an entry in the published order it is a draft: reachable by URL, `noindex`, out of
   the sitemap (ADR-0017). Add the key there to publish it.
4. Add its card to `src/content/projects.ts`, in the same position.
5. Add its limits to `LIMITS` in `public-claims.test.ts`.
6. Run `npm run ci` and `npm run e2e`.
