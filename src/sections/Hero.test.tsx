import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Hero } from '@/sections/Hero';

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
      screen.getByText(/^Student building open-source software and firmware/),
    ).toBeInTheDocument();
  });

  it('renders the site name as the mono eyebrow', () => {
    renderHero();
    expect(screen.getByText('[ The Ascent ]')).toBeInTheDocument();
  });

  it('leads to the projects first, then to the GitHub profile', () => {
    renderHero();
    expect(screen.getByRole('link', { name: 'See the projects' })).toHaveAttribute(
      'href',
      '/#projects',
    );
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/AlessioBrillo',
    );
  });

  it('skips the entrance animation under reduced motion (ADR-0009)', () => {
    mockUseReducedMotion.mockReturnValue(true);
    const { container } = renderHero();
    expect(container.querySelector('h1')).not.toHaveStyle({ opacity: '0' });
  });
});
