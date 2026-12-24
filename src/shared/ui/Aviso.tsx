import type { ReactNode } from 'react';
import estilos from './Aviso.module.css';

interface Props {
  titulo: string;
  children?: ReactNode;
  accion?: ReactNode;
  tono?: 'error' | 'neutro';
}

export function Aviso({ titulo, children, accion, tono = 'error' }: Props) {
  return (
    <div role={tono === 'error' ? 'alert' : undefined} className={`${estilos.aviso} ${estilos[tono]}`}>
      <p className={estilos.titulo}>{titulo}</p>
      {children && <p>{children}</p>}
      {accion && <div className={estilos.accion}>{accion}</div>}
    </div>
  );
}
