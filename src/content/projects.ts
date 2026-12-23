import type { Locale } from '@/lib/locale';
import type { LocalizedImage, ProjectEntry } from '@/types/domain';
import { localizeImage } from './localize-image.ts';
import { PROJECT_IMAGES } from './project-images.ts';

/**
 * Real repositories with an honest status. What each line claims must match the
 * repository's own README; update it here when the project moves on. The first one is featured.
 */
const PROJECTS: ReadonlyArray<
  Omit<ProjectEntry, 'line' | 'image'> & {
    readonly line: Readonly<Record<Locale, string>>;
    readonly image?: LocalizedImage;
  }
> = [
  {
    id: 'from-gradient-to-transformer',
    title: 'From gradient to transformer',
    year: '2026',
    status: 'in-progress',
    href: '/ai/from-gradient-to-transformer',
    image: PROJECT_IMAGES['transformer-grokking'],
    line: {
      it: 'Addestro piccoli transformer e cerco di capire cosa imparano, risultati negativi compresi. Ogni numero pubblicato rimanda a un esperimento salvato nella repo.',
      en: 'I train small transformers and try to work out what they learn, negative results included. Every published number traces to a run committed in the repo.',
    },
  },
  {
    id: 'dominus',
    title: 'Dominus',
    year: '2026',
    status: 'self-hosted',
    href: '/work/dominus',
    line: {
      it: 'Aiuta chi possiede domini internet a decidere quali rinnovare e quali lasciare. Mostra le prove di ogni scelta, e quando mancano lo dice. Si installa sul proprio server.',
      en: 'Helps people who own internet domains decide which to renew and which to drop. It shows the evidence behind each choice, and says so when there is none. You install it on your own server.',
    },
  },
  {
    id: 'averyn',
    title: 'Averyn',
    year: '2026',
    status: 'pre-alpha',
    href: '/work/averyn',
    line: {
      it: 'Un’app open source per registrare corse e uscite in bici, con un server che puoi gestire tu. Coperta da test automatici, non ancora verificata su telefoni reali.',
      en: 'An open-source app to record runs and rides, on a server you can run yourself. Covered by automated tests, not yet verified on real phones.',
    },
  },
  {
    id: 'synapse-24',
    title: 'SYNAPSE-24',
    year: '2026',
    status: 'pre-hardware',
    href: '/work/synapse-24',
    line: {
      it: 'Firmware e analisi dei segnali per un bracciale di ricerca (ECG, PPG, IMU). Provato su dataset pubblici e su un bracciale simulato, mai su una scheda reale. Non è un dispositivo medico.',
      en: 'Firmware and signal analysis for a research wristband (ECG, PPG, IMU). Tested on public datasets and a simulated band, never on a real board. Not a medical device.',
    },
  },
  {
    id: 'the-ascent',
    title: 'The Ascent',
    year: '2026',
    status: 'in-progress',
    href: '/work/the-ascent',
    line: {
      it: 'Questo sito. Come passa dal giorno alla notte restando leggibile, e cosa ho sbagliato lungo la strada.',
      en: 'This site. How it travels from day to night and stays readable, and what I got wrong along the way.',
    },
  },
];

export function getProjectEntries(locale: Locale = 'en'): readonly ProjectEntry[] {
  return PROJECTS.map(({ image, line, ...entry }) =>
    Object.freeze({
      ...entry,
      line: line[locale],
      ...(image && { image: localizeImage(image, locale) }),
    }),
  );
}
