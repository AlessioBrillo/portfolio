import type { SectionId } from '@/types/domain';
import type { ToneName } from '@/lib/tone';

/**
 * Single source of truth for the page structure (ADR-0030): section order,
 * where the backdrop changes tone, and which sections rest on night.
 */

/** Section order, top to bottom: who I am, what I build, what else I do, how to reach me. */
export const SECTION_ORDER: readonly SectionId[] = [
  'hero',
  'about',
  'projects',
  'beyond',
  'contact',
];

interface TonalTransition {
  readonly trigger: SectionId;
  readonly from: ToneName;
  readonly to: ToneName;
  readonly start: string;
  readonly end: string;
}

/**
 * Two direct crossfades. Each ends when the incoming heading reaches the
 * viewport centre, so a section reached by scroll or by anchor always rests on
 * a committed tone, never on the grey in between.
 */
export const TONAL_TRANSITIONS: readonly TonalTransition[] = [
  { trigger: 'projects', from: 'paper', to: 'night', start: 'top bottom', end: 'top center' },
  { trigger: 'beyond', from: 'night', to: 'paper', start: 'top bottom', end: 'top center' },
];

/** Sections that rest on night: the cruise and the landing (Contact paints its own). */
export const NIGHT_SECTIONS: ReadonlySet<SectionId> = new Set<SectionId>(['projects', 'contact']);

/** Sections followed by a crossfade: they fill the viewport, or they would rest on the blend. */
export const FADE_AFTER: ReadonlySet<SectionId> = new Set(
  TONAL_TRANSITIONS.map(({ trigger }) => SECTION_ORDER[SECTION_ORDER.indexOf(trigger) - 1]!),
);
