import { diarioSchema, type Diario } from '../../domain/esquemas';
import type { DiarioRepository } from '../contracts';

const CLAVE = 'adelgazapp:diario';

export const DIARIO_VACIO: Diario = {
  version: 1,
  menus: {},
  registros: [],
  reemplazos: [],
  agua: {},
  compras: { marcados: [], propios: [] },
  notasConsulta: '',
};

function leerLocal(): Diario {
  const texto = localStorage.getItem(CLAVE);
  if (!texto) return DIARIO_VACIO;
  try {
    const r = diarioSchema.safeParse(JSON.parse(texto));
    return r.success ? r.data : DIARIO_VACIO;
  } catch {
    return DIARIO_VACIO;
  }
}

export const diarioLocal: DiarioRepository = {
  leer: async () => leerLocal(),
  actualizar: async (cambio) => {
    const nuevo = cambio(leerLocal());
    localStorage.setItem(CLAVE, JSON.stringify(nuevo));
    return nuevo;
  },
  restablecer: async () => {
    localStorage.removeItem(CLAVE);
    return DIARIO_VACIO;
  },
};
