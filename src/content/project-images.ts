import type { LocalizedImage } from '@/types/domain';

/**
 * Pictures of the projects. The files and sizes are printed by `npm run images`;
 * alt text and captions are written by hand. Sources: docs/content/photos.md.
 */
export const PROJECT_IMAGES = {
  'averyn-detail': {
    alt: {
      it: 'Il dettaglio di una corsa in Averyn, con il tracciato e i tempi',
      en: 'The detail of a run in Averyn, with its track and times',
    },
    caption: {
      it: 'Una corsa inventata, senza la mappa di sfondo. Dati di prova.',
      en: 'An invented run, without the background map. Test data.',
    },
    src: '/photos/averyn-detail-1580-a6b8bb84.jpg',
    width: 1580,
    height: 1183,
    sizes: '(min-width: 800px) 712px, 100vw',
    sources: [
      {
        type: 'image/avif',
        srcSet:
          '/photos/averyn-detail-480-a6b8bb84.avif 480w, /photos/averyn-detail-960-a6b8bb84.avif 960w, /photos/averyn-detail-1270-a6b8bb84.avif 1270w, /photos/averyn-detail-1580-a6b8bb84.avif 1580w',
      },
      {
        type: 'image/webp',
        srcSet:
          '/photos/averyn-detail-480-a6b8bb84.webp 480w, /photos/averyn-detail-960-a6b8bb84.webp 960w, /photos/averyn-detail-1270-a6b8bb84.webp 1270w, /photos/averyn-detail-1580-a6b8bb84.webp 1580w',
      },
    ],
  },
  'averyn-list': {
    alt: {
      it: 'L’elenco delle attività in Averyn: corse, bici, camminate',
      en: 'The activity list in Averyn: runs, rides, walks',
    },
    caption: {
      it: 'L’elenco delle attività nell’app web. Dati di prova.',
      en: 'The activity list in the web app. Test data.',
    },
    src: '/photos/averyn-list-1580-358ee917.jpg',
    width: 1580,
    height: 822,
    sizes: '(min-width: 800px) 712px, 100vw',
    sources: [
      {
        type: 'image/avif',
        srcSet:
          '/photos/averyn-list-480-358ee917.avif 480w, /photos/averyn-list-960-358ee917.avif 960w, /photos/averyn-list-1270-358ee917.avif 1270w, /photos/averyn-list-1580-358ee917.avif 1580w',
      },
      {
        type: 'image/webp',
        srcSet:
          '/photos/averyn-list-480-358ee917.webp 480w, /photos/averyn-list-960-358ee917.webp 960w, /photos/averyn-list-1270-358ee917.webp 1270w, /photos/averyn-list-1580-358ee917.webp 1580w',
      },
    ],
  },
  'dominus-dashboard': {
    alt: {
      it: 'La pagina iniziale di Dominus con due domini, uno da tenere e uno da lasciare',
      en: 'The Dominus home page with two domains, one to keep and one to drop',
    },
    caption: { it: 'La pagina iniziale. Dati di prova.', en: 'The home page. Test data.' },
    src: '/photos/dominus-dashboard-1270-2c880833.jpg',
    width: 1270,
    height: 794,
    sizes: '(min-width: 800px) 712px, 100vw',
    sources: [
      {
        type: 'image/avif',
        srcSet:
          '/photos/dominus-dashboard-480-2c880833.avif 480w, /photos/dominus-dashboard-960-2c880833.avif 960w, /photos/dominus-dashboard-1270-2c880833.avif 1270w',
      },
      {
        type: 'image/webp',
        srcSet:
          '/photos/dominus-dashboard-480-2c880833.webp 480w, /photos/dominus-dashboard-960-2c880833.webp 960w, /photos/dominus-dashboard-1270-2c880833.webp 1270w',
      },
    ],
  },
  'dominus-mobile': {
    alt: {
      it: 'Due schermate di Dominus sul telefono: la pagina iniziale e i domini',
      en: 'Two Dominus screens on a phone: the home page and the domains',
    },
    caption: {
      it: 'Le stesse pagine sul telefono. Dati di prova.',
      en: 'The same pages on a phone. Test data.',
    },
    src: '/photos/dominus-mobile-960-a1689001.jpg',
    width: 960,
    height: 925,
    sizes: '(min-width: 800px) 712px, 100vw',
    sources: [
      {
        type: 'image/avif',
        srcSet:
          '/photos/dominus-mobile-480-a1689001.avif 480w, /photos/dominus-mobile-960-a1689001.avif 960w',
      },
      {
        type: 'image/webp',
        srcSet:
          '/photos/dominus-mobile-480-a1689001.webp 480w, /photos/dominus-mobile-960-a1689001.webp 960w',
      },
    ],
  },
  'dominus-portfolio': {
    alt: {
      it: 'L’elenco dei domini in Dominus, con costo, scadenza e verdetto',
      en: 'The list of domains in Dominus, with cost, renewal date and verdict',
    },
    caption: {
      it: 'Un verdetto per ogni dominio; dove i dati non bastano, lo dice. Dati di prova.',
      en: 'One verdict per domain; where data is missing, it says so. Test data.',
    },
    src: '/photos/dominus-portfolio-1270-d38aefc8.jpg',
    width: 1270,
    height: 794,
    sizes: '(min-width: 800px) 712px, 100vw',
    sources: [
      {
        type: 'image/avif',
        srcSet:
          '/photos/dominus-portfolio-480-d38aefc8.avif 480w, /photos/dominus-portfolio-960-d38aefc8.avif 960w, /photos/dominus-portfolio-1270-d38aefc8.avif 1270w',
      },
      {
        type: 'image/webp',
        srcSet:
          '/photos/dominus-portfolio-480-d38aefc8.webp 480w, /photos/dominus-portfolio-960-d38aefc8.webp 960w, /photos/dominus-portfolio-1270-d38aefc8.webp 1270w',
      },
    ],
  },
  'synapse-24-flow': {
    alt: {
      it: 'Schema: la scheda ESP32-S3 invia ECG, PPG e movimento via Bluetooth ad Averyn e al PC',
      en: 'Diagram: the ESP32-S3 board sends ECG, PPG and motion over Bluetooth to Averyn and a PC',
    },
    caption: {
      it: 'Il percorso previsto dei dati. Finora provato solo in simulazione.',
      en: 'The planned path of the data. Tested only in simulation so far.',
    },
    src: '/photos/synapse-24-flow-1580-4459332b.jpg',
    width: 1580,
    height: 612,
    sizes: '(min-width: 800px) 712px, 100vw',
    sources: [
      {
        type: 'image/avif',
        srcSet:
          '/photos/synapse-24-flow-480-4459332b.avif 480w, /photos/synapse-24-flow-960-4459332b.avif 960w, /photos/synapse-24-flow-1270-4459332b.avif 1270w, /photos/synapse-24-flow-1580-4459332b.avif 1580w',
      },
      {
        type: 'image/webp',
        srcSet:
          '/photos/synapse-24-flow-480-4459332b.webp 480w, /photos/synapse-24-flow-960-4459332b.webp 960w, /photos/synapse-24-flow-1270-4459332b.webp 1270w, /photos/synapse-24-flow-1580-4459332b.webp 1580w',
      },
    ],
  },
  'synapse-24-signal': {
    alt: {
      it: 'Sei secondi di segnale ECG e PPG generati al computer',
      en: 'Six seconds of computer-generated ECG and PPG signal',
    },
    caption: {
      it: 'Segnale simulato, non misurato su una persona.',
      en: 'Simulated signal, not measured on a person.',
    },
    src: '/photos/synapse-24-signal-1580-06247195.jpg',
    width: 1580,
    height: 889,
    sizes: '(min-width: 800px) 712px, 100vw',
    sources: [
      {
        type: 'image/avif',
        srcSet:
          '/photos/synapse-24-signal-480-06247195.avif 480w, /photos/synapse-24-signal-960-06247195.avif 960w, /photos/synapse-24-signal-1270-06247195.avif 1270w, /photos/synapse-24-signal-1580-06247195.avif 1580w',
      },
      {
        type: 'image/webp',
        srcSet:
          '/photos/synapse-24-signal-480-06247195.webp 480w, /photos/synapse-24-signal-960-06247195.webp 960w, /photos/synapse-24-signal-1270-06247195.webp 1270w, /photos/synapse-24-signal-1580-06247195.webp 1580w',
      },
    ],
  },
  'the-ascent-day': {
    alt: {
      it: 'L’inizio di questo sito, su fondo chiaro',
      en: 'The start of this site, on a light background',
    },
    caption: { it: 'L’inizio della pagina, di giorno.', en: 'The start of the page, by day.' },
    src: '/photos/the-ascent-day-1580-729933ce.jpg',
    width: 1580,
    height: 988,
    sizes: '(min-width: 800px) 712px, 100vw',
    sources: [
      {
        type: 'image/avif',
        srcSet:
          '/photos/the-ascent-day-480-729933ce.avif 480w, /photos/the-ascent-day-960-729933ce.avif 960w, /photos/the-ascent-day-1270-729933ce.avif 1270w, /photos/the-ascent-day-1580-729933ce.avif 1580w',
      },
      {
        type: 'image/webp',
        srcSet:
          '/photos/the-ascent-day-480-729933ce.webp 480w, /photos/the-ascent-day-960-729933ce.webp 960w, /photos/the-ascent-day-1270-729933ce.webp 1270w, /photos/the-ascent-day-1580-729933ce.webp 1580w',
      },
    ],
  },
  'the-ascent-night': {
    alt: {
      it: 'I progetti di questo sito, su fondo scuro',
      en: 'The projects of this site, on a dark background',
    },
    caption: { it: 'I progetti, di notte.', en: 'The projects, at night.' },
    src: '/photos/the-ascent-night-1580-e005460e.jpg',
    width: 1580,
    height: 988,
    sizes: '(min-width: 800px) 712px, 100vw',
    sources: [
      {
        type: 'image/avif',
        srcSet:
          '/photos/the-ascent-night-480-e005460e.avif 480w, /photos/the-ascent-night-960-e005460e.avif 960w, /photos/the-ascent-night-1270-e005460e.avif 1270w, /photos/the-ascent-night-1580-e005460e.avif 1580w',
      },
      {
        type: 'image/webp',
        srcSet:
          '/photos/the-ascent-night-480-e005460e.webp 480w, /photos/the-ascent-night-960-e005460e.webp 960w, /photos/the-ascent-night-1270-e005460e.webp 1270w, /photos/the-ascent-night-1580-e005460e.webp 1580w',
      },
    ],
  },
  'transformer-grokking': {
    alt: {
      it: 'Due grafici: la perdita e l’accuratezza durante l’addestramento',
      en: 'Two charts: loss and accuracy during training',
    },
    caption: {
      it: 'La rete impara prima a memoria. Molto dopo, l’accuratezza sui dati mai visti sale quasi di colpo.',
      en: 'The network memorises first. Much later, accuracy on unseen data rises almost at once.',
    },
    src: '/photos/transformer-grokking-1580-b1de7bd8.jpg',
    width: 1580,
    height: 557,
    sizes: '(min-width: 800px) 712px, 100vw',
    sources: [
      {
        type: 'image/avif',
        srcSet:
          '/photos/transformer-grokking-480-b1de7bd8.avif 480w, /photos/transformer-grokking-960-b1de7bd8.avif 960w, /photos/transformer-grokking-1270-b1de7bd8.avif 1270w, /photos/transformer-grokking-1580-b1de7bd8.avif 1580w',
      },
      {
        type: 'image/webp',
        srcSet:
          '/photos/transformer-grokking-480-b1de7bd8.webp 480w, /photos/transformer-grokking-960-b1de7bd8.webp 960w, /photos/transformer-grokking-1270-b1de7bd8.webp 1270w, /photos/transformer-grokking-1580-b1de7bd8.webp 1580w',
      },
    ],
  },
  'transformer-pythia': {
    alt: {
      it: 'Due grafici: l’attenzione di una testa di Pythia-70m e il guadagno dal contesto durante l’addestramento',
      en: 'Two charts: the attention of one Pythia-70m head and the gain from context during training',
    },
    caption: {
      it: 'Pythia-70m: tra i passi 512 e 1000 compare una testa che copia dal contesto.',
      en: 'Pythia-70m: a head that copies from context appears between steps 512 and 1000.',
    },
    src: '/photos/transformer-pythia-960-30e50c3f.jpg',
    width: 960,
    height: 384,
    sizes: '(min-width: 800px) 712px, 100vw',
    sources: [
      {
        type: 'image/avif',
        srcSet:
          '/photos/transformer-pythia-480-30e50c3f.avif 480w, /photos/transformer-pythia-960-30e50c3f.avif 960w',
      },
      {
        type: 'image/webp',
        srcSet:
          '/photos/transformer-pythia-480-30e50c3f.webp 480w, /photos/transformer-pythia-960-30e50c3f.webp 960w',
      },
    ],
  },
  'transformer-superposition': {
    alt: {
      it: 'Grafico: quante caratteristiche il modello rappresenta al variare della loro frequenza',
      en: 'Chart: how many features the model represents as their frequency changes',
    },
    caption: {
      it: 'Quante caratteristiche trovano posto nel modello, a seconda di quanto spesso compaiono.',
      en: 'How many features fit in the model, depending on how often they appear.',
    },
    src: '/photos/transformer-superposition-1270-66116485.jpg',
    width: 1270,
    height: 762,
    sizes: '(min-width: 800px) 712px, 100vw',
    sources: [
      {
        type: 'image/avif',
        srcSet:
          '/photos/transformer-superposition-480-66116485.avif 480w, /photos/transformer-superposition-960-66116485.avif 960w, /photos/transformer-superposition-1270-66116485.avif 1270w',
      },
      {
        type: 'image/webp',
        srcSet:
          '/photos/transformer-superposition-480-66116485.webp 480w, /photos/transformer-superposition-960-66116485.webp 960w, /photos/transformer-superposition-1270-66116485.webp 1270w',
      },
    ],
  },
} as const satisfies Readonly<Record<string, LocalizedImage>>;

export type ProjectImageId = keyof typeof PROJECT_IMAGES;
