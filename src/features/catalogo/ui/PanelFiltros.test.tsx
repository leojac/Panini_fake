import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { Facetas } from '../lib/facetas';
import { PARAMETROS_INICIALES } from '../lib/parametros';
import { PanelFiltros } from './PanelFiltros';

const facetas: Facetas = {
  categorias: [],
  autores: [
    { valor: 'Eiichiro Oda', etiqueta: 'Eiichiro Oda', total: 4 },
    { valor: 'Akira Toriyama', etiqueta: 'Akira Toriyama', total: 2 },
  ],
  formatos: [],
  presentaciones: [],
  estados: [
    { valor: 'en-proceso', etiqueta: 'En proceso', total: 5 },
    { valor: 'terminada', etiqueta: 'Terminada', total: 3 },
  ],
  series: [],
  precio: { min: 99, max: 499 },
};

describe('PanelFiltros', () => {
  it('cada faceta es un MultiSelect con buscador y conteo', async () => {
    const user = userEvent.setup();
    const onCambiar = vi.fn();
    render(
      <PanelFiltros
        facetas={facetas}
        parametros={PARAMETROS_INICIALES}
        onCambiar={onCambiar}
        onLimpiar={() => undefined}
      />,
    );

    const autores = screen.getByRole('combobox', { name: 'Autores' });
    expect(autores).toHaveTextContent('Todos');

    await user.click(autores);
    await user.type(screen.getByRole('searchbox', { name: 'Buscar autores' }), 'oda');
    await user.click(screen.getByRole('option', { name: 'Eiichiro Oda (4)' }));
    expect(onCambiar).toHaveBeenLastCalledWith({ autores: ['Eiichiro Oda'] });
  });

  it('marca con el tipo de la faceta (estados de serie)', async () => {
    const user = userEvent.setup();
    const onCambiar = vi.fn();
    render(
      <PanelFiltros
        facetas={facetas}
        parametros={{ ...PARAMETROS_INICIALES, estados: ['terminada'] }}
        onCambiar={onCambiar}
        onLimpiar={() => undefined}
      />,
    );

    const estados = screen.getByRole('combobox', { name: 'Estado de la serie' });
    expect(estados).toHaveTextContent('Terminada (3)');
    await user.click(estados);
    await user.click(screen.getByRole('option', { name: 'Seleccionar todo' }));
    expect(onCambiar).toHaveBeenLastCalledWith({ estados: ['en-proceso', 'terminada'] });
  });
});
