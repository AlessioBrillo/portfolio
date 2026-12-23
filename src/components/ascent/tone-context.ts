import { createContext, useContext } from 'react';
import type { ToneName } from '@/lib/tone';

/** The text family that is readable on the live backdrop (ADR-0011). */
export interface SceneTone {
  readonly tone: ToneName;
}

/** Outside a scene everything reads as paper. */
export const SceneToneContext = createContext<SceneTone>({ tone: 'paper' });

/**
 * Secondary text per tone. While the backdrop blends, `flight.css` replaces it
 * with the main text colour, because no secondary colour is readable on the
 * greys in between (ADR-0034).
 */
export const SCENE_SOFT_TEXT: Record<ToneName, string> = {
  paper: 'text-ink-soft',
  night: 'text-phosphor-dim',
};

export function useSceneTone(): SceneTone {
  return useContext(SceneToneContext);
}
