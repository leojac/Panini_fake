import { existenciasPorSucursal } from '@entities/manga';
import { Panel } from '@shared/ui';
import estilos from './DialogoExistencias.module.css';

interface DialogoExistenciasProps {
  abierto: boolean;
  onCerrar: () => void;
  mangaId: string;
  titulo: string;
}

export function DialogoExistencias({
  abierto,
  onCerrar,
  mangaId,
  titulo,
}: DialogoExistenciasProps) {
  return (
    <Panel abierto={abierto} onCerrar={onCerrar} titulo="Existencia en sucursales" lado="centro">
      <p className={estilos.producto}>{titulo}</p>
      <ul className={estilos.lista}>
        {existenciasPorSucursal(mangaId).map(({ sucursal, unidades }) => (
          <li key={sucursal} className={estilos.fila}>
            <span>{sucursal}</span>
            <strong className={unidades > 0 ? estilos.disponible : estilos.agotado}>
              {unidades > 0 ? `${unidades} disponibles` : 'Agotado'}
            </strong>
          </li>
        ))}
      </ul>
      <p className={estilos.nota}>Existencias de ejemplo; no hay inventario real.</p>
    </Panel>
  );
}
