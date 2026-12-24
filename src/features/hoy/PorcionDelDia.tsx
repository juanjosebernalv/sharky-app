import { useId } from 'react';
import type { Alimento } from '../../domain/esquemas';
import { medida, type PorcionVista } from '../../domain/intercambios';
import { Boton } from '../../shared/ui/Boton';
import estilos from './PorcionDelDia.module.css';

interface Props {
  porcion: PorcionVista;
  opciones: Alimento[];
  abierta: boolean;
  alAlternar: () => void;
  alCambiar: (alimentoId: string | null) => void;
}

export function PorcionDelDia({ porcion, opciones, abierta, alAlternar, alCambiar }: Props) {
  const id = useId();
  const { alimento, original, intercambios, grupo } = porcion;
  const m = medida(alimento, intercambios);
  return (
    <li className={estilos.porcion}>
      <div className={estilos.fila}>
        <div className={estilos.texto}>
          <p className={estilos.nombre}>{alimento.nombre}</p>
          <p className={estilos.medida}>
            <strong>{m.casera}</strong> <span className={estilos.gramos}>{m.gramos} g</span>
          </p>
          {original && <p className={estilos.original}>En lugar de {original.nombre.toLowerCase()}</p>}
        </div>
        {opciones.length > 0 && (
          <Boton
            variante="texto"
            aria-expanded={abierta}
            aria-controls={id}
            aria-label={`Cambiar ${alimento.nombre.toLowerCase()}`}
            onClick={alAlternar}
          >
            {abierta ? 'Cerrar' : 'Cambiar'}
          </Boton>
        )}
      </div>
      {abierta && (
        <div id={id} className={estilos.opciones}>
          <p className={estilos.ayuda}>
            Solo por hoy, con otro alimento de {grupo?.nombre.toLowerCase()}:
          </p>
          <ul className={estilos.lista}>
            {original && (
              <li>
                <button type="button" className={estilos.opcion} onClick={() => alCambiar(null)}>
                  <span>Volver a {original.nombre.toLowerCase()}</span>
                  <span className={estilos.opcionMedida}>{medida(original, intercambios).casera}</span>
                </button>
              </li>
            )}
            {opciones
              .filter((a) => a.id !== original?.id)
              .map((a) => (
                <li key={a.id}>
                  <button type="button" className={estilos.opcion} onClick={() => alCambiar(a.id)}>
                    <span>{a.nombre}</span>
                    <span className={estilos.opcionMedida}>{medida(a, intercambios).casera}</span>
                  </button>
                </li>
              ))}
          </ul>
        </div>
      )}
    </li>
  );
}
