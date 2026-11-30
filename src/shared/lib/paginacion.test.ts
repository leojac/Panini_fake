import { describe, expect, it } from 'vitest';
import { limitar, paginar, ventanaPaginas } from './paginacion';

describe('limitar', () => {
  it('acota al rango', () => {
    expect(limitar(5, 1, 3)).toBe(3);
    expect(limitar(-1, 1, 3)).toBe(1);
    expect(limitar(2, 1, 3)).toBe(2);
  });
});

describe('paginar', () => {
  const items = Array.from({ length: 25 }, (_, i) => i + 1);

  it('devuelve la página pedida', () => {
    const resultado = paginar(items, 2, 10);
    expect(resultado.items).toEqual([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]);
    expect(resultado).toMatchObject({ pagina: 2, totalPaginas: 3, total: 25 });
  });

  it('acota páginas fuera de rango o inválidas', () => {
    expect(paginar(items, 99, 10).pagina).toBe(3);
    expect(paginar(items, 0, 10).pagina).toBe(1);
    expect(paginar(items, Number.NaN, 10).pagina).toBe(1);
  });

  it('una lista vacía tiene una sola página', () => {
    expect(paginar([], 1, 10)).toEqual({ items: [], pagina: 1, totalPaginas: 1, total: 0 });
  });
});

describe('ventanaPaginas', () => {
  it('muestra todo cuando son pocas páginas', () => {
    expect(ventanaPaginas(1, 1)).toEqual([1]);
    expect(ventanaPaginas(2, 4)).toEqual([1, 2, 3, 4]);
  });

  it('marca huecos lejos de la actual', () => {
    expect(ventanaPaginas(1, 50)).toEqual([1, 2, 'hueco', 50]);
    expect(ventanaPaginas(25, 50)).toEqual([1, 'hueco', 24, 25, 26, 'hueco', 50]);
    expect(ventanaPaginas(50, 50)).toEqual([1, 'hueco', 49, 50]);
  });

  it('rellena el número cuando el hueco sería de una sola página', () => {
    expect(ventanaPaginas(4, 10)).toEqual([1, 2, 3, 4, 5, 'hueco', 10]);
  });
});
