import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { Hero } from '@/sections/Hero';
import { Who } from '@/sections/Who';
import { Mosaic } from '@/sections/Mosaic';
import { AiPhysics } from '@/sections/AiPhysics';
import { WorkSchool } from '@/sections/WorkSchool';
import { SkySport } from '@/sections/SkySport';
import { Experiences } from '@/sections/Experiences';
import { Contact } from '@/sections/Contact';
import { ToneProvider } from '@/components/ascent/ToneProvider';
import { getMosaicEntries } from '@/content/mosaic';
import { getExperienceEntries } from '@/content/experiences';
import { getSportEntries } from '@/content/sky';
import { getProjectEntries } from '@/content/projects';
import { getPublishedCaseStudies } from '@/content/case-studies';
import { countLabel } from '@/lib/count-label';

/**
 * The home page once shipped "6 PIECES" with five tiles and a literal
 * "N RECORDS" eyebrow. Every count now comes from the content module that owns
 * the data; this test fails if a placeholder label or a stale number returns.
 */
function renderHome(): void {
  render(
    <MemoryRouter>
      <ToneProvider>
        <Hero />
        <Who />
        <Mosaic />
        <AiPhysics />
        <WorkSchool />
        <SkySport />
        <Experiences />
        <Contact />
      </ToneProvider>
    </MemoryRouter>,
  );
}

describe('home content truth', () => {
  it('renders no placeholder copy', () => {
    renderHome();
    expect(document.body.textContent).not.toMatch(/photo pending|N RECORDS|TODO|lorem ipsum/i);
  });

  it('derives every count from its content module', () => {
    renderHome();
    const labels = [
      countLabel(getMosaicEntries().length, 'PIECE'),
      countLabel(getExperienceEntries().length, 'RECORD'),
      countLabel(getSportEntries().length, 'DISCIPLINE'),
      countLabel(getProjectEntries().length, 'ENTRY', 'ENTRIES'),
      countLabel(
        getPublishedCaseStudies().filter((meta) => meta.domain === 'ai').length,
        'STUDY',
        'STUDIES',
      ),
    ];
    for (const label of labels) {
      expect(screen.getByText(new RegExp(label, 'i'))).toBeInTheDocument();
    }
  });
});
