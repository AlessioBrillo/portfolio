import type { ReactElement } from 'react';
import { Band, type Surface } from '@/components/ui/Band';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { EntryCard } from '@/components/ui/EntryCard';
import { getPublishedCaseStudies } from '@/content/case-studies';
import { countLabel } from '@/lib/count-label';

interface AiPhysicsProps {
  surface?: Surface;
}

/** 03 — The serious core for a recruiter. Rigorous, deep, case-study driven. */
export function AiPhysics({ surface = 'scene' }: AiPhysicsProps): ReactElement {
  const studies = getPublishedCaseStudies().filter((meta) => meta.domain === 'ai');

  return (
    <Band id="ai-physics" ariaLabel="AI and physics" tone="night" surface={surface}>
      <SectionHeader
        eyebrow={`SECTOR 03 · CORE TELEMETRY · ${countLabel(studies.length, 'STUDY', 'STUDIES')}`}
        title="Core Telemetry: Where the Thinking Shows"
        intro="Problem → Approach → Result. Long-form case studies open as their own routes."
      />
      <ul className="mt-12 grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2">
        {studies.map((meta) => {
          const metaLine = [meta.role, meta.year].filter(Boolean).join(' · ');
          return (
            <li key={meta.slug}>
              <EntryCard
                title={meta.title}
                line={meta.summary}
                meta={metaLine}
                href={`/${meta.domain}/${meta.slug}`}
              />
            </li>
          );
        })}
      </ul>
    </Band>
  );
}
