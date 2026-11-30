import { useId } from 'react';
import { ETIQUETA_ORDEN, ORDENES, type Orden } from '../lib/parametros';
import estilos from './SelectorOrden.module.css';

interface SelectorOrdenProps {
  valor: Orden;
  onCambiar: (orden: Orden) => void;
}

export function SelectorOrden({ valor, onCambiar }: SelectorOrdenProps) {
  const id = useId();
  return (
    <div className={estilos.selector}>
      <label htmlFor={id}>Ordenar por</label>
      <select
        id={id}
        value={valor}
        onChange={(evento) => {
          const elegido = ORDENES.find((orden) => orden === evento.target.value);
          if (elegido) onCambiar(elegido);
        }}
      >
        {ORDENES.map((orden) => (
          <option key={orden} value={orden}>
            {ETIQUETA_ORDEN[orden]}
          </option>
        ))}
      </select>
    </div>
  );
}
