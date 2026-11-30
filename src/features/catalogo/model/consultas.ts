import { keepPreviousData, useQuery } from '@tanstack/react-query';
import type { Manga } from '@entities/manga';
import {
  listarCatalogo,
  listarPorIds,
  listarRelacionados,
  listarSerie,
  obtenerFacetas,
  obtenerManga,
} from '../api/catalogoApi';
import { escribirParametros, type ParametrosCatalogo } from '../lib/parametros';

export function useCatalogo(parametros: ParametrosCatalogo) {
  return useQuery({
    queryKey: ['catalogo', escribirParametros(parametros).toString()],
    queryFn: () => listarCatalogo(parametros),
    placeholderData: keepPreviousData,
  });
}

export function useFacetas() {
  return useQuery({ queryKey: ['facetas'], queryFn: obtenerFacetas, staleTime: Infinity });
}

export function useManga(slug: string) {
  return useQuery({ queryKey: ['manga', slug], queryFn: () => obtenerManga(slug) });
}

export function useSerie(manga: Manga | null | undefined) {
  return useQuery({
    queryKey: ['serie', manga?.serieSlug, manga?.id],
    queryFn: () => listarSerie(manga?.serieSlug ?? '', manga?.id ?? ''),
    enabled: Boolean(manga),
  });
}

export function useRelacionados(manga: Manga | null | undefined) {
  return useQuery({
    queryKey: ['relacionados', manga?.id],
    queryFn: () => (manga ? listarRelacionados(manga) : []),
    enabled: Boolean(manga),
  });
}

export function useMangasPorIds(ids: readonly string[]) {
  return useQuery({
    queryKey: ['por-ids', [...ids].sort().join(',')],
    queryFn: () => listarPorIds(ids),
    placeholderData: keepPreviousData,
  });
}
