import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Paginacion } from './Paginacion';

describe('Paginacion', () => {
  it('no se muestra con una sola página', () => {
    const { container } = render(<Paginacion pagina={1} totalPaginas={1} onCambiar={vi.fn()} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('marca la página actual y navega al elegir otra', async () => {
    const onCambiar = vi.fn();
    render(<Paginacion pagina={2} totalPaginas={5} onCambiar={onCambiar} />);

    expect(screen.getByRole('button', { name: 'Página 2' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    await userEvent.click(screen.getByRole('button', { name: 'Página 4' }));
    expect(onCambiar).toHaveBeenLastCalledWith(4);
    await userEvent.click(screen.getByRole('button', { name: 'Página siguiente' }));
    expect(onCambiar).toHaveBeenLastCalledWith(3);
    await userEvent.click(screen.getByRole('button', { name: 'Página anterior' }));
    expect(onCambiar).toHaveBeenLastCalledWith(1);
  });

  it('desactiva anterior en la primera página y siguiente en la última', () => {
    const { rerender } = render(<Paginacion pagina={1} totalPaginas={3} onCambiar={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Página anterior' })).toBeDisabled();
    rerender(<Paginacion pagina={3} totalPaginas={3} onCambiar={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Página siguiente' })).toBeDisabled();
  });
});
