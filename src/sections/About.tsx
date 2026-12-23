import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';
import { Band, type Surface } from '@/components/ui/Band';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ImageBlock } from '@/components/ui/ImageBlock';
import { SCENE_SOFT_TEXT, useSceneTone } from '@/components/ascent/tone-context';
import { getStartEntries } from '@/content/start';
import { getWhoPortrait, getWhoStatements } from '@/content/who';
import { useCopy } from '@/hooks/useCopy';
import { localizedPath, useLocale } from '@/lib/locale';
import { cn } from '@/lib/utils';

interface AboutProps {
  surface?: Surface;
}

const START_LINK =
  'inline-flex min-h-11 items-center font-medium text-current underline decoration-accent decoration-2 underline-offset-4 hover:decoration-4';

/** 01 — What I study, why I build, how I work, and where each reader can start. */
export function About({ surface = 'scene' }: AboutProps): ReactElement {
  const copy = useCopy();
  const locale = useLocale();
  const { tone } = useSceneTone();
  const portrait = getWhoPortrait(locale);
  const borderClass = tone === 'night' ? 'border-phosphor/10' : 'border-ink/10';

  return (
    <Band id="about" ariaLabel={copy.nav.about} tone="paper" surface={surface}>
      <SectionHeader eyebrow={copy.nav.about} title={copy.about.title} />
      <div
        className={cn(
          'mt-12',
          portrait && 'grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]',
        )}
      >
        {portrait ? <ImageBlock {...portrait} className="lg:sticky lg:top-24" /> : null}
        <ul className={cn('grid list-none content-start gap-8 p-0', !portrait && 'lg:grid-cols-3')}>
          {getWhoStatements(locale).map((statement) => (
            <li key={statement.id} className={cn('flex flex-col gap-2 border-t pt-4', borderClass)}>
              <h3 className="font-display text-[length:var(--text-h3)] font-medium leading-[var(--leading-snug)] tracking-[var(--tracking-tight-sm)] text-balance">
                {statement.title}
              </h3>
              <p className={cn('max-w-prose leading-relaxed', SCENE_SOFT_TEXT[tone])}>
                {statement.line}
              </p>
            </li>
          ))}
        </ul>
      </div>
      <h3 className="mt-16 font-display text-[length:var(--text-h3)] font-medium leading-[var(--leading-snug)] tracking-[var(--tracking-tight-sm)]">
        {copy.about.start}
      </h3>
      <dl className="mt-4">
        {getStartEntries(locale).map(({ id, reader, links }) => (
          <div
            key={id}
            className={cn(
              'grid items-center gap-x-10 border-t py-2 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]',
              borderClass,
            )}
          >
            <dt className={SCENE_SOFT_TEXT[tone]}>{reader}</dt>
            <dd className="flex flex-wrap gap-x-8">
              {links.map(({ label, href }) =>
                href.startsWith('https:') ? (
                  <a key={href} href={href} target="_blank" rel="noreferrer" className={START_LINK}>
                    {label}
                  </a>
                ) : (
                  <Link
                    key={href}
                    to={href.startsWith('#') ? href : localizedPath(locale, href)}
                    className={START_LINK}
                  >
                    {label}
                  </Link>
                ),
              )}
            </dd>
          </div>
        ))}
      </dl>
    </Band>
  );
}
