import type { ReactNode } from 'react';
import { horaDecimal } from '../../domain/comidas';
import { luzDe } from '../luz';
import { useAhora } from '../useAhora';
import { Paisaje } from './Paisaje';
import { useEscalaPaisaje } from './usePaisaje';
import estilos from './Pagina.module.css';

interface Props {
  titulo: string;
  intro?: ReactNode;
  children: ReactNode;
}

export function Pagina({ titulo, intro, children }: Props) {
  const escala = useEscalaPaisaje();
  return (
    <>
    <div className={estilos.franja} data-luz={luzDe(horaDecimal(useAhora()))}>
      <Paisaje escala={escala} />
    </div>
    <div className={estilos.pagina}>
      <header className={estilos.encabezado}>
        <h1 className={estilos.titulo}>{titulo}</h1>
        {intro && <p className={estilos.intro}>{intro}</p>}
      </header>
      {children}
    </div>
    </>
  );
}
