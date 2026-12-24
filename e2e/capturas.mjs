// Capturas para revisar el diseño: node e2e/capturas.mjs <carpeta> (requiere npm run preview -- --port 4173)
import { mkdirSync } from 'node:fs';
import { chromium } from '@playwright/test';

const carpeta = process.argv[2] ?? '.impeccable/review';
mkdirSync(carpeta, { recursive: true });
const navegador = await chromium.launch();
const rutas = ['hoy', 'plan/1', 'intercambios', 'compras', 'progreso', 'recomendaciones', 'perfil'];

async function sesion(nombre, viewport, hora = '12:40') {
  const c = await navegador.newContext({ viewport, locale: 'es-CO', timezoneId: 'America/Bogota' });
  const p = await c.newPage();
  await p.clock.setFixedTime(new Date(`2026-12-24T${hora}:00-05:00`));
  await p.goto('http://localhost:4173/');
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: `${carpeta}/${nombre}-entrar.png` });
  await p.getByRole('button', { name: 'Entrar como Jose Bernal' }).click();
  return p;
}
async function recorrer(nombre, viewport) {
  const p = await sesion(nombre, viewport);
  for (const r of rutas) {
    await p.goto(`http://localhost:4173/#/${r}`);
    await p.locator('h1').waitFor();
    await p.waitForTimeout(400);
    await p.screenshot({ path: `${carpeta}/${nombre}-${r.replace('/', '')}.png`, fullPage: r !== 'hoy' });
  }
}
async function estados(nombre, viewport) {
  const p = await sesion(nombre, viewport);
  await p.getByRole('button', { name: 'Cambiar lentejas cocidas' }).click();
  await p.screenshot({ path: `${carpeta}/${nombre}-hoy-cambiar.png` });
  await p.getByRole('button', { name: /^Garbanzos cocidos/ }).click();
  await p.getByRole('group', { name: 'Registrar almuerzo' }).getByRole('button', { name: 'La seguí' }).click();
  await p.waitForTimeout(500);
  await p.screenshot({ path: `${carpeta}/${nombre}-hoy-registrada.png` });
}
async function luz(hora) {
  const p = await sesion(`luz-${hora.slice(0, 2)}`, { width: 390, height: 844 }, hora);
  await p.locator('select').waitFor();
  await p.waitForTimeout(1200);
  await p.screenshot({ path: `${carpeta}/luz-${hora.slice(0, 2)}.png` });
  await p.goto('http://localhost:4173/#/plan/1');
  await p.getByRole('heading', { name: 'Mi plan' }).waitFor();
  await p.screenshot({ path: `${carpeta}/luz-${hora.slice(0, 2)}-plan.png` });
}
await Promise.all([
  recorrer('escritorio', { width: 1440, height: 900 }),
  recorrer('celular', { width: 390, height: 844 }),
  estados('escritorio', { width: 1440, height: 900 }),
  estados('celular', { width: 390, height: 844 }),
  luz('06:30'), luz('17:30'), luz('20:00'),
]);
await navegador.close();
