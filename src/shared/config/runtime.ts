declare global {
  interface Window {
    __APP_CONFIG__?: Record<string, string | undefined>;
  }
}

/**
 * Lee una variable de configuración: primero `window.__APP_CONFIG__` (runtime, la escribe el
 * contenedor al iniciar) y después `import.meta.env` (build/local). Todo lo que pasa por aquí
 * es público.
 */
export function getConfig(key: string, fallback = ''): string {
  const valor = String(window.__APP_CONFIG__?.[key] ?? import.meta.env[key] ?? '').trim();
  return valor === '' ? fallback : valor;
}
