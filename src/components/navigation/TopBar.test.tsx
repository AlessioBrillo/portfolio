import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ToneProvider } from '@/components/ascent/ToneProvider';
import { TopBar } from '@/components/navigation/TopBar';
import { LocaleContext, type Locale } from '@/lib/locale';
import type { SectionId } from '@/types/domain';

const currentSection = vi.fn();
vi.mock('@/hooks/useCurrentSection', () => ({ useCurrentSection: () => currentSection() }));

function renderBar(
  path = '/en',
  locale: Locale = 'en',
  tone: 'paper' | 'night' = 'paper',
  section?: SectionId | null,
): HTMLElement {
  render(
    <MemoryRouter initialEntries={[path]}>
      <LocaleContext value={locale}>
        <ToneProvider initialTone={tone}>
          <TopBar section={section} />
        </ToneProvider>
      </LocaleContext>
    </MemoryRouter>,
  );
  return screen.getByRole('banner');
}

describe('TopBar', () => {
  beforeEach(() => {
    currentSection.mockReturnValue(null);
  });

  it('lists the sections in page order and marks the current one', () => {
    currentSection.mockReturnValue('projects');
    renderBar();
    const links = within(screen.getByRole('navigation', { name: 'Page sections' })).getAllByRole(
      'link',
    );
    expect(links.map((link) => link.textContent)).toEqual([
      '01 About',
      '02 Projects',
      '03 Beyond',
      '04 Contact',
    ]);
    expect(links.map((link) => link.getAttribute('aria-current'))).toEqual([
      null,
      'true',
      null,
      null,
    ]);
  });

  it('names the current section on the menu button, for narrow screens', () => {
    currentSection.mockReturnValue('beyond');
    renderBar();
    expect(screen.getByRole('button', { name: 'Open menu. Beyond' })).toHaveTextContent(
      '03 · Beyond',
    );
  });

  it.each([
    ['/', 'it', null, 'Read in English', '/en'],
    ['/en', 'en', 'projects', 'Leggi in italiano', '/#projects'],
  ] as const)(
    'links %s to the same place in the other language',
    (path, locale, at, name, href) => {
      currentSection.mockReturnValue(at);
      renderBar(path, locale);
      expect(screen.getByRole('link', { name })).toHaveAttribute('href', href);
    },
  );

  it.each([
    ['about', 'night', 'bg-night'],
    ['contact', 'paper', 'bg-night'],
    ['about', 'paper', 'bg-paper'],
  ] as const)('on %s with a %s scene paints %s', (section, tone, expected) => {
    currentSection.mockReturnValue(section);
    expect(renderBar('/en', 'en', tone)).toHaveClass(expected);
  });

  it('on a project page marks Projects, stays on paper and links back to the home', () => {
    expect(renderBar('/en/work/x', 'en', 'paper', 'projects')).toHaveClass('bg-paper');
    const current = screen.getByRole('link', { name: '02 Projects' });
    expect(current).toHaveAttribute('aria-current', 'true');
    expect(current).toHaveAttribute('href', '/en#projects');
    expect(screen.getByRole('link', { name: 'Leggi in italiano' })).toHaveAttribute(
      'href',
      '/work/x',
    );
  });

  it('on a legal page marks nothing and offers no language link', () => {
    const bar = renderBar('/privacy', 'it', 'paper', null);
    expect(bar.querySelector('[aria-current]')).toBeNull();
    expect(screen.queryByRole('link', { name: 'Read in English' })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Apri il menu' })).toBeInTheDocument();
  });

  it('opens a modal menu, traps focus, and closes on Escape or on a choice', () => {
    renderBar();
    const toggle = screen.getByRole('button', { name: /open menu/i });
    toggle.focus();
    fireEvent.click(toggle);
    const dialog = screen.getByRole('dialog', { name: 'Page sections' });
    const links = within(dialog).getAllByRole('link');
    const close = within(dialog).getByRole('button', { name: 'Close menu' });
    expect(links).toHaveLength(5);
    expect(links[0]).toHaveFocus();

    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
    expect(close).toHaveFocus();
    fireEvent.keyDown(document, { key: 'Tab' });
    expect(links[0]).toHaveFocus();
    fireEvent.keyDown(document, { key: 'ArrowDown' });
    expect(links[0]).toHaveFocus();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(toggle).toHaveFocus();

    fireEvent.click(toggle);
    fireEvent.click(screen.getByRole('button', { name: 'Close menu' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    fireEvent.click(toggle);
    fireEvent.click(within(screen.getByRole('dialog')).getAllByRole('link')[2]!);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
