import type { ProjectEntry } from '@/types/domain';

/**
 * The work & school band (04): real repositories, each with an honest status.
 * The status wording mirrors the repository's own README/description; update
 * it here when the project moves on. Ids are stable anchors for tests.
 */
const PROJECT_ENTRIES: readonly ProjectEntry[] = [
  {
    id: 'averyn',
    title: 'Averyn',
    line: 'An open-source, self-hostable sports tracker for Android, iOS and the web. Covered by automated tests, not yet verified on real phones.',
    year: '2026',
    status: 'Pre-alpha',
    href: 'https://github.com/AlessioBrillo/averyn',
  },
  {
    id: 'synapse-24',
    title: 'SYNAPSE-24',
    line: 'Firmware and signal pipeline for an open research wristband (ECG, PPG, IMU). Tested on public datasets and a simulated band; it has not run on real hardware yet. Not a medical device.',
    year: '2026',
    status: 'Pre-hardware',
    href: 'https://github.com/AlessioBrillo/SYNAPSE-24',
  },
  {
    id: 'from-gradient-to-transformer',
    title: 'From gradient to transformer',
    line: 'Training small transformers and reverse-engineering what they learn, negative results included. Every public number traces to a committed run.',
    year: '2026',
    status: 'In progress',
    href: 'https://github.com/AlessioBrillo/from-gradient-to-transformer',
  },
];

/** The curated project entries, as an immutable snapshot. */
export function getProjectEntries(): readonly ProjectEntry[] {
  return PROJECT_ENTRIES.map((entry) => Object.freeze({ ...entry }));
}
