import type { Locale } from '@/lib/locale';
import type { ImageAsset, SportEntry } from '@/types/domain';

/**
 * The beyond section. Photo slots stay empty until real, author-owned photos go
 * through `npm run images` (docs/content/photos.md); flying has no photo planned.
 */
const IMAGES: Readonly<Record<'vds' | 'tennis' | 'mtb', ImageAsset>> = {
  vds: { alt: 'Photo pending: flying' },
  tennis: { alt: 'Photo pending: tennis' },
  mtb: { alt: 'Photo pending: mountain bike' },
};

const SPORT_ENTRIES: Readonly<Record<Locale, readonly SportEntry[]>> = {
  it: [
    {
      id: 'vds',
      title: 'Volo',
      line: 'Una passione. La licenza ultraleggeri è un obiettivo, non ce l’ho ancora.',
      image: IMAGES.vds,
    },
    { id: 'tennis', title: 'Tennis', line: 'Disciplina in campo.', image: IMAGES.tennis },
    { id: 'mtb', title: 'Mountain bike', line: 'Linee giù per la montagna.', image: IMAGES.mtb },
  ],
  en: [
    {
      id: 'vds',
      title: 'Flying',
      line: 'A passion. The ultralight licence is a goal, not something I have yet.',
      image: IMAGES.vds,
    },
    { id: 'tennis', title: 'Tennis', line: 'Discipline on the court.', image: IMAGES.tennis },
    { id: 'mtb', title: 'Mountain bike', line: 'Lines down the mountain.', image: IMAGES.mtb },
  ],
};

export function getSportEntries(locale: Locale = 'en'): readonly SportEntry[] {
  return SPORT_ENTRIES[locale].map((entry) => Object.freeze({ ...entry }));
}
