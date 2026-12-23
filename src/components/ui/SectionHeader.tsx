import type { ReactElement } from 'react';
import type { EyebrowTone } from '@/components/ui/Eyebrow';
import { SCENE_SOFT_TEXT, useSceneTone } from '@/components/ascent/tone-context';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  intro?: string;
  /**
   * Optional tone. Omitted (the default) lets the eyebrow and rule derive
   * from the live scene tone (ADR-0012) so they flip with the backdrop;
   * only fixed-surface sections (Contact's solid night) pass it.
   */
  tone?: EyebrowTone;
}

/**
 * Section name, title, rule and an optional introduction.
 */
export function SectionHeader({ eyebrow, title, intro, tone }: SectionHeaderProps): ReactElement {
  const sceneTone = useSceneTone();
  const effectiveTone: EyebrowTone = tone ?? (sceneTone.tone === 'night' ? 'night' : 'paper');

  return (
    <header className="flex flex-col gap-4">
      <span className={`text-sm font-medium ${SCENE_SOFT_TEXT[effectiveTone]}`}>{eyebrow}</span>
      <h2
        data-tone-trigger
        className="font-display text-[length:var(--text-sector)] font-medium leading-[var(--leading-snug)] tracking-[var(--tracking-tight-sm)] text-balance"
      >
        {title}
      </h2>
      <hr className="hr-structural" aria-hidden="true" />
      {intro ? (
        <p className="max-w-prose text-[length:var(--text-lead)] leading-[var(--leading-normal)]">
          {intro}
        </p>
      ) : null}
    </header>
  );
}
