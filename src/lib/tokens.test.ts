import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it, expect } from 'vitest';
import { DURATION, EASE_OUT_EXPO, REVEAL_OFFSET_PX } from '@/lib/animation';
import { SOFT_TEXT_TONE, TEXT_TONE, TONE, contrastRatio } from '@/lib/tone';

/**
 * Verify JS motion and colour constants are internally consistent.
 *
 * These values must match the CSS custom properties in `src/styles/tokens.css`:
 *
 *   --duration-fast: 150ms     →  DURATION.fast = 150
 *   --duration-normal: 300ms   →  DURATION.normal = 300
 *   --duration-slow: 600ms     →  DURATION.slow = 600
 *   --ease-out-expo: 0.16,1,0.3,1  →  EASE_OUT_EXPO = [0.16, 1, 0.3, 1]
 *   --color-paper: #F4F4F0     →  TONE.paper = '#F4F4F0' (Newsprint)
 *   --color-night: #0A0A0A     →  TONE.night = '#0A0A0A' (Deactivated CRT)
 */
describe('design token sync (JS internal consistency)', () => {
  it('animation durations are positive', () => {
    expect(DURATION.fast).toBeGreaterThan(0);
    expect(DURATION.normal).toBeGreaterThan(DURATION.fast);
    expect(DURATION.slow).toBeGreaterThan(DURATION.normal);
  });

  it('easing curve has four components in [0, 1]', () => {
    expect(EASE_OUT_EXPO).toHaveLength(4);
    for (const v of EASE_OUT_EXPO) {
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThanOrEqual(1);
    }
  });

  it('reveal offset is a small positive pixel value', () => {
    expect(REVEAL_OFFSET_PX).toBeGreaterThan(0);
    expect(REVEAL_OFFSET_PX).toBeLessThan(50);
  });

  it('TONE colours are valid hex strings matching the Swiss Industrial Print spec', () => {
    expect(TONE.paper).toMatch(/^#[0-9a-fA-F]{6}$/);
    expect(TONE.night).toMatch(/^#[0-9a-fA-F]{6}$/);
    expect(TONE.paper).not.toBe(TONE.night);
    // Exact values from the Swiss Industrial Print spec (ADR-0021)
    expect(TONE.paper).toBe('#F4F4F0'); // Newsprint
    expect(TONE.night).toBe('#0A0A0A'); // Deactivated CRT
  });
});

const css = readFileSync(join(process.cwd(), 'src/styles/tokens.css'), 'utf8');
/** The first declaration is the theme value; forced colours override it further down. */
const token = (name: string): string => {
  const value = new RegExp(`--color-${name}: (#[0-9a-f]{6});`).exec(css)?.[1];
  if (!value) throw new Error(`--color-${name} is not a hex colour`);
  return value;
};

describe('contrast of the settled palette (ADR-0036)', () => {
  it.each([
    ['button label on red', token('paper-elevated'), token('accent')],
    ['text on paper', token('ink'), token('paper')],
    ['secondary text on paper', token('ink-soft'), token('paper')],
    ['text on night', token('phosphor'), token('night')],
    ['secondary text on night', token('phosphor-dim'), token('night')],
    // `bg-ink/10` over paper
    ['inline code', token('ink'), '#DCDCD9'],
  ])('%s clears AA', (_name, text, surface) => {
    expect(contrastRatio(text, surface)).toBeGreaterThanOrEqual(4.5);
  });

  it('red is visible as a line on both tones, but never sets text', () => {
    expect(contrastRatio(token('accent'), token('paper'))).toBeGreaterThanOrEqual(3);
    expect(contrastRatio(token('accent'), token('night'))).toBeGreaterThanOrEqual(3);
    const offenders = readdirSync(join(process.cwd(), 'src'), { recursive: true })
      .map(String)
      .filter((file) => file.endsWith('.tsx') && !file.endsWith('.test.tsx'))
      .filter((file) =>
        readFileSync(join(process.cwd(), 'src', file), 'utf8').includes('text-accent'),
      );
    expect(offenders).toEqual([]);
  });

  it('the JS tones mirror the tokens', () => {
    const pairs = [
      [TONE.paper, 'paper'],
      [TONE.night, 'night'],
      [TEXT_TONE.paper, 'ink'],
      [TEXT_TONE.night, 'phosphor'],
      [SOFT_TEXT_TONE.paper, 'ink-soft'],
      [SOFT_TEXT_TONE.night, 'phosphor-dim'],
    ] as const;
    for (const [value, name] of pairs) expect(value.toLowerCase()).toBe(token(name));
  });
});
