import type {
  Catalogo, Control, Diario, ListaCompras, Paciente, Plan, Recomendaciones,
} from '../../domain/esquemas';

/** Lo que define la nutricionista: solo lectura para el paciente. */
export interface ContenidoRepository {
  paciente(): Promise<Paciente>;
  plan(): Promise<Plan>;
  catalogo(): Promise<Catalogo>;
  controles(): Promise<Control[]>;
  compras(): Promise<ListaCompras>;
  recomendaciones(): Promise<Recomendaciones>;
}

/** Lo que registra el paciente. */
export interface DiarioRepository {
  leer(): Promise<Diario>;
  actualizar(cambio: (actual: Diario) => Diario): Promise<Diario>;
  restablecer(): Promise<Diario>;
}

export interface SesionRepository {
  activa(): boolean;
  entrar(): void;
  salir(): void;
}
