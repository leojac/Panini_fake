import {
  ETIQUETA_CATEGORIA,
  ETIQUETA_ESTADO,
  ETIQUETA_FORMATO,
  ETIQUETA_PRESENTACION,
  type Manga,
} from '@entities/manga';

export interface Especificacion {
  etiqueta: string;
  valor: string;
}

const siNo = (valor: boolean): string => (valor ? 'Sí' : 'No');

function formatearIsbn(isbn: string): string {
  const numero = isbn.replaceAll('-', '');
  if (!/^978607\d{7}$/.test(numero)) return isbn;
  return [
    numero.slice(0, 3),
    numero.slice(3, 6),
    numero.slice(6, 9),
    numero.slice(9, 12),
    numero.slice(12),
  ].join('-');
}

/** Filas de la tabla de especificaciones, en el orden en que se muestran. */
export function especificaciones(manga: Manga): Especificacion[] {
  return [
    { etiqueta: 'Título', valor: manga.titulo },
    { etiqueta: 'Autor', valor: manga.autor },
    { etiqueta: 'Dibujante', valor: manga.dibujante },
    { etiqueta: 'Traductor', valor: manga.traductor },
    { etiqueta: 'Serie', valor: manga.serie },
    { etiqueta: 'Volumen', valor: String(manga.volumen) },
    {
      etiqueta: 'Categorías',
      valor: manga.categorias.map((c) => ETIQUETA_CATEGORIA[c]).join(', '),
    },
    { etiqueta: 'Formato', valor: ETIQUETA_FORMATO[manga.formato] },
    { etiqueta: 'Presentación', valor: ETIQUETA_PRESENTACION[manga.presentacion] },
    { etiqueta: 'Estado de la serie', valor: ETIQUETA_ESTADO[manga.estadoSerie] },
    { etiqueta: 'Páginas', valor: String(manga.paginas) },
    { etiqueta: 'Tamaño', valor: manga.tamano },
    { etiqueta: 'Edad recomendada', valor: `+${manga.edadRecomendada}` },
    { etiqueta: 'ISBN', valor: formatearIsbn(manga.isbn) },
    { etiqueta: 'Separador', valor: siNo(manga.separador) },
    { etiqueta: 'Postal', valor: siNo(manga.postal) },
    { etiqueta: 'Hojas a color', valor: siNo(manga.hojaColor) },
    { etiqueta: 'Sobrecubierta', valor: siNo(manga.sobrecubierta) },
  ];
}
