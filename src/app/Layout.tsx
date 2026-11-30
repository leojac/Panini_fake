import { Suspense } from 'react';
import { Outlet, ScrollRestoration } from 'react-router-dom';
import { Estado } from '@shared/ui';
import { BarraSocial } from '@widgets/barra-social';
import { Cabecera } from '@widgets/cabecera';
import { Pie } from '@widgets/pie';
import estilos from './Layout.module.css';

export function Layout() {
  return (
    <div className={estilos.layout}>
      <a className="saltar" href="#contenido">
        Saltar al contenido
      </a>
      <Cabecera />
      <main id="contenido" className={estilos.principal}>
        <Suspense fallback={<Estado tipo="cargando" titulo="Cargando…" />}>
          <Outlet />
        </Suspense>
      </main>
      <Pie />
      <BarraSocial />
      {/* La clave es solo la ruta: cambiar un filtro no devuelve el scroll arriba. */}
      <ScrollRestoration getKey={(location) => location.pathname} />
    </div>
  );
}
