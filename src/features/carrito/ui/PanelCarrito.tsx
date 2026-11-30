import { Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { formatearPrecio } from '@entities/manga';
import { Boton, Panel, Portada } from '@shared/ui';
import { subtotal, totalUnidades } from '../lib/operaciones';
import { useCarrito } from '../model/tienda';
import { SelectorCantidad } from './SelectorCantidad';
import estilos from './PanelCarrito.module.css';

export function PanelCarrito() {
  const items = useCarrito((estado) => estado.items);
  const abierto = useCarrito((estado) => estado.abierto);
  const cerrar = useCarrito((estado) => estado.cerrar);
  const cambiarCantidad = useCarrito((estado) => estado.cambiarCantidad);
  const quitar = useCarrito((estado) => estado.quitar);
  const vaciar = useCarrito((estado) => estado.vaciar);
  const [avisoDemo, setAvisoDemo] = useState(false);

  const alCerrar = () => {
    setAvisoDemo(false);
    cerrar();
  };

  return (
    <Panel abierto={abierto} onCerrar={alCerrar} titulo={`Tu carrito (${totalUnidades(items)})`}>
      {items.length === 0 ? (
        <div className={estilos.vacio}>
          <p>Tu carrito está vacío.</p>
          <Boton variante="secundario" onClick={alCerrar}>
            Seguir explorando
          </Boton>
        </div>
      ) : (
        <>
          <ul className={estilos.lista}>
            {items.map((item) => (
              <li key={item.id} className={estilos.item}>
                <div className={estilos.portada}>
                  <Portada titulo={item.titulo} matiz={item.matiz} />
                </div>
                <div className={estilos.datos}>
                  <Link to={`/manga/${item.slug}`} onClick={alCerrar} className={estilos.titulo}>
                    {item.titulo}
                  </Link>
                  <p className={estilos.precio}>{formatearPrecio(item.precio)}</p>
                  <div className={estilos.acciones}>
                    <SelectorCantidad
                      producto={item.titulo}
                      valor={item.cantidad}
                      minimo={0}
                      onCambiar={(cantidad) => cambiarCantidad(item.id, cantidad)}
                    />
                    <button
                      type="button"
                      className={estilos.quitar}
                      aria-label={`Quitar ${item.titulo} del carrito`}
                      onClick={() => quitar(item.id)}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className={estilos.resumen}>
            <p className={estilos.total}>
              <span>Subtotal</span>
              <strong>{formatearPrecio(subtotal(items))}</strong>
            </p>
            <Boton variante="exito" bloque onClick={() => setAvisoDemo(true)}>
              Finalizar compra
            </Boton>
            <Boton variante="fantasma" bloque onClick={vaciar}>
              Vaciar carrito
            </Boton>
            {avisoDemo && (
              <p className={estilos.aviso} role="status">
                Esto es una maqueta: no se procesan pagos ni pedidos.
              </p>
            )}
          </div>
        </>
      )}
    </Panel>
  );
}
