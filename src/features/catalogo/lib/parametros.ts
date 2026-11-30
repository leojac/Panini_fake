import {
  CATEGORIAS,
  ESTADOS_SERIE,
  FORMATOS,
  PRESENTACIONES,
  type CategoriaManga,
  type EstadoSerie,
  type FormatoManga,
  type PresentacionManga,
} from '@entities/manga';

export const ORDENES = ['destacados', 'precio-asc', 'precio-desc', 'titulo', 'descuento'] as const;
export type Orden = (typeof ORDENES)[number];

export const ETIQUETA_ORDEN: Record<Orden, string> = {
  destacados: 'Destacados',
  'precio-asc': 'Precio: menor a mayor',
  'precio-desc': 'Precio: mayor a menor',
  titulo: 'Título (A–Z)',
  descuento: 'Mayor descuento',
};

export const TAMANO_PAGINA = 12;

export interface ParametrosCatalogo {
  q: string;
  orden: Orden;
  precioMin: number | null;
  precioMax: number | null;
  categorias: CategoriaManga[];
  autores: string[];
  formatos: FormatoManga[];
  presentaciones: PresentacionManga[];
  estados: EstadoSerie[];
  series: string[];
  pagina: number;
}

export const PARAMETROS_INICIALES: ParametrosCatalogo = {
  q: '',
  orden: 'destacados',
  precioMin: null,
  precioMax: null,
  categorias: [],
  autores: [],
  formatos: [],
  presentaciones: [],
  estados: [],
  series: [],
  pagina: 1,
};

function esUno<T extends string>(valor: string, permitidos: readonly T[]): valor is T {
  return (permitidos as readonly string[]).includes(valor);
}

function soloValidos<T extends string>(valores: string[], permitidos: readonly T[]): T[] {
  return [...new Set(valores)].filter((valor): valor is T => esUno(valor, permitidos));
}

function numeroOpcional(valor: string | null): number | null {
  if (valor === null || valor.trim() === '') return null;
  const numero = Number(valor);
  return Number.isFinite(numero) && numero >= 0 ? numero : null;
}

/** Lee los filtros desde la URL. Todo valor desconocido se ignora en vez de romper la pantalla. */
export function leerParametros(search: string | URLSearchParams): ParametrosCatalogo {
  const params = typeof search === 'string' ? new URLSearchParams(search) : search;
  const orden = params.get('orden') ?? '';
  const pagina = Math.trunc(Number(params.get('pagina')));

  return {
    q: params.get('q')?.trim() ?? '',
    orden: esUno(orden, ORDENES) ? orden : PARAMETROS_INICIALES.orden,
    precioMin: numeroOpcional(params.get('min')),
    precioMax: numeroOpcional(params.get('max')),
    categorias: soloValidos(params.getAll('categoria'), CATEGORIAS),
    autores: [...new Set(params.getAll('autor').filter(Boolean))],
    formatos: soloValidos(params.getAll('formato'), FORMATOS),
    presentaciones: soloValidos(params.getAll('presentacion'), PRESENTACIONES),
    estados: soloValidos(params.getAll('estado'), ESTADOS_SERIE),
    series: [...new Set(params.getAll('serie').filter(Boolean))],
    pagina: Number.isFinite(pagina) && pagina > 1 ? pagina : 1,
  };
}

/** Inverso de `leerParametros`: solo escribe lo que se aparta de los valores por defecto. */
export function escribirParametros(parametros: ParametrosCatalogo): URLSearchParams {
  const params = new URLSearchParams();
  const q = parametros.q.trim();
  if (q) params.set('q', q);
  if (parametros.orden !== PARAMETROS_INICIALES.orden) params.set('orden', parametros.orden);
  if (parametros.precioMin !== null) params.set('min', String(parametros.precioMin));
  if (parametros.precioMax !== null) params.set('max', String(parametros.precioMax));
  parametros.categorias.forEach((valor) => params.append('categoria', valor));
  parametros.autores.forEach((valor) => params.append('autor', valor));
  parametros.formatos.forEach((valor) => params.append('formato', valor));
  parametros.presentaciones.forEach((valor) => params.append('presentacion', valor));
  parametros.estados.forEach((valor) => params.append('estado', valor));
  parametros.series.forEach((valor) => params.append('serie', valor));
  if (parametros.pagina > 1) params.set('pagina', String(parametros.pagina));
  return params;
}

/** Cuántos filtros hay activos (sin contar orden ni página). */
export function contarFiltrosActivos(parametros: ParametrosCatalogo): number {
  return (
    (parametros.q.trim() ? 1 : 0) +
    (parametros.precioMin !== null || parametros.precioMax !== null ? 1 : 0) +
    parametros.categorias.length +
    parametros.autores.length +
    parametros.formatos.length +
    parametros.presentaciones.length +
    parametros.estados.length +
    parametros.series.length
  );
}
