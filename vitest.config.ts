import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const ruta = (carpeta: string): string =>
  fileURLToPath(new URL(`./src/${carpeta}`, import.meta.url));

export default defineConfig({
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
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
    css: false,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/**/*.test.{ts,tsx}', 'src/**/index.ts', 'src/**/*.d.ts', 'src/main.tsx'],
      thresholds: { statements: 25, branches: 20, functions: 20, lines: 25 },
    },
  },
});
