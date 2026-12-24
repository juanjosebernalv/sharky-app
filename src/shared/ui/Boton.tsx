import type { ButtonHTMLAttributes } from 'react';
import estilos from './Boton.module.css';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: 'primario' | 'secundario' | 'texto';
}

export function Boton({ variante = 'primario', type = 'button', className, ...resto }: Props) {
  return (
    <button
      type={type}
      className={[estilos.boton, estilos[variante], className].filter(Boolean).join(' ')}
      {...resto}
    />
  );
}
