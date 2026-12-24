import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';

export const leerJson = (archivo: string): unknown =>
  JSON.parse(readFileSync(resolve('public/data', archivo), 'utf8'));

export const servidor = setupServer(
  http.get('*/data/:archivo', ({ params }) =>
    HttpResponse.json(leerJson(String(params.archivo)) as object),
  ),
);
