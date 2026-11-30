import { describe, expect, it } from 'vitest';
import { alternarValor, leerPrecio } from './seleccion';

describe('alternarValor', () => {
  it('agrega y quita sin mutar', () => {
    const original = ['a', 'b'];
    expect(alternarValor(original, 'c')).toEqual(['a', 'b', 'c']);
    expect(alternarValor(original, 'a')).toEqual(['b']);
    expect(original).toEqual(['a', 'b']);
  });
});

describe('leerPrecio', () => {
  it.each([
    ['120', 120],
    [' 99.6 ', 100],
    ['', null],
    ['abc', null],
    ['-3', null],
  ])('interpreta %j como %s', (texto, esperado) => {
    expect(leerPrecio(texto)).toBe(esperado);
  });
});
