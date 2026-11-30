import { useEffect } from 'react';

/** Fija `document.title` mientras la pantalla está montada y lo restaura al salir. */
export function useTituloDocumento(titulo: string): void {
  useEffect(() => {
    const anterior = document.title;
    document.title = titulo;
    return () => {
      document.title = anterior;
    };
  }, [titulo]);
}
