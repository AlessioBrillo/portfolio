import type { ComponentType } from 'react';
import type { CaseStudyMeta, CaseStudyDomain } from '@/types/domain';

interface CaseStudyEntry {
  readonly meta: CaseStudyMeta;
  /** Lazy loader for the English MDX body, code-split per case study. */
  readonly load: () => Promise<{ default: ComponentType }>;
  /** The Italian edition; required for every published study (registry.test.ts). */
  readonly it?: Pick<CaseStudyMeta, 'title' | 'role' | 'summary'> & Pick<CaseStudyEntry, 'load'>;
}

/** Type-safe registry key combining domain and slug. */
type DomainKey = `${CaseStudyDomain}/${string}`;

/**
 * The registry key is the route identity itself, `{domain}/{slug}` (ADR-0005),
 * so two studies can never collide on a slug across domains — the map key and
 * the URL stay in bijection.
 */
function studyKey(meta: Pick<CaseStudyMeta, 'domain' | 'slug'>): DomainKey {
  return `${meta.domain}/${meta.slug}`;
}

/**
 * The single source of truth for case studies. Add an entry here and drop a
 * sibling `.mdx` file; the `/{domain}/{slug}` route renders it (ADR-0005).
 *
 * Drafting: an entry in `CASE_STUDIES` that is not in `PUBLISHED_ORDER` is a
 * draft — its route is resolvable for review, but it stays out of the mosaic,
 * the sitemap, and the prev/next navigation until it is added to the order.
 */
export const CASE_STUDIES: Readonly<Record<DomainKey, CaseStudyEntry>> = {
  'ai/from-gradient-to-transformer': {
    meta: {
      slug: 'from-gradient-to-transformer',
      domain: 'ai',
      title: 'From gradient to transformer',
      role: 'Personal project',
      year: '2026',
      stack: ['Python', 'PyTorch'],
      summary:
        'I train small transformers and take them apart to see what they learned, mistakes in my own measurements included.',
    },
    load: () => import('./ai-from-gradient-to-transformer.mdx'),
    it: {
      title: 'From gradient to transformer',
      role: 'Progetto personale',
      summary:
        'Addestro piccoli transformer e li smonto per vedere cosa hanno imparato, compresi gli errori delle mie misure.',
      load: () => import('./ai-from-gradient-to-transformer.it.mdx'),
    },
  },
  'work/dominus': {
    meta: {
      slug: 'dominus',
      domain: 'work',
      title: 'Dominus',
      role: 'Personal project',
      year: '2026',
      stack: ['TypeScript', 'React', 'Node.js', 'SQLite'],
      summary:
        'A tool to decide which internet domains to renew and which to drop, with the evidence behind each choice.',
    },
    load: () => import('./work-dominus.mdx'),
    it: {
      title: 'Dominus',
      role: 'Progetto personale',
      summary:
        'Uno strumento per decidere quali domini internet rinnovare e quali lasciare, con le prove di ogni scelta.',
      load: () => import('./work-dominus.it.mdx'),
    },
  },
  'work/averyn': {
    meta: {
      slug: 'averyn',
      domain: 'work',
      title: 'Averyn',
      role: 'Personal project',
      year: '2026',
      stack: ['Kotlin', 'Swift', 'React', 'PostgreSQL'],
      summary:
        'An app to record runs and rides and keep the data on your own server. Not yet verified on real phones.',
    },
    load: () => import('./work-averyn.mdx'),
    it: {
      title: 'Averyn',
      role: 'Progetto personale',
      summary:
        'Un’app per registrare corse e uscite in bici e tenere i dati sul proprio server. Non ancora verificata su telefoni reali.',
      load: () => import('./work-averyn.it.mdx'),
    },
  },
  'work/synapse-24': {
    meta: {
      slug: 'synapse-24',
      domain: 'work',
      title: 'SYNAPSE-24',
      role: 'Personal project',
      year: '2026',
      stack: ['C', 'ESP32-S3', 'Python'],
      summary:
        'The design of a research wristband for ECG, pulse and movement. Simulated so far, and not a medical device.',
    },
    load: () => import('./work-synapse-24.mdx'),
    it: {
      title: 'SYNAPSE-24',
      role: 'Progetto personale',
      summary:
        'Il progetto di un bracciale di ricerca per ECG, battito e movimento. Finora solo simulato, e non è un dispositivo medico.',
      load: () => import('./work-synapse-24.it.mdx'),
    },
  },
  'work/the-ascent': {
    meta: {
      slug: 'the-ascent',
      domain: 'work',
      title: 'The Ascent, engineered in the open',
      role: 'Personal project',
      year: '2026',
      stack: ['React 19', 'TypeScript', 'Tailwind CSS 4', 'Vitest', 'Playwright'],
      summary:
        'This site as a project: a page that travels from day to night, with its decisions, tests and mistakes in the open.',
    },
    load: () => import('./work-the-ascent.mdx'),
    it: {
      title: 'The Ascent, progettato in pubblico',
      role: 'Progetto personale',
      summary:
        'Questo sito raccontato come progetto: una pagina che passa dal giorno alla notte, con decisioni, test ed errori in chiaro.',
      load: () => import('./work-the-ascent.it.mdx'),
    },
  },
};

