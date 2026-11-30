import {
  CATEGORIAS,
  ESTADOS_SERIE,
  FORMATOS,
  PRESENTACIONES,
  type CategoriaManga,
  type Manga,
} from '@entities/manga';
import { GANCHOS_DE_VOLUMEN, SERIES, type DefinicionSerie } from './series';
import catalogoMock from '../../../../../mock-catalogo.ejemplo.json';

/** Descuentos de ejemplo que se reparten según el volumen. */
const DESCUENTOS = [0, 25, 15, 0, 20, 25, 10, 15];

function generarIsbn(indiceSerie: number, volumen: number): string {
  // ISBN de ejemplo (sin dígito verificador real): empieza con 978 y es único por volumen.
  return `978${String(indiceSerie * 100 + volumen).padStart(10, '0')}`;
}

export function generarVolumen(
  serie: DefinicionSerie,
  indiceSerie: number,
  volumen: number,
): Manga {
  const gancho = GANCHOS_DE_VOLUMEN[(volumen - 1) % GANCHOS_DE_VOLUMEN.length] ?? '';
  return {
    id: `${serie.slug}-${volumen}`,
    slug: `${serie.slug}-${volumen}`,
    titulo: `${serie.nombre} ${volumen}`,
    serie: serie.nombre,
    serieSlug: serie.slug,
    volumen,
    autor: serie.autor,
    dibujante: serie.dibujante,
    traductor: serie.traductor,
    sinopsis: `${serie.sinopsis} En este volumen ${gancho}`,
    categorias: serie.categorias,
    formato: serie.formato,
    presentacion: serie.presentacion,
    estadoSerie: serie.estado,
    precioLista: serie.precioBase + (volumen % 3) * 10,
    descuento: DESCUENTOS[(volumen + indiceSerie) % DESCUENTOS.length] ?? 0,
    isbn: generarIsbn(indiceSerie, volumen),
    paginas: serie.paginas + (volumen % 2) * 8,
    edadRecomendada: serie.edad,
    tamano: serie.tamano,
    separador: volumen % 2 === 1,
    postal: volumen === 1,
    hojaColor: volumen % 4 === 1,
    sobrecubierta: serie.presentacion === 'pasta-dura',
    matiz: (serie.matiz + volumen * 7) % 360,
  };
}

export function generarMangas(series: readonly DefinicionSerie[] = SERIES): Manga[] {
  return series.flatMap((serie, indiceSerie) =>
    Array.from({ length: serie.volumenes }, (_, i) => generarVolumen(serie, indiceSerie, i + 1)),
  );
}

function esUnoDe<T extends string>(valor: string, lista: readonly T[]): valor is T {
  return lista.some((opcion) => opcion === valor);
}

function prepararProducto(producto: (typeof catalogoMock.productos)[number]): Manga {
  const estadoNormalizado =
    producto.estadoSerie === 'completada' ? 'terminada' : producto.estadoSerie;

  return {
    ...producto,
    categorias: producto.categorias.filter((categoria): categoria is CategoriaManga =>
      esUnoDe(categoria, CATEGORIAS),
    ),
    formato: esUnoDe(producto.formato, FORMATOS)
      ? producto.formato
      : 'tankobon',
    presentacion: esUnoDe(producto.presentacion, PRESENTACIONES)
      ? producto.presentacion
      : 'pasta-blanda',
    estadoSerie: esUnoDe(estadoNormalizado, ESTADOS_SERIE)
      ? estadoNormalizado
      : 'en-proceso',
  };
}

const PRODUCTOS_DEL_JSON = catalogoMock.productos.map(prepararProducto);

export const MANGAS: readonly Manga[] = [...PRODUCTOS_DEL_JSON, ...generarMangas()];
