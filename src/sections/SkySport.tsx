import type { ReactElement } from 'react';
import { Band, type Surface } from '@/components/ui/Band';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ImageBlock } from '@/components/ui/ImageBlock';
import { SCENE_SOFT_TEXT, useSceneTone } from '@/components/ascent/tone-context';
import { getSportEntries } from '@/content/sky';
import { countLabel } from '@/lib/count-label';
import { cn } from '@/lib/utils';

interface SkySportProps {
  surface?: Surface;
}

/** 05 — The adventurous side: flying (a goal), tennis, MTB. Very visual. */
export function SkySport({ surface = 'scene' }: SkySportProps): ReactElement {
  const { softTone } = useSceneTone();
  const entries = getSportEntries();
  const borderClass = softTone === 'night' ? 'border-phosphor/10' : 'border-ink/10';
  return (
    <Band id="sky-sport" ariaLabel="Sky and sport" tone="night" surface={surface}>
      <SectionHeader
        eyebrow={`SECTOR 05 · DESCENT VECTOR · ${countLabel(entries.length, 'DISCIPLINE')}`}
        title="Descent Vector: Aviation · Tennis · Mountain"
        intro="The sky is where the ascent metaphor comes from; tennis and mountain biking keep the week honest."
      />
      <ul className="mt-12 grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {entries.map((entry, index) => (
          <li key={entry.id}>
            <article className="flex h-full flex-col gap-4">
              {entry.image.src ? (
                <ImageBlock {...entry.image} />
              ) : (
                /* A real discipline label instead of a "photo pending" frame. */
                <div
                  className={cn(
                    'flex min-h-[180px] items-center justify-center border p-6',
                    borderClass,
                  )}
                >
                  <span
                    className={cn(
                      'font-mono text-xs uppercase tracking-widest',
                      SCENE_SOFT_TEXT[softTone],
                    )}
                  >
                    {String(index + 1).padStart(2, '0')} / {entry.title.toUpperCase()}
                  </span>
                </div>
              )}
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
