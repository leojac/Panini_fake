export interface EnlaceNavegacion {
  etiqueta: string;
  /** Ruta interna con su query string; el router agrega el base path. */
  a: string;
}

/** Navegación principal de la tienda. */
export const ENLACES_NAVEGACION: readonly EnlaceNavegacion[] = [
  { etiqueta: 'Inicio', a: '/' },
  { etiqueta: 'Álbumes', a: '/albums' },
  { etiqueta: 'Cómics', a: '/comics' },
  { etiqueta: 'Mangas', a: '/mangas' },
  { etiqueta: 'Books', a: '/books' },
  { etiqueta: 'Mercancía', a: '/mercancia' },
  { etiqueta: 'Nosotros', a: '/nosotros' },
];