/** The entry for a route pair, or `undefined` when the route is unknown. */
export function getCaseStudy(domain: CaseStudyDomain, slug: string): CaseStudyEntry | undefined {
  return CASE_STUDIES[`${domain}/${slug}` as DomainKey];
}

/**
 * Curated reading order for the published studies — the source of truth for
 * cross-study prev/next navigation, the build-time sitemap, and the
 * publish/draft boundary (ADR-0015, ADR-0017). Only studies whose claims the
 * repository itself can prove are published.
 *
 * Stored as a mutable object property to allow controlled mutation via
 * publishStudy/unpublishStudy while keeping the public API readonly.
 */
const _publishedOrder: string[] = [
  'ai/from-gradient-to-transformer',
  'work/dominus',
  'work/averyn',
  'work/synapse-24',
  'work/the-ascent',
];

/** Public readonly view of the published order. */
export const PUBLISHED_ORDER: readonly string[] = _publishedOrder;

/**
 * True when the study is published — its `domain/slug` key is in
 * `PUBLISHED_ORDER`. Unpublished registrations are drafts (ADR-0017): their
 * routes stay resolvable for review but render `noindex` so search engines
 * never surface them.
 */
export function isPublishedStudy(meta: Pick<CaseStudyMeta, 'domain' | 'slug'>): boolean {
  return _publishedOrder.includes(studyKey(meta));
}

/** A study's metadata and body in the given locale; English is the fallback. */
export function localizeStudy(
  entry: CaseStudyEntry,
  locale: 'it' | 'en',
): Pick<CaseStudyEntry, 'meta' | 'load'> {
  if (locale === 'en' || !entry.it) return entry;
  const { load, ...text } = entry.it;
  return { meta: { ...entry.meta, ...text }, load };
}

/** The published studies' metadata, in curated order (never the raw map). */
export function getPublishedCaseStudies(locale: 'it' | 'en' = 'en'): readonly CaseStudyMeta[] {
  // The registry content contract test pins every PUBLISHED_ORDER key to a
  // registered entry, so the lookup below can never miss (ADR-0017).
  return _publishedOrder.map((key) => localizeStudy(CASE_STUDIES[key as DomainKey]!, locale).meta);
}

/**
 * Publishes a registered study by adding its key to the curated order.
 * Throws if the study is not registered or already published.
 */
export function publishStudy(domain: CaseStudyDomain, slug: string): void {
  const key = studyKey({ domain, slug });
  if (!(key in CASE_STUDIES)) {
    throw new Error(`Cannot publish: study "${key}" is not registered in CASE_STUDIES`);
  }
  if (_publishedOrder.includes(key)) {
    throw new Error(`Cannot publish: study "${key}" is already published`);
  }
  _publishedOrder.push(key);
}

/**
 * Unpublishes a study by removing its key from the curated order.
 * Throws if the study is not currently published.
 */
export function unpublishStudy(domain: CaseStudyDomain, slug: string): void {
  const key = studyKey({ domain, slug });
  const index = _publishedOrder.indexOf(key);
  if (index === -1) {
    throw new Error(`Cannot unpublish: study "${key}" is not published`);
  }
  _publishedOrder.splice(index, 1);
}

/**
 * Validates that the registry is internally consistent:
 * - Every published study key exists in CASE_STUDIES
 * - No duplicate keys in PUBLISHED_ORDER
 * - Every CASE_STUDIES entry has a valid domain
 * Throws on first inconsistency found.
 */
export function ensureRegistryConsistency(): void {
  // 1. Every published key must exist in CASE_STUDIES
  for (const key of _publishedOrder) {
    if (!(key in CASE_STUDIES)) {
      throw new Error(`Registry inconsistency: published key "${key}" not found in CASE_STUDIES`);
    }
  }

  // 2. No duplicate keys in PUBLISHED_ORDER
  const seen = new Set<string>();
  for (const key of _publishedOrder) {
    if (seen.has(key)) {
      throw new Error(`Registry inconsistency: duplicate key "${key}" in PUBLISHED_ORDER`);
    }
    seen.add(key);
  }

  // 3. Every CASE_STUDIES entry has a valid domain
  const validDomains: readonly CaseStudyDomain[] = ['ai', 'work', 'sky'];
  for (const [key, entry] of Object.entries(CASE_STUDIES)) {
    if (!validDomains.includes(entry.meta.domain)) {
      throw new Error(
        `Registry inconsistency: entry "${key}" has invalid domain "${entry.meta.domain}"`,
      );
    }
  }
}
