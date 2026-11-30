import { type FormEvent, useId, useState } from 'react';
import { Boton } from '@shared/ui';
import type { Facetas } from '../lib/facetas';
import { contarFiltrosActivos, type ParametrosCatalogo } from '../lib/parametros';
import { alternarValor, leerPrecio } from '../lib/seleccion';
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

      <GrupoFiltro
        titulo="Categorías"
        abierto
        opciones={facetas.categorias}
        seleccionados={parametros.categorias}
        onAlternar={(valor) =>
          onCambiar({ categorias: alternarValor(parametros.categorias, valor) })
        }
      />
      <GrupoFiltro
        titulo="Estado de la serie"
        abierto
        opciones={facetas.estados}
        seleccionados={parametros.estados}
        onAlternar={(valor) => onCambiar({ estados: alternarValor(parametros.estados, valor) })}
      />
      <GrupoFiltro titulo="Precio" abierto>
        <form className={estilos.precio} onSubmit={aplicarPrecio}>
          <div className={estilos.campos}>
            <label htmlFor={`${prefijo}-min`} className="visually-hidden">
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
            <label htmlFor={`${prefijo}-max`} className="visually-hidden">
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
      <GrupoFiltro
        titulo="Formato"
        opciones={facetas.formatos}
        seleccionados={parametros.formatos}
        onAlternar={(valor) => onCambiar({ formatos: alternarValor(parametros.formatos, valor) })}
      />
      <GrupoFiltro
        titulo="Presentación"
        opciones={facetas.presentaciones}
        seleccionados={parametros.presentaciones}
        onAlternar={(valor) =>
          onCambiar({ presentaciones: alternarValor(parametros.presentaciones, valor) })
        }
      />
      <GrupoFiltro
        titulo="Series"
        opciones={facetas.series}
        seleccionados={parametros.series}
        onAlternar={(valor) => onCambiar({ series: alternarValor(parametros.series, valor) })}
      />
      <GrupoFiltro
        titulo="Autores"
        opciones={facetas.autores}
        seleccionados={parametros.autores}
        onAlternar={(valor) => onCambiar({ autores: alternarValor(parametros.autores, valor) })}
      />
    </div>
  );
}
