import type { ImageAsset, WhoStatement } from '@/types/domain';

/**
 * The who band (01). Three adjectives made concrete, not listed — each line
 * shows the trait through something the author actually does.
 */
const WHO_STATEMENTS: readonly WhoStatement[] = [
  {
    id: 'enterprising',
    title: 'Enterprising',
    line: 'I build in the open: a sports tracker, firmware for a research wristband, and this site.',
  },
  {
    id: 'adventurous',
    title: 'Adventurous',
    line: 'Flying is the long-term goal behind this site: a future ultralight licence. Tennis and mountain biking fill the rest of the week.',
  },
  {
    id: 'curious',
    title: 'Curious',
    line: 'Small transformers and what they learn, studied by training them and reading the results.',
  },
];

/**
 * The portrait slot. No photograph is committed: synthetic test images were
 * removed because presenting them as a real portrait was misleading. Until an
 * author-owned photo is generated through `npm run images` (see
 * docs/content/photos.md), the asset carries only the honest label that
 * `ImageBlock` renders in place of an image.
 */
const PORTRAIT: ImageAsset = {
  alt: 'Portrait photo pending',
};

/** The three character statements, as an immutable snapshot. */
export function getWhoStatements(): readonly WhoStatement[] {
  return WHO_STATEMENTS.map((statement) => Object.freeze({ ...statement }));
}

/** The portrait slot: a labelled placeholder until a real photo lands. */
export function getWhoPortrait(): ImageAsset {
  return Object.freeze({ ...PORTRAIT });
}
