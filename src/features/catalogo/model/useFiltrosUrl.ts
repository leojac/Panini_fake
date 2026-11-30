import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  PARAMETROS_INICIALES,
  escribirParametros,
  leerParametros,
  type ParametrosCatalogo,
} from '../lib/parametros';

/** El estado de los filtros vive en la URL: se puede compartir, recargar y usar con "atrás". */
export function useFiltrosUrl() {
  const [search, setSearch] = useSearchParams();
  const parametros = useMemo(() => leerParametros(search), [search]);

  const actualizar = useCallback(
    (cambios: Partial<ParametrosCatalogo>) => {
      // Cambiar un filtro vuelve a la primera página, salvo que se indique otra.
      setSearch(escribirParametros({ ...parametros, pagina: 1, ...cambios }));
    },
    [parametros, setSearch],
  );

  const limpiar = useCallback(() => {
    setSearch(escribirParametros({ ...PARAMETROS_INICIALES, orden: parametros.orden }));
  }, [parametros.orden, setSearch]);

  return { parametros, actualizar, limpiar };
}
