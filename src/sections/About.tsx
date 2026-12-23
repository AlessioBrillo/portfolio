import type { ReactElement } from 'react';
import { Band, type Surface } from '@/components/ui/Band';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ImageBlock } from '@/components/ui/ImageBlock';
import { SCENE_SOFT_TEXT, useSceneTone } from '@/components/ascent/tone-context';
import { getWhoPortrait, getWhoStatements } from '@/content/who';
import { useCopy } from '@/hooks/useCopy';
import { useLocale } from '@/lib/locale';
import { cn } from '@/lib/utils';

interface AboutProps {
  surface?: Surface;
}

/** 01 — What I study, how I work, where I am heading. Full width until a portrait exists. */
export function About({ surface = 'scene' }: AboutProps): ReactElement {
  const copy = useCopy();
  const locale = useLocale();
  const { softTone } = useSceneTone();
  const portrait = getWhoPortrait();
  const borderClass = softTone === 'night' ? 'border-phosphor/10' : 'border-ink/10';

  return (
    <Band id="about" ariaLabel={copy.nav.about} tone="paper" surface={surface}>
      <SectionHeader eyebrow={`01 · ${copy.nav.about}`} title={copy.about.title} />
      <div
        className={cn(
          'mt-12',
          portrait.src && 'grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]',
        )}
      >
        {portrait.src ? <ImageBlock {...portrait} className="lg:sticky lg:top-24" /> : null}
        <ul
          className={cn(
            'grid list-none content-start gap-8 p-0',
            !portrait.src && 'lg:grid-cols-3',
          )}
        >
          {getWhoStatements(locale).map((statement) => (
            <li key={statement.id} className={cn('flex flex-col gap-2 border-t pt-4', borderClass)}>
              <h3 className="font-display text-[length:var(--text-h3)] font-medium leading-[var(--leading-snug)] tracking-[var(--tracking-tight-sm)] text-balance">
                {statement.title}
              </h3>
              <p className={cn('max-w-prose leading-relaxed', SCENE_SOFT_TEXT[softTone])}>
                {statement.line}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </Band>
  );
}
