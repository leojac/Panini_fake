import type { Manga } from '@entities/manga';
import { env } from '@shared/config/env';
import { paginar } from '@shared/lib';
import { MANGAS } from './datos/mangas';
import { calcularFacetas, type Facetas } from '../lib/facetas';
import { elegirRelacionados, filtrarMangas, ordenarMangas } from '../lib/filtrar';
import { TAMANO_PAGINA, type ParametrosCatalogo } from '../lib/parametros';

export interface ResultadoCatalogo {
  items: Manga[];
  total: number;
  pagina: number;
  totalPaginas: number;
}

/** Palabra de búsqueda que provoca un error a propósito para probar el estado de error. */
export const BUSQUEDA_CON_ERROR = 'error';

function esperar(): Promise<void> {
  return new Promise((resolver) => {
    setTimeout(resolver, env.mockLatencyMs);
  });
}

// La API es un mock: mismas firmas que tendría un servicio real, datos en memoria.

export async function listarCatalogo(parametros: ParametrosCatalogo): Promise<ResultadoCatalogo> {
  await esperar();
  if (parametros.q.trim().toLowerCase() === BUSQUEDA_CON_ERROR) {
    throw new Error('Error simulado del servicio de catálogo.');
  }
  const filtrados = ordenarMangas(filtrarMangas(MANGAS, parametros), parametros.orden);
  const { items, total, pagina, totalPaginas } = paginar(
    filtrados,
    parametros.pagina,
    TAMANO_PAGINA,
  );
  return { items, total, pagina, totalPaginas };
}

export async function obtenerFacetas(): Promise<Facetas> {
  await esperar();
  return calcularFacetas(MANGAS);
}

export async function obtenerManga(slug: string): Promise<Manga | null> {
  await esperar();
  return MANGAS.find((manga) => manga.slug === slug) ?? null;
}

export async function listarSerie(serieSlug: string, excluirId: string): Promise<Manga[]> {
  await esperar();
  return MANGAS.filter((manga) => manga.serieSlug === serieSlug && manga.id !== excluirId);
}

export async function listarRelacionados(manga: Manga): Promise<Manga[]> {
  await esperar();
  return elegirRelacionados(MANGAS, manga);
}

export async function listarPorIds(ids: readonly string[]): Promise<Manga[]> {
  await esperar();
  return ids
    .map((id) => MANGAS.find((manga) => manga.id === id))
    .filter((manga): manga is Manga => manga !== undefined);
}
