import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import type { Manga } from '@entities/manga';
import { useCarrito } from '@features/carrito';
import { useDeseos } from '@features/lista-deseos';
import { TarjetaManga } from './TarjetaManga';

const manga: Manga = {
  id: 'hoshi-1',
  slug: 'hoshi-1',
  titulo: 'Hoshi 1',
  serie: 'Hoshi',
  serieSlug: 'hoshi',
  volumen: 1,
  autor: 'Autora',
  dibujante: 'Autora',
  traductor: 'Traductor',
  sinopsis: 'Sinopsis',
  categorias: ['shonen'],
  formato: 'tankobon',
  presentacion: 'pasta-blanda',
  estadoSerie: 'en-proceso',
  precioLista: 100,
  descuento: 25,
  isbn: '9780000000001',
  paginas: 192,
  edadRecomendada: 13,
  tamano: '11 × 17 cm',
  separador: false,
  postal: false,
  hojaColor: false,
  sobrecubierta: false,
  matiz: 20,
};

function pintar() {
  render(
    <MemoryRouter>
      <TarjetaManga manga={manga} />
    </MemoryRouter>,
  );
}

beforeEach(() => {
  useCarrito.setState({ items: [], abierto: false });
  useDeseos.setState({ ids: [] });
});

describe('TarjetaManga', () => {
  it('muestra título, autor, precio con descuento y el precio anterior', () => {
    pintar();
    expect(screen.getByRole('link', { name: 'Hoshi 1' })).toHaveAttribute('href', '/manga/hoshi-1');
    expect(screen.getByText('Autora')).toBeInTheDocument();
    expect(screen.getByText(/^\$\s?75$/)).toBeInTheDocument();
    expect(screen.getByText(/\$\s?100/)).toBeInTheDocument();
    expect(screen.getByText(/de descuento/)).toBeInTheDocument();
  });

  it('añade al carrito y confirma con un mensaje', async () => {
    pintar();
    await userEvent.click(screen.getByRole('button', { name: 'Añadir al carro' }));

    expect(useCarrito.getState().items).toEqual([
      expect.objectContaining({ id: 'hoshi-1', cantidad: 1, precio: 75 }),
    ]);
    expect(screen.getByRole('button', { name: 'Añadido' })).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Hoshi 1 añadido al carrito');
  });

  it('alterna la lista de deseos', async () => {
    pintar();
    const corazon = screen.getByRole('button', { name: 'Lista de deseos: Hoshi 1' });
    expect(corazon).toHaveAttribute('aria-pressed', 'false');

    await userEvent.click(corazon);
    expect(corazon).toHaveAttribute('aria-pressed', 'true');
    expect(useDeseos.getState().ids).toEqual(['hoshi-1']);

    await userEvent.click(corazon);
    expect(corazon).toHaveAttribute('aria-pressed', 'false');
  });
});
