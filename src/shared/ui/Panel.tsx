import { X } from 'lucide-react';
import { type ReactNode, useEffect, useId, useRef } from 'react';
import estilos from './Panel.module.css';

interface PanelProps {
  abierto: boolean;
  onCerrar: () => void;
  titulo: string;
  lado?: 'izquierda' | 'derecha' | 'centro';
  children: ReactNode;
}

/** Diálogo modal nativo (`<dialog>`): foco atrapado, Escape y fondo gestionados por el navegador. */
export function Panel({ abierto, onCerrar, titulo, lado = 'derecha', children }: PanelProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const idTitulo = useId();

  useEffect(() => {
    const dialogo = ref.current;
    if (!dialogo) return;
    if (abierto && !dialogo.open && typeof dialogo.showModal === 'function') dialogo.showModal();
    if (!abierto && dialogo.open) dialogo.close();
  }, [abierto]);

  useEffect(() => {
    const dialogo = ref.current;
    if (!dialogo) return;
    const alCerrar = () => onCerrar();
    // Un clic directo sobre el <dialog> (y no sobre su contenido) es un clic en el fondo.
    const alHacerClic = (evento: MouseEvent) => {
      if (evento.target === dialogo) onCerrar();
    };
    dialogo.addEventListener('close', alCerrar);
    dialogo.addEventListener('click', alHacerClic);
    return () => {
      dialogo.removeEventListener('close', alCerrar);
      dialogo.removeEventListener('click', alHacerClic);
    };
  }, [onCerrar]);

  return (
    <dialog ref={ref} className={`${estilos.dialogo} ${estilos[lado]}`} aria-labelledby={idTitulo}>
      <div className={estilos.contenido}>
        <header className={estilos.cabecera}>
          <h2 id={idTitulo} className={estilos.titulo}>
            {titulo}
          </h2>
          <button type="button" className={estilos.cerrar} aria-label="Cerrar" onClick={onCerrar}>
            <X size={22} />
          </button>
        </header>
        <div className={estilos.cuerpo}>{abierto ? children : null}</div>
      </div>
    </dialog>
  );
}
