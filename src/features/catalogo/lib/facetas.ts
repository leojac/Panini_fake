import {
  CATEGORIAS,
  ESTADOS_SERIE,
  ETIQUETA_CATEGORIA,
  ETIQUETA_ESTADO,
  ETIQUETA_FORMATO,
  ETIQUETA_PRESENTACION,
  FORMATOS,
  PRESENTACIONES,
  precioFinal,
  type CategoriaManga,
  type EstadoSerie,
  type FormatoManga,
  type Manga,
  type PresentacionManga,
} from '@entities/manga';

export interface OpcionFiltro<T extends string = string> {
  valor: T;
  etiqueta: string;
  total: number;
}

export interface Facetas {
  categorias: OpcionFiltro<CategoriaManga>[];
  autores: OpcionFiltro[];
  formatos: OpcionFiltro<FormatoManga>[];
  presentaciones: OpcionFiltro<PresentacionManga>[];
  estados: OpcionFiltro<EstadoSerie>[];
  series: OpcionFiltro[];
  precio: { min: number; max: number };
}

function contar<T extends string>(
  mangas: readonly Manga[],
  valores: (manga: Manga) => readonly T[],
  etiquetar: (valor: T) => string,
  orden?: readonly T[],
): OpcionFiltro<T>[] {
  const totales = new Map<T, number>();
  for (const manga of mangas) {
    for (const valor of valores(manga)) totales.set(valor, (totales.get(valor) ?? 0) + 1);
  }
  const opciones = [...totales].map(([valor, total]) => ({
    valor,
    etiqueta: etiquetar(valor),
    total,
  }));
  if (orden) return opciones.sort((a, b) => orden.indexOf(a.valor) - orden.indexOf(b.valor));
  return opciones.sort((a, b) => a.etiqueta.localeCompare(b.etiqueta, 'es'));
}

/** Opciones disponibles para cada filtro, con cuántos productos tiene cada una. */
export function calcularFacetas(mangas: readonly Manga[]): Facetas {
  const precios = mangas.map(precioFinal);
  const nombresDeSerie = new Map(mangas.map((manga) => [manga.serieSlug, manga.serie]));

  return {
    categorias: contar(
      mangas,
      (m) => m.categorias,
      (v) => ETIQUETA_CATEGORIA[v],
      CATEGORIAS,
    ),
    autores: contar(
      mangas,
      (m) => [m.autor],
      (v) => v,
    ),
    formatos: contar(
      mangas,
      (m) => [m.formato],
      (v) => ETIQUETA_FORMATO[v],
      FORMATOS,
    ),
    presentaciones: contar(
      mangas,
      (m) => [m.presentacion],
      (v) => ETIQUETA_PRESENTACION[v],
      PRESENTACIONES,
    ),
    estados: contar(
      mangas,
      (m) => [m.estadoSerie],
      (v) => ETIQUETA_ESTADO[v],
      ESTADOS_SERIE,
    ),
    series: contar(
      mangas,
      (m) => [m.serieSlug],
      (v) => nombresDeSerie.get(v) ?? v,
    ),
    precio: {
      min: precios.length > 0 ? Math.min(...precios) : 0,
      max: precios.length > 0 ? Math.max(...precios) : 0,
    },
  };
}
