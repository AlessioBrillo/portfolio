import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Hero } from '@/sections/Hero';
import { getHeroProof } from '@/content/hero';

const mockUseReducedMotion = vi.fn();

vi.mock('@/hooks/useReducedMotion', () => ({
  useReducedMotion: (...args: unknown[]) => mockUseReducedMotion(...args),
}));

function renderHero(): ReturnType<typeof render> {
  return render(
    <MemoryRouter>
      <Hero />
    </MemoryRouter>,
  );
}

describe('Hero', () => {
  beforeEach(() => {
    mockUseReducedMotion.mockReturnValue(false);
  });

  it('renders the name as the page heading', () => {
    renderHero();
    expect(screen.getByRole('heading', { name: 'ALESSIO BRILLO' })).toBeInTheDocument();
  });

  it('renders the one-line manifesto', () => {
    renderHero();
    expect(
      screen.getByText(/student and builder of open-source software and hardware/i),
    ).toBeInTheDocument();
  });

  it('renders the site name as the mono eyebrow', () => {
    renderHero();
    expect(screen.getByText('[ The Ascent ]')).toBeInTheDocument();
  });

  it('offers immediate proof and a reading CTA', () => {
    renderHero();
    for (const item of getHeroProof()) {
      expect(screen.getByRole('link', { name: new RegExp(item.label, 'i') })).toHaveAttribute(
        'href',
        item.href,
      );
    }
    expect(screen.getByRole('link', { name: /read the work/i })).toHaveAttribute(
      'href',
      '#ai-physics',
    );
  });

  it('skips the entrance animation under reduced motion (ADR-0009)', () => {
    mockUseReducedMotion.mockReturnValue(true);
    const { container } = renderHero();
    expect(container.querySelector('h1')).not.toHaveStyle({ opacity: '0' });
  });
});
