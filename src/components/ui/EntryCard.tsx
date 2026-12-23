import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';
import { useSceneTone } from '@/components/ascent/tone-context';
import { ImageBlock } from '@/components/ui/ImageBlock';
import { cn } from '@/lib/utils';
import type { ImageAsset } from '@/types/domain';

export type CardTone = 'paper' | 'night';

interface EntryCardProps {
  title: string;
  line: string;
  /** Optional mono metadata line (year, role, stack). */
  meta?: string;
  /** Makes the card wide, with the picture beside the text. */
  image?: ImageAsset;
  /** Optional deep link to a case-study route. */
  href?: string;
  /** Defaults to the live scene tone; set it only on a fixed surface such as Contact. */
  tone?: CardTone;
}

/**
 * Square card with a hairline border. Status and year are mono data, the rest is prose.
 */
const CARD_SURFACE: Record<CardTone, string> = {
  paper: 'border-hairline-light',
  night: 'border-hairline-dark',
};

const META_COLOR: Record<CardTone, string> = {
  paper: 'text-ink-soft',
  night: 'text-phosphor-dim',
};

const CARD_BASE = cn(
  'relative flex h-full flex-col justify-between gap-4 p-6',
  'border',
  'transition-[transform,border-color] duration-[var(--duration-normal)] ease-[var(--ease-sharp)]',
  'hover:-translate-y-1 hover:border-current active:translate-y-0',
);

/** A project or study card in the cruise bands; links when a route exists. */
export function EntryCard({ title, line, meta, image, href, tone }: EntryCardProps): ReactElement {
  const sceneTone = useSceneTone();
  const effectiveTone: CardTone = tone ?? (sceneTone.tone === 'night' ? 'night' : 'paper');
  const classes = cn(CARD_BASE, CARD_SURFACE[effectiveTone], image && 'gap-6 lg:p-8');

  const content = (
    <>
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="font-display text-[length:var(--text-h3)] font-medium leading-[var(--leading-snug)] tracking-[var(--tracking-tight-sm)] text-balance text-current">
            {title}
          </h3>
          {meta ? (
            <span
              className={cn(
                'font-mono text-[length:var(--text-micro)] break-words',
                META_COLOR[effectiveTone],
              )}
            >
              {meta}
            </span>
          ) : null}
        </div>
        <p
          className={cn(
            'text-[length:var(--text-body)] leading-[var(--leading-relaxed)]',
            META_COLOR[effectiveTone],
          )}
        >
          {line}
        </p>
      </div>
      {image ? (
        <ImageBlock {...image} caption={undefined} sizes="(min-width: 1200px) 1136px, 100vw" />
      ) : null}
    </>
  );

  const external = href !== undefined && /^https?:\/\//.test(href);
  if (href && external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(classes, 'no-underline text-current')}
      >
        {content}
      </a>
    );
  }

  return href ? (
    <Link to={href} className={cn(classes, 'no-underline text-current')}>
      {content}
    </Link>
  ) : (
    <article className={classes}>{content}</article>
  );
}
