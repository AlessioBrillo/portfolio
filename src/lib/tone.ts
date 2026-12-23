import { TONAL_TRANSITIONS } from '@/lib/flight-profile';

/**
 * Tonal model for the flight (the signature crossfade).
 *
 * This module holds the *declarative* description of the journey — the two
 * primary surfaces and the sequence of crossfades between them. The actual colour
 * interpolation (including the reduced-motion instant switch) is driven by
 * `tonalStateAt` in `useSceneTonePublisher` (ADR-0026); the transition map lives in
 * `flight-profile.ts` (single source of truth). Colour mixing happens only here,
 * in the pure helpers used to compute the flip lines.
 */

/** The two surfaces the backdrop moves between; they mirror the CSS tokens. */
export const TONE = {
  paper: '#F4F4F0', // Newsprint - matches --color-paper
  night: '#0A0A0A', // Deactivated CRT - matches --color-night
} as const;

export type ToneName = keyof typeof TONE;

/** Main text: `--color-ink` / `--color-phosphor`. */
export const TEXT_TONE = {
  paper: '#050505', // Carbon Ink
  night: '#EAEAEA', // White Phosphor
} as const;

/** Secondary text at rest: `--color-ink-soft` / `--color-phosphor-dim`. */
export const SOFT_TEXT_TONE = {
  paper: '#48453F', // Ink Soft
  night: '#8D8D8D', // Phosphor Dim
} as const;

/** One scroll-driven crossfade, declared in `flight-profile.ts`. */
export type TonalTransition = (typeof TONAL_TRANSITIONS)[number];

export { TONAL_TRANSITIONS };

/** The flip line of every crossfade, by trigger: where the text changes family. */
export const FLIP_PROGRESS: Readonly<Record<string, number>> = Object.fromEntries(
  TONAL_TRANSITIONS.map((transition) => [transition.trigger, flipProgress(transition)]),
);

function hexToRgb(hex: string): readonly [number, number, number] {
  const clean = hex.replace('#', '');
  return [
    Number.parseInt(clean.slice(0, 2), 16),
    Number.parseInt(clean.slice(2, 4), 16),
    Number.parseInt(clean.slice(4, 6), 16),
  ];
}

function linearize(channel: number): number {
  const c = channel / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

/** Relative luminance of an `#RRGGBB` colour, per WCAG 2.1. */
export function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex);
  return 0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b);
}

/** WCAG 2.1 contrast ratio between two `#RRGGBB` colours (1..21). */
export function contrastRatio(a: string, b: string): number {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  const [hi, lo] = la >= lb ? [la, lb] : [lb, la];
  return (hi + 0.05) / (lo + 0.05);
}

/**
 * The backdrop colour at blend fraction `progress` of a transition — linear
 * interpolation in sRGB channels, exactly what CSS paints every frame, so
 * computed flip lines match the rendered blend.
 */
export function backdropColorAt(transition: TonalTransition, progress: number): string {
  const from = hexToRgb(TONE[transition.from]);
  const to = hexToRgb(TONE[transition.to]);
  const rgb = from.map((v, i) => Math.round(v + (to[i]! - v) * progress));
  return `#${rgb.map((v) => v.toString(16).padStart(2, '0')).join('')}`.toUpperCase();
}

/**
 * The blend fraction where the two text tones of a pair are *equally
 * legible* against the live backdrop — past that point the incoming tone is
 * strictly more legible (ADR-0012). Bisection on the signed contrast
 * difference, which is strictly decreasing across the fade: the outgoing
 * tone loses legibility as the backdrop approaches the incoming tone.
 *
 * A fade toward night hands over from ink to phosphor, a fade toward paper the
 * other way round.
 */
export function flipProgress(transition: TonalTransition): number {
  const outgoing = TEXT_TONE[transition.from];
  const incoming = TEXT_TONE[transition.to];
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 64; i += 1) {
    const mid = (lo + hi) / 2;
    const backdrop = backdropColorAt(transition, mid);
    if (contrastRatio(outgoing, backdrop) > contrastRatio(incoming, backdrop)) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}
