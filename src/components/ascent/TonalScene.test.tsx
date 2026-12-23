import { act, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { ReactElement } from 'react';
import { TonalScene } from '@/components/ascent/TonalScene';
import { useSceneTone } from '@/components/ascent/tone-context';
import { TONE } from '@/lib/tone';

// The tonal engine reads live layout and writes the backdrop colour (ADR-0026);
// stub the hook to keep scroll geometry out of jsdom.
vi.mock('@/hooks/useSceneTonePublisher', () => ({
  useSceneTonePublisher: vi.fn(),
}));

import { useSceneTonePublisher } from '@/hooks/useSceneTonePublisher';

function ToneProbe(): ReactElement {
  return <p data-testid="probe">{useSceneTone().tone}</p>;
}

/** What the scroll engine does when the climb passes its flip line. */
function publishNight(): void {
  act(() => vi.mocked(useSceneTonePublisher).mock.lastCall![0].onToneChange('night'));
}

describe('TonalScene', () => {
  it('renders children', () => {
    render(
      <TonalScene>
        <span>inside the scene</span>
      </TonalScene>,
    );
    expect(screen.getByText('inside the scene')).toBeInTheDocument();
  });

  it('renders a fixed, decorative backdrop with flight-backdrop class', () => {
    const { container } = render(
      <TonalScene>
        <span>content</span>
      </TonalScene>,
    );
    const backdrop = container.querySelector('.flight-backdrop');
    expect(backdrop).toBeInTheDocument();
    expect(backdrop).toHaveAttribute('aria-hidden');
    expect(backdrop).toHaveClass('flight-backdrop');
    expect(backdrop).toHaveClass('pointer-events-none');
    expect(backdrop).toHaveClass('fixed');
    expect(backdrop).toHaveClass('inset-0');
    expect(backdrop).toHaveClass('-z-10');
  });

  it('paints the backdrop below all page content (negative z, no wrapper stacking context)', () => {
    const { container } = render(
      <TonalScene>
        <span>content</span>
      </TonalScene>,
    );
    // The backdrop's z-index resolves against the root stacking context (the
    // scene's wrapper divs are z-auto and create no context), so a negative
    // value paints it above the body background but below every in-flow
    // element -- solid bands outside the scene (Contact, Footer) must be able
    // to cover it. A z-0 backdrop would paint above static siblings and
    // silently cover the night landing (gated in e2e by pixel sampling).
    const backdrop = container.querySelector('.pointer-events-none.fixed.inset-0');
    expect(backdrop).toHaveClass('-z-10');
  });

  it('shows children above the backdrop in the z-stack', () => {
    render(
      <TonalScene>
        <span>front content</span>
      </TonalScene>,
    );
    const content = screen.getByText('front content');
    const parent = content.closest('.relative');
    expect(parent).toHaveClass('z-20');
  });

  it('publishes the scene tone to children without re-painting the CSS-owned backdrop', () => {
    const { container } = render(
      <TonalScene>
        <ToneProbe />
      </TonalScene>,
    );

    expect(screen.getByTestId('probe')).toHaveTextContent('paper');
    publishNight();
    expect(screen.getByTestId('probe')).toHaveTextContent('night');

    // React owns the seed colour only; the engine paints the backdrop after
    // mount, so a state flip must never snap it back to a React-driven value.
    const backdrop = container.querySelector('.flight-backdrop');
    expect(backdrop).toHaveClass('flight-backdrop');
    // The backdrop should NOT have a React-driven backgroundColor inline style:
    // the engine owns it after mount.
    expect(backdrop).not.toHaveStyle({ backgroundColor: TONE.paper });
  });
});
