import { describe, expect, it } from 'vitest';
import { precioFinal } from '@entities/manga';
import { MANGAS } from '../api/datos/mangas';
import { calcularFacetas } from './facetas';

describe('calcularFacetas', () => {
  const facetas = calcularFacetas(MANGAS);

  it('cuenta productos por opción', () => {
    const terminada = facetas.estados.find((o) => o.valor === 'terminada');
    expect(terminada?.total).toBe(MANGAS.filter((m) => m.estadoSerie === 'terminada').length);
    expect(facetas.series.reduce((suma, o) => suma + o.total, 0)).toBe(MANGAS.length);
  });

  it('etiqueta las opciones en español y conserva el orden del dominio', () => {
    expect(facetas.categorias[0]?.valor).toBe('shonen');
    expect(facetas.categorias[0]?.etiqueta).toBe('Shonen');
    expect(facetas.formatos.map((o) => o.etiqueta)).toContain('Kanzenban');
  });

  it('las series muestran su nombre y los autores se ordenan alfabéticamente', () => {
    expect(facetas.series.some((o) => o.etiqueta === 'Hoshi no Tsurugi')).toBe(true);
    const nombres = facetas.autores.map((o) => o.etiqueta);
    expect(nombres).toEqual([...nombres].sort((a, b) => a.localeCompare(b, 'es')));
  });

  it('calcula el rango de precios real', () => {
    const precios = MANGAS.map(precioFinal);
    expect(facetas.precio).toEqual({ min: Math.min(...precios), max: Math.max(...precios) });
  });

  it('un catálogo vacío tiene rango 0–0', () => {
    expect(calcularFacetas([]).precio).toEqual({ min: 0, max: 0 });
  });
});
