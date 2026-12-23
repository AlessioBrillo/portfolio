import type { Locale } from '@/lib/locale';
import type { ImageAsset, LocalizedImage, WhoStatement } from '@/types/domain';
import { localizeImage } from './localize-image.ts';

/** The about section: what I study, how I work, where I am heading. */
const WHO_STATEMENTS: Readonly<Record<Locale, readonly WhoStatement[]>> = {
  it: [
    {
      id: 'study',
      title: 'Cosa studio',
      line: 'Frequento le superiori. Per conto mio studio AI e fisica, soprattutto costruendo qualcosa.',
    },
    {
      id: 'work',
      title: 'Come lavoro',
      line: 'In pubblico. Ogni progetto dichiara cosa funziona, cosa è provato solo in simulazione e cosa manca.',
    },
    {
      id: 'next',
      title: 'Dove voglio andare',
      line: 'Il volo è una passione e la licenza ultraleggeri un obiettivo futuro. Questo sito prende la sua forma da lì.',
    },
  ],
  en: [
    {
      id: 'study',
      title: 'What I study',
      line: 'I am in high school. On my own I study AI and physics, mostly by building something.',
    },
    {
      id: 'work',
      title: 'How I work',
      line: 'In the open. Each project states what works, what is only tested in simulation and what is missing.',
    },
    {
      id: 'next',
      title: 'Where I am heading',
      line: 'Flying is a passion and an ultralight licence a future goal. This site takes its shape from it.',
    },
  ],
};

/** The portrait. To add it: `npm run images`, then paste the block here (docs/content/photos.md). */
const PORTRAIT: LocalizedImage | undefined = undefined;

export function getWhoStatements(locale: Locale = 'en'): readonly WhoStatement[] {
  return WHO_STATEMENTS[locale].map((statement) => Object.freeze({ ...statement }));
}

export function getWhoPortrait(locale: Locale = 'en'): ImageAsset | undefined {
  return PORTRAIT && localizeImage(PORTRAIT, locale);
}
