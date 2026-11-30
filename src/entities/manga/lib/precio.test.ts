import { describe, expect, it } from 'vitest';
import { ahorro, formatearPrecio, precioFinal } from './precio';

describe('precioFinal / ahorro', () => {
  it('aplica el descuento y redondea', () => {
    expect(precioFinal({ precioLista: 159, descuento: 25 })).toBe(119);
    expect(precioFinal({ precioLista: 100, descuento: 0 })).toBe(100);
    expect(precioFinal({ precioLista: 99, descuento: 15 })).toBe(84);
  });

  it('el ahorro es la diferencia con el precio de lista', () => {
    expect(ahorro({ precioLista: 159, descuento: 25 })).toBe(40);
  });
});

describe('formatearPrecio', () => {
  it('da formato de pesos sin decimales', () => {
    expect(formatearPrecio(119)).toMatch(/^\$\s?119$/);
    expect(formatearPrecio(1234)).toContain('1,234');
  });
});
