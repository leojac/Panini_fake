import { describe, expect, it } from 'vitest';
import {
  CATEGORIAS,
  ESTADOS_SERIE,
  FORMATOS,
  PRESENTACIONES,
  ahorro,
  precioFinal,
} from '@entities/manga';
import { MANGAS } from './mangas';
import { SERIES } from './series';
import catalogoMock from '../../../../../mock-catalogo.ejemplo.json';

describe('datos mock de mangas', () => {
  it('incluye el catálogo JSON y los volúmenes generados de demostración', () => {
    const esperado = SERIES.reduce((suma, serie) => suma + serie.volumenes, 0);
    expect(MANGAS).toHaveLength(esperado + catalogoMock.productos.length);
  });

  it('ids, slugs e ISBN son únicos', () => {
    for (const campo of ['id', 'slug', 'isbn'] as const) {
      const valores = MANGAS.map((manga) => manga[campo]);
      expect(new Set(valores).size, campo).toBe(valores.length);
    }
  });

  it('todos los valores pertenecen a los catálogos permitidos', () => {
    for (const manga of MANGAS) {
      expect(FORMATOS).toContain(manga.formato);
      expect(PRESENTACIONES).toContain(manga.presentacion);
      expect(ESTADOS_SERIE).toContain(manga.estadoSerie);
      for (const categoria of manga.categorias) expect(CATEGORIAS).toContain(categoria);
    }
  });

  it('precios y descuentos son coherentes', () => {
    for (const manga of MANGAS) {
      expect(manga.precioLista).toBeGreaterThan(0);
      expect(manga.descuento).toBeGreaterThanOrEqual(0);
      expect(manga.descuento).toBeLessThan(100);
      expect(precioFinal(manga) + ahorro(manga)).toBe(manga.precioLista);
      expect(manga.matiz).toBeGreaterThanOrEqual(0);
      expect(manga.matiz).toBeLessThan(360);
    }
  });

  it('hay suficientes productos para probar la paginación y variedad de filtros', () => {
    expect(MANGAS.length).toBeGreaterThan(24);
    expect(new Set(MANGAS.map((m) => m.estadoSerie)).size).toBe(3);
    expect(MANGAS.some((m) => m.descuento === 0)).toBe(true);
    expect(MANGAS.some((m) => m.descuento > 0)).toBe(true);
  });
});
