import { describe, expect, it } from 'vitest';
import { REDES } from './redes';

describe('REDES', () => {
  it('cada red tiene id único y URL https válida', () => {
    expect(new Set(REDES.map((red) => red.id)).size).toBe(REDES.length);
    for (const red of REDES) {
      expect(red.etiqueta.trim()).not.toBe('');
      expect(new URL(red.url).protocol).toBe('https:');
    }
  });
});
