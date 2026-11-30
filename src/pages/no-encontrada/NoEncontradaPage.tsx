import { Link } from 'react-router-dom';
import { env } from '@shared/config/env';
import { useTituloDocumento } from '@shared/lib';
import { claseBoton } from '@shared/ui';
import estilos from './NoEncontradaPage.module.css';

export function NoEncontradaPage() {
  useTituloDocumento(`Página no encontrada · ${env.appName}`);

  return (
    <div className={`contenedor ${estilos.pagina}`}>
      <p className={estilos.codigo} aria-hidden="true">
        404
      </p>
      <h1>Página no encontrada</h1>
      <p>La dirección que buscas no existe o cambió de lugar.</p>
      <Link to="/" className={claseBoton('primario')}>
        Volver al inicio
      </Link>
    </div>
  );
}
