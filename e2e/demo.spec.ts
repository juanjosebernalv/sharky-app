import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

async function entrar(page: Page, hora = '12:40') {
  await page.clock.setFixedTime(new Date(`2026-12-24T${hora}:00-05:00`));
  await page.goto('./');
  await page.getByRole('button', { name: 'Entrar como Jose Bernal' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('24 de diciembre');
}

test('sin sesión, una ruta interna lleva a la entrada', async ({ page }) => {
  await page.goto('./#/progreso');
  await expect(page).toHaveURL(/#\/entrar$/);
});

test('registra, reemplaza y conserva los cambios al recargar', async ({ page }) => {
  await entrar(page);
  await page.getByRole('button', { name: 'Cambiar lentejas cocidas' }).click();
  await page.getByRole('button', { name: /^Garbanzos cocidos/ }).click();
  await expect(page.getByText('En lugar de lentejas cocidas')).toBeVisible();
  await page.getByRole('group', { name: 'Registrar almuerzo' }).getByRole('button', { name: 'La seguí' }).click();
  await expect(page.getByText('Registrado. La próxima comida es la cena.')).toBeVisible();
  await page.getByRole('button', { name: 'Agregar un vaso' }).click();
  await page.reload();
  await expect(page.getByRole('button', { name: 'Almuerzo, 12:30 pm, La seguí' })).toBeVisible();
  await expect(page.getByText('1 de 8 vasos')).toBeVisible();
  await page.getByRole('button', { name: 'Almuerzo, 12:30 pm, La seguí' }).click();
  await expect(page.getByText('En lugar de lentejas cocidas')).toBeVisible();
});

test('elige un menú desde Mi plan', async ({ page }) => {
  await entrar(page);
  await page.getByRole('link', { name: 'Mi plan' }).click();
  await page.getByRole('link', { name: 'Día 3' }).click();
  await page.getByRole('button', { name: 'Usar este menú hoy' }).click();
  await expect(page.getByLabel('Menú de hoy')).toHaveValue('3');
});

test('llega a los intercambios desde un alimento y busca sin tildes', async ({ page }) => {
  await entrar(page);
  await page.getByRole('link', { name: 'Mi plan' }).click();
  await page.getByRole('link', { name: 'Papaya picada' }).click();
  await expect(page.getByLabel('Grupo')).toHaveValue('frutas');
  await page.getByLabel('Grupo').selectOption('');
  await page.getByLabel('Buscar alimento').fill('frijol');
  await expect(page.getByText('Fríjol negro cocido')).toBeVisible();
  await page.getByLabel('Buscar alimento').fill('sushi');
  await expect(page.getByText('No encontramos "sushi"')).toBeVisible();
});

test('maneja la lista de compras', async ({ page }) => {
  await entrar(page);
  await page.getByRole('link', { name: 'Compras', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Compras' })).toBeVisible();
  await page.getByLabel('Tomate').check();
  await page.getByLabel('Agregar un producto').fill('Limones');
  await page.getByRole('button', { name: 'Agregar', exact: true }).click();
  await page.getByLabel('Limones', { exact: true }).check();
  await expect(page.getByText('2 de 47 en el carrito')).toBeVisible();
  await page.getByLabel('Ver solo lo que falta').check();
  await expect(page.getByLabel('Tomate')).toHaveCount(0);
  await page.getByRole('button', { name: 'Empezar lista nueva' }).click();
  await page.getByRole('button', { name: 'Empezar lista nueva' }).click();
  await expect(page.getByText('0 de 47 en el carrito')).toBeVisible();
});

test('consulta el progreso, guarda notas y restablece', async ({ page }) => {
  await entrar(page);
  await page.getByRole('link', { name: 'Progreso' }).click();
  await page.getByRole('button', { name: 'Cintura' }).click();
  await expect(page.getByText('2,8 cm menos desde el 14 de octubre de 2026.')).toBeVisible();
  await page.getByRole('link', { name: 'Perfil', exact: true }).click();
  await page.getByLabel('¿Qué quieres preguntar o contar?').fill('Prueba del demo');
  await page.getByRole('button', { name: 'Guardar notas' }).click();
  await expect(page.getByText('Notas guardadas.')).toBeVisible();
  await page.getByRole('button', { name: 'Restablecer demo' }).click();
  await page.getByRole('button', { name: 'Borrar y restablecer' }).click();
  await expect(page.getByLabel('¿Qué quieres preguntar o contar?')).toHaveValue('');
  await page.getByRole('button', { name: 'Cerrar sesión' }).click();
  await expect(page).toHaveURL(/#\/entrar$/);
});

const PANTALLAS = {
  hoy: '24 de diciembre',
  'plan/1': 'Mi plan',
  intercambios: 'Intercambios',
  compras: 'Compras',
  progreso: 'Progreso',
  recomendaciones: 'Recomendaciones',
  perfil: 'Jose Bernal',
};

for (const [ruta, titulo] of Object.entries(PANTALLAS)) {
  test(`${ruta}: accesible y sin desborde horizontal`, async ({ page }) => {
    await entrar(page);
    await page.goto(`./#/${ruta}`);
    await expect(page.getByRole('heading', { level: 1, name: titulo })).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`)).toEqual([]);
    for (const ancho of [360, 768]) {
      await page.setViewportSize({ width: ancho, height: 800 });
      const sobra = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(sobra, `a ${ancho}px`).toBeLessThanOrEqual(0);
    }
  });
}

for (const hora of ['06:30', '12:40', '17:30', '20:00']) {
  test(`la entrada y Hoy tienen contraste a las ${hora}`, async ({ page }) => {
    await page.clock.setFixedTime(new Date(`2026-12-24T${hora}:00-05:00`));
    await page.goto('./');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    expect((await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id)).toEqual([]);
    await page.getByRole('button', { name: 'Entrar como Jose Bernal' }).click();
    await expect(page.getByLabel('Menú de hoy')).toBeVisible();
    expect((await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id)).toEqual([]);
  });
}
