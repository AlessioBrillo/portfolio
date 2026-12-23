import { describe, expect, it } from 'vitest';
import { COPY } from '@/content/copy';
import { getProjectEntries } from '@/content/projects';
import { getSportEntries } from '@/content/sky';
import { getWhoStatements } from '@/content/who';
import { LOCALES, localizedPath, stripLocale } from '@/lib/locale';

describe('localized paths', () => {
  it.each([
    ['/', '/', '/en'],
    ['/work/the-ascent', '/work/the-ascent', '/en/work/the-ascent'],
  ])('maps %s to one URL per language and back', (path, it_, en) => {
    expect(localizedPath('it', path)).toBe(it_);
    expect(localizedPath('en', path)).toBe(en);
    for (const locale of LOCALES) expect(stripLocale(localizedPath(locale, path))).toBe(path);
  });

  it('only strips a whole /en segment', () => {
    expect(stripLocale('/en/')).toBe('/');
    expect(stripLocale('/energy/x')).toBe('/energy/x');
  });
});

/** Every string leaf of a value. */
function strings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  return value && typeof value === 'object' ? Object.values(value).flatMap(strings) : [];
}

describe('translations', () => {
  it('leaves no interface string empty', () => {
    for (const locale of LOCALES) {
      for (const text of strings(COPY[locale])) expect(text.trim()).not.toBe('');
    }
  });

  it('covers the same entries in both languages, with different prose', () => {
    for (const get of [getProjectEntries, getSportEntries, getWhoStatements]) {
      const [it_, en] = [get('it'), get('en')];
      expect(it_.map((entry) => entry.id)).toEqual(en.map((entry) => entry.id));
      it_.forEach((entry, index) => expect(entry.line).not.toBe(en[index]!.line));
    }
  });
});
