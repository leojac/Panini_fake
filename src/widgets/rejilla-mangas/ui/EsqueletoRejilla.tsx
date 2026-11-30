import estilos from './EsqueletoRejilla.module.css';

/** Marcadores de posición mientras llega el catálogo: evita saltos de diseño. */
export function EsqueletoRejilla({ cantidad = 8 }: { cantidad?: number }) {
  return (
    <div role="status">
      <span className="visually-hidden">Cargando productos…</span>
      <ul className={estilos.rejilla} aria-hidden="true">
        {Array.from({ length: cantidad }, (_, indice) => (
          <li key={indice} className={estilos.tarjeta}>
            <div className={estilos.imagen} />
            <div className={estilos.linea} />
            <div className={`${estilos.linea} ${estilos.corta}`} />
          </li>
        ))}
      </ul>
    </div>
  );
}
