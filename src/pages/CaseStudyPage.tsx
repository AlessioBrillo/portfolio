import { Suspense, lazy, useEffect, useMemo, useRef, type ReactElement } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import {
  getCaseStudy,
  getPublishedCaseStudies,
  isPublishedStudy,
  localizeStudy,
} from '@/content/case-studies';
import { useCopy } from '@/hooks/useCopy';
import { localizedPath, useLocale, type Locale } from '@/lib/locale';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { canonicalOrigin, canonicalStudyUrl } from '@/lib/site';
import { cn } from '@/lib/utils';
import { SubPage } from '@/components/ui/SubPage';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { NotFoundPage } from '@/pages/NotFoundPage';
import type { CaseStudyMeta, CaseStudyDomain } from '@/types/domain';

function Skeleton(): ReactElement {
  const copy = useCopy();
  return (
    <div className="flex flex-col gap-4" aria-busy="true" aria-label={copy.study.loading}>
      <div className="h-4 w-3/4 animate-pulse rounded bg-ink/10" />
      <div className="h-4 w-1/2 animate-pulse rounded bg-ink/10" />
      <div className="h-4 w-full animate-pulse rounded bg-ink/10" />
      <div className="h-4 w-5/6 animate-pulse rounded bg-ink/10" />
      <div className="h-4 w-2/3 animate-pulse rounded bg-ink/10" />
    </div>
  );
}

/** Contains a study that fails to load; the rest of the page stays usable (ADR-0005). */
function StudyError(): ReactElement {
  const { study } = useCopy();
  return (
    <div role="alert" className="flex flex-col items-start gap-4 border border-ink/10 p-6">
      <h2 className="font-display text-[length:var(--text-h3)] font-medium">{study.failed}</h2>
      <p className="text-ink-soft">{study.failedLine}</p>
      {/* A failed import stays cached, so only a reload can fetch it again. */}
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="font-mono text-xs uppercase tracking-widest underline underline-offset-4"
      >
        {study.reload}
      </button>
    </div>
  );
}

interface StudyNav {
  readonly prev?: CaseStudyMeta;
  readonly next?: CaseStudyMeta;
}

/** The neighbours of a study in the curated published order (registry). */
function studyNavigation(slug: string, locale: Locale): StudyNav {
  const all = getPublishedCaseStudies(locale);
  const index = all.findIndex((meta) => meta.slug === slug);
  if (index === -1) return {};
  return {
    prev: index > 0 ? all[index - 1] : undefined,
    next: index < all.length - 1 ? all[index + 1] : undefined,
  };
}

function StudyNavLink({
  label,
  study,
  align = 'start',
}: {
  label: string;
  study: CaseStudyMeta;
  align?: 'start' | 'end';
}): ReactElement {
  const locale = useLocale();
  return (
    <Link
      to={localizedPath(locale, `/${study.domain}/${study.slug}`)}
      className={cn(
        'group flex flex-col gap-2 no-underline',
        align === 'end' ? 'sm:items-end sm:text-right' : 'sm:items-start',
      )}
    >
      <span className="font-mono text-xs uppercase tracking-widest text-ink-soft">{label}</span>
      <span className="font-display text-[length:var(--text-h3)] font-medium text-ink transition-colors group-hover:text-accent">
        {study.title}
      </span>
    </Link>
  );
}

/** Route domains that resolve to studies — anything else is a 404 by
 * construction (ADR-0005), without even consulting the registry. */
const KNOWN_DOMAINS: readonly CaseStudyDomain[] = ['ai', 'work', 'sky'];

