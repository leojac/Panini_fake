import { ChevronDown } from 'lucide-react';
import { type ReactNode, useId } from 'react';
import type { OpcionFiltro } from '../lib/facetas';
import estilos from './GrupoFiltro.module.css';

interface GrupoFiltroProps<T extends string> {
  titulo: string;
  /** Contenido propio del grupo (por ejemplo, los campos de precio). */
  children?: ReactNode;
  opciones?: readonly OpcionFiltro<T>[];
  seleccionados?: readonly T[];
  onAlternar?: (valor: T) => void;
  abierto?: boolean;
}

/** Acordeón de filtro con `<details>`: accesible por teclado sin JavaScript adicional. */
export function GrupoFiltro<T extends string>({
  titulo,
  children,
  opciones = [],
  seleccionados = [],
  onAlternar,
  abierto = false,
}: GrupoFiltroProps<T>) {
  const prefijo = useId();

  return (
    <details className={estilos.grupo} open={abierto}>
      <summary className={estilos.titulo}>
        <span>{titulo}</span>
        <ChevronDown size={18} aria-hidden="true" className={estilos.flecha} />
      </summary>
      <div className={estilos.contenido}>
        {children}
        {opciones.length > 0 && (
          <ul className={estilos.lista}>
            {opciones.map((opcion) => {
              const id = `${prefijo}-${opcion.valor}`;
              return (
                <li key={opcion.valor}>
                  <label htmlFor={id} className={estilos.opcion}>
                    <input
                      id={id}
                      type="checkbox"
                      checked={seleccionados.includes(opcion.valor)}
                      onChange={() => onAlternar?.(opcion.valor)}
                    />
                    <span className={estilos.etiqueta}>{opcion.etiqueta}</span>
                    <span className={estilos.total}>{opcion.total}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </details>
  );
}
