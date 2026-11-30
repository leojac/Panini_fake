import { describe, expect, it } from 'vitest';
import {
  MAX_POR_ITEM,
  agregarItem,
  aItemCarrito,
  cambiarCantidad,
  quitarItem,
  subtotal,
  totalUnidades,
  type ItemCarrito,
} from './operaciones';

const item = (id: string, precio: number, cantidad = 1): ItemCarrito => ({
  id,
  slug: id,
  titulo: id.toUpperCase(),
  volumen: 1,
  precio,
  matiz: 10,
  cantidad,
});

describe('aItemCarrito', () => {
  it('copia lo necesario y usa el precio con descuento', () => {
    const resultado = aItemCarrito(
      {
        id: 'a-1',
        slug: 'a-1',
        titulo: 'A 1',
        volumen: 1,
        precioLista: 100,
        descuento: 25,
        matiz: 40,
      },
      2,
    );
    expect(resultado).toEqual({
      id: 'a-1',
      slug: 'a-1',
      titulo: 'A 1',
      volumen: 1,
      precio: 75,
      matiz: 40,
      cantidad: 2,
    });
  });
});

describe('agregarItem', () => {
  it('agrega un producto nuevo', () => {
    expect(agregarItem([], item('a', 10))).toEqual([item('a', 10)]);
  });

  it('suma cantidades del mismo producto sin mutar', () => {
    const original = [item('a', 10, 2)];
    expect(agregarItem(original, item('a', 10, 3))[0]?.cantidad).toBe(5);
    expect(original[0]?.cantidad).toBe(2);
  });

  it('no pasa del máximo por producto', () => {
    expect(agregarItem([item('a', 10, 98)], item('a', 10, 5))[0]?.cantidad).toBe(MAX_POR_ITEM);
    expect(agregarItem([], item('a', 10, 500))[0]?.cantidad).toBe(MAX_POR_ITEM);
  });

  it('ignora cantidades no positivas de un producto nuevo', () => {
    expect(agregarItem([], item('a', 10, 0))).toEqual([]);
  });
});

describe('cambiarCantidad / quitarItem', () => {
  const items = [item('a', 10, 2), item('b', 20, 1)];

  it('cambia la cantidad', () => {
    expect(cambiarCantidad(items, 'a', 5)[0]?.cantidad).toBe(5);
  });

  it('una cantidad de 0 o menos quita el producto', () => {
    expect(cambiarCantidad(items, 'a', 0).map((i) => i.id)).toEqual(['b']);
    expect(cambiarCantidad(items, 'a', -3).map((i) => i.id)).toEqual(['b']);
  });

  it('quitarItem elimina por id', () => {
    expect(quitarItem(items, 'b').map((i) => i.id)).toEqual(['a']);
    expect(quitarItem(items, 'zzz')).toHaveLength(2);
  });
});

describe('totales', () => {
  const items = [item('a', 10, 2), item('b', 25, 3)];

  it('suma unidades y subtotal', () => {
    expect(totalUnidades(items)).toBe(5);
    expect(subtotal(items)).toBe(95);
    expect(totalUnidades([])).toBe(0);
    expect(subtotal([])).toBe(0);
  });
});
