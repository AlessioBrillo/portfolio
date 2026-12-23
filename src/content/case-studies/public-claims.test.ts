import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

function read(...parts: string[]): string {
  return readFileSync(join(process.cwd(), ...parts), 'utf8');
}

/** Claims the author cannot back up today ; keep public copy to what is verifiable. */
const FORBIDDEN = [
  /(have|earned|hold|with) (a|the|my|an) (VDS|ultralight) licence/i,
  /(ho|preso|ottenuto) (la|una) licenza/i,
  /fly (small|ultralight)/i,
  /I fly /i,
  /student of AI and physics/i,
  /trained a transformer from scratch/i,
  /italian[- ]language corpus/i,
];

const PUBLIC_FILES = [
  ['index.html'],
  ['README.md'],
  ['src', 'lib', 'site.ts'],
  ['src', 'content', 'who.ts'],
  ['src', 'content', 'sky.ts'],
  ['src', 'content', 'copy.ts'],
  ['src', 'content', 'projects.ts'],
  ['src', 'sections', 'Hero.tsx'],
  ['src', 'content', 'case-studies', 'work-the-ascent.mdx'],
  ['src', 'content', 'case-studies', 'work-the-ascent.it.mdx'],
];

describe('truthful public claims', () => {
  it.each(PUBLIC_FILES)('%s makes no claim the author cannot back up', (...parts) => {
    const text = read(...parts);
    for (const claim of FORBIDDEN) {
      expect(text, `${parts.join('/')} matches ${claim}`).not.toMatch(claim);
    }
  });

  it('the self-referential study no longer states stale facts about the repo', () => {
    const text = read('src', 'content', 'case-studies', 'work-the-ascent.mdx');
    for (const stale of ['12 immutable ADRs', 'Geist', '80%', 'native CSS', 'useTonalEngine']) {
      expect(text).not.toContain(stale);
    }
    expect(text).toContain('ADR-0026');
  });
});
