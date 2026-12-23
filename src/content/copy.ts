import type { Locale } from '@/lib/locale';
import type { ProjectStatus, SectionId } from '@/types/domain';

/** Every interface string of the site. The type makes a missing translation a compile error. */
interface Copy {
  readonly tagline: string;
  readonly homeTitle: string;
  readonly skip: string;
  /** One name per section, shared by the top bar, the gauge, the footer and the eyebrows. */
  readonly nav: Readonly<Record<SectionId, string>>;
  readonly navLabel: string;
  readonly gaugeLabel: string;
  readonly openMenu: string;
  readonly closeMenu: string;
  readonly switchLanguage: string;
  readonly hero: {
    readonly manifesto: string;
    readonly cta: string;
    readonly scroll: string;
  };
  readonly about: { readonly title: string };
  readonly projects: { readonly title: string; readonly intro: string };
  readonly status: Readonly<Record<ProjectStatus, string>>;
  readonly beyond: { readonly title: string; readonly intro: string };
  readonly contact: {
    readonly title: string;
    readonly email: string;
    readonly copy: string;
    readonly copied: string;
  };
  readonly footer: {
    readonly sections: string;
    readonly external: string;
    readonly legal: string;
    readonly note: string;
    readonly top: string;
  };
  readonly study: {
    readonly back: string;
    readonly loading: string;
    readonly previous: string;
    readonly next: string;
    readonly more: string;
    readonly failed: string;
    readonly failedLine: string;
    readonly reload: string;
  };
  readonly error: { readonly title: string; readonly line: string; readonly back: string };
  readonly notFound: { readonly title: string; readonly line: string; readonly back: string };
}

export const COPY: Readonly<Record<Locale, Copy>> = {
  it: {
    tagline: 'Studente. Costruisco software e firmware open source.',
    homeTitle: 'The Ascent',
    skip: 'Vai al contenuto',
    nav: {
      hero: 'Inizio',
      about: 'Chi sono',
      projects: 'Progetti',
      beyond: 'Oltre',
      contact: 'Contatti',
    },
    navLabel: 'Sezioni della pagina',
    gaugeLabel: 'Altimetro',
    openMenu: 'Apri il menu',
    closeMenu: 'Chiudi il menu',
    switchLanguage: 'Read in English',
    hero: {
      manifesto:
        'Studente. Costruisco software e firmware open source, e sono curioso di AI, fisica e volo.',
      cta: 'Guarda i progetti',
      scroll: 'Inizia la salita',
    },
    about: { title: 'Imparo costruendo' },
    projects: {
      title: 'Cosa sto costruendo',
      intro: 'Ogni scheda dice cosa funziona oggi e cosa manca.',
    },
    status: {
      'pre-alpha': 'Pre-alpha',
      'pre-hardware': 'Solo simulato',
      'in-progress': 'In corso',
    },
    beyond: { title: 'Fuori dal codice', intro: 'Quello che faccio lontano dallo schermo.' },
    contact: {
      title: 'Scrivimi',
      email: 'Invia una email',
      copy: 'Copia indirizzo',
      copied: 'Indirizzo copiato',
    },
    footer: {
      sections: 'Sezioni',
      external: 'Link esterni',
      legal: 'Note legali',
      note: 'costruito in pubblico',
      top: 'Torna su',
    },
    study: {
      back: 'Torna alla pagina',
      loading: 'Caricamento dello studio',
      previous: 'Studio precedente',
      next: 'Studio successivo',
      more: 'Altri studi',
      failed: 'Lo studio non si è caricato.',
      failedLine: 'Può essere la connessione, o una nuova versione del sito.',
      reload: 'Ricarica la pagina',
    },
    error: {
      title: 'Qualcosa si è rotto.',
      line: 'La pagina non si è caricata come doveva.',
      back: 'Torna alla pagina iniziale',
    },
    notFound: {
      title: 'Quota persa.',
      line: 'Questa pagina non esiste. Torniamo a terra.',
      back: 'Torna alla pagina iniziale',
    },
  },
  en: {
    tagline: 'Student building open-source software and firmware.',
    homeTitle: 'The Ascent',
    skip: 'Skip to content',
    nav: {
      hero: 'Start',
      about: 'About',
      projects: 'Projects',
      beyond: 'Beyond',
      contact: 'Contact',
    },
    navLabel: 'Page sections',
    gaugeLabel: 'Altitude gauge',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    switchLanguage: 'Leggi in italiano',
    hero: {
      manifesto:
        'Student building open-source software and firmware, curious about AI, physics and flight.',
      cta: 'See the projects',
      scroll: 'Begin the ascent',
    },
    about: { title: 'I learn by building' },
    projects: {
      title: 'What I am building',
      intro: 'Each card says what works today and what is missing.',
    },
    status: {
      'pre-alpha': 'Pre-alpha',
      'pre-hardware': 'Simulated only',
      'in-progress': 'In progress',
    },
    beyond: { title: 'Off the keyboard', intro: 'What I do away from the screen.' },
    contact: {
      title: 'Write to me',
      email: 'Send an email',
      copy: 'Copy address',
      copied: 'Address copied',
    },
    footer: {
      sections: 'Sections',
      external: 'External links',
      legal: 'Legal links',
      note: 'built in the open',
      top: 'Back to top',
    },
    study: {
      back: 'Back to the ascent',
      loading: 'Loading case study',
      previous: 'Previous study',
      next: 'Next study',
      more: 'More case studies',
      failed: 'This case study did not load.',
      failedLine: 'It may be the connection, or a new version of the site.',
      reload: 'Reload the page',
    },
    error: {
      title: 'Something broke.',
      line: 'The page did not load as it should.',
      back: 'Return to the start page',
    },
    notFound: {
      title: 'Lost altitude.',
      line: 'This page does not exist. Back to the ground.',
      back: 'Return to the start page',
    },
  },
};
