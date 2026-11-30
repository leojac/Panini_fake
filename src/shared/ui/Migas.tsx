import { Link } from 'react-router-dom';
import estilos from './Migas.module.css';

export interface ElementoMigas {
  etiqueta: string;
  /** Ruta interna; el último elemento (página actual) no lleva. */
  a?: string;
}

export function Migas({ elementos }: { elementos: readonly ElementoMigas[] }) {
  return (
    <nav aria-label="Migas de pan" className={estilos.migas}>
      <ol className={estilos.lista}>
        {elementos.map((elemento) => (
          <li key={elemento.etiqueta} className={estilos.item}>
            {elemento.a ? (
              <Link to={elemento.a}>{elemento.etiqueta}</Link>
            ) : (
              <span aria-current="page">{elemento.etiqueta}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
