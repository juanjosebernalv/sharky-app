import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { MemoryRouter } from 'react-router';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { servidor } from '../../../tests/msw/servidor';
import { Hoy } from './Hoy';

function mostrar() {
  const cliente = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  render(
    <QueryClientProvider client={cliente}>
      <MemoryRouter><Hoy /></MemoryRouter>
    </QueryClientProvider>,
  );
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'], now: new Date(2026, 11, 24, 12, 40) });
  vi.stubGlobal('matchMedia', () => ({ matches: false }));
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it('abre el almuerzo a la hora del almuerzo y avanza al registrarlo', async () => {
  const usuario = userEvent.setup();
  mostrar();
  expect(await screen.findByText('Sigue el almuerzo, hacia las 12:30 pm.')).toBeVisible();
  const grupo = screen.getByRole('group', { name: 'Registrar almuerzo' });
  await usuario.click(within(grupo).getByRole('button', { name: 'La adapté' }));
  expect(await screen.findByText('Registrado. La próxima comida es la cena.')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /^12:30.*Almuerzo/ })).toHaveFocus();
});

it('cambia un alimento por otro del mismo grupo', async () => {
  const usuario = userEvent.setup();
  mostrar();
  await usuario.click(await screen.findByRole('button', { name: 'Cambiar pechuga de pollo' }));
  expect(screen.queryByRole('button', { name: /Hígado/ })).not.toBeInTheDocument();
  await usuario.click(screen.getByRole('button', { name: /Tilapia/ }));
  expect(await screen.findByText('En lugar de pechuga de pollo')).toBeInTheDocument();
});

it('explica el fallo de carga y permite reintentar', async () => {
  servidor.use(http.get('*/data/plan.json', () => new HttpResponse(null, { status: 500 }), { once: true }));
  const usuario = userEvent.setup();
  mostrar();
  expect(await screen.findByText('No pudimos cargar esta sección')).toBeInTheDocument();
  await usuario.click(screen.getByRole('button', { name: 'Intentar de nuevo' }));
  expect(await screen.findByText('Sigue el almuerzo, hacia las 12:30 pm.')).toBeInTheDocument();
});

it('avisa cuando el navegador no deja guardar', async () => {
  const usuario = userEvent.setup();
  mostrar();
  const mas = await screen.findByRole('button', { name: 'Agregar un vaso' });
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new DOMException('lleno', 'QuotaExceededError');
  });
  await usuario.click(mas);
  expect(await screen.findByText('No pudimos guardar el cambio')).toBeInTheDocument();
});
