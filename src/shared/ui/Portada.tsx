import { useId, useState } from 'react';
import { partirTitulo } from '../lib/texto';
import estilos from './Portada.module.css';

export type VariantePortada = 'frente' | 'reverso' | 'interior';

interface PortadaProps {
  titulo: string;
  /** Texto de la insignia (por ejemplo "VOL. 3"). */
  etiqueta?: string;
  /** Tono base (0–360). */
  matiz: number;
  variante?: VariantePortada;
  imagen?: string;
}

/** Muestra la imagen del mock cuando existe; si falta, dibuja una portada temporal en SVG. */
export function Portada({
  titulo,
  etiqueta,
  matiz,
  variante = 'frente',
  imagen,
}: PortadaProps) {
  const id = useId();
  const [imagenFallida, setImagenFallida] = useState('');
  const rutaImagen = imagen
    ? `${import.meta.env.BASE_URL}img/${imagen.replace(/^\/+/, '')}`
    : '';
  const imagenDisponible = rutaImagen !== '' && rutaImagen !== imagenFallida;
  const arriba = `hsl(${matiz} 72% 46%)`;
  const abajo = `hsl(${(matiz + 45) % 360} 65% 20%)`;
  const acento = `hsl(${(matiz + 160) % 360} 90% 66%)`;
  const lineas = partirTitulo(titulo.toUpperCase(), 11, 3);
  const descripcion =
    variante === 'frente' ? `Portada de ${titulo}` : `Vista ${variante} de ${titulo}`;

  return (
    <div className={estilos.marco}>
      {imagenDisponible ? (
        <img
          className={estilos.imagen}
          src={rutaImagen}
          alt={descripcion}
          onError={() => setImagenFallida(rutaImagen)}
        />
      ) : (
        <svg
          className={estilos.portada}
          viewBox="0 0 200 300"
          role="img"
          aria-label={descripcion}
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id={`${id}-fondo`} x1="0" y1="0" x2="0.6" y2="1">
              <stop offset="0" stopColor={arriba} />
              <stop offset="1" stopColor={abajo} />
            </linearGradient>
          </defs>

          {variante === 'interior' ? (
            <>
              <rect width="200" height="300" fill="#f7f4ec" />
              <rect
                x="14"
                y="16"
                width="172"
                height="86"
                fill="none"
                stroke="#222"
                strokeWidth="2"
              />
              <rect
                x="14"
                y="110"
                width="82"
                height="86"
                fill="none"
                stroke="#222"
                strokeWidth="2"
              />
              <rect
                x="104"
                y="110"
                width="82"
                height="86"
                fill="none"
                stroke="#222"
                strokeWidth="2"
              />
              <rect
                x="14"
                y="204"
                width="172"
                height="80"
                fill="none"
                stroke="#222"
                strokeWidth="2"
              />
              <circle cx="60" cy="58" r="26" fill={arriba} opacity="0.85" />
              <path d="M120 100 L150 24 L176 100 Z" fill="#222" opacity="0.8" />
              <circle cx="55" cy="153" r="20" fill={acento} />
              <path d="M110 190 L180 116" stroke="#222" strokeWidth="3" />
              <path d="M20 270 Q100 210 180 270" fill="none" stroke="#222" strokeWidth="3" />
            </>
          ) : (
            <>
              <rect width="200" height="300" fill={`url(#${id}-fondo)`} />
              <circle
                cx="140"
                cy="86"
                r={variante === 'frente' ? 54 : 30}
                fill={acento}
                opacity="0.9"
              />
              <path d="M0 210 L200 150 L200 300 L0 300 Z" fill="#000" opacity="0.28" />
              <path d="M0 240 L200 190" stroke="#fff" strokeWidth="2" opacity="0.5" />
            </>
          )}

          {variante === 'frente' &&
            lineas.map((linea, indice) => (
              <text
                key={linea}
                x="100"
                y={206 + indice * 26}
                textAnchor="middle"
                className={estilos.titulo}
              >
                {linea}
              </text>
            ))}

          {variante === 'reverso' &&
            [0, 1, 2, 3, 4].map((n) => (
              <rect
                key={n}
                x="24"
                y={150 + n * 22}
                width={150 - (n % 3) * 26}
                height="8"
                rx="4"
                fill="#fff"
                opacity="0.55"
              />
            ))}

          {etiqueta && variante === 'frente' && (
            <g>
              <rect x="132" y="12" width="56" height="22" rx="11" fill="#ffd93b" />
              <text x="160" y="27.5" textAnchor="middle" className={estilos.insignia}>
                {etiqueta}
              </text>
            </g>
          )}
        </svg>
      )}
      {rutaImagen && !imagenDisponible && (
        <span className={estilos.proximamente}>Imagen próximamente</span>
      )}
    </div>
  );
}
