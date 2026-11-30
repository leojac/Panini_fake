import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { alternarId } from '../lib/ids';

interface EstadoDeseos {
  ids: string[];
  alternar: (id: string) => void;
  vaciar: () => void;
}

export const useDeseos = create<EstadoDeseos>()(
  persist(
    (set) => ({
      ids: [],
      alternar: (id) => set((estado) => ({ ids: alternarId(estado.ids, id) })),
      vaciar: () => set({ ids: [] }),
    }),
    { name: 'tanko-deseos', version: 1 },
  ),
);
