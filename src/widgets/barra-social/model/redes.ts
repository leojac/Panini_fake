export interface Red {
  id: 'x' | 'facebook' | 'whatsapp' | 'instagram';
  etiqueta: string;
  url: string;
}

/** Cambia estas URL por los perfiles reales de la tienda. */
export const REDES: readonly Red[] = [
  { id: 'x', etiqueta: 'X', url: 'https://x.com' },
  { id: 'facebook', etiqueta: 'Facebook', url: 'https://www.facebook.com' },
  { id: 'whatsapp', etiqueta: 'WhatsApp', url: 'https://wa.me' },
  { id: 'instagram', etiqueta: 'Instagram', url: 'https://www.instagram.com' },
];
