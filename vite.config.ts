import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import { normalizeBaseHref } from './src/shared/config/base';

const ruta = (carpeta: string): string =>
  fileURLToPath(new URL(`./src/${carpeta}`, import.meta.url));

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const base = normalizeBaseHref(env.VITE_BASE_HREF);

  // Puerto asignado al proyecto; se cambia en .env con DEV_PORT.
  const port = Number(env.DEV_PORT) || 5173;

  return {
    base,
    server: { port, strictPort: true },
    preview: { port, strictPort: true },
    plugins: [react()],
    resolve: {
      alias: {
        '@app': ruta('app'),
        '@pages': ruta('pages'),
        '@widgets': ruta('widgets'),
        '@features': ruta('features'),
        '@entities': ruta('entities'),
        '@shared': ruta('shared'),
        '@styles': ruta('styles'),
      },
    },
    build: { chunkSizeWarningLimit: 500 },
  };
});
