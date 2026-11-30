/** Agrega el id a la lista o lo quita si ya estaba. */
export function alternarId(ids: readonly string[], id: string): string[] {
  return ids.includes(id) ? ids.filter((actual) => actual !== id) : [...ids, id];
}
