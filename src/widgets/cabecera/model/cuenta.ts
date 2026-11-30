export const SECCIONES_CUENTA = [
  'gestionar',
  'direcciones',
  'pedidos',
  'credito',
  'puntos',
] as const;

export type SeccionCuenta = (typeof SECCIONES_CUENTA)[number];

export const TITULOS_CUENTA: Record<SeccionCuenta, string> = {
  gestionar: 'Gestionar mi cuenta',
  direcciones: 'Libreta de direcciones',
  pedidos: 'Mis pedidos',
  credito: 'Crédito en tienda',
  puntos: 'Puntos de recompensa',
};
