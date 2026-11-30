/** Minúsculas y sin acentos: "Fantasía" y "fantasia" coinciden. */
export function normalizarTexto(valor: string): string {
  return valor.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
}

/** Hash determinista (FNV-1a de 32 bits) para derivar datos de ejemplo a partir de un id. */
export function hashTexto(valor: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < valor.length; i += 1) {
    hash ^= valor.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

/**
 * Parte un título en líneas de hasta `maxCaracteres` (sin cortar palabras) para dibujarlo en SVG.
 * Si sobran líneas, la última termina en "…".
 */
export function partirTitulo(titulo: string, maxCaracteres = 12, maxLineas = 3): string[] {
  const palabras = titulo.trim().split(/\s+/).filter(Boolean);
  const lineas: string[] = [];
  let actual = '';

  for (const palabra of palabras) {
    const candidata = actual ? `${actual} ${palabra}` : palabra;
    if (candidata.length <= maxCaracteres || actual === '') {
      actual = candidata;
    } else {
      lineas.push(actual);
      actual = palabra;
    }
  }
  if (actual) lineas.push(actual);

  if (lineas.length <= maxLineas) return lineas;
  const visibles = lineas.slice(0, maxLineas);
  const ultima = visibles[maxLineas - 1] ?? '';
  visibles[maxLineas - 1] = `${ultima.slice(0, Math.max(0, maxCaracteres - 1))}…`;
  return visibles;
}
