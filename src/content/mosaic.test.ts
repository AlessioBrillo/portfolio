import { describe, expect, it } from 'vitest';
import { getMosaicEntries } from '@/content/mosaic';
import { SECTION_ORDER } from '@/lib/altitude';

/** Anchors may only point at sections that actually exist on the page. */
const SECTION_ANCHORS = new Set(SECTION_ORDER.map((id) => `#${id}`));

/** First-class app routes are valid mosaic destinations alongside studies. */
const APP_ROUTES = new Set(['/archive', '/privacy', '/legal']);

describe('mosaic content module', () => {
  it('exposes at least five curated entries', () => {
    expect(getMosaicEntries().length).toBeGreaterThanOrEqual(5);
  });

  it('uses unique ids', () => {
    const ids = getMosaicEntries().map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('resolves every tile to a destination', () => {
    for (const entry of getMosaicEntries()) {
      expect(entry.href).toBeDefined();
    }
  });

  it('links every route href to a study or a first-class app route', () => {
    const routeHrefs = getMosaicEntries()
      .map((e) => e.href)
      .filter((href): href is string => href !== undefined && !href.startsWith('#'));
    expect(routeHrefs.length).toBeGreaterThan(0);
    for (const href of routeHrefs) {
      const isStudy = /^\/[a-z0-9-]+\/[a-z0-9-]+$/.test(href);
      expect(isStudy || APP_ROUTES.has(href)).toBe(true);
    }
  });

  it('links every anchor href to a section that exists on the page', () => {
    const anchorHrefs = getMosaicEntries()
      .map((e) => e.href)
      .filter((href): href is string => href !== undefined && href.startsWith('#'));
    expect(anchorHrefs.length).toBeGreaterThan(0);
    for (const href of anchorHrefs) {
      expect(SECTION_ANCHORS.has(href)).toBe(true);
    }
  });

  it('points the studies entry at the published self-referential study', () => {
    const studies = getMosaicEntries().find((e) => e.id === 'ai-physics');
    expect(studies?.href).toBe('/work/the-ascent');
  });

  it('points the sky entry at its on-page band, not a study', () => {
    const sky = getMosaicEntries().find((e) => e.id === 'sky');
    expect(sky?.href).toBe('#sky-sport');
  });

  it('does not expose a mutable live array to callers', () => {
    expect(Object.isFrozen(getMosaicEntries())).toBe(false);
    const first = getMosaicEntries()[0]!;
    expect(Object.isFrozen(first)).toBe(true);
  });
});
