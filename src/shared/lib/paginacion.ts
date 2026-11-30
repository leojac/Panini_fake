export interface Pagina<T> {
  items: T[];
  /** Página efectiva (ya acotada al rango válido). */
  pagina: number;
  totalPaginas: number;
  total: number;
}

export function limitar(valor: number, minimo: number, maximo: number): number {
  return Math.min(Math.max(valor, minimo), maximo);
}

export function paginar<T>(items: readonly T[], pagina: number, tamano: number): Pagina<T> {
  const totalPaginas = Math.max(1, Math.ceil(items.length / tamano));
  const efectiva = limitar(Math.trunc(pagina) || 1, 1, totalPaginas);
  const inicio = (efectiva - 1) * tamano;
  return {
    items: items.slice(inicio, inicio + tamano),
    pagina: efectiva,
    totalPaginas,
    total: items.length,
  };
}

export type ElementoPaginacion = number | 'hueco';

/** Números de página a mostrar: primera, última y vecinas de la actual; los huecos se marcan. */
export function ventanaPaginas(actual: number, total: number, vecinas = 1): ElementoPaginacion[] {
  const numeros = new Set<number>([1, total]);
  for (let n = actual - vecinas; n <= actual + vecinas; n += 1) numeros.add(n);

  const ordenados = [...numeros].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
  const resultado: ElementoPaginacion[] = [];

  ordenados.forEach((numero, indice) => {
    const anterior = ordenados[indice - 1];
    if (anterior !== undefined) {
      const salto = numero - anterior;
      if (salto === 2) resultado.push(anterior + 1);
      else if (salto > 2) resultado.push('hueco');
    }
    resultado.push(numero);
  });

  return resultado;
}
