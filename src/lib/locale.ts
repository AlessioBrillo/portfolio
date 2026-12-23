import { createContext, useContext } from 'react';

/** Italian lives at the root, English under `/en` (ADR-0031). */
export const LOCALES = ['it', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

const EN_PREFIX = '/en';

/** The path of a page in the given locale, from its locale-free path (`/`, `/work/the-ascent`). */
export function localizedPath(locale: Locale, path: string): string {
  if (locale === 'it') return path;
  return path === '/' ? EN_PREFIX : `${EN_PREFIX}${path}`;
}

/** The locale-free path behind a pathname: the inverse of `localizedPath`. */
export function stripLocale(pathname: string): string {
  if (pathname === EN_PREFIX || pathname === `${EN_PREFIX}/`) return '/';
  return pathname.startsWith(`${EN_PREFIX}/`) ? pathname.slice(EN_PREFIX.length) : pathname;
}

/** The active locale. The router layout provides it; components outside a route read English. */
export const LocaleContext = createContext<Locale>('en');

export function useLocale(): Locale {
  return useContext(LocaleContext);
}
