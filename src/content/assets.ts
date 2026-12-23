import type { ImageAsset } from '@/types/domain';
import { localizeImage } from './localize-image.ts';
import { PROJECT_IMAGES } from './project-images.ts';
import { getSportEntries } from './sky.ts';
import { getWhoPortrait } from './who.ts';

/**
 * Every image the site renders, for the asset contract (`src/lib/photo-assets.ts`,
 * `npm run photos:check`). An image that is not listed here fails the check as an orphan.
 *
 * Explicit `.ts` imports keep this module loadable by Node's native type stripping (the
 * check scripts import it), by Vite and by Vitest alike.
 */
export function getAllImageAssets(): readonly ImageAsset[] {
  return [
    getWhoPortrait(),
    ...getSportEntries().map((entry) => entry.image),
    ...Object.values(PROJECT_IMAGES).map((image) => localizeImage(image, 'en')),
  ].filter((image) => image !== undefined);
}
