import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ventanaPaginas } from '@shared/lib';
import estilos from './Paginacion.module.css';

interface PaginacionProps {
  pagina: number;
  totalPaginas: number;
  onCambiar: (pagina: number) => void;
}

export function Paginacion({ pagina, totalPaginas, onCambiar }: PaginacionProps) {
  if (totalPaginas <= 1) return null;

  return (
    <nav aria-label="Paginación" className={estilos.nav}>
      <ul className={estilos.lista}>
        <li>
          <button
            type="button"
            className={estilos.boton}
            aria-label="Página anterior"
            disabled={pagina <= 1}
            onClick={() => onCambiar(pagina - 1)}
          >
            <ChevronLeft size={18} />
          </button>
        </li>
        {ventanaPaginas(pagina, totalPaginas).map((elemento, indice) =>
          elemento === 'hueco' ? (
            // Los huecos no tienen identidad propia: su posición es estable dentro de la ventana.
            <li key={`hueco-${indice}`} aria-hidden="true" className={estilos.hueco}>
              …
            </li>
          ) : (
            <li key={elemento}>
              <button
                type="button"
                className={
                  elemento === pagina ? `${estilos.boton} ${estilos.actual}` : estilos.boton
                }
                aria-label={`Página ${elemento}`}
                aria-current={elemento === pagina ? 'page' : undefined}
                onClick={() => onCambiar(elemento)}
              >
                {elemento}
              </button>
            </li>
          ),
        )}
        <li>
          <button
            type="button"
            className={estilos.boton}
            aria-label="Página siguiente"
            disabled={pagina >= totalPaginas}
            onClick={() => onCambiar(pagina + 1)}
          >
            <ChevronRight size={18} />
          </button>
        </li>
      </ul>
    </nav>
  );
}
