import type { Manga } from '@entities/manga';
import { especificaciones } from '../lib/especificaciones';
import estilos from './TablaEspecificaciones.module.css';

const GRUPOS = [
  {
    titulo: 'El manga',
    etiquetas: ['Título', 'Serie', 'Volumen', 'Categorías', 'Estado de la serie'],
  },
  { titulo: 'Créditos', etiquetas: ['Autor', 'Dibujante', 'Traductor'] },
  {
    titulo: 'La edición',
    etiquetas: ['Formato', 'Presentación', 'Páginas', 'Tamaño', 'Edad recomendada', 'ISBN'],
  },
  {
    titulo: 'Detalles',
    etiquetas: ['Separador', 'Postal', 'Hojas a color', 'Sobrecubierta'],
  },
];

export function TablaEspecificaciones({ manga }: { manga: Manga }) {
  const filas = especificaciones(manga);

  return (
    <div className={estilos.grupos}>
      {GRUPOS.map((grupo) => (
        <section className={estilos.grupo} key={grupo.titulo} aria-label={grupo.titulo}>
          <h3>{grupo.titulo}</h3>
          <dl className={estilos.tabla}>
            {filas
              .filter((fila) => grupo.etiquetas.includes(fila.etiqueta))
              .map((fila) => (
                <div key={fila.etiqueta} className={estilos.fila}>
                  <dt>{fila.etiqueta}</dt>
                  <dd>{fila.valor}</dd>
                </div>
              ))}
          </dl>
        </section>
      ))}
    </div>
  );
}
