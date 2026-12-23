import type { Locale } from '@/lib/locale';
import { SITE } from '@/lib/site';
import type { StartEntry } from '@/types/domain';

/** Where to start, by reason for the visit. Site paths carry no locale: the section adds it. */
const START: Readonly<Record<Locale, readonly StartEntry[]>> = {
  it: [
    {
      id: 'internship',
      reader: 'Valuti uno stage',
      links: [
        { label: 'I progetti', href: '#projects' },
        { label: 'Scrivimi', href: '#contact' },
      ],
    },
    {
      id: 'university',
      reader: 'Università o borsa di studio',
      links: [{ label: 'From gradient to transformer', href: '/ai/from-gradient-to-transformer' }],
    },
    {
      id: 'job',
      reader: 'Vuoi propormi un lavoro',
      links: [
        { label: 'Dominus', href: '/work/dominus' },
        { label: 'Scrivimi', href: '#contact' },
      ],
    },
    {
      id: 'developer',
      reader: 'Sviluppi software',
      links: [
        { label: 'GitHub', href: SITE.githubProfileUrl },
        { label: 'Come è fatto questo sito', href: '/work/the-ascent' },
      ],
    },
  ],
  en: [
    {
      id: 'internship',
      reader: 'You are considering an internship',
      links: [
        { label: 'The projects', href: '#projects' },
        { label: 'Write to me', href: '#contact' },
      ],
    },
    {
      id: 'university',
      reader: 'University or scholarship',
      links: [{ label: 'From gradient to transformer', href: '/ai/from-gradient-to-transformer' }],
    },
    {
      id: 'job',
      reader: 'You have a job to offer',
      links: [
        { label: 'Dominus', href: '/work/dominus' },
        { label: 'Write to me', href: '#contact' },
      ],
    },
    {
      id: 'developer',
      reader: 'You write software',
      links: [
        { label: 'GitHub', href: SITE.githubProfileUrl },
        { label: 'How this site is built', href: '/work/the-ascent' },
      ],
    },
  ],
};

export function getStartEntries(locale: Locale = 'en'): readonly StartEntry[] {
  return START[locale];
}
