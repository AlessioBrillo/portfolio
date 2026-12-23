import type { CSSProperties, ReactElement } from 'react';
import { useState } from 'react';
import { SCENE_SOFT_TEXT, useSceneTone } from '@/components/ascent/tone-context';
import { cn } from '@/lib/utils';
import type { ImageAsset } from '@/types/domain';

interface ImageBlockProps extends ImageAsset {
  className?: string;
}

/**
 * Hairline-framed image with an optional mono caption. Photos are protagonists —
 * no heavy filters.
 *
 * The asset contract (`ImageAsset`) carries the intrinsic `width`/`height`: the
 * browser reserves the photo's true proportions before bytes arrive, keeping
 * layout shift ~0 (ADR-0009's floor).
 *
 * When `sources` (typed AVIF/WebP variants) are given, the image renders inside
 * a `<picture>` so the browser picks the best supported format; otherwise the
 * flat `srcSet`/`sizes` pass through to the `<img>`. `loading="lazy"` applies
 * in both paths — every photo sits below the fold.
 */
export function ImageBlock({
  alt,
  src,
  sources,
  srcSet,
  sizes,
  width,
  height,
  caption,
  className,
}: ImageBlockProps): ReactElement {
  const { tone } = useSceneTone();
  const [isLoaded, setIsLoaded] = useState(false);
  const frameStyle: CSSProperties | undefined =
    width && height ? { aspectRatio: `${width} / ${height}` } : undefined;
  const image = (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      onLoad={() => setIsLoaded(true)}
      className={cn(
        'block h-full w-full object-cover transition-opacity duration-500 ease-out',
        isLoaded ? 'opacity-100' : 'opacity-0',
      )}
    />
  );
  const shimmer = (
    <div
      className="absolute inset-0 animate-pulse bg-gradient-to-r from-black/5 via-black/10 to-black/5"
      style={{ backgroundSize: '200% 100%', animationDuration: '1.5s' }}
      aria-hidden="true"
    />
  );
  return (
    <figure className={cn('flex flex-col gap-3', className)}>
      <div className="relative overflow-hidden border border-black/10" style={frameStyle}>
        {!isLoaded && shimmer}
        {sources && sources.length > 0 ? (
          <picture>
            {sources.map((source) => (
              <source key={source.type} type={source.type} srcSet={source.srcSet} sizes={sizes} />
            ))}
            {image}
          </picture>
        ) : (
          image
        )}
      </div>
      {caption ? (
        <figcaption className={`font-mono text-xs ${SCENE_SOFT_TEXT[tone]}`}>{caption}</figcaption>
      ) : null}
    </figure>
  );
}
