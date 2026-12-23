import type { ReactElement } from 'react';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { LegalDocumentView } from '@/components/ui/LegalDocumentView';
import { LegalNav } from '@/components/ui/LegalNav';
import { legalDocuments } from '@/content/legal/terms';
import { SubPage } from '@/components/ui/SubPage';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { legalRoute } from '@/lib/legal';
import { canonicalOrigin, SITE } from '@/lib/site';

/** Terms, licensing and credits (Italian binding, English courtesy translation). */
export function LegalPage(): ReactElement {
  const origin = canonicalOrigin();
  const { title, description } = legalRoute('/legal');
  useDocumentMeta({
    title,
    description,
    canonical: origin ? `${origin}/legal` : undefined,
  });

  return (
    <SubPage className="bg-paper text-ink">
      <div className="mx-auto max-w-[760px] px-6 pb-[var(--space-section)] pt-32">
        <header className="flex flex-col gap-4">
          <Eyebrow>Legal · Terms</Eyebrow>
          <h1 className="font-display text-[length:var(--text-h2)] font-medium leading-tight text-balance">
            {title}
          </h1>
        </header>
        <div className="mt-12">
          <LegalDocumentView documents={legalDocuments(SITE.email)} />
        </div>
        <LegalNav current="/legal" />
      </div>
    </SubPage>
  );
}
