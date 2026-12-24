import { ChevronDown } from 'lucide-react';
import { useState, type Ref } from 'react';
import { INFO_TIEMPO, NOMBRE_ESTADO, textoHora } from '../../domain/comidas';
import type { Alimento, Comida, EstadoRegistro } from '../../domain/esquemas';
import type { PorcionVista } from '../../domain/intercambios';
import { PorcionDelDia } from './PorcionDelDia';
import estilos from './ComidaDelDia.module.css';

interface Props {
  comida: Comida;
  porciones: PorcionVista[];
  estado: EstadoRegistro | null;
  mensaje: string;
  esProxima: boolean;
  abierta: boolean;
  refBoton: Ref<HTMLButtonElement>;
  opcionesDe: (alimentoId: string) => Alimento[];
  alAlternar: () => void;
  alRegistrar: (e: EstadoRegistro | null) => void;
  alCambiar: (indice: number, alimentoId: string | null) => void;
}

const ESTADOS = Object.entries(NOMBRE_ESTADO) as [EstadoRegistro, string][];

export function ComidaDelDia(p: Props) {
  const [cambiando, setCambiando] = useState<number | null>(null);
  const info = INFO_TIEMPO[p.comida.tiempo];
  const panel = `comida-${p.comida.tiempo}`;
  const hayCambios = p.porciones.some((x) => x.original);

  return (
    <li className={estilos.comida} data-proxima={p.esProxima || undefined}>
      <h2>
        <button
          ref={p.refBoton}
          type="button"
          className={estilos.titulo}
          aria-expanded={p.abierta}
          aria-controls={panel}
          onClick={p.alAlternar}
        >
          <span className={estilos.hora}>{textoHora(info.hora)}</span>
          <span className={estilos.nombres}>
            <span className={estilos.tiempo}>{info.nombre}</span>
            <span className={estilos.plato}>
              {p.comida.titulo}
              {hayCambios && ', con cambios'}
            </span>
          </span>
          {p.estado && <span className={estilos.estado}>{NOMBRE_ESTADO[p.estado]}</span>}
          <ChevronDown aria-hidden className={estilos.flecha} />
        </button>
      </h2>
      <p role="status" className={estilos.mensaje}>{p.mensaje}</p>
      <div id={panel} hidden={!p.abierta} className={estilos.panel}>
        <div role="group" aria-label={`Registrar ${info.nombre.toLowerCase()}`} className={estilos.registro}>
          {ESTADOS.map(([valor, texto]) => (
            <button
              key={valor}
              type="button"
              aria-pressed={p.estado === valor}
              className={estilos.opcion}
              onClick={() => p.alRegistrar(p.estado === valor ? null : valor)}
            >
              {texto}
            </button>
          ))}
        </div>
        <ul className={estilos.porciones}>
          {p.porciones.map((porcion) => (
            <PorcionDelDia
              key={porcion.indice}
              porcion={porcion}
              opciones={p.opcionesDe(porcion.original?.id ?? porcion.alimento.id).filter(
                (a) => a.id !== porcion.alimento.id,
              )}
              abierta={cambiando === porcion.indice}
              alAlternar={() =>
                setCambiando((c) => (c === porcion.indice ? null : porcion.indice))
              }
              alCambiar={(id) => {
                p.alCambiar(porcion.indice, id);
                setCambiando(null);
              }}
            />
          ))}
        </ul>
      </div>
    </li>
  );
}
