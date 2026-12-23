import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { ToneProvider } from '@/components/ascent/ToneProvider';
import { COPY } from '@/content/copy';
import { getProjectEntries } from '@/content/projects';
import { getSportEntries } from '@/content/sky';
import { getWhoStatements } from '@/content/who';
import { LOCALES, LocaleContext, type Locale } from '@/lib/locale';
import { About } from '@/sections/About';
import { Beyond } from '@/sections/Beyond';
import { Projects } from '@/sections/Projects';

function renderSections(locale: Locale, tone: 'paper' | 'night' = 'paper'): void {
  render(
    <MemoryRouter>
      <LocaleContext value={locale}>
        <ToneProvider initialTone={tone}>
          <About />
          <Projects />
          <Beyond />
        </ToneProvider>
      </LocaleContext>
    </MemoryRouter>,
  );
}

describe.each(LOCALES)('home sections (%s)', (locale) => {
  it('renders every entry of every content module', () => {
    renderSections(locale);
    for (const entry of [
      ...getWhoStatements(locale),
      ...getProjectEntries(locale),
      ...getSportEntries(locale),
    ]) {
      expect(screen.getByRole('heading', { name: entry.title })).toBeInTheDocument();
      expect(screen.getByText(entry.line)).toBeInTheDocument();
    }
  });

  it('shows each project with its status and a link in the right language', () => {
    renderSections(locale);
    const projects = within(screen.getByRole('region', { name: COPY[locale].nav.projects }));
    for (const entry of getProjectEntries(locale)) {
      const card = projects.getByRole('link', { name: new RegExp(`^${entry.title}`) });
      expect(card).toHaveTextContent(COPY[locale].status[entry.status]);
      const internal = locale === 'en' ? `/en${entry.href}` : entry.href;
      expect(card).toHaveAttribute('href', entry.href.startsWith('/') ? internal : entry.href);
    }
  });

  it('never shows a placeholder where a photo is missing', () => {
    renderSections(locale);
    expect(document.body.textContent).not.toMatch(/pending|TODO|lorem ipsum/i);
  });
});

it('keeps secondary text on the night family while the scene is dark', () => {
  renderSections('en', 'night');
  for (const { line } of [...getWhoStatements('en'), ...getSportEntries('en')]) {
    expect(screen.getByText(line)).toHaveClass('text-phosphor-dim');
  }
});
