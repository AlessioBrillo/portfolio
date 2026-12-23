import { COPY } from '@/content/copy';
import { useLocale } from '@/lib/locale';

/** The interface strings of the active locale. */
export function useCopy(): (typeof COPY)['en'] {
  return COPY[useLocale()];
}
