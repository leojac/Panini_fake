import { X } from 'lucide-react';
import {
  ETIQUETA_CATEGORIA,
  ETIQUETA_ESTADO,
  ETIQUETA_FORMATO,
  ETIQUETA_PRESENTACION,
} from '@entities/manga';
import type { Facetas } from '../lib/facetas';
import type { ParametrosCatalogo } from '../lib/parametros';
import estilos from './EtiquetasActivas.module.css';

interface EtiquetasActivasProps {
  parametros: ParametrosCatalogo;
  facetas: Facetas | undefined;
  onCambiar: (cambios: Partial<ParametrosCatalogo>) => void;
}

interface Etiqueta {
  clave: string;
  texto: string;
  quitar: Partial<ParametrosCatalogo>;
}

function construirEtiquetas(p: ParametrosCatalogo, facetas: Facetas | undefined): Etiqueta[] {
  const nombreDeSerie = (slug: string) =>
    facetas?.series.find((serie) => serie.valor === slug)?.etiqueta ?? slug;
  const sinValor = <T,>(lista: readonly T[], valor: T) => lista.filter((item) => item !== valor);

  const etiquetas: Etiqueta[] = [];
  if (p.q) etiquetas.push({ clave: 'q', texto: `“${p.q}”`, quitar: { q: '' } });
  if (p.precioMin !== null || p.precioMax !== null) {
    etiquetas.push({
      clave: 'precio',
      texto: `Precio: ${p.precioMin !== null ? `$${p.precioMin}` : 'cualquiera'} – ${p.precioMax !== null ? `$${p.precioMax}` : 'cualquiera'}`,
      quitar: { precioMin: null, precioMax: null },
    });
  }
  p.categorias.forEach((v) =>
    etiquetas.push({
      clave: `categoria-${v}`,
      texto: ETIQUETA_CATEGORIA[v],
      quitar: { categorias: sinValor(p.categorias, v) },
    }),
  );
  p.estados.forEach((v) =>
    etiquetas.push({
      clave: `estado-${v}`,
      texto: ETIQUETA_ESTADO[v],
      quitar: { estados: sinValor(p.estados, v) },
    }),
  );
  p.formatos.forEach((v) =>
    etiquetas.push({
      clave: `formato-${v}`,
      texto: ETIQUETA_FORMATO[v],
      quitar: { formatos: sinValor(p.formatos, v) },
    }),
  );
  p.presentaciones.forEach((v) =>
    etiquetas.push({
      clave: `presentacion-${v}`,
      texto: ETIQUETA_PRESENTACION[v],
      quitar: { presentaciones: sinValor(p.presentaciones, v) },
    }),
  );
  p.series.forEach((v) =>
    etiquetas.push({
      clave: `serie-${v}`,
      texto: nombreDeSerie(v),
      quitar: { series: sinValor(p.series, v) },
    }),
  );
  p.autores.forEach((v) =>
    etiquetas.push({ clave: `autor-${v}`, texto: v, quitar: { autores: sinValor(p.autores, v) } }),
  );
  return etiquetas;
}

/** Resumen de los filtros activos, cada uno con su botón para quitarlo. */
export function EtiquetasActivas({ parametros, facetas, onCambiar }: EtiquetasActivasProps) {
  const etiquetas = construirEtiquetas(parametros, facetas);
  if (etiquetas.length === 0) return null;

  return (
    <ul className={estilos.lista} aria-label="Filtros activos">
      {etiquetas.map((etiqueta) => (
        <li key={etiqueta.clave}>
          <button
            type="button"
            className={estilos.etiqueta}
            aria-label={`Quitar filtro ${etiqueta.texto}`}
            onClick={() => onCambiar(etiqueta.quitar)}
          >
            {etiqueta.texto}
            <X size={14} aria-hidden="true" />
          </button>
        </li>
      ))}
    </ul>
  );
}
