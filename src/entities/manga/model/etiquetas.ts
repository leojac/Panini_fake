import type { CategoriaManga, EstadoSerie, FormatoManga, PresentacionManga } from './tipos';

export const ETIQUETA_CATEGORIA: Record<CategoriaManga, string> = {
  shonen: 'Shonen',
  seinen: 'Seinen',
  shojo: 'Shojo',
  fantasia: 'Fantasía',
  'ciencia-ficcion': 'Ciencia ficción',
  comedia: 'Comedia',
  aventura: 'Aventura',
  accion: 'Acción',
  sobrenatural: 'Sobrenatural',
  superheroes: 'Superhéroes',
  terror: 'Terror',
  historico: 'Histórico',
  'fantasia-oscura': 'Fantasía oscura',
  misterio: 'Misterio',
};

export const ETIQUETA_FORMATO: Record<FormatoManga, string> = {
  tankobon: 'Tankōbon',
  kanzenban: 'Kanzenban',
  'box-set': 'Box set',
};

export const ETIQUETA_PRESENTACION: Record<PresentacionManga, string> = {
  'pasta-blanda': 'Pasta blanda',
  'pasta-dura': 'Pasta dura',
};

export const ETIQUETA_ESTADO: Record<EstadoSerie, string> = {
  'en-proceso': 'En proceso',
  terminada: 'Terminada',
  hiatus: 'Hiatus',
};
