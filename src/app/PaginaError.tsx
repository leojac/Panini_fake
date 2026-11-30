import { isRouteErrorResponse, useRouteError } from 'react-router-dom';
import { Boton, Estado } from '@shared/ui';

/** Límite de error de las rutas: cualquier fallo de render cae aquí en lugar de dejar la pantalla en blanco. */
export function PaginaError() {
  const error = useRouteError();
  const detalle = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error instanceof Error
      ? error.message
      : 'Error desconocido';

  return (
    <div className="contenedor">
      <Estado tipo="error" titulo="Algo salió mal" descripcion={detalle} />
      <p style={{ textAlign: 'center' }}>
        <Boton onClick={() => window.location.reload()}>Recargar la página</Boton>
      </p>
    </div>
  );
}
