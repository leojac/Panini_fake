import { ArrowRight, BookOpen, Package, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { env } from '@shared/config/env';
import { useTituloDocumento } from '@shared/lib';
import estilos from './InicioPage.module.css';

const SECCIONES = [
  {
    nombre: 'Álbumes',
    ruta: '/albums',
    texto: 'Colecciona cada historia, página a página.',
    icono: BookOpen,
  },
  {
    nombre: 'Cómics',
    ruta: '/comics',
    texto: 'Nuevos mundos y héroes por descubrir.',
    icono: Sparkles,
  },
  {
    nombre: 'Books',
    ruta: '/books',
    texto: 'Lecturas para llevar tus historias más lejos.',
    icono: BookOpen,
  },
  {
    nombre: 'Mercancía',
    ruta: '/mercancia',
    texto: 'Encuentra artículos para tu colección.',
    icono: Package,
  },
];

export function InicioPage() {
  useTituloDocumento(`Inicio · ${env.appName}`);

  return (
    <div className={estilos.pagina}>
      <section className={estilos.hero}>
        <div className={`contenedor ${estilos.heroContenido}`}>
          <p className={estilos.ceja}>Tu próxima historia empieza aquí</p>
          <h1>Un universo de historias por descubrir</h1>
          <p>Explora mangas, cómics, álbumes, libros y artículos para tu colección.</p>
          <Link className={estilos.cta} to="/mangas">
            Explorar mangas <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className={`contenedor ${estilos.secciones}`} aria-labelledby="titulo-secciones">
        <div className={estilos.encabezado}>
          <div>
            <p className={estilos.ceja}>Encuentra lo que buscas</p>
            <h2 id="titulo-secciones">Explora nuestras secciones</h2>
          </div>
          <Link to="/mangas">
            Ver mangas <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className={estilos.tarjetas}>
          {SECCIONES.map(({ nombre, ruta, texto, icono: Icono }) => (
            <Link className={estilos.tarjeta} to={ruta} key={ruta}>
              <span className={estilos.icono}>
                <Icono size={22} aria-hidden="true" />
              </span>
              <span>
                <strong>{nombre}</strong>
                <small>{texto}</small>
              </span>
              <ArrowRight className={estilos.flecha} size={18} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
