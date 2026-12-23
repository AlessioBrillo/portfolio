import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';
import { LEGAL_ROUTES } from '@/lib/legal';
import { SITE } from '@/lib/site';
import { SECTION_ORDER } from '@/lib/flight-profile';
import { useCopy } from '@/hooks/useCopy';

/** Minimal footer on the night band: name, one line, essential links, year. */
export function Footer(): ReactElement {
  const year = new Date().getFullYear();
  const copy = useCopy();

  return (
    <footer className="bg-night text-phosphor">
      <div className="mx-auto flex max-w-page flex-col gap-2 px-6 py-12">
        <span className="font-display text-lg">{SITE.name}</span>
        <span className="text-sm text-phosphor-dim">{copy.tagline}</span>
        <nav aria-label={copy.footer.sections} className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
          {SECTION_ORDER.slice(1).map((id) => (
            <Link
              key={id}
              to={`#${id}`}
              className="font-mono text-xs uppercase tracking-widest text-phosphor-dim no-underline transition-colors hover:text-phosphor"
            >
              {copy.nav[id]}
            </Link>
          ))}
        </nav>
        <a
          href={`mailto:${SITE.email}`}
          className="mt-4 font-mono text-xs uppercase tracking-widest text-phosphor no-underline transition-colors hover:text-accent"
        >
          {SITE.email}
        </a>
        <nav
          aria-label={copy.footer.external}
          className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2"
        >
          <a
            href={SITE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-xs uppercase tracking-widest text-phosphor-dim no-underline transition-colors hover:text-phosphor"
          >
            GitHub
          </a>
        </nav>
        <nav aria-label={copy.footer.legal} className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
          {LEGAL_ROUTES.map((route) => (
            <Link
              key={route.path}
              to={route.path}
              className="font-mono text-xs uppercase tracking-widest text-phosphor-dim no-underline transition-colors hover:text-phosphor"
            >
              {route.title}
            </Link>
          ))}
        </nav>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-xs uppercase tracking-widest text-phosphor-dim">
            &copy; {year} &middot; Archivo / JetBrains Mono &middot; {copy.footer.note}
          </span>
          <Link
            to="#hero"
            className="font-mono text-xs uppercase tracking-widest text-phosphor-dim no-underline transition-colors hover:text-phosphor"
          >
            &uarr; {copy.footer.top}
          </Link>
        </div>
      </div>
    </footer>
  );
}
