import { describe, expect, it } from 'vitest';
import { precioFinal } from '@entities/manga';
import { MANGAS } from '../api/datos/mangas';
import { elegirRelacionados, filtrarMangas, ordenarMangas } from './filtrar';
import { PARAMETROS_INICIALES } from './parametros';

const con = (cambios: Partial<typeof PARAMETROS_INICIALES>) => ({
  ...PARAMETROS_INICIALES,
  ...cambios,
});

describe('filtrarMangas', () => {
  it('sin filtros devuelve todo', () => {
    expect(filtrarMangas(MANGAS, PARAMETROS_INICIALES)).toHaveLength(MANGAS.length);
  });

  it('busca por título sin importar acentos ni mayúsculas', () => {
    const resultado = filtrarMangas(MANGAS, con({ q: 'ULTIMO onsen' }));
    expect(resultado.length).toBeGreaterThan(0);
    expect(resultado.every((m) => m.serieSlug === 'el-ultimo-onsen')).toBe(true);
  });

  it('busca por autor', () => {
    const resultado = filtrarMangas(MANGAS, con({ q: 'kuroda' }));
    expect(resultado.every((m) => m.autor === 'Rin Kuroda')).toBe(true);
    expect(resultado.length).toBeGreaterThan(0);
  });

  it('dentro de un grupo es O y entre grupos es Y', () => {
    const shonenOSeinen = filtrarMangas(MANGAS, con({ categorias: ['shonen', 'seinen'] }));
    expect(
      shonenOSeinen.every((m) => m.categorias.some((c) => c === 'shonen' || c === 'seinen')),
    ).toBe(true);

    const ademasTerminadas = filtrarMangas(
      MANGAS,
      con({ categorias: ['shonen', 'seinen'], estados: ['terminada'] }),
    );
    expect(ademasTerminadas.length).toBeLessThan(shonenOSeinen.length);
    expect(ademasTerminadas.every((m) => m.estadoSerie === 'terminada')).toBe(true);
  });

  it('filtra por serie, autor, formato y presentación', () => {
    expect(filtrarMangas(MANGAS, con({ series: ['neon-sakura'] }))).toHaveLength(6);
    expect(filtrarMangas(MANGAS, con({ autores: ['Haruto Mizuki'] }))).toHaveLength(8);
    expect(
      filtrarMangas(MANGAS, con({ formatos: ['box-set'] })).every((m) => m.formato === 'box-set'),
    ).toBe(true);
    expect(
      filtrarMangas(MANGAS, con({ presentaciones: ['pasta-dura'] })).every(
        (m) => m.presentacion === 'pasta-dura',
      ),
    ).toBe(true);
  });

  it('el rango de precio usa el precio con descuento', () => {
    const resultado = filtrarMangas(MANGAS, con({ precioMin: 100, precioMax: 120 }));
    expect(resultado.length).toBeGreaterThan(0);
    for (const manga of resultado) {
      expect(precioFinal(manga)).toBeGreaterThanOrEqual(100);
      expect(precioFinal(manga)).toBeLessThanOrEqual(120);
    }
  });

  it('una combinación imposible no devuelve nada', () => {
    expect(filtrarMangas(MANGAS, con({ q: 'zzzzzz' }))).toEqual([]);
  });
});

describe('ordenarMangas', () => {
  it('no muta la lista original', () => {
    const copia = [...MANGAS];
    ordenarMangas(MANGAS, 'precio-desc');
    expect(MANGAS).toEqual(copia);
  });

  it('ordena por precio, título y descuento', () => {
    const asc = ordenarMangas(MANGAS, 'precio-asc').map(precioFinal);
    expect(asc).toEqual([...asc].sort((a, b) => a - b));

    const desc = ordenarMangas(MANGAS, 'precio-desc').map(precioFinal);
    expect(desc).toEqual([...desc].sort((a, b) => b - a));

    const titulos = ordenarMangas(MANGAS, 'titulo').map((m) => m.titulo);
    expect(titulos).toEqual(
      [...titulos].sort((a, b) => a.localeCompare(b, 'es', { numeric: true })),
    );

    const descuentos = ordenarMangas(MANGAS, 'descuento').map((m) => m.descuento);
    expect(descuentos).toEqual([...descuentos].sort((a, b) => b - a));
  });

  it('destacados conserva el orden del catálogo', () => {
    expect(ordenarMangas(MANGAS, 'destacados')).toEqual([...MANGAS]);
  });
});

describe('elegirRelacionados', () => {
  const base = MANGAS[0]!;

  it('excluye la misma serie y comparte al menos una categoría', () => {
    const relacionados = elegirRelacionados(MANGAS, base);
    expect(relacionados.length).toBeGreaterThan(0);
    for (const manga of relacionados) {
      expect(manga.serieSlug).not.toBe(base.serieSlug);
      expect(manga.categorias.some((c) => base.categorias.includes(c))).toBe(true);
    }
  });

  it('ofrece un solo volumen por serie y respeta el límite', () => {
    const relacionados = elegirRelacionados(MANGAS, base, 2);
    expect(relacionados).toHaveLength(2);
    expect(new Set(relacionados.map((m) => m.serieSlug)).size).toBe(2);
  });
});
