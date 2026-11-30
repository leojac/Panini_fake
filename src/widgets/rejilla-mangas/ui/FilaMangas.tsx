import { useId } from 'react';
import type { Manga } from '@entities/manga';
import { TarjetaManga } from './TarjetaManga';
import estilos from './FilaMangas.module.css';

interface FilaMangasProps {
  titulo: string;
  mangas: readonly Manga[];
}

/** Fila horizontal desplazable (scroll-snap), pensada para "Continúa con la serie" y relacionados. */
export function FilaMangas({ titulo, mangas }: FilaMangasProps) {
  const idTitulo = useId();
  if (mangas.length === 0) return null;

  return (
    <section aria-labelledby={idTitulo} className={estilos.fila}>
      <h2 id={idTitulo} className={estilos.titulo}>
        {titulo}
      </h2>
      <ul className={estilos.lista}>
        {mangas.map((manga) => (
          <li key={manga.id} className={estilos.item}>
            <TarjetaManga manga={manga} />
          </li>
        ))}
      </ul>
    </section>
  );
}
