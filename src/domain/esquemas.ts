import { z } from 'zod';

export const TIEMPOS = [
  'desayuno',
  'media-manana',
  'almuerzo',
  'media-tarde',
  'cena',
  'refrigerio',
] as const;

const fechaISO = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
export const tiempoSchema = z.enum(TIEMPOS);

const alimentoSchema = z.object({
  id: z.string(),
  nombre: z.string(),
  /** Gramos y medida casera de UN intercambio. */
  gramos: z.number().positive(),
  cantidad: z.number().positive(),
  unidad: z.string(),
  unidadPlural: z.string(),
});

export const catalogoSchema = z.object({
  grupos: z.array(
    z.object({
      id: z.string(),
      nombre: z.string(),
      descripcion: z.string(),
      alimentos: z.array(alimentoSchema).min(1),
    }),
  ),
  /** Alimentos sin equivalencia: no ofrecen reemplazo. */
  libres: z.array(alimentoSchema),
});

const porcionSchema = z.object({
  alimentoId: z.string(),
  intercambios: z.number().positive(),
});

export const planSchema = z.object({
  id: z.string(),
  desde: fechaISO,
  profesional: z.string(),
  dias: z
    .array(
      z.object({
        numero: z.number().int().positive(),
        nombre: z.string(),
        comidas: z
          .array(
            z.object({
              tiempo: tiempoSchema,
              titulo: z.string(),
              porciones: z.array(porcionSchema).min(1),
            }),
          )
          .min(1),
      }),
    )
    .min(1),
});

export const pacienteSchema = z.object({
  id: z.string(),
  nombre: z.string(),
  fechaNacimiento: fechaISO,
  tallaCm: z.number().positive(),
  objetivo: z.string(),
  profesional: z.string(),
  preferidos: z.array(z.string()),
  rechazados: z.array(z.object({ alimentoId: z.string(), nombre: z.string() })),
  alergias: z.array(z.object({ alimentoId: z.string(), nombre: z.string() })),
  vasosDeAgua: z.number().int().positive(),
  proximaCita: fechaISO,
});

export const controlesSchema = z.array(
  z.object({
    fecha: fechaISO,
    pesoKg: z.number().positive(),
    cinturaCm: z.number().positive(),
    caderaCm: z.number().positive(),
    grasaPct: z.number().min(0).max(100),
    musculoKg: z.number().positive(),
  }),
);

export const comprasSchema = z.object({
  categorias: z.array(
    z.object({
      id: z.string(),
      nombre: z.string(),
      productos: z.array(z.object({ id: z.string(), nombre: z.string() })),
    }),
  ),
});

export const recomendacionesSchema = z.object({
  temas: z.array(
    z.object({
      id: z.string(),
      titulo: z.string(),
      resumen: z.string(),
      consejos: z.array(z.string()),
    }),
  ),
});

export const estadoRegistroSchema = z.enum(['seguida', 'adaptada', 'omitida']);

/** Todo lo que el paciente cambia. En el demo vive en el navegador. */
export const diarioSchema = z.object({
  version: z.literal(1),
  /** fecha -> número de menú elegido */
  menus: z.record(z.string(), z.number().int()),
  registros: z.array(
    z.object({ fecha: fechaISO, tiempo: tiempoSchema, estado: estadoRegistroSchema }),
  ),
  reemplazos: z.array(
    z.object({
      fecha: fechaISO,
      dia: z.number().int(),
      tiempo: tiempoSchema,
      indice: z.number().int().min(0),
      alimentoId: z.string(),
    }),
  ),
  /** fecha -> vasos */
  agua: z.record(z.string(), z.number().int().min(0)),
  compras: z.object({
    marcados: z.array(z.string()),
    propios: z.array(z.object({ id: z.string(), nombre: z.string() })),
  }),
  notasConsulta: z.string(),
});

export type Tiempo = z.infer<typeof tiempoSchema>;
export type Alimento = z.infer<typeof alimentoSchema>;
export type Catalogo = z.infer<typeof catalogoSchema>;
export type Grupo = Catalogo['grupos'][number];
export type Porcion = z.infer<typeof porcionSchema>;
export type Plan = z.infer<typeof planSchema>;
export type DiaMenu = Plan['dias'][number];
export type Comida = DiaMenu['comidas'][number];
export type Paciente = z.infer<typeof pacienteSchema>;
export type Control = z.infer<typeof controlesSchema>[number];
export type ListaCompras = z.infer<typeof comprasSchema>;
export type Recomendaciones = z.infer<typeof recomendacionesSchema>;
export type EstadoRegistro = z.infer<typeof estadoRegistroSchema>;
export type Diario = z.infer<typeof diarioSchema>;
