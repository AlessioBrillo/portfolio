import type { ReactElement } from 'react';
import { Band, type Surface } from '@/components/ui/Band';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ImageBlock } from '@/components/ui/ImageBlock';
import { SCENE_SOFT_TEXT, useSceneTone } from '@/components/ascent/tone-context';
import { getWhoPortrait, getWhoStatements } from '@/content/who';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { SITE } from '@/lib/site';
import { cn } from '@/lib/utils';

interface WhoProps {
  surface?: Surface;
}

/** 01 — Character. Three adjectives made concrete, not listed. */
export function Who({ surface = 'scene' }: WhoProps): ReactElement {
  const { softTone } = useSceneTone();
  const portrait = getWhoPortrait();
  const borderClass = softTone === 'night' ? 'border-phosphor/10' : 'border-ink/10';
  return (
    <Band id="who" ariaLabel="Who I am" tone="paper" surface={surface}>
      <SectionHeader
        eyebrow="SECTOR 01 · CHARACTER · ENTERPRISING · ADVENTUROUS · CURIOUS"
        title="Character: Enterprising · Adventurous · Curious"
        intro="Three statements that show, rather than claim."
      />
      <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        {portrait.src ? (
          <ImageBlock {...portrait} className="lg:sticky lg:top-24" />
        ) : (
          /* No photo is committed: a labelled identity plate, never an empty
             grey frame claiming a photograph that does not exist. */
          <div
            className={cn(
              'flex min-h-[260px] flex-col justify-between border p-6 lg:sticky lg:top-24',
              borderClass,
            )}
          >
            <Eyebrow as="data">[ IDENTITY · 01 ]</Eyebrow>
            <div className="flex flex-col gap-2">
              <span className="font-display text-[length:var(--text-h3)] leading-snug">
                {SITE.name}
              </span>
              <span
                className={cn(
                  'font-mono text-xs uppercase leading-relaxed tracking-widest',
                  SCENE_SOFT_TEXT[softTone],
                )}
              >
                {SITE.tagline}
              </span>
            </div>
          </div>
        )}
        <ul className="flex list-none flex-col gap-8 p-0">
          {getWhoStatements().map((statement) => (
            <li key={statement.id} className="flex flex-col gap-2 border-t border-ink/10 pt-4">
              <h3 className="font-display text-[length:var(--text-h3)] font-medium leading-[var(--leading-snug)] tracking-[var(--tracking-tight-sm)] text-balance">
                {statement.title}
              </h3>
              <p className={`max-w-prose leading-relaxed ${SCENE_SOFT_TEXT[softTone]}`}>
                {statement.line}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </Band>
  );
}
