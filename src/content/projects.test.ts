import { describe, expect, it } from 'vitest';
import { getProjectEntries } from '@/content/projects';

describe('projects content module', () => {
  it('exposes at least two curated entries', () => {
    expect(getProjectEntries().length).toBeGreaterThanOrEqual(2);
  });

  it('uses unique ids and complete metadata', () => {
    const entries = getProjectEntries();
    expect(new Set(entries.map((e) => e.id)).size).toBe(entries.length);
    for (const entry of entries) {
      expect(entry.title).not.toBe('');
      expect(entry.line).not.toBe('');
      expect(entry.year).toMatch(/^\d{4}$/);
    }
  });

  it('links every entry to its public repository with an honest status', () => {
    for (const entry of getProjectEntries()) {
      expect(entry.href).toMatch(/^https:\/\/github\.com\/AlessioBrillo\/[\w.-]+$/);
      expect(entry.status).not.toBe('');
    }
  });

  it('does not expose a mutable live array to callers', () => {
    const first = getProjectEntries()[0]!;
    expect(Object.isFrozen(first)).toBe(true);
  });
});
