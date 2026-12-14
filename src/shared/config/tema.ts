export type PreferenciaTema = 'sistema' | 'claro' | 'oscuro';

const CLAVE_TEMA = 'panini-tema';
const CONSULTA_TEMA_OSCURO = '(prefers-color-scheme: dark)';

function esPreferenciaTema(valor: string | null): valor is PreferenciaTema {
  return valor === 'sistema' || valor === 'claro' || valor === 'oscuro';
}

export function leerPreferenciaTema(): PreferenciaTema {
  try {
    const guardado = window.localStorage.getItem(CLAVE_TEMA);
    return esPreferenciaTema(guardado) ? guardado : 'sistema';
  } catch {
    return 'sistema';
  }
}

export function aplicarPreferenciaTema(preferencia: PreferenciaTema): void {
  const oscuro =
    preferencia === 'oscuro' ||
    (preferencia === 'sistema' && window.matchMedia?.(CONSULTA_TEMA_OSCURO).matches === true);
  document.documentElement.dataset.tema = oscuro ? 'oscuro' : 'claro';
}

export function guardarPreferenciaTema(preferencia: PreferenciaTema): void {
  try {
    window.localStorage.setItem(CLAVE_TEMA, preferencia);
  } catch {
    // El tema seguirá aplicado durante esta visita aunque el almacenamiento esté bloqueado.
  }
  aplicarPreferenciaTema(preferencia);
}

export function inicializarTema(): void {
  aplicarPreferenciaTema(leerPreferenciaTema());

  const consulta = window.matchMedia?.(CONSULTA_TEMA_OSCURO);
  consulta?.addEventListener('change', () => {
    if (leerPreferenciaTema() === 'sistema') aplicarPreferenciaTema('sistema');
  });
}
