import { hashTexto } from '@shared/lib';

export const SUCURSALES = ['Centro', 'Norte', 'Sur', 'Plaza Oriente', 'Tienda en línea'] as const;

export interface Existencia {
  sucursal: string;
  unidades: number;
}

/** Existencias de ejemplo, deterministas por producto (no hay inventario real). */
export function existenciasPorSucursal(mangaId: string): Existencia[] {
  const base = hashTexto(mangaId);
  return SUCURSALES.map((sucursal, indice) => ({
    sucursal,
    unidades: Math.floor(base / 7 ** indice) % 9,
  }));
}

export function hayExistencias(existencias: readonly Existencia[]): boolean {
  return existencias.some((existencia) => existencia.unidades > 0);
}
