/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Canonical origin for the build-time sitemap (`scripts/generate-sitemap.mjs`). */
  readonly VITE_SITE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
