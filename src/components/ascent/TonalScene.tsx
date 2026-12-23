import { useMemo, useRef, useState } from 'react';
import type { ReactElement, ReactNode } from 'react';
import { type ToneName } from '@/lib/tone';
import { SceneToneContext } from './tone-context';
import { useSceneTonePublisher } from '@/hooks/useSceneTonePublisher';

interface TonalSceneProps {
  children: ReactNode;
}

/**
 * The flight's tonal backdrop: a single fixed surface whose colour flies from
 * `paper` (ground) up to `night` (cruise) and back down to `paper`
 * (descent) as the user scrolls. Contact paints its own solid night outside the scene.
 *
 * The blend is driven by `useSceneTonePublisher` (ADR-0026), which maps each
 * transition trigger's scroll position to the backdrop colour; the transition
 * map lives in `@/lib/flight-profile`. React only renders the seed colour --
 * once mounted, the engine owns the backdrop element's paint, so the scene state
 * must never re-render it (that would snap the blend back to the seed). The
 * backdrop starts on `paper` (CSS seed) so there is no flash before JS runs.
 *
 * The scene's current tone is published through `SceneToneContext` (ADR-0011):
 * scene bands read it for their text colour, so text stays legible while the
 * backdrop blends instead of sitting on a static per-band tone.
 *
 * **Stacking contract:** the backdrop must paint *behind all page content*,
 * not just behind the scene's own children. The wrapper divs carry no
 * `z-index`, so they do not create a stacking context -- the backdrop's
 * `z-index: -10` therefore resolves against the root stacking context, where
 * negative values paint above the body's paper background but below every
 * in-flow element. Scene bands (`surface="scene"`, transparent) show the
 * backdrop through them, while solid bands rendered *outside* the scene
 * (Contact, Footer) paint their own background over it.
 */
export function TonalScene({ children }: TonalSceneProps): ReactElement {
  const backdropRef = useRef<HTMLDivElement>(null);
  const [tone, setTone] = useState<ToneName>('paper');

  useSceneTonePublisher({
    backdropRef,
    onToneChange: setTone,
  });

  const readonlyValue = useMemo(() => ({ tone }), [tone]);

  return (
    <SceneToneContext.Provider value={readonlyValue}>
      <div className="relative">
        <div
          ref={backdropRef}
          aria-hidden
          data-testid="tonal-backdrop"
          data-tonal-backdrop="root"
          className="flight-backdrop pointer-events-none fixed inset-0 -z-10"
        />
        {/* Above the bands that follow the scene (their content is z-10), so the
              fixed top bar and its menu also cover Contact. */}
        <div className="relative z-20">{children}</div>
      </div>
    </SceneToneContext.Provider>
  );
}
