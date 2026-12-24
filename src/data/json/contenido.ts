import type { z } from 'zod';
import {
  catalogoSchema, comprasSchema, controlesSchema, pacienteSchema, planSchema, recomendacionesSchema,
} from '../../domain/esquemas';
import type { ContenidoRepository } from '../contracts';

async function leer<S extends z.ZodType>(archivo: string, esquema: S): Promise<z.infer<S>> {
  const url = new URL(`${import.meta.env.BASE_URL}data/${archivo}`, document.baseURI);
  const respuesta = await fetch(url);
  if (!respuesta.ok) throw new Error(`No se pudo leer ${archivo} (${respuesta.status})`);
  return esquema.parse(await respuesta.json());
}

export const contenidoJson: ContenidoRepository = {
  paciente: () => leer('paciente.json', pacienteSchema),
  plan: () => leer('plan.json', planSchema),
  catalogo: () => leer('intercambios.json', catalogoSchema),
  controles: () => leer('controles.json', controlesSchema),
  compras: () => leer('compras.json', comprasSchema),
  recomendaciones: () => leer('recomendaciones.json', recomendacionesSchema),
};
