import { type FormEvent, useId, useState } from 'react';
import { Boton } from '@shared/ui';
import { validarSuscripcion, type ErroresSuscripcion } from '../lib/validar';
import estilos from './FormularioSuscripcion.module.css';

type EstadoEnvio = 'inactivo' | 'enviando' | 'enviado';

export function FormularioSuscripcion() {
  const prefijo = useId();
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [acepta, setAcepta] = useState(false);
  const [errores, setErrores] = useState<ErroresSuscripcion>({});
  const [estado, setEstado] = useState<EstadoEnvio>('inactivo');

  const enviar = async (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();
    const encontrados = validarSuscripcion({ nombre, correo, acepta });
    setErrores(encontrados);
    if (Object.keys(encontrados).length > 0) return;

    setEstado('enviando');
    // Maqueta: aquí iría la llamada al servicio de newsletter.
    await new Promise((resolver) => setTimeout(resolver, 500));
    setEstado('enviado');
  };

  if (estado === 'enviado') {
    return (
      <p className={estilos.exito} role="status">
        ¡Gracias, {nombre.trim()}! Te escribiremos a {correo.trim()} con novedades y lanzamientos.
      </p>
    );
  }

  return (
    <form className={estilos.formulario} onSubmit={enviar} noValidate>
      <div className={estilos.campo}>
        <label htmlFor={`${prefijo}-nombre`}>Nombre</label>
        <input
          id={`${prefijo}-nombre`}
          autoComplete="given-name"
          value={nombre}
          aria-invalid={errores.nombre ? true : undefined}
          aria-describedby={errores.nombre ? `${prefijo}-nombre-error` : undefined}
          onChange={(evento) => setNombre(evento.target.value)}
        />
        {errores.nombre && (
          <p id={`${prefijo}-nombre-error`} className={estilos.error} role="alert">
            {errores.nombre}
          </p>
        )}
      </div>

      <div className={estilos.campo}>
        <label htmlFor={`${prefijo}-correo`}>Correo electrónico</label>
        <input
          id={`${prefijo}-correo`}
          type="email"
          autoComplete="email"
          value={correo}
          aria-invalid={errores.correo ? true : undefined}
          aria-describedby={errores.correo ? `${prefijo}-correo-error` : undefined}
          onChange={(evento) => setCorreo(evento.target.value)}
        />
        {errores.correo && (
          <p id={`${prefijo}-correo-error`} className={estilos.error} role="alert">
            {errores.correo}
          </p>
        )}
      </div>

      <div className={estilos.terminos}>
        <label htmlFor={`${prefijo}-acepta`}>
          <input
            id={`${prefijo}-acepta`}
            type="checkbox"
            checked={acepta}
            aria-invalid={errores.acepta ? true : undefined}
            aria-describedby={errores.acepta ? `${prefijo}-acepta-error` : undefined}
            onChange={(evento) => setAcepta(evento.target.checked)}
          />
          Acepto los términos y condiciones
        </label>
        {errores.acepta && (
          <p id={`${prefijo}-acepta-error`} className={estilos.error} role="alert">
            {errores.acepta}
          </p>
        )}
      </div>

      <Boton
        className={estilos.enviar}
        type="submit"
        disabled={estado === 'enviando'}
      >
        {estado === 'enviando' ? 'Enviando…' : 'Suscribirme'}
      </Boton>
    </form>
  );
}
