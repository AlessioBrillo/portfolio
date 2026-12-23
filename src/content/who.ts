import type { Locale } from '@/lib/locale';
import type { ImageAsset, LocalizedImage, WhoStatement } from '@/types/domain';
import { localizeImage } from './localize-image.ts';

/** The about section: what I study, why I build, how I work. */
const WHO_STATEMENTS: Readonly<Record<Locale, readonly WhoStatement[]>> = {
  it: [
    {
      id: 'study',
      title: 'Cosa studio',
      line: 'Frequento un istituto tecnico, in Italia. Per conto mio studio AI e fisica.',
    },
    {
      id: 'why',
      title: 'Perché costruisco',
      line: 'È il modo in cui capisco le cose. I progetti qui sotto nascono da una domanda, o da un problema che ho visto da vicino.',
    },
    {
      id: 'work',
      title: 'Come lavoro',
      line: 'Decido io cosa costruire, cosa è vero e cosa pubblicare. Gran parte del codice la scrive Claude Code, un’AI, sotto la mia direzione. Ogni progetto è pubblico e dice cosa funziona e cosa manca.',
    },
  ],
  en: [
    {
      id: 'study',
      title: 'What I study',
      line: 'I attend a technical high school in Italy. On my own I study AI and physics.',
    },
    {
      id: 'why',
      title: 'Why I build',
      line: 'It is how I come to understand things. The projects below started from a question, or from a problem I saw up close.',
    },
    {
      id: 'work',
      title: 'How I work',
      line: 'I decide what to build, what is true and what to publish. Claude Code, an AI, writes much of the code under my direction. Every project is public and says what works and what is missing.',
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
