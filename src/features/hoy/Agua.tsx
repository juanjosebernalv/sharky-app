import { Minus, Plus } from 'lucide-react';
import estilos from './Agua.module.css';

interface Props {
  vasos: number;
  sugeridos: number;
  alCambiar: (vasos: number) => void;
}

export function Agua({ vasos, sugeridos, alCambiar }: Props) {
  return (
    <section className={estilos.agua} aria-labelledby="agua-titulo">
      <h2 id="agua-titulo" className={estilos.titulo}>Agua</h2>
      <div className={estilos.control}>
        <button
          type="button"
          className={estilos.boton}
          aria-label="Quitar un vaso"
          disabled={vasos === 0}
          onClick={() => alCambiar(vasos - 1)}
        >
          <Minus aria-hidden />
        </button>
        <p className={estilos.cuenta} role="status">
          <strong>{vasos}</strong> de {sugeridos} vasos
        </p>
        <button
          type="button"
          className={estilos.boton}
          aria-label="Agregar un vaso"
          onClick={() => alCambiar(vasos + 1)}
        >
          <Plus aria-hidden />
        </button>
      </div>
      <div className={estilos.vasos} aria-hidden="true">
        {Array.from({ length: sugeridos }, (_, i) => (
          <span key={i} className={estilos.vaso} data-lleno={i < vasos || undefined} />
        ))}
      </div>
    </section>
  );
}
