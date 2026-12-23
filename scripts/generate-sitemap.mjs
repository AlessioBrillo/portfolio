/**
 * Emits `dist/sitemap.xml` after the production build, using the published
 * case-study registry (`src/content/case-studies/registry.ts`) as the single
 * source of truth — no hand-maintained URL list.
 *
 * Skipped entirely while `VITE_SITE_URL` is unset (pre-domain), so the
 * interim vercel.app deployment never advertises itself to crawlers.
 *
 * The registry and the sitemap builder are TypeScript; this script relies on
 * Node's native type stripping (>=24, default in the supported LTS). On
 * older runtimes it degrades to a warning and skips, since sitemap emission
 * only matters once a real domain exists.
 */
import { mkdir, writeFile } from 'node:fs/promises';

const origin = process.env.VITE_SITE_URL;
if (!origin) {
  console.log('[sitemap] VITE_SITE_URL unset — skipping sitemap generation.');
  process.exit(0);
}

let buildSitemapXml;
let getPublishedCaseStudies;
let LEGAL_ROUTES;
let LEGAL_UPDATED;
try {
  ({ buildSitemapXml } = await import('../src/lib/sitemap.ts'));
  ({ getPublishedCaseStudies } = await import('../src/content/case-studies/registry.ts'));
  ({ LEGAL_ROUTES, LEGAL_UPDATED } = await import('../src/lib/legal.ts'));
} catch (error) {
  // Fail closed once a domain is configured: a production build without a
  // sitemap must break the pipeline, not ship silently. Pre-domain the skip
  // stays harmless (exit 0) — there is nothing to advertise yet.
  if (origin) {
    console.error(
      `[sitemap] VITE_SITE_URL is set but sources failed to load (${error?.code ?? error}).`,
    );
    process.exit(1);
  }
  console.warn(`[sitemap] Could not load TypeScript sources (${error?.code ?? error}) — skipping.`);
  process.exit(0);
}

const entries = [
  ...['/', ...getPublishedCaseStudies().map((meta) => `/${meta.domain}/${meta.slug}`)].flatMap(
    (path) => {
      const alternates = { it: path, en: path === '/' ? '/en' : `/en${path}` };
      return Object.values(alternates).map((loc) => ({ loc, alternates }));
    },
  ),
  ...LEGAL_ROUTES.map((route) => ({ loc: route.path, lastmod: LEGAL_UPDATED })),
];

await mkdir('dist', { recursive: true });
await writeFile('dist/sitemap.xml', buildSitemapXml(origin, entries), 'utf8');
console.log(`[sitemap] wrote dist/sitemap.xml with ${entries.length} URLs.`);
