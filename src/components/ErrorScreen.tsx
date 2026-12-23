import type { ReactElement } from 'react';
import { COPY } from '@/content/copy';
import { localizedPath, stripLocale } from '@/lib/locale';

/**
 * The last resort when the page itself breaks. It renders outside the router and
 * the locale context, so it reads the URL and uses a plain link, which also
 * reloads the app.
 */
export function ErrorScreen(): ReactElement {
  const { pathname } = window.location;
  const locale = stripLocale(pathname) === pathname ? 'it' : 'en';
  const { error } = COPY[locale];
  return (
    <main
      role="alert"
      className="flex min-h-screen flex-col items-center justify-center gap-6 bg-paper px-6 text-center text-ink"
    >
      <h1 className="font-display text-[length:var(--text-h2)] font-medium text-balance">
        {error.title}
      </h1>
      <p className="max-w-md text-ink-soft">{error.line}</p>
      <a href={localizedPath(locale, '/')} className="font-mono text-xs uppercase tracking-widest">
        {error.back} &rarr;
      </a>
    </main>
  );
}
