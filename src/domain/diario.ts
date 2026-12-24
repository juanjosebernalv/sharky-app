import type { Diario, EstadoRegistro, Tiempo } from './esquemas';

type Cambio = (d: Diario) => Diario;

export const elegirMenu = (fecha: string, dia: number): Cambio => (d) => ({
  ...d,
  menus: { ...d.menus, [fecha]: dia },
});

/**
 * Registra una comida, o quita el registro si el estado es null.
 * Guarda también el menú del día, para sugerir el siguiente mañana.
 */
export const registrar =
  (fecha: string, dia: number, tiempo: Tiempo, estado: EstadoRegistro | null): Cambio =>
  (d) => {
    const otros = d.registros.filter((r) => !(r.fecha === fecha && r.tiempo === tiempo));
    return {
      ...d,
      menus: { ...d.menus, [fecha]: dia },
      registros: estado ? [...otros, { fecha, tiempo, estado }] : otros,
    };
  };

/** Cambia un alimento solo por hoy, o vuelve al original si alimentoId es null. */
export const reemplazar =
  (fecha: string, dia: number, tiempo: Tiempo, indice: number, alimentoId: string | null): Cambio =>
  (d) => {
    const otros = d.reemplazos.filter(
      (r) => !(r.fecha === fecha && r.dia === dia && r.tiempo === tiempo && r.indice === indice),
    );
    return {
      ...d,
      menus: { ...d.menus, [fecha]: dia },
      reemplazos: alimentoId ? [...otros, { fecha, dia, tiempo, indice, alimentoId }] : otros,
    };
  };

export const ponerAgua = (fecha: string, vasos: number): Cambio => (d) => ({
  ...d,
  agua: { ...d.agua, [fecha]: Math.max(0, vasos) },
});

export const marcarCompra = (id: string, marcado: boolean): Cambio => (d) => ({
  ...d,
  compras: {
    ...d.compras,
    marcados: marcado
      ? [...new Set([...d.compras.marcados, id])]
      : d.compras.marcados.filter((m) => m !== id),
  },
});

export const agregarCompra = (id: string, nombre: string): Cambio => (d) => ({
  ...d,
  compras: { ...d.compras, propios: [...d.compras.propios, { id, nombre }] },
});

export const quitarCompra = (id: string): Cambio => (d) => ({
  ...d,
  compras: {
    marcados: d.compras.marcados.filter((m) => m !== id),
    propios: d.compras.propios.filter((p) => p.id !== id),
  },
});

export const nuevaLista: Cambio = (d) => ({ ...d, compras: { ...d.compras, marcados: [] } });

export const guardarNotas = (notasConsulta: string): Cambio => (d) => ({ ...d, notasConsulta });
