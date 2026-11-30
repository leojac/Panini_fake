import { Store } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ahorro,
  existenciasPorSucursal,
  formatearPrecio,
  hayExistencias,
  precioFinal,
  type Manga,
} from '@entities/manga';
import { BotonAnadir, SelectorCantidad } from '@features/carrito';
import { BotonDeseo } from '@features/lista-deseos';
import { Boton } from '@shared/ui';
import { DialogoExistencias } from './DialogoExistencias';
import { Galeria } from './Galeria';
import { TablaEspecificaciones } from './TablaEspecificaciones';
import estilos from './FichaManga.module.css';

export function FichaManga({ manga }: { manga: Manga }) {
  const [cantidad, setCantidad] = useState(1);
  const [existenciasAbiertas, setExistenciasAbiertas] = useState(false);
  const disponible = hayExistencias(existenciasPorSucursal(manga.id));

  return (
    <article className={estilos.ficha}>
      <Galeria
        titulo={manga.serie}
        etiqueta={`VOL. ${manga.volumen}`}
        matiz={manga.matiz}
        imagenes={manga.imagenes}
      />

      <div className={estilos.info}>
        <p className={estilos.serie}>
          <Link to={`/mangas?serie=${manga.serieSlug}`}>{manga.serie}</Link>
        </p>
        <h1 className={estilos.titulo}>{manga.titulo}</h1>
        <p className={estilos.autor}>Por {manga.autor}</p>

        <p className={estilos.precios}>
          <strong className={estilos.precio}>{formatearPrecio(precioFinal(manga))}</strong>
          {manga.descuento > 0 && (
            <>
              <s className={estilos.lista}>
                <span className="visually-hidden">Precio anterior </span>
                {formatearPrecio(manga.precioLista)}
              </s>
              <span className={estilos.descuento}>
                Ahorras {formatearPrecio(ahorro(manga))} ({manga.descuento}%)
              </span>
            </>
          )}
        </p>

        <p className={disponible ? estilos.disponible : estilos.agotado}>
          {disponible ? 'Disponible' : 'Agotado en todas las sucursales'}
        </p>

        <div className={estilos.compra}>
          <SelectorCantidad producto={manga.titulo} valor={cantidad} onCambiar={setCantidad} />
          <BotonAnadir manga={manga} cantidad={cantidad} />
        </div>
        <BotonAnadir
          manga={manga}
          cantidad={cantidad}
          variante="primario"
          etiqueta="Comprar ahora"
          abrirPanel
        />

        <div className={estilos.secundarios}>
          <BotonDeseo id={manga.id} titulo={manga.titulo} etiqueta="Lista de deseos" />
          <Boton variante="secundario" onClick={() => setExistenciasAbiertas(true)}>
            <Store size={18} aria-hidden="true" />
            Existencia en sucursales
          </Boton>
        </div>

        <section aria-labelledby="titulo-sinopsis" className={estilos.sinopsis}>
          <h2 id="titulo-sinopsis">Sinopsis</h2>
          <p>{manga.sinopsis}</p>
        </section>
      </div>

      <section aria-labelledby="titulo-especificaciones" className={estilos.especificaciones}>
        <h2 id="titulo-especificaciones">Especificaciones del manga</h2>
        <TablaEspecificaciones manga={manga} />
      </section>

      <DialogoExistencias
        abierto={existenciasAbiertas}
        onCerrar={() => setExistenciasAbiertas(false)}
        mangaId={manga.id}
        titulo={manga.titulo}
      />
    </article>
  );
}
