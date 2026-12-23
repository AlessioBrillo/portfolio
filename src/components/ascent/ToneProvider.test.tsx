import { render, screen } from '@testing-library/react';
import type { ReactElement } from 'react';
import { expect, it } from 'vitest';
import { ToneProvider } from '@/components/ascent/ToneProvider';
import { useSceneTone } from '@/components/ascent/tone-context';

function Probe(): ReactElement {
  return <p>{useSceneTone().tone}</p>;
}

it('reads paper outside a scene and the provided tone inside one', () => {
  render(
    <>
      <Probe />
      <ToneProvider initialTone="night">
        <Probe />
      </ToneProvider>
    </>,
  );
  expect(screen.getAllByText(/paper|night/).map((node) => node.textContent)).toEqual([
    'paper',
    'night',
  ]);
});
