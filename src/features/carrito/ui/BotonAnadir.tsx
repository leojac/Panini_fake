import { Check, ShoppingCart } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Manga } from '@entities/manga';
import { Boton, type VarianteBoton } from '@shared/ui';
import { aItemCarrito } from '../lib/operaciones';
import { useCarrito } from '../model/tienda';

interface BotonAnadirProps {
  manga: Manga;
  cantidad?: number;
  variante?: VarianteBoton;
  etiqueta?: string;
  /** Si es true, abre el panel del carrito después de añadir ("Comprar ahora"). */
  abrirPanel?: boolean;
  bloque?: boolean;
}

export function BotonAnadir({
  manga,
  cantidad = 1,
  variante = 'exito',
  etiqueta = 'Añadir al carro',
  abrirPanel = false,
  bloque = true,
}: BotonAnadirProps) {
  const agregar = useCarrito((estado) => estado.agregar);
  const abrir = useCarrito((estado) => estado.abrir);
  const [anadido, setAnadido] = useState(false);

  useEffect(() => {
    if (!anadido) return;
    const temporizador = setTimeout(() => setAnadido(false), 1800);
    return () => clearTimeout(temporizador);
  }, [anadido]);

  const alHacerClic = () => {
    agregar(aItemCarrito(manga, cantidad));
    if (abrirPanel) abrir();
    setAnadido(true);
  };

  return (
    <>
      <Boton variante={variante} bloque={bloque} onClick={alHacerClic}>
        {anadido ? (
          <Check size={18} aria-hidden="true" />
        ) : (
          <ShoppingCart size={18} aria-hidden="true" />
        )}
        {anadido ? 'Añadido' : etiqueta}
      </Boton>
      <span className="visually-hidden" role="status">
        {anadido ? `${manga.titulo} añadido al carrito` : ''}
      </span>
    </>
  );
}
