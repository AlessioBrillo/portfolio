import type { CSSProperties, ReactElement } from 'react';
import { Link } from 'react-router-dom';
import { Band, type Surface } from '@/components/ui/Band';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { GhostLink } from '@/components/ui/GhostLink';
import { useCopy } from '@/hooks/useCopy';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { REVEAL_OFFSET_PX } from '@/lib/animation';
import { SITE } from '@/lib/site';

interface HeroProps {
  surface?: Surface;
}

/**
 * 00 — Name, one true line, and the way to the projects. The entrance uses CSS
 * keyframes and is disabled under prefers-reduced-motion (ADR-0009).
 */
export function Hero({ surface = 'scene' }: HeroProps): ReactElement {
  const copy = useCopy();
  const rise = useReducedMotion() ? 'animate-none opacity-100' : 'hero-rise';

  return (
    <Band
      id="hero"
      ariaLabel={copy.nav.hero}
      tone="paper"
      surface={surface}
      style={{ '--reveal-offset-px': `${REVEAL_OFFSET_PX}px` } as CSSProperties}
    >
      <div className="flex min-h-[80vh] flex-col justify-center gap-8">
        <p className={`flex items-center gap-3 ${rise}`}>
          <span aria-hidden className="h-px w-8 bg-accent" />
          <Eyebrow>[ The Ascent ]</Eyebrow>
        </p>

        <h1
          className={`font-display text-[length:var(--text-macro)] font-medium leading-[var(--leading-tight)] tracking-[var(--tracking-tight)] text-balance ${rise}`}
        >
          {SITE.name.toUpperCase()}
        </h1>

        <p
          className={`max-w-[60ch] font-sans text-[length:var(--text-body)] leading-[var(--leading-relaxed)] text-ink ${rise}`}
        >
          {copy.hero.manifesto}
        </p>

        <div className={`flex flex-wrap items-center gap-6 ${rise}`}>
          <ButtonLink to="#projects">{copy.hero.cta}</ButtonLink>
          <GhostLink href={SITE.githubProfileUrl} target="_blank" rel="noreferrer">
            GitHub
          </GhostLink>
        </div>

        <Link
          to="#about"
          className={`font-mono text-[length:var(--text-micro)] uppercase tracking-[var(--tracking-widest)] text-ink-soft no-underline transition-colors hover:text-accent ${rise}`}
        >
          <span aria-hidden>&darr;</span> {copy.hero.scroll}
        </Link>
      </div>
    </Band>
  );
}
