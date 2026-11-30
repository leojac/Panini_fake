import { useState } from 'react';
import type { ImagenesManga } from '@entities/manga';
import { Portada, type VariantePortada } from '@shared/ui';
import estilos from './Galeria.module.css';

interface GaleriaProps {
  titulo: string;
  etiqueta: string;
  matiz: number;
  imagenes?: ImagenesManga;
}

const VISTAS: { id: VariantePortada; nombre: string }[] = [
  { id: 'frente', nombre: 'Portada' },
  { id: 'reverso', nombre: 'Contraportada' },
  { id: 'interior', nombre: 'Páginas interiores' },
];

export function Galeria({ titulo, etiqueta, matiz, imagenes }: GaleriaProps) {
  const [vista, setVista] = useState<VariantePortada>('frente');
  const imagenPorVista: Record<VariantePortada, string | undefined> = {
    frente: imagenes?.portada,
    reverso: imagenes?.contraportada,
    interior: imagenes?.interior,
  };

  return (
    <div className={estilos.galeria}>
      <div className={estilos.principal}>
        <Portada
          titulo={titulo}
          etiqueta={etiqueta}
          matiz={matiz}
          variante={vista}
          imagen={imagenPorVista[vista]}
        />
      </div>
      <ul className={estilos.miniaturas} aria-label="Vistas del producto">
        {VISTAS.map((opcion) => (
          <li key={opcion.id}>
            <button
              type="button"
              className={estilos.miniatura}
              aria-pressed={vista === opcion.id}
              aria-label={`Ver ${opcion.nombre.toLowerCase()}`}
              onClick={() => setVista(opcion.id)}
            >
              <Portada
                titulo={titulo}
                etiqueta={etiqueta}
                matiz={matiz}
                variante={opcion.id}
                imagen={imagenPorVista[opcion.id]}
              />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
