import { describe, expect, it } from 'vitest';
import type { Manga } from '@entities/manga';
import { especificaciones } from './especificaciones';

const manga: Manga = {
  id: 'x-1',
  slug: 'x-1',
  titulo: 'X 1',
  serie: 'X',
  serieSlug: 'x',
  volumen: 1,
  autor: 'Autora',
  dibujante: 'Dibujante',
  traductor: 'Traductor',
  sinopsis: 'Sinopsis',
  categorias: ['shonen', 'ciencia-ficcion'],
  formato: 'kanzenban',
  presentacion: 'pasta-dura',
  estadoSerie: 'terminada',
  precioLista: 100,
  descuento: 0,
  isbn: '9780000000001',
  paginas: 200,
  edadRecomendada: 13,
  tamano: '11 × 17 cm',
  separador: true,
  postal: false,
  hojaColor: false,
  sobrecubierta: true,
  matiz: 10,
};

describe('especificaciones', () => {
  const filas = new Map(especificaciones(manga).map((fila) => [fila.etiqueta, fila.valor]));

  it('traduce los códigos del dominio a etiquetas legibles', () => {
    expect(filas.get('Categorías')).toBe('Shonen, Ciencia ficción');
    expect(filas.get('Formato')).toBe('Kanzenban');
    expect(filas.get('Presentación')).toBe('Pasta dura');
    expect(filas.get('Estado de la serie')).toBe('Terminada');
  });

  it('formatea edad y valores booleanos', () => {
    expect(filas.get('Edad recomendada')).toBe('+13');
    expect(filas.get('Separador')).toBe('Sí');
    expect(filas.get('Postal')).toBe('No');
  });

  it('no deja valores vacíos', () => {
    for (const { valor } of especificaciones(manga)) expect(valor).not.toBe('');
  });
});
