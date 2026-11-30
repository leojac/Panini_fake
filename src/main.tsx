import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@styles/global.css';
import { App } from '@app/App';

if (window.localStorage.getItem('panini-tema') === 'oscuro') {
  document.documentElement.dataset.tema = 'oscuro';
}

const raiz = document.getElementById('root');
if (!raiz) throw new Error('No se encontró el elemento #root en index.html.');

createRoot(raiz).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
