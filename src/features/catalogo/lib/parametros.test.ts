import { describe, expect, it } from 'vitest';
import {
  PARAMETROS_INICIALES,
  contarFiltrosActivos,
  escribirParametros,
  leerParametros,
} from './parametros';

describe('leerParametros', () => {
  it('una URL vacía da los valores iniciales', () => {
    expect(leerParametros('')).toEqual(PARAMETROS_INICIALES);
  });

  it('lee cada tipo de filtro', () => {
    const lectura = leerParametros(
      '?q=%20kuroi%20&orden=precio-asc&min=100&max=200&categoria=shonen&categoria=seinen' +
        '&autor=Rin%20Kuroda&formato=kanzenban&presentacion=pasta-dura&estado=terminada' +
        '&serie=kuroi-tsuki&pagina=3',
    );
    expect(lectura).toEqual({
      q: 'kuroi',
      orden: 'precio-asc',
      precioMin: 100,
      precioMax: 200,
      categorias: ['shonen', 'seinen'],
      autores: ['Rin Kuroda'],
      formatos: ['kanzenban'],
      presentaciones: ['pasta-dura'],
      estados: ['terminada'],
      series: ['kuroi-tsuki'],
      pagina: 3,
    });
  });

  it('ignora valores inválidos en lugar de romper', () => {
    const lectura = leerParametros(
      'orden=inventado&min=abc&max=-4&categoria=no-existe&categoria=shonen&categoria=shonen&pagina=-2',
    );
    expect(lectura.orden).toBe('destacados');
    expect(lectura.precioMin).toBeNull();
    expect(lectura.precioMax).toBeNull();
    expect(lectura.categorias).toEqual(['shonen']);
    expect(lectura.pagina).toBe(1);
  });

  it('acepta URLSearchParams', () => {
    expect(leerParametros(new URLSearchParams({ q: 'hoshi' })).q).toBe('hoshi');
  });
});

describe('escribirParametros', () => {
  it('no escribe nada con los valores por defecto', () => {
    expect(escribirParametros(PARAMETROS_INICIALES).toString()).toBe('');
  });

  it('es inverso de leerParametros', () => {
    const parametros = {
      ...PARAMETROS_INICIALES,
      q: 'hoshi',
      orden: 'titulo' as const,
      precioMin: 50,
      categorias: ['shonen' as const, 'comedia' as const],
      series: ['hoshi-no-tsurugi'],
      pagina: 2,
    };
    expect(leerParametros(escribirParametros(parametros))).toEqual(parametros);
  });
});

describe('contarFiltrosActivos', () => {
  it('cuenta búsqueda, rango de precio y cada opción marcada', () => {
    expect(contarFiltrosActivos(PARAMETROS_INICIALES)).toBe(0);
    expect(
      contarFiltrosActivos({
        ...PARAMETROS_INICIALES,
        q: 'a',
        precioMin: 10,
        precioMax: 90,
        categorias: ['shonen', 'seinen'],
        estados: ['hiatus'],
        orden: 'titulo',
        pagina: 4,
      }),
    ).toBe(5);
  });
});
