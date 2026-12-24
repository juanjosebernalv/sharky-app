import { Link, NavLink, useNavigate, useParams } from 'react-router';
import { useActualizarDiario, useCatalogo, useDiario, usePlan } from '../../data/consultas';
import { INFO_TIEMPO, menuDelDia, textoHora } from '../../domain/comidas';
import { elegirMenu } from '../../domain/diario';
import { fechaLarga, fechaLocal } from '../../domain/fechas';
import { medida, porcionesDe } from '../../domain/intercambios';
import { Aviso } from '../../shared/ui/Aviso';
import { Boton } from '../../shared/ui/Boton';
import { Consultas } from '../../shared/ui/Consultas';
import { Pagina } from '../../shared/ui/Pagina';
import { useAhora } from '../../shared/useAhora';
import estilos from './MiPlan.module.css';

export function MiPlan() {
  const { dia } = useParams();
  const navegar = useNavigate();
  const guardar = useActualizarDiario();
  const fecha = fechaLocal(useAhora());

  return (
    <Consultas de={[usePlan(), useCatalogo(), useDiario()]}>
      {(plan, catalogo, diario) => {
        const menu = plan.dias.find((d) => d.numero === Number(dia)) ?? plan.dias[0]!;
        const esHoy = menuDelDia(plan, diario, fecha).numero === menu.numero;
        return (
          <Pagina
            titulo="Mi plan"
            intro={`Cuatro menús para combinar durante la semana. Vigentes desde el ${fechaLarga(plan.desde)}. Nutricionista: ${plan.profesional}.`}
          >
            <nav aria-label="Menús del plan" className={estilos.dias}>
              {plan.dias.map((d) => (
                <NavLink
                  key={d.numero}
                  to={`/plan/${d.numero}`}
                  className={estilos.dia}
                  aria-current={d.numero === menu.numero ? 'page' : undefined}
                >
                  Día {d.numero}
                </NavLink>
              ))}
            </nav>

            <div className={estilos.encabezado}>
              <h2 className={estilos.nombre}>{menu.nombre}</h2>
              {esHoy ? (
                <p className={estilos.hoy}>Es tu menú de hoy</p>
              ) : (
                <Boton
                  variante="secundario"
                  onClick={() =>
                    guardar.mutate(elegirMenu(fecha, menu.numero), {
                      onSuccess: () => void navegar('/hoy'),
                    })
                  }
                >
                  Usar este menú hoy
                </Boton>
              )}
            </div>
            {guardar.isError && (
              <Aviso titulo="No pudimos guardar el cambio">Intenta de nuevo.</Aviso>
            )}

            <p className={estilos.nota}>
              Toca un alimento para ver por cuáles puedes cambiarlo, o mira{' '}
              <Link to="/intercambios">todos los intercambios</Link>.
            </p>

            <div className={estilos.comidas}>
              {menu.comidas.map((c) => (
                <section key={c.tiempo} className={estilos.comida}>
                  <div>
                    <h3 className={estilos.tiempo}>{INFO_TIEMPO[c.tiempo].nombre}</h3>
                    <p className={estilos.detalle}>
                      {textoHora(INFO_TIEMPO[c.tiempo].hora)} · {c.titulo}
                    </p>
                  </div>
                  <ul className={estilos.porciones}>
                    {porcionesDe(catalogo, c.porciones).map((p) => {
                      const m = medida(p.alimento, p.intercambios);
                      return (
                        <li key={p.indice} className={estilos.porcion}>
                          <span>
                            {p.grupo ? (
                              <Link
                                to={`/intercambios?grupo=${p.grupo.id}`}
                                className={estilos.enlace}
                              >
                                {p.alimento.nombre}
                              </Link>
                            ) : (
                              p.alimento.nombre
                            )}
                          </span>
                          <span className={estilos.medida}>
                            <strong>{m.casera}</strong>
                            <span className={estilos.gramos}>{m.gramos} g</span>
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ))}
            </div>
          </Pagina>
        );
      }}
    </Consultas>
  );
}
