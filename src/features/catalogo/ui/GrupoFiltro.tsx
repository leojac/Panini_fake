import { ChevronDown } from 'lucide-react';
import type { ReactNode } from 'react';
import estilos from './GrupoFiltro.module.css';

interface GrupoFiltroProps {
  titulo: string;
  /** Contenido del grupo (por ejemplo, los campos de precio). Las listas usan FiltroMultiple. */
  children: ReactNode;
  abierto?: boolean;
}

/** Acordeón con `<details>`: accesible por teclado sin JavaScript adicional. */
export function GrupoFiltro({ titulo, children, abierto = false }: GrupoFiltroProps) {
  return (
    <details className={estilos.grupo} open={abierto}>
      <summary className={estilos.titulo}>
        <span>{titulo}</span>
        <ChevronDown size={18} aria-hidden="true" className={estilos.flecha} />
      </summary>
      <div className={estilos.contenido}>{children}</div>
    </details>
  );
}
