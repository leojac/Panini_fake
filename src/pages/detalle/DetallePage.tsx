import { Link, useParams } from 'react-router-dom';
import { useManga, useRelacionados, useSerie } from '@features/catalogo';
import { env } from '@shared/config/env';
import { useTituloDocumento } from '@shared/lib';
import { Estado, Migas, claseBoton } from '@shared/ui';
import { FichaManga } from '@widgets/ficha-manga';
import { FilaMangas } from '@widgets/rejilla-mangas';
import estilos from './DetallePage.module.css';

export function DetallePage() {
  const { slug = '' } = useParams();
  const consulta = useManga(slug);
  const manga = consulta.data;
  const serie = useSerie(manga);
  const relacionados = useRelacionados(manga);

  useTituloDocumento(manga ? `${manga.titulo} · ${env.appName}` : env.appName);

  if (consulta.isPending) {
    return <Estado tipo="cargando" titulo="Cargando producto…" />;
  }

  if (consulta.isError) {
    return (
      <Estado
        tipo="error"
        titulo="No pudimos cargar este producto"
        descripcion="Inténtalo de nuevo en unos segundos."
        accion={{ etiqueta: 'Reintentar', onClick: () => void consulta.refetch() }}
      />
    );
  }

  if (!manga) {
    return (
      <div className={`contenedor ${estilos.noExiste}`}>
        <h1>Producto no encontrado</h1>
        <p>Es posible que ya no esté disponible o que la dirección tenga un error.</p>
        <Link to="/mangas" className={claseBoton('primario')}>
          Ver el catálogo
        </Link>
      </div>
    );
  }

  return (
    <div className={`contenedor ${estilos.pagina}`}>
      <Migas
        elementos={[
          { etiqueta: 'Inicio', a: '/' },
          { etiqueta: 'Mangas', a: '/mangas' },
          { etiqueta: manga.serie, a: `/mangas?serie=${manga.serieSlug}` },
          { etiqueta: manga.titulo },
        ]}
      />
      <FichaManga key={manga.id} manga={manga} />
      <div className={estilos.relacionados}>
        <FilaMangas titulo="Continúa con la serie" mangas={serie.data ?? []} />
        <FilaMangas titulo="Mangas relacionados" mangas={relacionados.data ?? []} />
      </div>
    </div>
  );
}
