import { ArrowRight, BookOpen } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { env } from '@shared/config/env';
import { useTituloDocumento } from '@shared/lib';
import { Migas } from '@shared/ui';
import estilos from './SeccionTiendaPage.module.css';

const SECCIONES: Record<string, { titulo: string; descripcion: string; detalle: string }> = {
  albums: {
    titulo: 'Álbumes',
    descripcion: 'Completa tu colección, una estampa a la vez.',
    detalle: 'Muy pronto encontrarás aquí álbumes, sobres y estampas para intercambiar.',
  },
  comics: {
    titulo: 'Cómics',
    descripcion: 'Historias ilustradas para leer sin pausa.',
    detalle: 'Estamos preparando esta sección con nuevas aventuras y colecciones.',
  },
  books: {
    titulo: 'Books',
    descripcion: 'Libros y ediciones para disfrutar tus historias favoritas.',
    detalle: 'Pronto podrás explorar novedades, ediciones especiales y más.',
  },
  mercancia: {
    titulo: 'Mercancía',
    descripcion: 'Artículos para llevar tus historias favoritas contigo.',
    detalle: 'Esta sección está en preparación; muy pronto habrá más productos.',
  },
  nosotros: {
    titulo: 'Nosotros',
    descripcion: 'Historias, colecciones y cultura pop para compartir.',
    detalle:
      'Somos una tienda de demostración creada para explorar una experiencia de catálogo y compra.',
  },
};

export function SeccionTiendaPage() {
  const { pathname } = useLocation();
  const seccion = SECCIONES[pathname.split('/').filter(Boolean)[0] ?? ''] ?? SECCIONES.albums;
  const seccionConCatalogo = seccion.titulo !== 'Nosotros';
  useTituloDocumento(`${seccion.titulo} · ${env.appName}`);

  return (
    <div className={`contenedor ${estilos.pagina}`}>
      <Migas elementos={[{ etiqueta: 'Inicio', a: '/' }, { etiqueta: seccion.titulo }]} />
      <section className={estilos.panel}>
        <span className={estilos.icono}>
          <BookOpen size={28} aria-hidden="true" />
        </span>
        <p className={estilos.ceja}>Explora la tienda</p>
        <h1>{seccion.titulo}</h1>
        {seccionConCatalogo && (
          <div className={estilos.etiquetas} role="group" aria-label="Contenido de la sección">
            <span>Coming soon</span>
            <span>Extras de colección</span>
          </div>
        )}
        <p className={estilos.descripcion}>{seccion.descripcion}</p>
        <p className={estilos.detalle}>{seccion.detalle}</p>
        <Link to="/mangas" className={estilos.enlace}>
          Explorar mangas <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
