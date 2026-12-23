import type { Locale } from '@/lib/locale';
import type { ImageAsset, LocalizedImage } from '@/types/domain';

/** The image with its alt text and caption in one language. */
export function localizeImage(image: LocalizedImage, locale: Locale): ImageAsset {
  return { ...image, alt: image.alt[locale], caption: image.caption?.[locale] };
}
