import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { FormularioSuscripcion } from './FormularioSuscripcion';

describe('FormularioSuscripcion', () => {
  it('muestra errores accesibles cuando faltan datos', async () => {
    render(<FormularioSuscripcion />);
    await userEvent.click(screen.getByRole('button', { name: 'Suscribirme' }));

    expect(screen.getAllByRole('alert')).toHaveLength(3);
    expect(screen.getByLabelText('Correo electrónico')).toHaveAttribute('aria-invalid', 'true');
  });

  it('confirma la suscripción con datos válidos', async () => {
    render(<FormularioSuscripcion />);
    await userEvent.type(screen.getByLabelText('Nombre'), 'Ana');
    await userEvent.type(screen.getByLabelText('Correo electrónico'), 'ana@correo.com');
    await userEvent.click(screen.getByLabelText('Acepto los términos y condiciones'));
    await userEvent.click(screen.getByRole('button', { name: 'Suscribirme' }));

    expect(await screen.findByRole('status')).toHaveTextContent('¡Gracias, Ana!');
  });
});
