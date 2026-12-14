import { useId } from 'react';
import { Select, type SelectOption } from '@shared/ui';
import { ETIQUETA_ORDEN, ORDENES, type Orden } from '../lib/parametros';
import estilos from './SelectorOrden.module.css';

interface SelectorOrdenProps {
  valor: Orden;
  onCambiar: (orden: Orden) => void;
}

const OPCIONES: SelectOption[] = ORDENES.map((orden) => ({
  value: orden,
  label: ETIQUETA_ORDEN[orden],
}));

/**
 * Excepción documentada al estándar de diseño: no es un filtro y tiene 5 opciones fijas,
 * así que usa el Select compartido sin buscador.
 */
export function SelectorOrden({ valor, onCambiar }: SelectorOrdenProps) {
  const id = useId();
  return (
    <div className={estilos.selector}>
      <label htmlFor={id}>Ordenar por</label>
      <div className={estilos.campo}>
        <Select
          id={id}
          value={valor}
          options={OPCIONES}
          searchable={false}
          onChange={(valorElegido) => {
            const elegido = ORDENES.find((orden) => orden === valorElegido);
            if (elegido) onCambiar(elegido);
          }}
        />
      </div>
    </div>
  );
}
