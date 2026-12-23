import { describe, expect, it } from 'vitest';
import { NIGHT_SECTIONS, SECTION_ORDER, TONAL_TRANSITIONS } from '@/lib/flight-profile';
import { FLIP_PROGRESS, TONE, backdropColorAt } from '@/lib/tone';
import { tonalStateAt, windowProgress, type TriggerTops } from '@/lib/tonal-state';

const VH = 1000;
const [CLIMB, DESCENT] = TONAL_TRANSITIONS;
const PAPER = { color: TONE.paper, tone: 'paper', blending: false };
const NIGHT = { color: TONE.night, tone: 'night', blending: false };

/** Viewport `top` of a trigger that sits at `progress` through its window. */
const topAt = (progress: number): number => VH - progress * (VH / 2);
/** Both triggers below the fold, then overrides. */
const tops = (overrides: TriggerTops = {}): TriggerTops => ({
  projects: 9e3,
  beyond: 9e3,
  ...overrides,
});

describe('page structure', () => {
  it('climbs once, descends once, and only ever rests on paper or night', () => {
    expect(TONAL_TRANSITIONS.map(({ from, to }) => [from, to])).toEqual([
      ['paper', 'night'],
      ['night', 'paper'],
    ]);
    // windowProgress hardcodes this geometry; the declared strings must agree.
    for (const { start, end } of TONAL_TRANSITIONS) {
      expect([start, end]).toEqual(['top bottom', 'top center']);
    }
  });

  it('gives every section below a trigger the tone it declares', () => {
    const reached = (index: number): TriggerTops =>
      Object.fromEntries(
        TONAL_TRANSITIONS.map(({ trigger }) => [
          trigger,
          SECTION_ORDER.indexOf(trigger) <= index ? VH * 0.3 : 9e3,
        ]),
      );
    SECTION_ORDER.slice(0, -1).forEach((id, index) => {
      const { tone, color } = tonalStateAt(reached(index), VH, false);
      const expected = NIGHT_SECTIONS.has(id) ? 'night' : 'paper';
      expect([id, tone, color]).toEqual([id, expected, TONE[expected]]);
    });
  });
});

describe('windowProgress', () => {
  it('runs from the viewport bottom to its centre, clamped and linear', () => {
    expect(windowProgress(VH + 400, VH)).toBe(0);
    expect(windowProgress(VH, VH)).toBe(0);
    expect(windowProgress(topAt(0.25), VH)).toBeCloseTo(0.25, 10);
    expect(windowProgress(VH / 2, VH)).toBe(1);
    expect(windowProgress(-300, VH)).toBe(1);
  });
});

describe('tonalStateAt (full motion)', () => {
  it('blends through both windows', () => {
    expect(tonalStateAt(tops(), VH, false)).toEqual(PAPER);
    expect(tonalStateAt(tops({ projects: topAt(0.5) }), VH, false).color).toBe(
      backdropColorAt(CLIMB!, 0.5),
    );
    expect(tonalStateAt(tops({ projects: 0 }), VH, false)).toEqual(NIGHT);
    expect(tonalStateAt(tops({ projects: 0, beyond: topAt(0.5) }), VH, false).color).toBe(
      backdropColorAt(DESCENT!, 0.5),
    );
    expect(tonalStateAt(tops({ projects: 0, beyond: 0 }), VH, false)).toEqual(PAPER);
  });

  it('flips the text at the equal-legibility line, and only blends inside the window', () => {
    const line = FLIP_PROGRESS.projects!;
    const at = (progress: number): ReturnType<typeof tonalStateAt> =>
      tonalStateAt(tops({ projects: topAt(progress) }), VH, false);
    expect(at(line - 0.01)).toMatchObject({ tone: 'paper', blending: true });
    expect(at(line + 0.01)).toMatchObject({ tone: 'night', blending: true });
    expect(at(0).blending).toBe(false);
    expect(at(1).blending).toBe(false);
  });

  it('treats a trigger missing from the page as not yet reached', () => {
    expect(tonalStateAt({ projects: 0 }, VH, false)).toEqual(NIGHT);
  });
});

describe('tonalStateAt (reduced motion)', () => {
  it('switches everything at the body line and never paints a blend', () => {
    const body = FLIP_PROGRESS.projects!;
    for (let progress = 0; progress <= 1; progress += 0.05) {
      const state = tonalStateAt(tops({ projects: topAt(progress) }), VH, true);
      expect(state).toEqual(progress < body ? PAPER : NIGHT);
    }
  });
});
