import { lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { Layout } from './Layout';
import { PaginaError } from './PaginaError';

// Cada pantalla se descarga solo cuando se visita.
const CatalogoPage = lazy(() =>
  import('@pages/catalogo').then((modulo) => ({ default: modulo.CatalogoPage })),
);
const DetallePage = lazy(() =>
  import('@pages/detalle').then((modulo) => ({ default: modulo.DetallePage })),
);
const DeseosPage = lazy(() =>
  import('@pages/deseos').then((modulo) => ({ default: modulo.DeseosPage })),
);
const NoEncontradaPage = lazy(() =>
  import('@pages/no-encontrada').then((modulo) => ({ default: modulo.NoEncontradaPage })),
);
const InicioPage = lazy(() =>
  import('@pages/inicio').then((modulo) => ({ default: modulo.InicioPage })),
);
const SeccionTiendaPage = lazy(() =>
  import('@pages/seccion-tienda').then((modulo) => ({ default: modulo.SeccionTiendaPage })),
);

// Con base "/" el basename queda vacío; con "/tienda/" queda "/tienda".
const basename = import.meta.env.BASE_URL.replace(/\/$/, '');

export const router = createBrowserRouter(
  [
    // Healthcheck: sin layout, sin datos y sin llamadas externas.
    { path: '/health', element: <div>OK</div> },
    {
      path: '/',
      element: <Layout />,
      errorElement: <PaginaError />,
      children: [
        { index: true, element: <InicioPage /> },
        { path: 'mangas', element: <CatalogoPage /> },
        { path: 'albums', element: <SeccionTiendaPage /> },
        { path: 'comics', element: <SeccionTiendaPage /> },
        { path: 'books', element: <SeccionTiendaPage /> },
        { path: 'mercancia', element: <SeccionTiendaPage /> },
        { path: 'nosotros', element: <SeccionTiendaPage /> },
        { path: 'manga/:slug', element: <DetallePage /> },
        { path: 'deseos', element: <DeseosPage /> },
        { path: '*', element: <NoEncontradaPage /> },
      ],
    },
  ],
  { basename },
);
