import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { MAX_POR_ITEM } from '../lib/operaciones';
import { SelectorCantidad } from './SelectorCantidad';

describe('SelectorCantidad', () => {
  it('aumenta y disminuye', async () => {
    const onCambiar = vi.fn();
    render(<SelectorCantidad producto="Hoshi 1" valor={2} onCambiar={onCambiar} />);

    await userEvent.click(screen.getByRole('button', { name: 'Aumentar cantidad de Hoshi 1' }));
    expect(onCambiar).toHaveBeenLastCalledWith(3);
    await userEvent.click(screen.getByRole('button', { name: 'Disminuir cantidad de Hoshi 1' }));
    expect(onCambiar).toHaveBeenLastCalledWith(1);
  });

  it('respeta el mínimo y el máximo', () => {
    const { rerender } = render(<SelectorCantidad producto="X" valor={1} onCambiar={vi.fn()} />);
    expect(screen.getByRole('button', { name: /Disminuir/ })).toBeDisabled();

    rerender(<SelectorCantidad producto="X" valor={MAX_POR_ITEM} onCambiar={vi.fn()} />);
    expect(screen.getByRole('button', { name: /Aumentar/ })).toBeDisabled();

    rerender(<SelectorCantidad producto="X" valor={1} minimo={0} onCambiar={vi.fn()} />);
    expect(screen.getByRole('button', { name: /Disminuir/ })).toBeEnabled();
  });
});
