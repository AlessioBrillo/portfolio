import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SkySport } from '@/sections/SkySport';
import { ToneProvider } from '@/components/ascent/ToneProvider';
import { getSportEntries } from '@/content/sky';

describe('SkySport', () => {
  it('renders every sport entry with a real photo or a discipline plate', () => {
    render(<SkySport />);
    const entries = getSportEntries();
    for (const [index, entry] of entries.entries()) {
      expect(screen.getByRole('heading', { name: entry.title })).toBeInTheDocument();
      expect(screen.getByText(entry.line)).toBeInTheDocument();
      if (entry.image.src) {
        expect(screen.getByRole('img', { name: entry.image.alt })).toBeInTheDocument();
      } else {
        expect(
          screen.getByText(
            new RegExp(`${String(index + 1).padStart(2, '0')} / ${entry.title}`, 'i'),
          ),
        ).toBeInTheDocument();
      }
    }
    expect(document.body.textContent).not.toMatch(/photo pending/i);
  });

  it('renders captions only where the content module provides them', () => {
    render(<SkySport />);
    const withCaption = getSportEntries().filter((entry) => entry.image.caption);
    for (const entry of withCaption) {
      expect(screen.getByText(entry.image.caption as string)).toBeInTheDocument();
    }
  });

  it('uses the night muted tone for entry lines when the scene is on night', () => {
    render(
      <ToneProvider initialTone="night">
        <SkySport surface="scene" />
      </ToneProvider>,
    );
    const entry = getSportEntries()[0];
    if (!entry) return;
    expect(screen.getByText(entry.line)).toHaveClass('text-phosphor-dim');
  });
});
