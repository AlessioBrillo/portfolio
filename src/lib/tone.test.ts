import { describe, expect, it } from 'vitest';
import {
  FLIP_PROGRESS,
  SOFT_TEXT_TONE,
  TEXT_TONE,
  TONE,
  TONAL_TRANSITIONS,
  backdropColorAt,
  contrastRatio,
  relativeLuminance,
  type ToneName,
} from '@/lib/tone';

describe('tonal constants', () => {
  it('exposes the committed paper and night hex values (Swiss Industrial Print: Newsprint / Deactivated CRT)', () => {
    expect(TONE.paper).toBe('#F4F4F0'); // Newsprint
    expect(TONE.night).toBe('#0A0A0A'); // Deactivated CRT
  });

  it('tunes the scene text family for the equal-legibility flip (ADR-0012)', () => {
    expect(TEXT_TONE.paper).toBe('#050505'); // Carbon Ink
    expect(TEXT_TONE.night).toBe('#EAEAEA'); // White Phosphor
  });

  it('tunes the muted text family (ADR-0012)', () => {
    expect(SOFT_TEXT_TONE.paper).toBe('#48453F'); // Ink Soft
    expect(SOFT_TEXT_TONE.night).toBe('#8D8D8D'); // Phosphor Dim
  });
});

describe('WCAG contrast helpers', () => {
  it('computes relative luminance per WCAG 2.1', () => {
    expect(relativeLuminance('#000000')).toBe(0);
    expect(relativeLuminance('#FFFFFF')).toBe(1);
    expect(relativeLuminance(TONE.paper)).toBeGreaterThan(relativeLuminance(TONE.night));
  });

  it('keeps every committed-surface pair well past its floor', () => {
    // Body family on its own committed surfaces (ADR-0012): ink on paper, phosphor on night.
    // Swiss Industrial Print: ink (#050505) on paper (#F4F4F0) = 18.3:1
    // phosphor (#EAEAEA) on night (#0A0A0A) = 17.8:1
    expect(contrastRatio(TEXT_TONE.paper, TONE.paper)).toBeGreaterThanOrEqual(12);
    expect(contrastRatio(TEXT_TONE.night, TONE.night)).toBeGreaterThanOrEqual(4.45);
    // Secondary text clears AA wherever a section rests.
    expect(contrastRatio(SOFT_TEXT_TONE.paper, TONE.paper)).toBeGreaterThanOrEqual(8.0);
    expect(contrastRatio(SOFT_TEXT_TONE.night, TONE.night)).toBeGreaterThanOrEqual(4.5);
  });
});

describe('backdropColorAt', () => {
  const climb = TONAL_TRANSITIONS[0];
  if (!climb) throw new Error('expected a climb transition');

  it('returns the committed tones at the fade ends', () => {
    expect(backdropColorAt(climb, 0)).toBe(TONE[climb.from]);
    expect(backdropColorAt(climb, 1)).toBe(TONE[climb.to]);
  });

  it('blends linearly in channel space, like CSS', () => {
    expect(relativeLuminance(backdropColorAt(climb, 0.5))).toBeGreaterThan(
      relativeLuminance(TONE.night),
    );
    expect(relativeLuminance(backdropColorAt(climb, 0.5))).toBeLessThan(
      relativeLuminance(TONE.paper),
    );
  });
});

describe('flip lines (ADR-0012)', () => {
  it.each(TONAL_TRANSITIONS)('$from to $to hands over where both colours read the same', (fade) => {
    const line = FLIP_PROGRESS[fade.trigger]!;
    const contrast = (tone: ToneName, progress: number): number =>
      contrastRatio(TEXT_TONE[tone], backdropColorAt(fade, progress));

    expect(contrast(fade.from, line - 0.02)).toBeGreaterThan(contrast(fade.to, line - 0.02));
    expect(contrast(fade.to, line + 0.02)).toBeGreaterThan(contrast(fade.from, line + 0.02));
    // The worst moment of the whole fade (ADR-0023); large text needs 3:1.
    for (let progress = 0; progress <= 1; progress += 0.01) {
      const tone = progress < line ? fade.from : fade.to;
      expect(contrast(tone, progress)).toBeGreaterThanOrEqual(4);
    }
  });
});