/** Renders a single case study from its MDX body at `/{domain}/{slug}`. */
export function CaseStudyPage(): ReactElement {
  const { domain, slug } = useParams();
  const copy = useCopy();
  const locale = useLocale();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const previousSlug = useRef(slug);
  // The registry is keyed by the `{domain}/{slug}` route identity itself, so
  // a returned entry is by construction the study for this route (ADR-0005).
  const domainKnown = domain !== undefined && (KNOWN_DOMAINS as readonly string[]).includes(domain);
  const registered =
    domainKnown && domain && slug ? getCaseStudy(domain as CaseStudyDomain, slug) : undefined;
  const entry = useMemo(
    () => (registered ? localizeStudy(registered, locale) : undefined),
    [registered, locale],
  );
  const valid = entry !== undefined;
  const Body = useMemo(() => (entry ? lazy(entry.load) : null), [entry]);
  const nav = useMemo(
    () => (valid && slug ? studyNavigation(slug, locale) : {}),
    [valid, slug, locale],
  );
  const origin = canonicalOrigin();

  // Prev/next navigation unmounts the link that held focus, dropping it to the
  // body (WCAG 2.4.3). Move it to the study heading on slug *change* only —
  // a deep-link load keeps the natural initial focus.
  useEffect(() => {
    if (valid && previousSlug.current !== slug) {
      headingRef.current?.focus();
    }
    previousSlug.current = slug;
  }, [valid, slug]);

  useDocumentMeta(
    valid
      ? {
          title: entry.meta.title,
          description: entry.meta.summary,
          canonical: canonicalStudyUrl(
            origin && locale === 'en' ? `${origin}/en` : origin,
            entry.meta.domain,
            entry.meta.slug,
          ),
          robots: isPublishedStudy(entry.meta) ? undefined : 'noindex',
        }
      : { title: copy.notFound.title, robots: 'noindex' },
  );

  if (!valid || !Body) {
    return <NotFoundPage />;
  }

  const { meta } = entry;

  return (
    <SubPage section="projects" className="bg-paper text-ink">
      <div className="mx-auto max-w-[760px] px-6 py-[var(--space-section)]">
        <Link
          to={`${localizedPath(locale, '/')}#projects`}
          className="font-mono text-xs uppercase tracking-widest text-ink-soft no-underline"
        >
          &larr; {copy.study.all}
        </Link>
        <header className="mt-8 flex flex-col gap-4">
          <Eyebrow>
            {[meta.role, meta.year, meta.stack.length > 0 ? meta.stack.join(' / ') : '']
              .filter(Boolean)
              .join(' \u00B7 ')}
          </Eyebrow>
          <h1
            ref={headingRef}
            tabIndex={-1}
            className="font-display text-[length:var(--text-h2)] font-medium leading-tight text-balance"
          >
            {meta.title}
          </h1>
        </header>
        <article className="mt-12 flex flex-col gap-6 text-[length:var(--text-body)] leading-relaxed">
          <ErrorBoundary
            key={`${locale}/${entry.meta.domain}/${entry.meta.slug}`}
            fallback={<StudyError />}
          >
            <Suspense fallback={<Skeleton />}>
              <Body />
            </Suspense>
          </ErrorBoundary>
        </article>
        {nav.prev || nav.next ? (
          <nav
            aria-label={copy.study.more}
            className="mt-16 grid gap-10 border-t border-ink/10 pt-8 sm:grid-cols-2"
          >
            {nav.prev ? <StudyNavLink label={copy.study.previous} study={nav.prev} /> : <span />}
            {nav.next ? (
              <StudyNavLink label={copy.study.next} study={nav.next} align="end" />
            ) : (
              <span />
            )}
          </nav>
        ) : null}
        <p className="mt-16 flex flex-wrap gap-x-8 border-t border-ink/10 pt-4">
          {(['projects', 'contact'] as const).map((id) => (
            <Link
              key={id}
              to={`${localizedPath(locale, '/')}#${id}`}
              className="inline-flex h-11 items-center font-mono text-xs uppercase tracking-widest text-ink underline-offset-4 hover:underline"
            >
              {id === 'projects' ? copy.study.all : copy.study.contact}
            </Link>
          ))}
        </p>
      </div>
    </SubPage>
  );
}
