import { Heart } from 'lucide-react';
import { useDeseos } from '../model/tienda';
import estilos from './BotonDeseo.module.css';

interface BotonDeseoProps {
  id: string;
  titulo: string;
  /** Texto visible junto al corazón (en la ficha del producto); en tarjetas va solo el icono. */
  etiqueta?: string;
}

export function BotonDeseo({ id, titulo, etiqueta }: BotonDeseoProps) {
  const activo = useDeseos((estado) => estado.ids.includes(id));
  const alternar = useDeseos((estado) => estado.alternar);

  return (
    <button
      type="button"
      className={etiqueta ? `${estilos.boton} ${estilos.conTexto}` : estilos.boton}
      aria-pressed={activo}
      aria-label={`Lista de deseos: ${titulo}`}
      onClick={() => alternar(id)}
    >
      <Heart size={20} className={activo ? estilos.activo : undefined} aria-hidden="true" />
      {etiqueta && <span>{etiqueta}</span>}
    </button>
  );
}
