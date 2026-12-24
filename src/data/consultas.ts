import { notifyManager, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { Diario } from '../domain/esquemas';
import { contenido, diario } from './index';

// Avisa en el mismo turno, para que las casillas no parpadeen al marcarlas.
notifyManager.setScheduler(queueMicrotask);

const fija = { staleTime: Infinity } as const;

export const usePaciente = () => useQuery({ queryKey: ['paciente'], queryFn: contenido.paciente, ...fija });
export const usePlan = () => useQuery({ queryKey: ['plan'], queryFn: contenido.plan, ...fija });
export const useCatalogo = () => useQuery({ queryKey: ['catalogo'], queryFn: contenido.catalogo, ...fija });
export const useControles = () => useQuery({ queryKey: ['controles'], queryFn: contenido.controles, ...fija });
export const useCompras = () => useQuery({ queryKey: ['compras'], queryFn: contenido.compras, ...fija });
export const useRecomendaciones = () =>
  useQuery({ queryKey: ['recomendaciones'], queryFn: contenido.recomendaciones, ...fija });
export const useDiario = () => useQuery({ queryKey: ['diario'], queryFn: diario.leer, ...fija });

/** Muestra el cambio de inmediato y lo deshace si no se pudo guardar. */
export function useActualizarDiario() {
  const cliente = useQueryClient();
  const mutacion = useMutation({
    mutationFn: (cambio: (d: Diario) => Diario) => diario.actualizar(cambio),
    // En orden: dos toques seguidos no se pisan.
    scope: { id: 'diario' },
    onError: () => cliente.invalidateQueries({ queryKey: ['diario'] }),
  });
  const mutate: typeof mutacion.mutate = (cambio, opciones) => {
    cliente.setQueryData<Diario>(['diario'], (d) => d && cambio(d));
    mutacion.mutate(cambio, opciones);
  };
  return { ...mutacion, mutate };
}

export function useRestablecerDiario() {
  const cliente = useQueryClient();
  return useMutation({
    mutationFn: diario.restablecer,
    onSuccess: (vacio) => cliente.setQueryData(['diario'], vacio),
  });
}
