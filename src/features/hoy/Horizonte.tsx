import { Check } from 'lucide-react';
import type { CSSProperties } from 'react';
import { INFO_TIEMPO, NOMBRE_ESTADO, textoHora } from '../../domain/comidas';
import type { Comida, EstadoRegistro, Tiempo } from '../../domain/esquemas';
import { alturaLadera, Paisaje } from '../../shared/ui/Paisaje';
import { useEscalaPaisaje } from '../../shared/ui/usePaisaje';
import estilos from './Horizonte.module.css';

const INICIO = 5.5;
const FIN = 23;
const enX = (hora: number) => Math.min(0.97, Math.max(0.03, (hora - INICIO) / (FIN - INICIO)));

function posicion(x: number, y: number) {
  return { '--x': `${x * 100}%`, '--y': `${y * 100}%` } as CSSProperties;
}

/** El sol sale a las 6 y se pone a las 6; el resto del tiempo sube la luna. */
function alturaAstro(hora: number): number {
  const deDia = hora >= 6 && hora < 18;
  const avance = deDia ? (hora - 6) / 12 : ((hora + 6) % 24) / 12;
  return 0.62 - 0.38 * Math.sin(Math.PI * avance);
}

interface Props {
  comidas: Comida[];
  hora: number;
  proxima: Tiempo | null;
  estadoDe: (t: Tiempo) => EstadoRegistro | null;
  alElegir: (t: Tiempo) => void;
}

/** El día como paisaje: el sol marca la hora y cada punto es una comida del menú. */
export function Horizonte({ comidas, hora, proxima, estadoDe, alElegir }: Props) {
  const escala = useEscalaPaisaje();
  return (
    <div className={estilos.horizonte}>
      <span className={estilos.sol} style={posicion(enX(hora), alturaAstro(hora))} aria-hidden="true" />
      <Paisaje escala={escala} conPlantas />
      <ol className={estilos.puntos} aria-label="Comidas de hoy">
        {comidas.map(({ tiempo }) => {
          const info = INFO_TIEMPO[tiempo];
          const estado = estadoDe(tiempo);
          const px = enX(info.hora);
          const detalle = estado ? NOMBRE_ESTADO[estado] : tiempo === proxima ? 'próxima' : 'sin registrar';
          return (
            <li key={tiempo} className={estilos.punto} style={posicion(px, alturaLadera(px, escala))}>
              <button
                type="button"
                className={estilos.boton}
                data-estado={estado ? 'registrada' : tiempo === proxima ? 'proxima' : 'pendiente'}
                aria-label={`${info.nombre}, ${textoHora(info.hora, true)}, ${detalle}`}
                onClick={() => alElegir(tiempo)}
              >
                <span className={estilos.marca}>{estado && <Check aria-hidden />}</span>
                <span className={estilos.hora}>{textoHora(info.hora, true)}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
