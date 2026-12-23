import type { Locale } from '@/lib/locale';
import type { ProjectStatus, SectionId } from '@/types/domain';

/** Every interface string of the site. The type makes a missing translation a compile error. */
interface Copy {
  readonly tagline: string;
  readonly skip: string;
  /** One name per section, shared by the top bar, the footer and the eyebrows. */
  readonly nav: Readonly<Record<SectionId, string>>;
  readonly navLabel: string;
  readonly openMenu: string;
  readonly closeMenu: string;
  readonly switchLanguage: string;
  readonly hero: {
    readonly manifesto: string;
    readonly cta: string;
    readonly scroll: string;
  };
  readonly about: { readonly title: string; readonly start: string };
  readonly projects: { readonly title: string; readonly intro: string };
  readonly status: Readonly<Record<ProjectStatus, string>>;
  readonly beyond: { readonly title: string; readonly intro: string };
  readonly contact: {
    readonly title: string;
    readonly intro: string;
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
    readonly all: string;
    readonly contact: string;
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
    tagline: 'Studente. Costruisco cose per capire come funzionano, in open source.',
    skip: 'Vai al contenuto',
    nav: {
      hero: 'Inizio',
      about: 'Chi sono',
      projects: 'Progetti',
      beyond: 'Oltre',
      contact: 'Contatti',
    },
    navLabel: 'Sezioni della pagina',
    openMenu: 'Apri il menu',
    closeMenu: 'Chiudi il menu',
    switchLanguage: 'Read in English',
    hero: {
      manifesto: 'Costruisco cose per capire come funzionano.',
      cta: 'Guarda i progetti',
      scroll: 'Chi sono',
    },
    about: { title: 'Imparo costruendo', start: 'Da dove partire' },
    projects: {
      title: 'Cosa sto costruendo',
      intro: 'Ogni scheda dice cosa funziona oggi e cosa manca.',
    },
    status: {
      'pre-alpha': 'Pre-alpha',
      'pre-hardware': 'Solo simulato',
      'self-hosted': 'Usabile sul tuo server',
      'in-progress': 'In corso',
    },
    beyond: { title: 'Fuori dal codice', intro: 'Quello che faccio lontano dallo schermo.' },
    contact: {
      title: 'Scrivimi',
      intro:
        'Per uno stage o un lavoro, per parlare di studio e università, o se vuoi usare o migliorare uno dei progetti.',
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
      all: 'Tutti i progetti',
      contact: 'Scrivimi',
      loading: 'Caricamento della pagina',
      previous: 'Progetto precedente',
      next: 'Progetto successivo',
      more: 'Altri progetti',
      failed: 'La pagina non si è caricata.',
      failedLine: 'Può essere la connessione, o una nuova versione del sito.',
      reload: 'Ricarica la pagina',
    },
    error: {
      title: 'Qualcosa si è rotto.',
      line: 'La pagina non si è caricata come doveva.',
      back: 'Torna alla pagina iniziale',
    },
    notFound: {
      title: 'Pagina non trovata.',
      line: 'Questo indirizzo non esiste, o la pagina è stata spostata.',
      back: 'Torna alla pagina iniziale',
    },
  },
  en: {
    tagline: 'Student. I build things to understand how they work, in open source.',
    skip: 'Skip to content',
    nav: {
      hero: 'Start',
      about: 'About',
      projects: 'Projects',
      beyond: 'Beyond',
      contact: 'Contact',
    },
    navLabel: 'Page sections',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    switchLanguage: 'Leggi in italiano',
    hero: {
      manifesto: 'I build things to understand how they work.',
      cta: 'See the projects',
      scroll: 'About me',
    },
    about: { title: 'I learn by building', start: 'Where to start' },
    projects: {
      title: 'What I am building',
      intro: 'Each card says what works today and what is missing.',
    },
    status: {
      'pre-alpha': 'Pre-alpha',
      'pre-hardware': 'Simulated only',
      'self-hosted': 'Usable, self-hosted',
      'in-progress': 'In progress',
    },
    beyond: { title: 'Off the keyboard', intro: 'What I do away from the screen.' },
    contact: {
      title: 'Write to me',
      intro:
        'About an internship or a job, about studying and university, or if you want to use or improve one of the projects.',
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
      all: 'All projects',
      contact: 'Write to me',
      loading: 'Loading case study',
      previous: 'Previous project',
      next: 'Next project',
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
      title: 'Page not found.',
      line: 'This address does not exist, or the page has moved.',
      back: 'Return to the start page',
    },
  },
};
