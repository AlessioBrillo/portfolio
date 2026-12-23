import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { SubPage } from '@/components/ui/SubPage';
import { useCopy } from '@/hooks/useCopy';
import { localizedPath, useLocale } from '@/lib/locale';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

/** 404 in voice (paper section 9). Always noindex: the SPA fallback serves
 * unknown routes with HTTP 200, so the meta tag is the only thing keeping
 * soft-404s out of the index. */
export function NotFoundPage(): ReactElement {
  const { notFound } = useCopy();
  const locale = useLocale();
  useDocumentMeta({ title: notFound.title, robots: 'noindex' });

  return (
    <SubPage
      tone="night"
      className="flex min-h-screen flex-col items-center justify-center gap-6 bg-night px-6 text-center text-phosphor"
    >
      <Eyebrow tone="night">404</Eyebrow>
      <h1 className="font-display text-[length:var(--text-h2)] font-medium text-balance">
        {notFound.title}
      </h1>
      <p className="text-phosphor-dim">{notFound.line}</p>
      <Link
        to={localizedPath(locale, '/')}
        className="font-mono text-xs uppercase tracking-widest text-phosphor no-underline"
      >
        {notFound.back} &rarr;
      </Link>
    </SubPage>
  );
}
