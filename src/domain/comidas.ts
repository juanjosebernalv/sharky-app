import type { Comida, DiaMenu, Diario, EstadoRegistro, Plan, Tiempo } from './esquemas';

export const INFO_TIEMPO: Record<
  Tiempo,
  { nombre: string; conArticulo: string; hora: number; hasta: number }
> = {
  desayuno: { nombre: 'Desayuno', conArticulo: 'el desayuno', hora: 7, hasta: 9.5 },
  'media-manana': { nombre: 'Media mañana', conArticulo: 'la media mañana', hora: 10, hasta: 11.5 },
  almuerzo: { nombre: 'Almuerzo', conArticulo: 'el almuerzo', hora: 12.5, hasta: 15 },
  'media-tarde': { nombre: 'Media tarde', conArticulo: 'la media tarde', hora: 16, hasta: 17.5 },
  cena: { nombre: 'Cena', conArticulo: 'la cena', hora: 19, hasta: 21 },
  refrigerio: { nombre: 'Refrigerio nocturno', conArticulo: 'el refrigerio nocturno', hora: 21.5, hasta: 24 },
};

export const NOMBRE_ESTADO: Record<EstadoRegistro, string> = {
  seguida: 'La seguí',
  adaptada: 'La adapté',
  omitida: 'Hoy no',
};

export function horaDecimal(d: Date): number {
  return d.getHours() + d.getMinutes() / 60;
}

/** 12.5 -> "12:30 pm". En corto omite los minutos en cero: "7 am". */
export function textoHora(hora: number, corta = false): string {
  const h = Math.floor(hora);
  const m = Math.round((hora - h) * 60);
  const minutos = corta && m === 0 ? '' : `:${String(m).padStart(2, '0')}`;
  return `${h % 12 || 12}${minutos} ${h < 12 ? 'am' : 'pm'}`;
}

export function registroDe(diario: Diario, fecha: string, tiempo: Tiempo): EstadoRegistro | null {
  return diario.registros.find((r) => r.fecha === fecha && r.tiempo === tiempo)?.estado ?? null;
}

/** Primera comida sin registrar cuya franja todavía no termina. */
export function proximaComida(
  comidas: Comida[],
  diario: Diario,
  fecha: string,
  hora: number,
): Comida | null {
  return (
    comidas.find(
      (c) => INFO_TIEMPO[c.tiempo].hasta > hora && registroDe(diario, fecha, c.tiempo) === null,
    ) ?? null
  );
}

/** El menú elegido para la fecha o, si no hay, el siguiente al último usado. */
export function menuDelDia(plan: Plan, diario: Diario, fecha: string): DiaMenu {
  const primero = plan.dias[0]!;
  const elegido = plan.dias.find((d) => d.numero === diario.menus[fecha]);
  if (elegido) return elegido;
  const anterior = Object.keys(diario.menus)
    .filter((f) => f < fecha)
    .sort()
    .at(-1);
  if (!anterior) return primero;
  const i = plan.dias.findIndex((d) => d.numero === diario.menus[anterior]);
  return plan.dias[(i + 1) % plan.dias.length] ?? primero;
}
