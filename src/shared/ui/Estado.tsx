import { Inbox, TriangleAlert } from 'lucide-react';
import { Boton } from './Boton';
import estilos from './Estado.module.css';

interface EstadoProps {
  tipo: 'cargando' | 'vacio' | 'error';
  titulo: string;
  descripcion?: string;
  accion?: { etiqueta: string; onClick: () => void };
}

/** Los tres estados que toda pantalla debe cubrir además del caso feliz. */
export function Estado({ tipo, titulo, descripcion, accion }: EstadoProps) {
  const rol = tipo === 'error' ? 'alert' : 'status';
  return (
    <div className={estilos.estado} role={rol}>
      {tipo === 'cargando' && <span className={estilos.giro} aria-hidden="true" />}
      {tipo === 'vacio' && <Inbox size={36} aria-hidden="true" />}
      {tipo === 'error' && <TriangleAlert size={36} aria-hidden="true" />}
      <p className={estilos.titulo}>{titulo}</p>
      {descripcion && <p className={estilos.descripcion}>{descripcion}</p>}
      {accion && (
        <Boton variante="secundario" onClick={accion.onClick}>
          {accion.etiqueta}
        </Boton>
      )}
    </div>
  );
}
