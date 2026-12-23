import { describe, expect, it } from 'vitest';
import { getWhoStatements } from '@/content/who';

describe('who content module', () => {
  it('shows the three statements', () => {
    expect(
      getWhoStatements()
        .map((s) => s.id)
        .sort(),
    ).toEqual(['next', 'study', 'work']);
  });

  it('uses unique ids and complete metadata', () => {
    const statements = getWhoStatements();
    expect(new Set(statements.map((s) => s.id)).size).toBe(statements.length);
    for (const statement of statements) {
      expect(statement.title).not.toBe('');
      expect(statement.line).not.toBe('');
    }
  });

  it('does not expose a mutable live array to callers', () => {
    const first = getWhoStatements()[0]!;
    expect(Object.isFrozen(first)).toBe(true);
  });
});
