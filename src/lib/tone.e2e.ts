/**
 * E2E verification constants — only used by Playwright tests.
 *
 * Kept separate from `tone.ts` so the production bundle does not include
 * test-only verification data (flip progress maps, rendered tone values).
 */
import { FLIP_PROGRESS } from './tone';

/** Flip lines per transition trigger, the section each fade flies into. */
export const E2E_FLIP_PROGRESS = FLIP_PROGRESS;

/** Actual rendered text tones (from CSS tokens / tone-context): ink on paper, phosphor on night. */
export const RENDERED_TEXT_TONES = {
  paper: 'rgb(5, 5, 5)',
  night: 'rgb(234, 234, 234)',
} as const;

/** Actual rendered muted tones: ink-soft on paper, phosphor-dim on night. */
export const RENDERED_MUTED_TONES = {
  paper: 'rgb(72, 69, 63)',
  night: 'rgb(141, 141, 141)',
} as const;

/** Density of the blend-fraction sweep (0.05 .. 0.95, step 0.1, plus both flip lines +/- 0.03). */
export const SWEEP_STEP = 0.1;

/** Margin around flip lines for before/after sampling, wide enough for scroll positioning variance. */
export const SOFT_FLIP_MARGIN = 0.05;

/** WCAG AA contrast threshold for normal text. */
export const AA_NORMAL_TEXT = 4.5;

/** WCAG AA contrast threshold for large text. */
export const AA_LARGE_TEXT = 3;

/** Bounded floor for the muted family while a crossfade is in progress (ADR-0012). */
export const MUTED_FLOOR = 1.2;

/**
 * Body floor near a flip line (ADR-0023). Equal-legibility placement is the
 * maximin optimum, and with the brutalist palette that optimum is ~4.06 —
 * so within a small window around each body flip the gate is 4.0, and 4.5
 * everywhere else. Large-text AA (3.0) holds with margin throughout.
 */
export const BODY_NEAR_FLIP_FLOOR = 4.0;

/**
 * Blend distance around a body flip where the near-flip floor replaces AA.
 * Past the line the winning family climbs back toward AA gradually (4.5 is
 * recovered ~0.065 past the line), so the window covers recovery plus
 * scroll-positioning variance. Samples outside it gate strict AA.
 */
export const BODY_FLIP_WINDOW = 0.08;

/** Every crossfade of the page. */
export const TRANSITION_TRIGGERS = ['projects', 'beyond'] as const;

/** Expected heading tones before/after the body flip of each window. */
export const EXPECTED_HEADING: Record<string, { before: string; after: string }> = {
  projects: { before: RENDERED_TEXT_TONES.paper, after: RENDERED_TEXT_TONES.night },
  beyond: { before: RENDERED_TEXT_TONES.night, after: RENDERED_TEXT_TONES.paper },
};

/** Expected muted tones before the first flip and after the last one of each window. */
export const EXPECTED_MUTED: Record<string, { before: string; after: string }> = {
  projects: { before: RENDERED_MUTED_TONES.paper, after: RENDERED_MUTED_TONES.night },
  beyond: { before: RENDERED_MUTED_TONES.night, after: RENDERED_MUTED_TONES.paper },
};
