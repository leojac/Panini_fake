import { type FormEvent, useId, useState } from 'react';
import { Boton } from '@shared/ui';
import type { Facetas } from '../lib/facetas';
import { contarFiltrosActivos, type ParametrosCatalogo } from '../lib/parametros';
import { leerPrecio } from '../lib/seleccion';
import { FiltroMultiple } from './FiltroMultiple';
import { GrupoFiltro } from './GrupoFiltro';
import estilos from './PanelFiltros.module.css';

interface PanelFiltrosProps {
  facetas: Facetas | undefined;
  parametros: ParametrosCatalogo;
  onCambiar: (cambios: Partial<ParametrosCatalogo>) => void;
  onLimpiar: () => void;
}

export function PanelFiltros({ facetas, parametros, onCambiar, onLimpiar }: PanelFiltrosProps) {
  const prefijo = useId();
  const [minimo, setMinimo] = useState(parametros.precioMin?.toString() ?? '');
  const [maximo, setMaximo] = useState(parametros.precioMax?.toString() ?? '');
  const activos = contarFiltrosActivos(parametros);

  if (!facetas) return null;

  const aplicarPrecio = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();
    onCambiar({ precioMin: leerPrecio(minimo), precioMax: leerPrecio(maximo) });
  };

  return (
    <div className={estilos.panel}>
      <div className={estilos.cabecera}>
        <h2 className={estilos.titulo}>Filtros</h2>
        <Boton variante="fantasma" onClick={onLimpiar} disabled={activos === 0}>
          Limpiar
        </Boton>
      </div>

      <div className={estilos.filtros}>
        <FiltroMultiple
          id={`${prefijo}-categorias`}
          titulo="Categorías"
          opciones={facetas.categorias}
          seleccionados={parametros.categorias}
          onCambiar={(categorias) => onCambiar({ categorias })}
        />
        <FiltroMultiple
          id={`${prefijo}-estados`}
          titulo="Estado de la serie"
          opciones={facetas.estados}
          seleccionados={parametros.estados}
          onCambiar={(estados) => onCambiar({ estados })}
        />
        <FiltroMultiple
          id={`${prefijo}-formatos`}
          titulo="Formato"
          opciones={facetas.formatos}
          seleccionados={parametros.formatos}
          onCambiar={(formatos) => onCambiar({ formatos })}
        />
        <FiltroMultiple
          id={`${prefijo}-presentaciones`}
          titulo="Presentación"
          opciones={facetas.presentaciones}
          seleccionados={parametros.presentaciones}
          onCambiar={(presentaciones) => onCambiar({ presentaciones })}
        />
        <FiltroMultiple
          id={`${prefijo}-series`}
          titulo="Series"
          opciones={facetas.series}
          seleccionados={parametros.series}
          onCambiar={(series) => onCambiar({ series })}
        />
        <FiltroMultiple
          id={`${prefijo}-autores`}
          titulo="Autores"
          opciones={facetas.autores}
          seleccionados={parametros.autores}
          onCambiar={(autores) => onCambiar({ autores })}
        />
      </div>
      <GrupoFiltro titulo="Precio" abierto>
        <form className={estilos.precio} onSubmit={aplicarPrecio}>
          <div className={estilos.campos}>
            <label htmlFor={`${prefijo}-min`} className="visuallyHidden">
              Precio mínimo
            </label>
            <input
              id={`${prefijo}-min`}
              type="number"
              inputMode="numeric"
              min={0}
              placeholder={`$${facetas.precio.min}`}
              value={minimo}
              onChange={(evento) => setMinimo(evento.target.value)}
            />
            <span aria-hidden="true">–</span>
            <label htmlFor={`${prefijo}-max`} className="visuallyHidden">
              Precio máximo
            </label>
            <input
              id={`${prefijo}-max`}
              type="number"
              inputMode="numeric"
              min={0}
              placeholder={`$${facetas.precio.max}`}
              value={maximo}
              onChange={(evento) => setMaximo(evento.target.value)}
            />
          </div>
          <Boton type="submit" bloque>
            Aplicar
          </Boton>
        </form>
      </GrupoFiltro>
    </div>
  );
}
