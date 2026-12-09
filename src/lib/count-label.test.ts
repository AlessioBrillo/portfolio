import { describe, expect, it } from 'vitest';
import { countLabel } from '@/lib/count-label';

describe('countLabel', () => {
  it('handles singular cases', () => {
    expect(countLabel(1, 'PIECE')).toBe('1 PIECE');
  });

  it('handles default pluralization', () => {
    expect(countLabel(5, 'PIECE')).toBe('5 PIECES');
  });

  it('handles custom pluralization', () => {
    expect(countLabel(3, 'STUDY', 'STUDIES')).toBe('3 STUDIES');
  });
});
