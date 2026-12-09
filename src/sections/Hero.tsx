import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';
import { Band, type Surface } from '@/components/ui/Band';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { GhostLink } from '@/components/ui/GhostLink';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { REVEAL_OFFSET_PX } from '@/lib/animation';
import { SITE, resumeLink } from '@/lib/site';
import { getHeroProof } from '@/content/hero';

interface HeroProps {
  surface?: Surface;
}

/**
 * 00 — The thesis, then proof in one screen. Name at display scale, a one-line
 * manifesto, three real destinations, a primary reading CTA and a resume link.
 * The scroll cue names the journey ("0 ft") instead of decorating it.
 *
 * Contrast: the eyebrow defaults to `ink-soft` (8.3:1) and the manifesto to ink
 * (~13:1) on paper; `ButtonLink` puts ink on hazard red (4.83:1). Entrance
 * animation uses CSS keyframes with staggered delays, disabled under
 * prefers-reduced-motion. No animation library (ADR-0009).
 */
export function Hero({ surface = 'scene' }: HeroProps): ReactElement {
  const prefersReducedMotion = useReducedMotion();
  const proof = getHeroProof();
  const resume = resumeLink();
  const rise = (): string => (prefersReducedMotion ? 'animate-none opacity-100' : 'hero-rise');

  return (
    <Band
      id="hero"
      ariaLabel="Introduction"
      tone="paper"
      surface={surface}
      style={{ '--reveal-offset-px': `${REVEAL_OFFSET_PX}px` } as React.CSSProperties}
    >
      <div className="flex min-h-[80vh] flex-col justify-center gap-8">
        <p className={`flex items-center gap-3 ${rise()}`}>
          <span aria-hidden className="h-px w-8 bg-accent" />
          <Eyebrow as="data">[ 45.63° N · 8.72° E — VDS ]</Eyebrow>
        </p>

        <h1
          className={`font-display text-[length:var(--text-macro)] font-medium leading-[var(--leading-tight)] tracking-[var(--tracking-tight)] text-balance ${rise()}`}
        >
          {SITE.name.toUpperCase()}
        </h1>

        <p
          className={`max-w-[60ch] font-sans text-[length:var(--text-body)] leading-[var(--leading-relaxed)] text-ink ${rise()}`}
        >
          Student of AI and physics. I build things, fly small aircraft, and chase the next hard
          problem.
        </p>

        <ul className={`flex list-none flex-wrap gap-x-8 gap-y-3 p-0 ${rise()}`}>
          {proof.map((item) => (
            <li key={item.href}>
              <Link
                to={item.href}
                className="font-mono text-[length:var(--text-micro)] uppercase tracking-[var(--tracking-wide)] text-ink-soft no-underline transition-colors hover:text-accent"
              >
                {item.label} <span aria-hidden>&rarr;</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className={`flex flex-wrap items-center gap-6 ${rise()}`}>
          <ButtonLink href="#ai-physics">Read the work</ButtonLink>
          <GhostLink href={resume.href} {...(resume.isFile ? { target: '_blank' } : {})}>
            {resume.label}
          </GhostLink>
        </div>

        <a
          href="#mosaic"
          className={`font-mono text-[length:var(--text-micro)] uppercase tracking-[var(--tracking-widest)] text-ink-soft no-underline transition-colors hover:text-accent ${rise()}`}
        >
          <span aria-hidden>&darr;</span> Begin the ascent &middot; 0 ft
        </a>
      </div>
    </Band>
  );
}
