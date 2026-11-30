import { Link } from 'react-router-dom';
import { useMangasPorIds } from '@features/catalogo';
import { useDeseos } from '@features/lista-deseos';
import { env } from '@shared/config/env';
import { useTituloDocumento } from '@shared/lib';
import { Boton, Estado, Migas, claseBoton } from '@shared/ui';
import { RejillaMangas } from '@widgets/rejilla-mangas';
import estilos from './DeseosPage.module.css';

export function DeseosPage() {
  const ids = useDeseos((estado) => estado.ids);
  const vaciar = useDeseos((estado) => estado.vaciar);
  const consulta = useMangasPorIds(ids);

  useTituloDocumento(`Lista de deseos · ${env.appName}`);

  return (
    <div className={`contenedor ${estilos.pagina}`}>
      <Migas elementos={[{ etiqueta: 'Inicio', a: '/' }, { etiqueta: 'Lista de deseos' }]} />

      <header className={estilos.cabecera}>
        <h1>Lista de deseos</h1>
        {ids.length > 0 && (
          <Boton variante="fantasma" onClick={vaciar}>
            Vaciar lista
          </Boton>
        )}
      </header>

      {ids.length === 0 && (
        <div className={estilos.vacio}>
          <Estado
            tipo="vacio"
            titulo="Aún no guardas ningún manga"
            descripcion="Toca el corazón de cualquier producto para guardarlo aquí."
          />
          <Link to="/mangas" className={claseBoton('primario')}>
            Explorar el catálogo
          </Link>
        </div>
      )}

      {ids.length > 0 && consulta.isPending && (
        <Estado tipo="cargando" titulo="Cargando tu lista…" />
      )}

      {ids.length > 0 && consulta.isError && (
        <Estado
          tipo="error"
          titulo="No pudimos cargar tu lista"
          accion={{ etiqueta: 'Reintentar', onClick: () => void consulta.refetch() }}
        />
      )}

      {ids.length > 0 && consulta.data && <RejillaMangas mangas={consulta.data} />}
    </div>
  );
}
