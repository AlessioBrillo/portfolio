import { describe, expect, it, vi } from 'vitest';
import { getHeroProof } from '@/content/hero';
import * as caseStudies from '@/content/case-studies';

describe('hero proof', () => {
  it('resolves every proof chip to a published study route', () => {
    const proof = getHeroProof();
    expect(proof.length).toBeGreaterThan(0);
    for (const item of proof) {
      expect(item.href).toMatch(/^\/(ai|work|sky)\/[a-z0-9-]+$/);
      expect(item.label.length).toBeGreaterThan(0);
    }
  });

  it('throws an error if a proof item points to an unpublished study', () => {
    const spy = vi.spyOn(caseStudies, 'getCaseStudy').mockReturnValue(undefined);
    expect(() => getHeroProof()).toThrowError(/points at an unpublished study/i);
    spy.mockRestore();
  });
});
