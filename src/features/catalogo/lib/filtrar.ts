import { precioFinal, type Manga } from '@entities/manga';
import { normalizarTexto } from '@shared/lib';
import type { Orden, ParametrosCatalogo } from './parametros';

/** Dentro de un grupo basta una coincidencia (O); entre grupos deben cumplirse todos (Y). */
export function filtrarMangas(mangas: readonly Manga[], parametros: ParametrosCatalogo): Manga[] {
  const terminos = normalizarTexto(parametros.q).split(/\s+/).filter(Boolean);

  return mangas.filter((manga) => {
    if (
      parametros.categorias.length > 0 &&
      !manga.categorias.some((categoria) => parametros.categorias.includes(categoria))
    ) {
      return false;
    }
    if (parametros.autores.length > 0 && !parametros.autores.includes(manga.autor)) return false;
    if (parametros.formatos.length > 0 && !parametros.formatos.includes(manga.formato))
      return false;
    if (
      parametros.presentaciones.length > 0 &&
      !parametros.presentaciones.includes(manga.presentacion)
    ) {
      return false;
    }
    if (parametros.estados.length > 0 && !parametros.estados.includes(manga.estadoSerie)) {
      return false;
    }
    if (parametros.series.length > 0 && !parametros.series.includes(manga.serieSlug)) return false;

    const precio = precioFinal(manga);
    if (parametros.precioMin !== null && precio < parametros.precioMin) return false;
    if (parametros.precioMax !== null && precio > parametros.precioMax) return false;

    if (terminos.length > 0) {
      const texto = normalizarTexto(`${manga.titulo} ${manga.serie} ${manga.autor}`);
      if (!terminos.every((termino) => texto.includes(termino))) return false;
    }
    return true;
  });
}

/** Devuelve una copia ordenada; "destacados" conserva el orden del catálogo. */
export function ordenarMangas(mangas: readonly Manga[], orden: Orden): Manga[] {
  const copia = [...mangas];
  switch (orden) {
    case 'precio-asc':
      return copia.sort((a, b) => precioFinal(a) - precioFinal(b));
    case 'precio-desc':
      return copia.sort((a, b) => precioFinal(b) - precioFinal(a));
    case 'titulo':
      return copia.sort((a, b) => a.titulo.localeCompare(b.titulo, 'es', { numeric: true }));
    case 'descuento':
      return copia.sort((a, b) => b.descuento - a.descuento);
    case 'destacados':
      return copia;
  }
}

/** Otros productos que comparten categoría con `manga`, de series distintas, para "Te puede gustar". */
export function elegirRelacionados(todos: readonly Manga[], manga: Manga, limite = 6): Manga[] {
  const candidatos = todos.filter(
    (otro) =>
      otro.serieSlug !== manga.serieSlug &&
      otro.categorias.some((categoria) => manga.categorias.includes(categoria)),
  );
  // Un volumen por serie, empezando por el primero, para ofrecer variedad.
  const porSerie = new Map<string, Manga>();
  for (const candidato of candidatos) {
    if (!porSerie.has(candidato.serieSlug)) porSerie.set(candidato.serieSlug, candidato);
  }
  return [...porSerie.values()].slice(0, limite);
}
