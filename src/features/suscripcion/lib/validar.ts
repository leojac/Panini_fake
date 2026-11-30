export interface ValoresSuscripcion {
  nombre: string;
  correo: string;
  acepta: boolean;
}

export type ErroresSuscripcion = Partial<Record<keyof ValoresSuscripcion, string>>;

const REGEX_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validarSuscripcion(valores: ValoresSuscripcion): ErroresSuscripcion {
  const errores: ErroresSuscripcion = {};
  if (valores.nombre.trim().length < 2) errores.nombre = 'Escribe tu nombre.';
  if (valores.correo.trim() === '') errores.correo = 'Escribe tu correo electrónico.';
  else if (!REGEX_CORREO.test(valores.correo.trim())) {
    errores.correo = 'Revisa tu correo: debe tener el formato nombre@dominio.com.';
  }
  if (!valores.acepta) errores.acepta = 'Debes aceptar los términos y condiciones.';
  return errores;
}
