import { describe, expect, it } from 'vitest';
import { validarSuscripcion } from './validar';

const valido = { nombre: 'Ana', correo: 'ana@correo.com', acepta: true };

describe('validarSuscripcion', () => {
  it('no devuelve errores con datos válidos', () => {
    expect(validarSuscripcion(valido)).toEqual({});
  });

  it('exige nombre, correo y aceptar términos', () => {
    expect(validarSuscripcion({ nombre: ' ', correo: '', acepta: false })).toEqual({
      nombre: 'Escribe tu nombre.',
      correo: 'Escribe tu correo electrónico.',
      acepta: 'Debes aceptar los términos y condiciones.',
    });
  });

  it.each(['ana', 'ana@', 'ana@correo', 'ana @correo.com', '@correo.com'])(
    'rechaza el correo inválido %j',
    (correo) => {
      expect(validarSuscripcion({ ...valido, correo }).correo).toMatch(/formato/);
    },
  );

  it('acepta espacios alrededor del correo', () => {
    expect(validarSuscripcion({ ...valido, correo: '  ana@correo.com ' })).toEqual({});
  });
});
