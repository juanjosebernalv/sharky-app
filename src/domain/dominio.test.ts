import { describe, expect, it } from 'vitest';
import { leerJson } from '../../tests/msw/servidor';
import { DIARIO_VACIO } from '../data/json/diario';
import { menuDelDia, proximaComida } from './comidas';
import { registrar, reemplazar } from './diario';
import {
  catalogoSchema, comprasSchema, controlesSchema, pacienteSchema, planSchema, recomendacionesSchema,
} from './esquemas';
import { alternativas, buscarAlimento, cantidadCasera, medida, porcionesDe } from './intercambios';
import { describirCambio, MEDIDAS } from './medidas';

const catalogo = catalogoSchema.parse(leerJson('intercambios.json'));
const plan = planSchema.parse(leerJson('plan.json'));
const paciente = pacienteSchema.parse(leerJson('paciente.json'));
const controles = controlesSchema.parse(leerJson('controles.json'));
const HOY = '2026-12-24';

describe('datos ficticios', () => {
  it('cumplen su esquema y el paciente es Jose Bernal', () => {
    expect(() => comprasSchema.parse(leerJson('compras.json'))).not.toThrow();
    expect(() => recomendacionesSchema.parse(leerJson('recomendaciones.json'))).not.toThrow();
    expect(paciente.nombre).toBe('Jose Bernal');
  });

  it('el plan solo usa alimentos del catálogo y ninguno que el paciente evite', () => {
    const evitados = [...paciente.rechazados, ...paciente.alergias].map((r) => r.alimentoId);
    for (const id of evitados) expect(() => buscarAlimento(catalogo, id)).not.toThrow();
    for (const p of plan.dias.flatMap((d) => d.comidas.flatMap((c) => c.porciones))) {
      expect(() => buscarAlimento(catalogo, p.alimentoId)).not.toThrow();
      expect(evitados).not.toContain(p.alimentoId);
    }
  });

  it('no repiten identificadores', () => {
    const ids = [...catalogo.grupos.flatMap((g) => g.alimentos), ...catalogo.libres].map((a) => a.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('intercambios', () => {
  it('ofrece solo alimentos del mismo grupo y excluye los rechazados', () => {
    const ids = alternativas(catalogo, paciente, 'zanahoria').map((a) => a.id);
    const verduras = catalogo.grupos.find((g) => g.id === 'verduras')!.alimentos.map((a) => a.id);
    expect(ids.every((id) => verduras.includes(id))).toBe(true);
    expect(ids).not.toContain('zanahoria');
    expect(ids).not.toContain('remolacha');
  });

  it('no ofrece reemplazo si el alimento no tiene equivalencia', () => {
    expect(alternativas(catalogo, paciente, 'aromatica')).toEqual([]);
  });

  it('ajusta la porción al número de intercambios', () => {
    const { alimento } = buscarAlimento(catalogo, 'arroz-integral');
    expect(medida(alimento, 1)).toEqual({ casera: '1/2 taza', gramos: 75 });
    expect(medida(alimento, 3)).toEqual({ casera: '1 1/2 tazas', gramos: 225 });
  });

  it.each([[0.25, '1/4'], [0.375, '1/3'], [1, '1'], [1.5, '1 1/2'], [4.5, '4 1/2'], [0.98, '1'], [0.05, '1/4']])(
    'escribe %s como %s',
    (n, texto) => expect(cantidadCasera(n)).toBe(texto),
  );

  it('conserva los intercambios al reemplazar y permite volver', () => {
    const comida = plan.dias[0]!.comidas[0]!;
    const contexto = { fecha: HOY, dia: 1, tiempo: comida.tiempo };
    const diario = reemplazar(HOY, 1, comida.tiempo, 0, 'quinua')(DIARIO_VACIO);
    const cambiada = porcionesDe(catalogo, comida.porciones, { diario, ...contexto })[0]!;
    expect(cambiada.alimento.id).toBe('quinua');
    expect(cambiada.original?.id).toBe('avena');
    expect(cambiada.intercambios).toBe(1.5);
    const vuelta = reemplazar(HOY, 1, comida.tiempo, 0, null)(diario);
    expect(porcionesDe(catalogo, comida.porciones, { diario: vuelta, ...contexto })[0]!.original).toBeNull();
  });
});

describe('día', () => {
  const comidas = plan.dias[0]!.comidas;

  it('elige la próxima comida según la hora y los registros', () => {
    expect(proximaComida(comidas, DIARIO_VACIO, HOY, 6)?.tiempo).toBe('desayuno');
    expect(proximaComida(comidas, DIARIO_VACIO, HOY, 13)?.tiempo).toBe('almuerzo');
    const conAlmuerzo = registrar(HOY, 1, 'almuerzo', 'adaptada')(DIARIO_VACIO);
    expect(proximaComida(comidas, conAlmuerzo, HOY, 13)?.tiempo).toBe('cena');
    expect(proximaComida(comidas, DIARIO_VACIO, HOY, 23)).toBeNull();
  });

  it('sugiere el menú siguiente y vuelve al primero después del cuarto', () => {
    expect(menuDelDia(plan, DIARIO_VACIO, HOY).numero).toBe(1);
    expect(menuDelDia(plan, { ...DIARIO_VACIO, menus: { '2026-12-23': 2 } }, HOY).numero).toBe(3);
    expect(menuDelDia(plan, { ...DIARIO_VACIO, menus: { '2026-12-20': 4 } }, HOY).numero).toBe(1);
  });
});

describe('medidas', () => {
  it('calcula el IMC y describe cambios sin calificarlos', () => {
    const imc = MEDIDAS.find((m) => m.clave === 'imc')!;
    const peso = MEDIDAS.find((m) => m.clave === 'peso')!;
    expect(imc.valor(controles[0]!, paciente.tallaCm)).toBeCloseTo(29.36, 2);
    expect(describirCambio(96.2, 93.8, peso)).toBe('2,4 kg menos');
    expect(describirCambio(94, 94.04, peso)).toBe('Se mantiene');
  });
});
