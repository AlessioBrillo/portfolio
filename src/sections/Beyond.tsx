import type { ReactElement } from 'react';
import { Band, type Surface } from '@/components/ui/Band';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ImageBlock } from '@/components/ui/ImageBlock';
import { SCENE_SOFT_TEXT, useSceneTone } from '@/components/ascent/tone-context';
import { getSportEntries } from '@/content/sky';
import { useCopy } from '@/hooks/useCopy';
import { useLocale } from '@/lib/locale';
import { cn } from '@/lib/utils';

interface BeyondProps {
  surface?: Surface;
}

/** 03 — Life away from the screen: flying (a goal), tennis, mountain bike. */
export function Beyond({ surface = 'scene' }: BeyondProps): ReactElement {
  const { softTone } = useSceneTone();
  const copy = useCopy();
  const entries = getSportEntries(useLocale());
  const borderClass = softTone === 'night' ? 'border-phosphor/10' : 'border-ink/10';
  return (
    <Band id="beyond" ariaLabel={copy.nav.beyond} tone="paper" surface={surface}>
      <SectionHeader
        eyebrow={`03 · ${copy.nav.beyond}`}
        title={copy.beyond.title}
        intro={copy.beyond.intro}
      />
      <ul className="mt-12 grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {entries.map((entry) => (
          <li key={entry.id}>
            <article className={cn('flex h-full flex-col gap-2 border-t pt-4', borderClass)}>
              {entry.image.src ? <ImageBlock {...entry.image} /> : null}
              <h3 className="font-display text-[length:var(--text-h3)] font-medium leading-[var(--leading-snug)] tracking-[var(--tracking-tight-sm)] text-balance">
                {entry.title}
              </h3>
              <p
                className={`font-sans text-[length:var(--text-body-sm)] leading-[var(--leading-relaxed)] ${SCENE_SOFT_TEXT[softTone]}`}
              >
                {entry.line}
              </p>
            </article>
          </li>
        ))}
      </ul>
    </Band>
  );
}
