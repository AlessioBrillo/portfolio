import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ToneProvider } from '@/components/ascent/ToneProvider';
import { AltitudeGauge } from '@/components/navigation/AltitudeGauge';

// Mock the lazy-loaded TonalScene to return the actual component synchronously in tests
vi.mock('@/components/ascent/TonalScene', () => ({
  TonalScene: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="tonal-scene">{children}</div>
  ),
}));

const mockUseCurrentSection = vi.fn();
const mockUseReducedMotion = vi.fn();
const mockUseAltitudeProfile = vi.fn();
const mockUseScrollProgress = vi.fn();

vi.mock('@/hooks/useCurrentSection', () => ({
  useCurrentSection: (...args: unknown[]) => mockUseCurrentSection(...args),
}));

vi.mock('@/hooks/useReducedMotion', () => ({
  useReducedMotion: (...args: unknown[]) => mockUseReducedMotion(...args),
}));

vi.mock('@/hooks/useAltitudeProfile', () => ({
  useAltitudeProfile: () => mockUseAltitudeProfile(),
}));

vi.mock('@/hooks/useScrollProgress', () => ({
  useScrollProgress: () => mockUseScrollProgress(),
}));

describe('AltitudeGauge', () => {
  beforeEach(() => {
    mockUseAltitudeProfile.mockReturnValue(0);
    mockUseScrollProgress.mockReturnValue(0);
  });

  it('names one stop per section, in page order', () => {
    mockUseCurrentSection.mockReturnValue(null);
    render(<AltitudeGauge />);
    expect(screen.getByRole('navigation', { name: 'Altitude gauge' })).toBeInTheDocument();
    expect(screen.getAllByRole('button').map((button) => button.textContent)).toEqual([
      'Start',
      'About',
      'Projects',
      'Beyond',
      'Contact',
    ]);
  });

  it.each([
    [null, 0],
    ['hero', 0],
    ['projects', 2],
    ['contact', 4],
  ])('lights the stop of the current section (%s)', (section, index) => {
    mockUseCurrentSection.mockReturnValue(section);
    render(<AltitudeGauge />);
    const lit = screen.getAllByRole('button').map((b) => b.getAttribute('aria-current') === 'step');
    expect(lit).toEqual([0, 1, 2, 3, 4].map((i) => i === index));
  });

  it('scrolls smoothly to a stop by default', () => {
    mockUseCurrentSection.mockReturnValue(null);
    mockUseReducedMotion.mockReturnValue(false);
    const scrollIntoView = vi.fn();
    const section = { scrollIntoView } as unknown as HTMLElement;
    const spy = vi.spyOn(document, 'getElementById').mockReturnValue(section);
    render(<AltitudeGauge />);
    fireEvent.click(screen.getByRole('button', { name: 'Projects' }));
    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth', block: 'start' });
    spy.mockRestore();
  });

  it('scrolls with native behaviour under reduced motion', () => {
    mockUseCurrentSection.mockReturnValue(null);
    mockUseReducedMotion.mockReturnValue(true);
    const scrollIntoView = vi.fn();
    const section = { scrollIntoView } as unknown as HTMLElement;
    const spy = vi.spyOn(document, 'getElementById').mockReturnValue(section);
    render(<AltitudeGauge />);
    fireEvent.click(screen.getByRole('button', { name: 'Contact' }));
    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: 'auto', block: 'start' });
    spy.mockRestore();
  });

  it('fills the altitude track to the current flight position', () => {
    mockUseCurrentSection.mockReturnValue(null);
    mockUseAltitudeProfile.mockReturnValue(0.6);
    render(<AltitudeGauge />);
    expect(screen.getByTestId('gauge-altitude-fill')).toHaveStyle({ height: '60%' });
  });

  it('renders the mobile journey progress bar', () => {
    mockUseCurrentSection.mockReturnValue(null);
    mockUseScrollProgress.mockReturnValue(0.25);
    render(<AltitudeGauge />);
    expect(screen.getByTestId('gauge-progress-fill')).toHaveStyle({ width: '25%' });
  });

  it('follows the live scene tone for label colour on a blend section (ADR-0011)', () => {
    mockUseCurrentSection.mockReturnValue('beyond');
    render(
      <ToneProvider initialTone="night">
        <AltitudeGauge />
      </ToneProvider>,
    );
    const buttons = screen.getAllByRole('button');
    expect(buttons[0]).toHaveClass('text-phosphor-dim');
    expect(buttons[0]).not.toHaveClass('text-phosphor');
  });

  it('keeps night label chrome at contact even when the scene reads paper', () => {
    mockUseCurrentSection.mockReturnValue('contact');
    render(
      <ToneProvider initialTone="paper">
        <AltitudeGauge />
      </ToneProvider>,
    );
    const buttons = screen.getAllByRole('button');
    expect(buttons[0]).toHaveClass('text-phosphor-dim');
  });
});
