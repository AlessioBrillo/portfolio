import type { ReactElement, ReactNode } from 'react';
import { SceneToneContext } from '@/components/ascent/tone-context';
import { TopBar } from '@/components/navigation/TopBar';
import { useCopy } from '@/hooks/useCopy';
import type { ToneName } from '@/lib/tone';
import type { SectionId } from '@/types/domain';

interface SubPageProps {
  readonly children: ReactNode;
  /** The home section this page belongs to, marked in the top bar. */
  readonly section?: SectionId;
  readonly tone?: ToneName;
  readonly className: string;
}

const SCENE_TONE = { paper: { tone: 'paper' }, night: { tone: 'night' } } as const;

/** Every page except the home: skip link, the same top bar, one fixed tone (ADR-0035). */
export function SubPage({
  children,
  section,
  tone = 'paper',
  className,
}: SubPageProps): ReactElement {
  const copy = useCopy();
  return (
    <SceneToneContext value={SCENE_TONE[tone]}>
      <a href="#main-content" className="skip-link">
        {copy.skip}
      </a>
      <TopBar section={section ?? null} />
      <main id="main-content" className={className}>
        {children}
      </main>
    </SceneToneContext>
  );
}
