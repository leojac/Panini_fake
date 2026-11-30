import { precioFinal, type Manga } from '@entities/manga';

export const MAX_POR_ITEM = 99;

/** Copia de lo necesario para pintar el carrito sin volver a pedir el producto. */
export interface ItemCarrito {
  id: string;
  slug: string;
  titulo: string;
  volumen: number;
  /** Precio unitario ya con descuento. */
  precio: number;
  matiz: number;
  cantidad: number;
}

type MangaParaCarrito = Pick<
  Manga,
  'id' | 'slug' | 'titulo' | 'volumen' | 'precioLista' | 'descuento' | 'matiz'
>;

export function aItemCarrito(manga: MangaParaCarrito, cantidad = 1): ItemCarrito {
  return {
    id: manga.id,
    slug: manga.slug,
    titulo: manga.titulo,
    volumen: manga.volumen,
    precio: precioFinal(manga),
    matiz: manga.matiz,
    cantidad,
  };
}

function acotar(cantidad: number): number {
  return Math.min(Math.max(Math.trunc(cantidad), 0), MAX_POR_ITEM);
}

/** Suma al existente si el producto ya estaba; nunca pasa de MAX_POR_ITEM. */
export function agregarItem(items: readonly ItemCarrito[], nuevo: ItemCarrito): ItemCarrito[] {
  const existente = items.find((item) => item.id === nuevo.id);
  if (!existente) {
    const cantidad = acotar(nuevo.cantidad);
    return cantidad > 0 ? [...items, { ...nuevo, cantidad }] : [...items];
  }
  return items.map((item) =>
    item.id === nuevo.id ? { ...item, cantidad: acotar(item.cantidad + nuevo.cantidad) } : item,
  );
}

/** Una cantidad de 0 o menos quita el producto. */
export function cambiarCantidad(
  items: readonly ItemCarrito[],
  id: string,
  cantidad: number,
): ItemCarrito[] {
  const nueva = acotar(cantidad);
  if (nueva === 0) return quitarItem(items, id);
  return items.map((item) => (item.id === id ? { ...item, cantidad: nueva } : item));
}

export function quitarItem(items: readonly ItemCarrito[], id: string): ItemCarrito[] {
  return items.filter((item) => item.id !== id);
}

export function totalUnidades(items: readonly ItemCarrito[]): number {
  return items.reduce((suma, item) => suma + item.cantidad, 0);
}

export function subtotal(items: readonly ItemCarrito[]): number {
  return items.reduce((suma, item) => suma + item.precio * item.cantidad, 0);
}
