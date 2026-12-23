export interface SitemapEntry {
  /** Site-absolute path, e.g. `/work/the-ascent`. */
  readonly loc: string;
  /** ISO date (YYYY-MM-DD) of the entry's last meaningful change, optional. */
  readonly lastmod?: string;
  /** The same page per language, `hreflang` to site-absolute path. */
  readonly alternates?: Readonly<Record<string, string>>;
}

const XML_ESCAPES: Readonly<Record<string, string>> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&apos;',
};

function escapeXml(value: string): string {
  /* v8 ignore next -- the replacement regex covers exactly the mapped escapes. */
  return value.replace(/[&<>"']/g, (char) => XML_ESCAPES[char] ?? char);
}

/**
 * Builds a sitemap.xml document from an origin and a list of entries. Pure and
 * side-effect free so the exact output is unit-tested; the `postbuild` script
 * (`scripts/generate-sitemap.mjs`) wires it to the build (only when a domain
 * is configured via `VITE_SITE_URL`).
 */
export function buildSitemapXml(origin: string, entries: readonly SitemapEntry[]): string {
  const base = origin.replace(/\/+$/, '');
  const urls = entries
    .map((entry) => {
      const lastmod = entry.lastmod ? `\n    <lastmod>${escapeXml(entry.lastmod)}</lastmod>` : '';
      const links = Object.entries(entry.alternates ?? {})
        .map(
          ([lang, path]) =>
            `\n    <xhtml:link rel="alternate" hreflang="${escapeXml(lang)}" href="${escapeXml(base)}${escapeXml(path)}"/>`,
        )
        .join('');
      return `  <url>\n    <loc>${escapeXml(base)}${escapeXml(entry.loc)}</loc>${lastmod}${links}\n  </url>`;
    })
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
}
