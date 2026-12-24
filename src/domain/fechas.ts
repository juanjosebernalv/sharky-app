/** Fecha local en formato AAAA-MM-DD, sin pasar por UTC. */
export function fechaLocal(d: Date): string {
  const mes = String(d.getMonth() + 1).padStart(2, '0');
  return `${d.getFullYear()}-${mes}-${String(d.getDate()).padStart(2, '0')}`;
}

function aDate(fecha: string): Date {
  const [a = 0, m = 1, d = 1] = fecha.split('-').map(Number);
  return new Date(a, m - 1, d, 12);
}

export function fechaLarga(fecha: string): string {
  return new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'long', year: 'numeric' }).format(
    aDate(fecha),
  );
}

export function fechaCorta(fecha: string): string {
  return new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'short' })
    .format(aDate(fecha))
    .replace(/\./g, '');
}

export function diaYFecha(d: Date): string {
  const t = new Intl.DateTimeFormat('es-CO', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(d);
  return t.charAt(0).toUpperCase() + t.slice(1);
}
