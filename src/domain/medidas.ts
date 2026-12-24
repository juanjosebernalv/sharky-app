import type { Control } from './esquemas';

export type ClaveMedida = 'peso' | 'cintura' | 'grasa' | 'musculo' | 'cadera' | 'imc' | 'cinturaTalla';

export interface Medida {
  clave: ClaveMedida;
  nombre: string;
  unidad: string;
  decimales: number;
  valor: (c: Control, tallaCm: number) => number;
}

/** El IMC y el índice cintura/talla se calculan; nunca se guardan. */
export const MEDIDAS: Medida[] = [
  { clave: 'peso', nombre: 'Peso', unidad: 'kg', decimales: 1, valor: (c) => c.pesoKg },
  { clave: 'cintura', nombre: 'Cintura', unidad: 'cm', decimales: 1, valor: (c) => c.cinturaCm },
  { clave: 'grasa', nombre: 'Grasa corporal', unidad: '%', decimales: 1, valor: (c) => c.grasaPct },
  { clave: 'musculo', nombre: 'Masa muscular', unidad: 'kg', decimales: 1, valor: (c) => c.musculoKg },
  { clave: 'cadera', nombre: 'Cadera', unidad: 'cm', decimales: 1, valor: (c) => c.caderaCm },
  { clave: 'imc', nombre: 'IMC', unidad: 'kg/m²', decimales: 1, valor: (c, t) => c.pesoKg / (t / 100) ** 2 },
  { clave: 'cinturaTalla', nombre: 'Índice cintura/talla', unidad: '', decimales: 2, valor: (c, t) => c.cinturaCm / t },
];

export function numero(n: number, decimales: number): string {
  return new Intl.NumberFormat('es-CO', {
    minimumFractionDigits: decimales,
    maximumFractionDigits: decimales,
  }).format(n);
}

export function conUnidad(n: number, m: Medida): string {
  if (!m.unidad) return numero(n, m.decimales);
  return `${numero(n, m.decimales)}${m.unidad === '%' ? '' : ' '}${m.unidad}`;
}

/** Describe el cambio sin calificarlo. */
export function describirCambio(antes: number, ahora: number, m: Medida): string {
  const d = Number((ahora - antes).toFixed(m.decimales));
  if (d === 0) return 'Se mantiene';
  const unidad = m.unidad === '%' ? ' puntos' : m.unidad ? ` ${m.unidad}` : '';
  return `${numero(Math.abs(d), m.decimales)}${unidad} ${d < 0 ? 'menos' : 'más'}`;
}
