import { describe, expect, it } from 'vitest';
import { alternarId } from './ids';

describe('alternarId', () => {
  it('agrega y quita sin mutar', () => {
    const original = ['a'];
    expect(alternarId(original, 'b')).toEqual(['a', 'b']);
    expect(alternarId(original, 'a')).toEqual([]);
    expect(original).toEqual(['a']);
  });
});
