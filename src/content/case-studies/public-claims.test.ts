import { readdirSync, readFileSync } from 'node:fs';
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
  ['src', 'content', 'start.ts'],
  ['src', 'content', 'case-studies', 'registry.ts'],
  ...readdirSync(join(process.cwd(), 'src', 'content', 'case-studies'))
    .filter((name) => name.endsWith('.mdx'))
    .map((name) => ['src', 'content', 'case-studies', name]),
];

/** What each project page must keep saying until the repository's README stops saying it. */
const LIMITS: ReadonlyArray<readonly [string, RegExp]> = [
  ['work-averyn.mdx', /No feature has been verified on a real phone/],
  ['work-averyn.it.mdx', /Nessuna funzione è ancora verificata su un telefono reale/],
  ['work-synapse-24.mdx', /not a medical device[^]*never run on a real board/],
  ['work-synapse-24.it.mdx', /non un dispositivo medico[^]*mai girato su una scheda reale/],
  ['work-dominus.mdx', /is not on sale/],
  ['work-dominus.it.mdx', /non è in vendita/],
  ['ai-from-gradient-to-transformer.mdx', /Nobody outside has reproduced/],
  ['ai-from-gradient-to-transformer.it.mdx', /Nessuno all'esterno ha ancora riprodotto/],
];

describe('truthful public claims', () => {
  it.each(PUBLIC_FILES)('%s makes no claim the author cannot back up', (...parts) => {
    const text = read(...parts);
    for (const claim of FORBIDDEN) {
      expect(text, `${parts.join('/')} matches ${claim}`).not.toMatch(claim);
    }
  });

  it.each(LIMITS)('%s states its limits', (name, limit) => {
    expect(read('src', 'content', 'case-studies', name)).toMatch(limit);
  });

  it('the self-referential study no longer states stale facts about the repo', () => {
    const text = read('src', 'content', 'case-studies', 'work-the-ascent.mdx');
    for (const stale of ['12 immutable ADRs', 'Geist', '80%', 'native CSS', 'useTonalEngine']) {
      expect(text).not.toContain(stale);
    }
    expect(text).toContain('ADR-0026');
  });
});
