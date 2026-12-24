import type { ContenidoRepository, DiarioRepository, SesionRepository } from './contracts';
import { contenidoJson } from './json/contenido';
import { diarioLocal } from './json/diario';
import { sesionDemo } from './json/sesion';

// Único lugar que cambia cuando exista una base de datos.
export const contenido: ContenidoRepository = contenidoJson;
export const diario: DiarioRepository = diarioLocal;
export const sesion: SesionRepository = sesionDemo;
