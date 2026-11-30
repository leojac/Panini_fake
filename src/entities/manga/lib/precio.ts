import type { Manga } from '../model/tipos';

/** Precio con el descuento aplicado, redondeado a pesos enteros. */
export function precioFinal(manga: Pick<Manga, 'precioLista' | 'descuento'>): number {
  return Math.round((manga.precioLista * (100 - manga.descuento)) / 100);
}

export function ahorro(manga: Pick<Manga, 'precioLista' | 'descuento'>): number {
  return manga.precioLista - precioFinal(manga);
}

const formato = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
  maximumFractionDigits: 0,
});

export function formatearPrecio(valor: number): string {
  return formato.format(valor);
}
