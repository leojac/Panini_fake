import { Link } from 'react-router-dom';
import { formatearPrecio, precioFinal, type Manga } from '@entities/manga';
import { BotonAnadir } from '@features/carrito';
import { BotonDeseo } from '@features/lista-deseos';
import { Portada } from '@shared/ui';
import estilos from './TarjetaManga.module.css';

export function TarjetaManga({ manga }: { manga: Manga }) {
  const ruta = `/manga/${manga.slug}`;

  return (
    <article className={estilos.tarjeta}>
      <div className={estilos.imagen}>
        <Link to={ruta} tabIndex={-1} aria-hidden="true">
          <Portada
            titulo={manga.serie}
            etiqueta={`VOL. ${manga.volumen}`}
            matiz={manga.matiz}
            imagen={manga.imagenes?.portada}
          />
        </Link>
        {manga.descuento > 0 && (
          <span className={estilos.descuento}>
            -{manga.descuento}%<span className="visually-hidden"> de descuento</span>
          </span>
        )}
        <div className={estilos.deseo}>
          <BotonDeseo id={manga.id} titulo={manga.titulo} />
        </div>
      </div>

      <div className={estilos.cuerpo}>
        <h3 className={estilos.titulo}>
          <Link to={ruta}>{manga.titulo}</Link>
        </h3>
        <p className={estilos.autor}>{manga.autor}</p>
        <p className={estilos.precios}>
          <strong>{formatearPrecio(precioFinal(manga))}</strong>
          {manga.descuento > 0 && (
            <s className={estilos.lista}>
              <span className="visually-hidden">Precio anterior </span>
              {formatearPrecio(manga.precioLista)}
            </s>
          )}
        </p>
        <BotonAnadir manga={manga} />
      </div>
    </article>
  );
}
