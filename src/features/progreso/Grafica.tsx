import type { Control } from '../../domain/esquemas';
import { fechaCorta } from '../../domain/fechas';
import { conUnidad, type Medida } from '../../domain/medidas';
import type { CSSProperties } from 'react';
import estilos from './Grafica.module.css';

interface Props {
  controles: Control[];
  medida: Medida;
  tallaCm: number;
}

/** Una línea entre controles. Todos los valores van rotulados y no hay eje Y. */
export function Grafica({ controles, medida, tallaCm }: Props) {
  const valores = controles.map((c) => medida.valor(c, tallaCm));
  const tiempos = controles.map((c) => Date.parse(c.fecha));
  const [min, max] = [Math.min(...valores), Math.max(...valores)];
  const [t0, t1] = [Math.min(...tiempos), Math.max(...tiempos)];
  const puntos = controles.map((c, i) => ({
    fecha: c.fecha,
    valor: valores[i]!,
    x: t1 === t0 ? 50 : 10 + (80 * (tiempos[i]! - t0)) / (t1 - t0),
    y: max === min ? 50 : 30 + (46 * (max - valores[i]!)) / (max - min),
  }));
  const descripcion = puntos
    .map((p) => `${fechaCorta(p.fecha)}, ${conUnidad(p.valor, medida)}`)
    .join('; ');

  return (
    <div className={estilos.grafica} role="img" aria-label={`${medida.nombre} por control: ${descripcion}`}>
      <svg className={estilos.linea} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <polyline points={puntos.map((p) => `${p.x},${p.y}`).join(' ')} />
      </svg>
      {puntos.map((p) => (
        <div
          key={p.fecha}
          className={estilos.punto}
          style={{ '--x': `${p.x}%`, '--y': `${p.y}%` } as CSSProperties}
        >
          <span className={estilos.valor}>{conUnidad(p.valor, medida)}</span>
          <span className={estilos.marca} />
          <span className={estilos.fecha}>{fechaCorta(p.fecha)}</span>
        </div>
      ))}
    </div>
  );
}
