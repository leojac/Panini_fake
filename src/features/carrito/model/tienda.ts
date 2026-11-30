import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { agregarItem, cambiarCantidad, quitarItem, type ItemCarrito } from '../lib/operaciones';

interface EstadoCarrito {
  items: ItemCarrito[];
  /** Estado de la interfaz: si el panel del carrito está abierto. No se guarda. */
  abierto: boolean;
  agregar: (item: ItemCarrito) => void;
  cambiarCantidad: (id: string, cantidad: number) => void;
  quitar: (id: string) => void;
  vaciar: () => void;
  abrir: () => void;
  cerrar: () => void;
}

export const useCarrito = create<EstadoCarrito>()(
  persist(
    (set) => ({
      items: [],
      abierto: false,
      agregar: (item) => set((estado) => ({ items: agregarItem(estado.items, item) })),
      cambiarCantidad: (id, cantidad) =>
        set((estado) => ({ items: cambiarCantidad(estado.items, id, cantidad) })),
      quitar: (id) => set((estado) => ({ items: quitarItem(estado.items, id) })),
      vaciar: () => set({ items: [] }),
      abrir: () => set({ abierto: true }),
      cerrar: () => set({ abierto: false }),
    }),
    {
      name: 'tanko-carrito',
      version: 1,
      partialize: (estado) => ({ items: estado.items }),
    },
  ),
);
