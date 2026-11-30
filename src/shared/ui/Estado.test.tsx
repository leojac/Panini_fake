import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Estado } from './Estado';

describe('Estado', () => {
  it('el error se anuncia como alerta y ofrece reintentar', async () => {
    const reintentar = vi.fn();
    render(
      <Estado
        tipo="error"
        titulo="Falló"
        descripcion="Inténtalo otra vez"
        accion={{ etiqueta: 'Reintentar', onClick: reintentar }}
      />,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Falló');
    await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(reintentar).toHaveBeenCalledTimes(1);
  });

  it('cargando y vacío se anuncian como estado', () => {
    const { rerender } = render(<Estado tipo="cargando" titulo="Cargando…" />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando…');
    rerender(<Estado tipo="vacio" titulo="Nada por aquí" />);
    expect(screen.getByRole('status')).toHaveTextContent('Nada por aquí');
  });
});
