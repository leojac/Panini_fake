import { useMemo } from 'react';
import { MultiSelect, type SelectOption } from '@shared/ui';
import type { OpcionFiltro } from '../lib/facetas';

interface FiltroMultipleProps<T extends string> {
  id: string;
  titulo: string;
  opciones: readonly OpcionFiltro<T>[];
  seleccionados: readonly T[];
  onCambiar: (valores: T[]) => void;
}

/** Faceta del catálogo con el MultiSelect del estándar: buscador, «Seleccionar todo» y conteo. */
export function FiltroMultiple<T extends string>({
  id,
  titulo,
  opciones,
  seleccionados,
  onCambiar,
}: FiltroMultipleProps<T>) {
  const opcionesSelect = useMemo<SelectOption[]>(
    () =>
      opciones.map((opcion) => ({
        value: opcion.valor,
        label: `${opcion.etiqueta} (${opcion.total})`,
      })),
    [opciones],
  );

  return (
    <MultiSelect
      id={id}
      label={titulo}
      values={seleccionados}
      options={opcionesSelect}
      searchPlaceholder={`Buscar ${titulo.toLowerCase()}…`}
      // MultiSelect entrega textos; se regresan con su tipo a partir de las opciones conocidas.
      onChange={(valores) =>
        onCambiar(
          opciones.filter((opcion) => valores.includes(opcion.valor)).map((opcion) => opcion.valor),
        )
      }
    />
  );
}
