import { SlidersHorizontal } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  EtiquetasActivas,
  Paginacion,
  PanelFiltros,
  SelectorOrden,
  contarFiltrosActivos,
  useCatalogo,
  useFacetas,
  useFiltrosUrl,
} from '@features/catalogo';
import { env } from '@shared/config/env';
import { useTituloDocumento } from '@shared/lib';
import { Boton, Estado, Migas, Panel } from '@shared/ui';
import { EsqueletoRejilla, RejillaMangas } from '@widgets/rejilla-mangas';
import estilos from './CatalogoPage.module.css';

export function CatalogoPage() {
  const { parametros, actualizar, limpiar } = useFiltrosUrl();
  const facetas = useFacetas();
  const catalogo = useCatalogo(parametros);
  const [filtrosAbiertos, setFiltrosAbiertos] = useState(false);
  const activos = contarFiltrosActivos(parametros);

  useTituloDocumento(`Mangas · ${env.appName}`);

  // Al cambiar de página se vuelve arriba; al cambiar un filtro se conserva el scroll.
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [parametros.pagina]);

  // Si el precio cambia desde fuera (por ejemplo "Limpiar"), se reinician los campos del panel.
  const clavePrecio = `${parametros.precioMin ?? ''}-${parametros.precioMax ?? ''}`;
  const panel = (
    <PanelFiltros
      key={clavePrecio}
      facetas={facetas.data}
      parametros={parametros}
      onCambiar={actualizar}
      onLimpiar={limpiar}
    />
  );

  const titulo = parametros.q ? `Resultados para “${parametros.q}”` : 'Mangas';

  return (
    <div className={`contenedor ${estilos.pagina}`}>
      <Migas elementos={[{ etiqueta: 'Inicio', a: '/' }, { etiqueta: 'Mangas' }]} />

      <div className={estilos.layout}>
        <aside className={estilos.lateral} aria-label="Filtros">
          {panel}
        </aside>

        <section className={estilos.contenido} aria-labelledby="titulo-catalogo">
          <header className={estilos.cabecera}>
            <div>
              <h1 id="titulo-catalogo" className={estilos.titulo}>
                {titulo}
              </h1>
              {catalogo.data && (
                <p className={estilos.conteo} aria-live="polite">
                  {catalogo.data.total} {catalogo.data.total === 1 ? 'producto' : 'productos'}
                </p>
              )}
            </div>
            <div className={estilos.herramientas}>
              <Boton
                variante="secundario"
                className={estilos.botonFiltros}
                onClick={() => setFiltrosAbiertos(true)}
              >
                <SlidersHorizontal size={18} aria-hidden="true" />
                Filtros{activos > 0 ? ` (${activos})` : ''}
              </Boton>
              <SelectorOrden
                valor={parametros.orden}
                onCambiar={(orden) => actualizar({ orden })}
              />
            </div>
          </header>

          <EtiquetasActivas parametros={parametros} facetas={facetas.data} onCambiar={actualizar} />

          <div className={estilos.resultados} aria-busy={catalogo.isFetching}>
            {catalogo.isPending && <EsqueletoRejilla />}

            {catalogo.isError && (
              <Estado
                tipo="error"
                titulo="No pudimos cargar el catálogo"
                descripcion="Revisa tu conexión e inténtalo de nuevo."
                accion={{ etiqueta: 'Reintentar', onClick: () => void catalogo.refetch() }}
              />
            )}

            {catalogo.data && catalogo.data.items.length === 0 && (
              <Estado
                tipo="vacio"
                titulo="No encontramos productos con esos filtros"
                descripcion="Prueba quitar alguno o buscar con otras palabras."
                accion={{ etiqueta: 'Limpiar filtros', onClick: limpiar }}
              />
            )}

            {catalogo.data && catalogo.data.items.length > 0 && (
              <div className={catalogo.isPlaceholderData ? estilos.actualizando : undefined}>
                <RejillaMangas mangas={catalogo.data.items} />
                <Paginacion
                  pagina={catalogo.data.pagina}
                  totalPaginas={catalogo.data.totalPaginas}
                  onCambiar={(pagina) => actualizar({ pagina })}
                />
              </div>
            )}
          </div>
        </section>
      </div>

      <Panel
        abierto={filtrosAbiertos}
        onCerrar={() => setFiltrosAbiertos(false)}
        titulo="Filtros"
        lado="izquierda"
      >
        {panel}
      </Panel>
    </div>
  );
}
