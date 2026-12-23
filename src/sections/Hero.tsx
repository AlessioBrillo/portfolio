import type { CSSProperties, ReactElement } from 'react';
import { Link } from 'react-router-dom';
import { Band, type Surface } from '@/components/ui/Band';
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
      <div className="flex min-h-[60vh] flex-col justify-center gap-8">
        <h1
          className={`font-display text-[length:var(--text-macro)] font-medium leading-[var(--leading-tight)] tracking-[var(--tracking-tight)] text-balance ${rise}`}
        >
          {SITE.name.toUpperCase()}
        </h1>

        <p
          className={`max-w-[40ch] text-[length:var(--text-lead)] leading-[var(--leading-normal)] ${rise}`}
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
          className={`text-sm font-medium text-ink-soft no-underline underline-offset-4 decoration-accent decoration-2 hover:underline ${rise}`}
        >
          <span aria-hidden>&darr;</span> {copy.hero.scroll}
        </Link>
      </div>
    </Band>
  );
}
