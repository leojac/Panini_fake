import { Search } from 'lucide-react';
import { type FormEvent, useId, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { PARAMETROS_INICIALES, escribirParametros, leerParametros } from '../lib/parametros';
import estilos from './BuscadorCatalogo.module.css';

/** Buscador del encabezado: lleva al catálogo con `?q=`, reiniciando los demás filtros. */
export function BuscadorCatalogo() {
  const id = useId();
  const navegar = useNavigate();
  const [search] = useSearchParams();
  const [texto, setTexto] = useState(leerParametros(search).q);

  const buscar = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();
    const params = escribirParametros({ ...PARAMETROS_INICIALES, q: texto });
    navegar({ pathname: '/mangas', search: params.toString() });
  };

  return (
    <form className={estilos.buscador} role="search" onSubmit={buscar}>
      <label htmlFor={id} className="visually-hidden">
        Buscar manga, series o autores
      </label>
      <input
        id={id}
        type="search"
        placeholder="Buscar manga, series o autores"
        autoComplete="off"
        value={texto}
        onChange={(evento) => setTexto(evento.target.value)}
      />
      <button type="submit" aria-label="Buscar">
        <Search size={20} />
      </button>
    </form>
  );
}
