import { getCaseStudy, isPublishedStudy } from '@/content/case-studies';
import type { CaseStudyDomain } from '@/types/domain';

export interface HeroProof {
  readonly label: string;
  readonly href: string;
}

/**
 * Immediate proof under the hero manifesto. Each entry is resolved through the
 * study registry, so a renamed or unpublished study cannot leave a dead link.
 */
const PROOF: ReadonlyArray<{
  readonly label: string;
  readonly domain: CaseStudyDomain;
  readonly slug: string;
}> = [
  { label: 'Transformer from scratch', domain: 'ai', slug: 'transformer-italian-corpus' },
  { label: 'VDS licence · 2026', domain: 'sky', slug: 'vds-licence' },
  { label: 'Physics of flight', domain: 'ai', slug: 'physics-of-flight' },
];

export function getHeroProof(): readonly HeroProof[] {
  return PROOF.map((item) => {
    const entry = getCaseStudy(item.domain, item.slug);
    if (!entry || !isPublishedStudy(entry.meta)) {
      throw new Error(`Hero proof points at an unpublished study: ${item.domain}/${item.slug}`);
    }
    return Object.freeze({ label: item.label, href: `/${item.domain}/${item.slug}` });
  });
}
