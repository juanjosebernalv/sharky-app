import type { UseQueryResult } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { Aviso } from './Aviso';
import { Boton } from './Boton';
import estilos from './Consultas.module.css';

type Datos<T extends readonly UseQueryResult[]> = {
  [K in keyof T]: T[K] extends UseQueryResult<infer D> ? D : never;
};

interface Props<T extends readonly UseQueryResult[]> {
  de: readonly [...T];
  children: (...datos: Datos<T>) => ReactNode;
}

/** Resuelve carga y error de varias consultas antes de mostrar la pantalla. */
export function Consultas<T extends readonly UseQueryResult[]>({ de, children }: Props<T>) {
  if (de.some((c) => c.isError)) {
    const fallidas = de.filter((c) => c.isError);
    return (
      <div className={estilos.espacio}>
        <Aviso
          titulo="No pudimos cargar esta sección"
          accion={<Boton onClick={() => fallidas.forEach((c) => void c.refetch())}>Intentar de nuevo</Boton>}
        >
          Revisa tu conexión. Tus registros siguen guardados.
        </Aviso>
      </div>
    );
  }
  if (de.some((c) => c.data === undefined)) {
    return (
      <div className={estilos.espacio} role="status">
        <span className={estilos.oculto}>Cargando</span>
        <div className={estilos.barraCorta} />
        <div className={estilos.barra} />
        <div className={estilos.barra} />
        <div className={estilos.barra} />
      </div>
    );
  }
  return children(...(de.map((c) => c.data) as Datos<T>));
}
