import { describe, expect, it } from 'vitest';
import { CATEGORIAS } from '@entities/manga';
import { ENLACES_NAVEGACION } from './enlaces';

describe('ENLACES_NAVEGACION', () => {
  it('no repite etiquetas ni rutas', () => {
    const etiquetas = ENLACES_NAVEGACION.map((enlace) => enlace.etiqueta);
    const rutas = ENLACES_NAVEGACION.map((enlace) => enlace.a);
    expect(new Set(etiquetas).size).toBe(etiquetas.length);
    expect(new Set(rutas).size).toBe(rutas.length);
  });

  it('todas son rutas internas absolutas', () => {
    for (const { a } of ENLACES_NAVEGACION) expect(a.startsWith('/')).toBe(true);
  });

  it('las categorías enlazadas existen en el dominio', () => {
    for (const { a } of ENLACES_NAVEGACION) {
      const categoria = new URLSearchParams(a.split('?')[1] ?? '').get('categoria');
      if (categoria) expect(CATEGORIAS).toContain(categoria);
    }
  });
});
