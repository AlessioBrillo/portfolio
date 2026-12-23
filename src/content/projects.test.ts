import { describe, expect, it } from 'vitest';
import { getCaseStudy, isPublishedStudy } from '@/content/case-studies';
import { getProjectEntries } from '@/content/projects';
import type { CaseStudyDomain } from '@/types/domain';

describe('projects content module', () => {
  it('uses unique ids and four-digit years', () => {
    const entries = getProjectEntries();
    expect(new Set(entries.map((entry) => entry.id)).size).toBe(entries.length);
    for (const entry of entries) expect(entry.year).toMatch(/^\d{4}$/);
  });

  it('links every entry to a public repository or a published study', () => {
    for (const { href } of getProjectEntries()) {
      if (href.startsWith('/')) {
        const [, domain, slug] = href.split('/');
        const study = getCaseStudy(domain as CaseStudyDomain, slug!);
        expect(study && isPublishedStudy(study.meta), href).toBe(true);
      } else {
        expect(href).toMatch(/^https:\/\/github\.com\/AlessioBrillo\/[\w.-]+$/);
      }
    }
  });

  it('states what is not verified, in both languages', () => {
    const line = (locale: 'it' | 'en', id: string): string =>
      getProjectEntries(locale).find((entry) => entry.id === id)!.line;
    expect(line('en', 'averyn')).toContain('not yet verified');
    expect(line('it', 'averyn')).toContain('non ancora verificata');
    expect(line('en', 'synapse-24')).toContain('never on a real board');
    expect(line('it', 'synapse-24')).toContain('mai su una scheda reale');
  });
});
