import { Link } from 'react-router-dom';
import { Panel } from '@shared/ui';
import { ENLACES_NAVEGACION } from '../model/enlaces';
import estilos from './MenuLateral.module.css';

interface MenuLateralProps {
  abierto: boolean;
  onCerrar: () => void;
}

/** Menú de navegación para pantallas pequeñas (en escritorio se ve la barra de categorías). */
export function MenuLateral({ abierto, onCerrar }: MenuLateralProps) {
  return (
    <Panel abierto={abierto} onCerrar={onCerrar} titulo="Menú" lado="izquierda">
      <nav aria-label="Menú principal">
        <ul className={estilos.lista}>
          {ENLACES_NAVEGACION.map((enlace) => (
            <li key={enlace.a}>
              <Link to={enlace.a} onClick={onCerrar} className={estilos.enlace}>
                {enlace.etiqueta}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </Panel>
  );
}
