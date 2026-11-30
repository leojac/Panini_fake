import { Minus, Plus } from 'lucide-react';
import { MAX_POR_ITEM } from '../lib/operaciones';
import estilos from './SelectorCantidad.module.css';

interface SelectorCantidadProps {
  valor: number;
  onCambiar: (cantidad: number) => void;
  /** Mínimo permitido; en el carrito es 0 para poder quitar el producto. */
  minimo?: number;
  /** Nombre del producto, para que los lectores de pantalla sepan qué se está cambiando. */
  producto: string;
}

export function SelectorCantidad({
  valor,
  onCambiar,
  minimo = 1,
  producto,
}: SelectorCantidadProps) {
  return (
    <div className={estilos.selector} role="group" aria-label={`Cantidad de ${producto}`}>
      <button
        type="button"
        aria-label={`Disminuir cantidad de ${producto}`}
        disabled={valor <= minimo}
        onClick={() => onCambiar(valor - 1)}
      >
        <Minus size={16} />
      </button>
      <output aria-live="polite">{valor}</output>
      <button
        type="button"
        aria-label={`Aumentar cantidad de ${producto}`}
        disabled={valor >= MAX_POR_ITEM}
        onClick={() => onCambiar(valor + 1)}
      >
        <Plus size={16} />
      </button>
    </div>
  );
}
