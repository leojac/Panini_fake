/** Agrega el valor si no está y lo quita si ya estaba (casillas de verificación). */
export function alternarValor<T>(lista: readonly T[], valor: T): T[] {
  return lista.includes(valor) ? lista.filter((item) => item !== valor) : [...lista, valor];
}

/** Interpreta lo escrito en un campo de precio: vacío o inválido es "sin límite". */
export function leerPrecio(texto: string): number | null {
  if (texto.trim() === '') return null;
  const numero = Number(texto);
  return Number.isFinite(numero) && numero >= 0 ? Math.round(numero) : null;
}
