import type { Manga } from '@entities/manga';
import { TarjetaManga } from './TarjetaManga';
import estilos from './RejillaMangas.module.css';

export function RejillaMangas({ mangas }: { mangas: readonly Manga[] }) {
  return (
    <ul className={estilos.rejilla}>
      {mangas.map((manga) => (
        <li key={manga.id}>
          <TarjetaManga manga={manga} />
        </li>
      ))}
    </ul>
  );
}
