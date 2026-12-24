import { redirect, type RouteObject } from 'react-router';
import { sesion } from '../data';
import { Entrar } from '../features/auth/Entrar';
import { Compras } from '../features/compras/Compras';
import { Hoy } from '../features/hoy/Hoy';
import { Intercambios } from '../features/intercambios/Intercambios';
import { Perfil } from '../features/perfil/Perfil';
import { MiPlan } from '../features/plan/MiPlan';
import { Progreso } from '../features/progreso/Progreso';
import { Recomendaciones } from '../features/recomendaciones/Recomendaciones';
import { ErrorDeRuta } from './ErrorDeRuta';
import { Layout } from './Layout';

export const rutas: RouteObject[] = [
  {
    path: '/entrar',
    element: <Entrar />,
    loader: () => (sesion.activa() ? redirect('/hoy') : null),
    errorElement: <ErrorDeRuta />,
    hydrateFallbackElement: <></>,
  },
  {
    path: '/',
    element: <Layout />,
    loader: () => (sesion.activa() ? null : redirect('/entrar')),
    shouldRevalidate: () => true,
    errorElement: <ErrorDeRuta />,
    hydrateFallbackElement: <></>,
    children: [
      { index: true, loader: () => redirect('/hoy') },
      { path: 'hoy', element: <Hoy /> },
      { path: 'plan', loader: () => redirect('/plan/1') },
      { path: 'plan/:dia', element: <MiPlan /> },
      { path: 'intercambios', element: <Intercambios /> },
      { path: 'compras', element: <Compras /> },
      { path: 'progreso', element: <Progreso /> },
      { path: 'recomendaciones', element: <Recomendaciones /> },
      { path: 'perfil', element: <Perfil /> },
      { path: '*', loader: () => redirect('/hoy') },
    ],
  },
];
