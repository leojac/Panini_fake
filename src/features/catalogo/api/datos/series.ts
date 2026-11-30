import type { CategoriaManga, EstadoSerie, FormatoManga, PresentacionManga } from '@entities/manga';

export interface DefinicionSerie {
  slug: string;
  nombre: string;
  autor: string;
  dibujante: string;
  traductor: string;
  categorias: CategoriaManga[];
  estado: EstadoSerie;
  volumenes: number;
  precioBase: number;
  formato: FormatoManga;
  presentacion: PresentacionManga;
  paginas: number;
  edad: number;
  tamano: string;
  matiz: number;
  sinopsis: string;
}

/** Series inventadas para la maqueta: ninguna corresponde a una obra real. */
export const SERIES: DefinicionSerie[] = [
  {
    slug: 'hoshi-no-tsurugi',
    nombre: 'Hoshi no Tsurugi',
    autor: 'Haruto Mizuki',
    dibujante: 'Haruto Mizuki',
    traductor: 'Lucía Paredes',
    categorias: ['shonen', 'fantasia', 'aventura'],
    estado: 'en-proceso',
    volumenes: 8,
    precioBase: 129,
    formato: 'tankobon',
    presentacion: 'pasta-blanda',
    paginas: 192,
    edad: 13,
    tamano: '11.5 × 17.5 cm',
    matiz: 12,
    sinopsis:
      'Una aprendiz de herrera encuentra una espada forjada con luz de estrellas y debe cruzar el reino para devolverla antes del eclipse.',
  },
  {
    slug: 'kuroi-tsuki',
    nombre: 'Kuroi Tsuki',
    autor: 'Rin Kuroda',
    dibujante: 'Rin Kuroda',
    traductor: 'Mateo Ibarra',
    categorias: ['seinen', 'ciencia-ficcion'],
    estado: 'terminada',
    volumenes: 6,
    precioBase: 159,
    formato: 'kanzenban',
    presentacion: 'pasta-dura',
    paginas: 288,
    edad: 16,
    tamano: '14.8 × 21 cm',
    matiz: 262,
    sinopsis:
      'En una colonia lunar sin noche, un investigador descubre que los registros de la ciudad fueron reescritos hace décadas.',
  },
  {
    slug: 'ronin-nocturno',
    nombre: 'Ronin Nocturno',
    autor: 'Daichi Nomura',
    dibujante: 'Kenji Arai',
    traductor: 'Lucía Paredes',
    categorias: ['seinen', 'aventura'],
    estado: 'en-proceso',
    volumenes: 7,
    precioBase: 139,
    formato: 'tankobon',
    presentacion: 'pasta-blanda',
    paginas: 208,
    edad: 16,
    tamano: '11.5 × 17.5 cm',
    matiz: 345,
    sinopsis:
      'Un espadachín sin señor recorre caminos vacíos cada noche, cazando a quienes se esconden detrás de un nombre prestado.',
  },
  {
    slug: 'academia-kitsune',
    nombre: 'Academia Kitsune',
    autor: 'Sakura Aoyama',
    dibujante: 'Sakura Aoyama',
    traductor: 'Mateo Ibarra',
    categorias: ['shonen', 'comedia'],
    estado: 'en-proceso',
    volumenes: 5,
    precioBase: 119,
    formato: 'tankobon',
    presentacion: 'pasta-blanda',
    paginas: 176,
    edad: 12,
    tamano: '11.5 × 17.5 cm',
    matiz: 28,
    sinopsis:
      'Una escuela donde cada alumno oculta una cola de zorro y todos fingen no notar la de los demás.',
  },
  {
    slug: 'neon-sakura',
    nombre: 'Neón Sakura',
    autor: 'Mei Tachibana',
    dibujante: 'Mei Tachibana',
    traductor: 'Lucía Paredes',
    categorias: ['shojo', 'ciencia-ficcion'],
    estado: 'hiatus',
    volumenes: 6,
    precioBase: 125,
    formato: 'tankobon',
    presentacion: 'pasta-blanda',
    paginas: 184,
    edad: 13,
    tamano: '11.5 × 17.5 cm',
    matiz: 318,
    sinopsis:
      'Dos amigas de infancia reaparecen en una ciudad de hologramas, y solo una recuerda el verano que compartieron.',
  },
  {
    slug: 'cielo-de-papel',
    nombre: 'Cielo de Papel',
    autor: 'Yui Hoshino',
    dibujante: 'Yui Hoshino',
    traductor: 'Mateo Ibarra',
    categorias: ['shojo', 'fantasia'],
    estado: 'terminada',
    volumenes: 5,
    precioBase: 135,
    formato: 'kanzenban',
    presentacion: 'pasta-dura',
    paginas: 240,
    edad: 12,
    tamano: '14.8 × 21 cm',
    matiz: 196,
    sinopsis:
      'Una papelera de pueblo descubre que las cartas que dobla en forma de ave vuelan hasta quien las necesita.',
  },
  {
    slug: 'ciudad-mecanica',
    nombre: 'Ciudad Mecánica',
    autor: 'Takumi Sato',
    dibujante: 'Takumi Sato',
    traductor: 'Lucía Paredes',
    categorias: ['shonen', 'ciencia-ficcion', 'aventura'],
    estado: 'en-proceso',
    volumenes: 6,
    precioBase: 149,
    formato: 'tankobon',
    presentacion: 'pasta-blanda',
    paginas: 200,
    edad: 14,
    tamano: '11.5 × 17.5 cm',
    matiz: 168,
    sinopsis:
      'Un reparador de engranajes hereda la llave del reloj que mantiene en marcha a toda una ciudad flotante.',
  },
  {
    slug: 'el-ultimo-onsen',
    nombre: 'El Último Onsen',
    autor: 'Kenji Arai',
    dibujante: 'Kenji Arai',
    traductor: 'Mateo Ibarra',
    categorias: ['comedia'],
    estado: 'terminada',
    volumenes: 4,
    precioBase: 115,
    formato: 'box-set',
    presentacion: 'pasta-dura',
    paginas: 160,
    edad: 10,
    tamano: '13 × 18 cm',
    matiz: 52,
    sinopsis:
      'Una posada de aguas termales al borde de la quiebra recibe, uno por uno, a los huéspedes más peculiares del país.',
  },
];

export const GANCHOS_DE_VOLUMEN = [
  'comienza una travesía que cambia todo.',
  'aparece un rival con un secreto inesperado.',
  'se revela el origen de un viejo conflicto.',
  'el grupo debe separarse para sobrevivir.',
  'llega el giro que nadie vio venir.',
  'una alianza improbable cambia el rumbo.',
  'la verdad sale a la luz y exige una decisión.',
  'todo converge en un enfrentamiento decisivo.',
];
