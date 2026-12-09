/**
 * Builds a label from the length of a content module instead of hardcoding it.
 *
 * Section eyebrows used to ship stale numbers ("6 PIECES" with five tiles,
 * "N RECORDS" as a literal placeholder). Deriving the label from the data makes
 * the count impossible to desync; `src/sections/home-truth.test.tsx` gates it.
 */
export function countLabel(count: number, singular: string, plural?: string): string {
  return `${count} ${count === 1 ? singular : (plural ?? `${singular}S`)}`;
}
