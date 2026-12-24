import {
  ArrowLeftRight, BookOpen, ChartLine, Lightbulb, ShoppingBasket, Sun, User, type LucideIcon,
} from 'lucide-react';
import { useEffect, useRef } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router';
import estilos from './Layout.module.css';

interface Destino {
  a: string;
  texto: string;
  Icono: LucideIcon;
  /** En celular se llega desde esta otra sección, que queda marcada. */
  desde?: string;
}

const DESTINOS: Destino[] = [
  { a: '/hoy', texto: 'Hoy', Icono: Sun },
  { a: '/plan', texto: 'Mi plan', Icono: BookOpen },
  { a: '/intercambios', texto: 'Intercambios', Icono: ArrowLeftRight, desde: '/plan' },
  { a: '/compras', texto: 'Compras', Icono: ShoppingBasket },
  { a: '/progreso', texto: 'Progreso', Icono: ChartLine },
  { a: '/recomendaciones', texto: 'Recomendaciones', Icono: Lightbulb, desde: '/compras' },
  { a: '/perfil', texto: 'Perfil', Icono: User },
];

export function Layout() {
  const { pathname } = useLocation();
  const contenido = useRef<HTMLElement>(null);
  const seccion = pathname.split('/')[1] ?? '';
  const padre = DESTINOS.find((d) => d.a === `/${seccion}`)?.desde;
  const anterior = useRef(seccion);

  useEffect(() => {
    const destino = DESTINOS.find((d) => d.a === `/${seccion}`);
    document.title = destino ? `${destino.texto} · AdelgazApp` : 'AdelgazApp';
    if (anterior.current !== seccion) {
      anterior.current = seccion;
      window.scrollTo(0, 0);
      contenido.current?.focus({ preventScroll: true });
    }
  }, [seccion]);

  return (
    <div className={estilos.marco}>
      <button
        type="button"
        className={estilos.saltar}
        onClick={() => contenido.current?.focus()}
      >
        Ir al contenido
      </button>
      <nav className={estilos.nav} aria-label="Principal">
        <p className={estilos.marca}>AdelgazApp</p>
        <ul className={estilos.lista}>
          {DESTINOS.map(({ a, texto, Icono, desde }) => (
            <li key={a} className={desde ? estilos.soloEscritorio : estilos.item}>
              <NavLink to={a} className={estilos.enlace} data-padre={a === padre || undefined}>
                <Icono aria-hidden className={estilos.icono} />
                {texto}
              </NavLink>
            </li>
          ))}
        </ul>
        <p className={estilos.demo}>Demo con datos ficticios</p>
      </nav>
      <main ref={contenido} tabIndex={-1} className={estilos.contenido}>
        <Outlet />
        <p className={estilos.pie}>
          Demo con datos ficticios. No es una recomendación nutricional.
        </p>
      </main>
    </div>
  );
}
