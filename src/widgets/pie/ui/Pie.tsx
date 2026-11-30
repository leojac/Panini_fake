import { Pin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FormularioSuscripcion } from '@features/suscripcion';
import { env } from '@shared/config/env';
import estilos from './Pie.module.css';

export function Pie() {
  return (
    <footer className={estilos.pie}>
      <div className={estilos.interior}>
        <section className={estilos.suscripcion} aria-labelledby="titulo-suscripcion">
          <div className={estilos.tituloSuscripcion}>
            <Pin size={22} aria-hidden="true" />
            <h2 id="titulo-suscripcion">Suscríbete y recibe ofertas y novedades de Panini</h2>
          </div>
          <FormularioSuscripcion />
        </section>
        <p className={estilos.contacto}>
          <Link to="/nosotros">Conoce más sobre Panini</Link>
          <span aria-hidden="true"> · </span>
          <Link to="/mangas">Explora el catálogo</Link>
        </p>
        <nav className={estilos.enlacesLegales} aria-label="Políticas del sitio">
          <ul>
            <li>
              <a href="https://tiendapanini.com.mx/terminos-y-condiciones">
                Términos y Condiciones
              </a>
            </li>
            <li>
              <a href="https://tiendapanini.com.mx/politica-de-privacidad">
                Política de privacidad
              </a>
            </li>
            <li>
              <a href="https://tiendapanini.com.mx/politica-de-cookies">Política de Cookies</a>
            </li>
          </ul>
        </nav>
      </div>

      <p className={estilos.legal}>
        {env.appName} · Tienda de demostración. Los productos y las compras son ficticios.
      </p>
    </footer>
  );
}
