import { describe, expect, it } from 'vitest';
import { SUCURSALES, existenciasPorSucursal, hayExistencias } from './existencias';

describe('existenciasPorSucursal', () => {
  it('es determinista y cubre todas las sucursales', () => {
    const a = existenciasPorSucursal('hoshi-no-tsurugi-3');
    expect(a).toEqual(existenciasPorSucursal('hoshi-no-tsurugi-3'));
    expect(a.map((e) => e.sucursal)).toEqual([...SUCURSALES]);
  });

  it('las unidades están entre 0 y 8', () => {
    for (const id of ['a', 'b', 'c', 'kuroi-tsuki-2']) {
      for (const { unidades } of existenciasPorSucursal(id)) {
        expect(unidades).toBeGreaterThanOrEqual(0);
        expect(unidades).toBeLessThanOrEqual(8);
      }
    }
  });
});

describe('hayExistencias', () => {
  it('detecta si alguna sucursal tiene unidades', () => {
    expect(hayExistencias([{ sucursal: 'A', unidades: 0 }])).toBe(false);
    expect(
      hayExistencias([
        { sucursal: 'A', unidades: 0 },
        { sucursal: 'B', unidades: 2 },
      ]),
    ).toBe(true);
  });
});
