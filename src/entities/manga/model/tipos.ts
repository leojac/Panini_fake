export const CATEGORIAS = [
  'shonen',
  'seinen',
  'shojo',
  'fantasia',
  'ciencia-ficcion',
  'comedia',
  'aventura',
  'accion',
  'sobrenatural',
  'superheroes',
  'terror',
  'historico',
  'fantasia-oscura',
  'misterio',
] as const;
export const FORMATOS = ['tankobon', 'kanzenban', 'box-set'] as const;
export const PRESENTACIONES = ['pasta-blanda', 'pasta-dura'] as const;
export const ESTADOS_SERIE = ['en-proceso', 'terminada', 'hiatus'] as const;

export type CategoriaManga = (typeof CATEGORIAS)[number];
export type FormatoManga = (typeof FORMATOS)[number];
export type PresentacionManga = (typeof PRESENTACIONES)[number];
export type EstadoSerie = (typeof ESTADOS_SERIE)[number];

export interface ImagenesManga {
  portada?: string;
  contraportada?: string;
  interior?: string;
}

export interface Manga {
  id: string;
  slug: string;
  titulo: string;
  serie: string;
  serieSlug: string;
  volumen: number;
  autor: string;
  dibujante: string;
  traductor: string;
  sinopsis: string;
  categorias: CategoriaManga[];
  formato: FormatoManga;
  presentacion: PresentacionManga;
  estadoSerie: EstadoSerie;
  /** Precio de lista en pesos, sin descuento. */
  precioLista: number;
  /** Porcentaje de descuento (0 a 100). */
  descuento: number;
  isbn: string;
  paginas: number;
  edadRecomendada: number;
  tamano: string;
  separador: boolean;
  postal: boolean;
  hojaColor: boolean;
  sobrecubierta: boolean;
  /** Tono (0–360) con el que se genera la portada de ejemplo. */
  matiz: number;
  /** Nombres de archivos que se sirven desde `public/img/`. */
  imagenes?: ImagenesManga;
}
