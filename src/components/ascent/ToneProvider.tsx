import { useMemo, type ReactElement, type ReactNode } from 'react';
import type { ToneName } from '@/lib/tone';
import { SceneToneContext } from './tone-context';

/** Mounts a scene tone without the scroll engine, for tests. */
export function ToneProvider({
  children,
  initialTone = 'paper',
}: {
  children: ReactNode;
  initialTone?: ToneName;
}): ReactElement {
  const value = useMemo(() => ({ tone: initialTone }), [initialTone]);
  return <SceneToneContext value={value}>{children}</SceneToneContext>;
}
