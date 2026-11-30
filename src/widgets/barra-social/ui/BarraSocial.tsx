import { FacebookIcon, InstagramIcon, WhatsappIcon, XIcon } from '@shared/ui';
import { REDES } from '../model/redes';
import estilos from './BarraSocial.module.css';

const ICONOS = {
  x: XIcon,
  facebook: FacebookIcon,
  whatsapp: WhatsappIcon,
  instagram: InstagramIcon,
} as const;

/** Barra flotante de redes sociales; solo se muestra en pantallas anchas. */
export function BarraSocial() {
  return (
    <nav className={estilos.barra} aria-label="Redes sociales">
      <ul className={estilos.lista}>
        {REDES.map((red) => {
          const Icono = ICONOS[red.id];
          return (
            <li key={red.id}>
              <a
                href={red.url}
                target="_blank"
                rel="noopener"
                aria-label={`${red.etiqueta} (se abre en una pestaña nueva)`}
                title={red.etiqueta}
              >
                <Icono size={22} />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
