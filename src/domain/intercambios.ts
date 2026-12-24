import type { Alimento, Catalogo, Diario, Grupo, Paciente, Porcion, Tiempo } from './esquemas';

const FRACCIONES: [number, string][] = [
  [0, ''],
  [1 / 4, '1/4'],
  [1 / 3, '1/3'],
  [1 / 2, '1/2'],
  [2 / 3, '2/3'],
  [3 / 4, '3/4'],
  [1, ''],
];

/** 1.5 -> "1 1/2". Aproxima a la fracción de cocina más cercana. */
export function cantidadCasera(n: number): string {
  let entero = Math.floor(n);
  const resto = n - entero;
  let mejor = FRACCIONES[0]!;
  for (const f of FRACCIONES) {
    if (Math.abs(f[0] - resto) < Math.abs(mejor[0] - resto)) mejor = f;
  }
  if (mejor[0] === 1) entero += 1;
  if (entero === 0 && !mejor[1]) return '1/4';
  return [entero || '', mejor[1]].filter(Boolean).join(' ');
}

export function buscarAlimento(
  catalogo: Catalogo,
  id: string,
): { alimento: Alimento; grupo: Grupo | null } {
  for (const grupo of catalogo.grupos) {
    const alimento = grupo.alimentos.find((a) => a.id === id);
    if (alimento) return { alimento, grupo };
  }
  const libre = catalogo.libres.find((a) => a.id === id);
  if (libre) return { alimento: libre, grupo: null };
  throw new Error(`El alimento "${id}" no existe en el catálogo`);
}

export function medida(alimento: Alimento, intercambios: number): { casera: string; gramos: number } {
  const n = alimento.cantidad * intercambios;
  return {
    casera: `${cantidadCasera(n)} ${n > 1 ? alimento.unidadPlural : alimento.unidad}`,
    gramos: Math.round(alimento.gramos * intercambios),
  };
}

/** Alimentos del mismo grupo, sin el actual ni los que el paciente no come. */
export function alternativas(catalogo: Catalogo, paciente: Paciente, alimentoId: string): Alimento[] {
  const { grupo } = buscarAlimento(catalogo, alimentoId);
  if (!grupo) return [];
  const excluidos = new Set([
    alimentoId,
    ...paciente.rechazados.map((r) => r.alimentoId),
    ...paciente.alergias.map((a) => a.alimentoId),
  ]);
  return grupo.alimentos.filter((a) => !excluidos.has(a.id));
}

export interface PorcionVista {
  indice: number;
  alimento: Alimento;
  grupo: Grupo | null;
  intercambios: number;
  /** Alimento original del plan cuando hay un cambio hecho por el paciente. */
  original: Alimento | null;
}

export function porcionesDe(
  catalogo: Catalogo,
  porciones: Porcion[],
  cambio?: { diario: Diario; fecha: string; dia: number; tiempo: Tiempo },
): PorcionVista[] {
  return porciones.map((p, indice) => {
    const base = buscarAlimento(catalogo, p.alimentoId);
    const r = cambio?.diario.reemplazos.find(
      (x) =>
        x.fecha === cambio.fecha &&
        x.dia === cambio.dia &&
        x.tiempo === cambio.tiempo &&
        x.indice === indice,
    );
    const nuevo = r && base.grupo?.alimentos.find((a) => a.id === r.alimentoId);
    return {
      indice,
      alimento: nuevo ?? base.alimento,
      grupo: base.grupo,
      intercambios: p.intercambios,
      original: nuevo ? base.alimento : null,
    };
  });
}

/** Para buscar sin que importen tildes ni mayúsculas. */
export function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim();
}
