import type { ReactElement } from 'react';
import { Band, type Surface } from '@/components/ui/Band';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { EntryCard } from '@/components/ui/EntryCard';
import { getProjectEntries } from '@/content/projects';
import { useCopy } from '@/hooks/useCopy';
import { localizedPath, useLocale } from '@/lib/locale';

interface ProjectsProps {
  surface?: Surface;
}

/** 02 — Real repositories, each with the status it has today. */
export function Projects({ surface = 'scene' }: ProjectsProps): ReactElement {
  const copy = useCopy();
  const locale = useLocale();

  return (
    <Band id="projects" ariaLabel={copy.nav.projects} tone="night" surface={surface}>
      <SectionHeader
        eyebrow={copy.nav.projects}
        title={copy.projects.title}
        intro={copy.projects.intro}
      />
      <ul className="mt-12 grid list-none grid-cols-1 gap-6 p-0 lg:grid-cols-2">
        {getProjectEntries(locale).map((entry) => (
          <li key={entry.id} className={entry.image && 'lg:col-span-2'}>
            <EntryCard
              title={entry.title}
              line={entry.line}
              image={entry.image}
              meta={`${copy.status[entry.status]} · ${entry.year}`}
              href={entry.href.startsWith('/') ? localizedPath(locale, entry.href) : entry.href}
            />
          </li>
        ))}
      </ul>
    </Band>
  );
}
