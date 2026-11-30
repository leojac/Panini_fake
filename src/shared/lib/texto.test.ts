import { describe, expect, it } from 'vitest';
import { hashTexto, normalizarTexto, partirTitulo } from './texto';

describe('normalizarTexto', () => {
  it('quita acentos, mayúsculas y espacios', () => {
    expect(normalizarTexto('  Ciencia Ficción ')).toBe('ciencia ficcion');
  });
});

describe('hashTexto', () => {
  it('es determinista y distingue entradas', () => {
    expect(hashTexto('abc')).toBe(hashTexto('abc'));
    expect(hashTexto('abc')).not.toBe(hashTexto('abd'));
    expect(hashTexto('')).toBeGreaterThanOrEqual(0);
  });
});

describe('partirTitulo', () => {
  it('agrupa palabras sin pasarse del ancho', () => {
    expect(partirTitulo('Hoshi no Tsurugi', 10)).toEqual(['Hoshi no', 'Tsurugi']);
  });

  it('una palabra más larga que el ancho ocupa su propia línea', () => {
    expect(partirTitulo('Supercalifragilístico', 8)).toEqual(['Supercalifragilístico']);
  });

  it('recorta con elipsis cuando hay demasiadas líneas', () => {
    const lineas = partirTitulo('uno dos tres cuatro cinco seis', 4, 2);
    expect(lineas).toHaveLength(2);
    expect(lineas[1]?.endsWith('…')).toBe(true);
  });

  it('devuelve vacío para un título vacío', () => {
    expect(partirTitulo('   ')).toEqual([]);
  });
});
