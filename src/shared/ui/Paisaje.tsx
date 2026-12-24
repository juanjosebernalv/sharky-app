import { useMemo, type CSSProperties } from 'react';
import { Frailejon } from './Frailejon';
import estilos from './Paisaje.module.css';

const ANCHO = 1200;
const ALTO = 300;

interface Capa {
  base: number;
  amplitud: number;
  fase: number;
  ritmo: number;
}

/** De la montaña más lejana a la ladera del frente. */
const CAPAS: Capa[] = [
  { base: 0.5, amplitud: 0.2, fase: 0.4, ritmo: 1.15 },
  { base: 0.58, amplitud: 0.17, fase: 2.5, ritmo: 1.5 },
  { base: 0.67, amplitud: 0.13, fase: 4.4, ritmo: 1.8 },
  { base: 0.72, amplitud: 0.09, fase: 1.1, ritmo: 1.35 },
];

/** Altura relativa (0 arriba, 1 abajo) de una capa en x, entre 0 y 1. */
function altura({ base, amplitud, fase, ritmo }: Capa, x: number, escala: number): number {
  const t = x * Math.PI * 2 * ritmo * escala + fase;
  const pico = (v: number) => 1 - Math.sqrt(Math.sin(v / 2) ** 2 + 0.012);
  const perfil = 0.62 * pico(t) + 0.26 * pico(t * 2.37 + 1.3) + 0.12 * pico(t * 5.1 + 0.6);
  return base - amplitud * (perfil * 2 - 0.75);
}

export const alturaLadera = (x: number, escala: number) =>
  altura(CAPAS[CAPAS.length - 1]!, x, escala);

function trazo(capa: Capa, escala: number): string {
  const puntos = Array.from({ length: 161 }, (_, i) => {
    const x = i / 160;
    return `${(x * ANCHO).toFixed(1)},${(altura(capa, x, escala) * ALTO).toFixed(1)}`;
  });
  return `M0,${ALTO}L${puntos.join('L')}L${ANCHO},${ALTO}Z`;
}

/** Lugar en la ladera y tamaño. Quedan entre las horas de las comidas. */
const FRAILEJONES = [
  { x: 0.172, alto: 2.1 },
  { x: 0.505, alto: 1.7 },
  { x: 0.692, alto: 2.4 },
];

interface Props {
  escala: number;
  conPlantas?: boolean;
}

export function Paisaje({ escala, conPlantas = false }: Props) {
  const trazos = useMemo(() => CAPAS.map((c) => trazo(c, escala)), [escala]);
  return (
    <>
      <svg
        className={estilos.paisaje}
        viewBox={`0 0 ${ANCHO} ${ALTO}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          {trazos.map((_, i) => (
            <linearGradient key={i} id={`capa-${i}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" className={estilos[`cima${i}`]} />
              <stop offset="1" className={estilos[`pie${i}`]} />
            </linearGradient>
          ))}
        </defs>
        {trazos.map((d, i) => (
          <path key={i} d={d} fill={`url(#capa-${i})`} />
        ))}
      </svg>
      {conPlantas &&
        FRAILEJONES.map(({ x, alto }) => (
          <span
            key={x}
            className={estilos.planta}
            style={
              {
                '--x': `${x * 100}%`,
                '--y': `${alturaLadera(x, escala) * 100}%`,
                '--alto': `${alto}rem`,
              } as CSSProperties
            }
          >
            <Frailejon className={estilos.silueta} />
          </span>
        ))}
    </>
  );
}
