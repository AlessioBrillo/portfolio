# Writing a Case Study

A study describes work that exists and that a reader can check.

1. Write `src/content/case-studies/<name>.mdx` in English and `<name>.it.mdx` in Italian.
   Same facts in both. Suggested order: context, problem, approach, what went wrong, what
   is missing.
2. Register it in `src/content/case-studies/registry.ts`, with title, role and summary in
   both languages. The key is `{domain}/{slug}` and becomes the URL (ADR-0005).
3. Without an entry in `PUBLISHED_ORDER` it is a draft: reachable by URL, `noindex`, out of
   the sitemap (ADR-0017). Add the key there to publish it.
4. Link it from `src/content/projects.ts`.
5. Run `npm test` and `npm run e2e`. They reject placeholders, missing translations and
   withdrawn claims. Then `npm run bundle:check` (ADR-0018).

Every number needs a source the reader can open. No source, no number.
