import type { Locale } from '@/lib/locale';
import type { LocalizedImage, SportEntry } from '@/types/domain';
import { localizeImage } from './localize-image.ts';

/** Photos by entry id. To add one: `npm run images`, then paste the block here (docs/content/photos.md). */
const IMAGES: Readonly<Partial<Record<string, LocalizedImage>>> = {};

const SPORT_ENTRIES: Readonly<Record<Locale, readonly Omit<SportEntry, 'image'>[]>> = {
  it: [
    {
      id: 'vds',
      title: 'Volo',
      line: 'Una passione. La licenza ultraleggeri è un obiettivo, non ce l’ho ancora.',
    },
    { id: 'tennis', title: 'Tennis', line: 'Disciplina in campo.' },
    { id: 'mtb', title: 'Mountain bike', line: 'Linee giù per la montagna.' },
  ],
  en: [
    {
      id: 'vds',
      title: 'Flying',
      line: 'A passion. The ultralight licence is a goal, not something I have yet.',
    },
    { id: 'tennis', title: 'Tennis', line: 'Discipline on the court.' },
    { id: 'mtb', title: 'Mountain bike', line: 'Lines down the mountain.' },
  ],
};

export function getSportEntries(locale: Locale = 'en'): readonly SportEntry[] {
  return SPORT_ENTRIES[locale].map((entry) => {
    const image = IMAGES[entry.id];
    return Object.freeze(image ? { ...entry, image: localizeImage(image, locale) } : { ...entry });
  });
}
