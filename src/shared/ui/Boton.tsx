import type { ButtonHTMLAttributes } from 'react';
import estilos from './Boton.module.css';

export type VarianteBoton = 'primario' | 'secundario' | 'exito' | 'fantasma';

/** Clases de un botón; sirve también para `<Link>` con aspecto de botón. */
export function claseBoton(variante: VarianteBoton = 'primario', bloque = false): string {
  return [estilos.boton, estilos[variante], bloque ? estilos.bloque : ''].filter(Boolean).join(' ');
}

interface BotonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: VarianteBoton;
  bloque?: boolean;
}

export function Boton({
  variante = 'primario',
  bloque = false,
  type = 'button',
  className,
  ...resto
}: BotonProps) {
  const clases = [claseBoton(variante, bloque), className].filter(Boolean).join(' ');
  return <button type={type} className={clases} {...resto} />;
}
