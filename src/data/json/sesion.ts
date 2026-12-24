import type { SesionRepository } from '../contracts';

const CLAVE = 'adelgazapp:sesion-demo';

/** Sesión simulada. No verifica identidad ni protege datos. */
export const sesionDemo: SesionRepository = {
  activa: () => localStorage.getItem(CLAVE) === 'si',
  entrar: () => localStorage.setItem(CLAVE, 'si'),
  salir: () => localStorage.removeItem(CLAVE),
};
