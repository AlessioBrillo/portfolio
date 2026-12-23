/**
 * Mirrors the build-time switch of `canonicalOrigin` (src/lib/site.ts), so the
 * same assertions hold before and after the domain exists.
 */
export const hasCanonicalOrigin = Boolean(process.env.VITE_SITE_URL);
