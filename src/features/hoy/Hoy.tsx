import { useRef, useState } from 'react';
import { Link } from 'react-router';
import {
  useActualizarDiario, useCatalogo, useDiario, usePaciente, usePlan,
} from '../../data/consultas';
import {
  horaDecimal, INFO_TIEMPO, menuDelDia, proximaComida, registroDe, textoHora,
} from '../../domain/comidas';
import { elegirMenu, ponerAgua, reemplazar, registrar } from '../../domain/diario';
import type { Catalogo, Diario, Paciente, Plan, Tiempo } from '../../domain/esquemas';
import { diaYFecha, fechaLocal } from '../../domain/fechas';
import { alternativas, porcionesDe } from '../../domain/intercambios';
import { luzDe } from '../../shared/luz';
import { Aviso } from '../../shared/ui/Aviso';
import { Consultas } from '../../shared/ui/Consultas';
import { useAhora } from '../../shared/useAhora';
import { Agua } from './Agua';
import { ComidaDelDia } from './ComidaDelDia';
import { Horizonte } from './Horizonte';
import estilos from './Hoy.module.css';

export function Hoy() {
  return (
    <Consultas de={[usePlan(), useCatalogo(), usePaciente(), useDiario()]}>
      {(plan, catalogo, paciente, diario) => (
        <DiaDeHoy plan={plan} catalogo={catalogo} paciente={paciente} diario={diario} />
      )}
    </Consultas>
  );
}

interface Props {
  plan: Plan;
  catalogo: Catalogo;
  paciente: Paciente;
  diario: Diario;
}

function DiaDeHoy({ plan, catalogo, paciente, diario }: Props) {
  const ahora = useAhora();
  const hora = horaDecimal(ahora);
  const fecha = fechaLocal(ahora);
  const menu = menuDelDia(plan, diario, fecha);
  const guardar = useActualizarDiario();
  const [manual, setManual] = useState<Partial<Record<Tiempo, boolean>>>({});
  const [mensaje, setMensaje] = useState<{ tiempo: Tiempo; texto: string } | null>(null);
  const botones = useRef<Partial<Record<Tiempo, HTMLButtonElement | null>>>({});

  const proxima = proximaComida(menu.comidas, diario, fecha, hora);
  const todas = menu.comidas.every((c) => registroDe(diario, fecha, c.tiempo));
  const estaAbierta = (t: Tiempo) => manual[t] ?? t === proxima?.tiempo;

  function irA(tiempo: Tiempo) {
    setManual((m) => ({ ...m, [tiempo]: true }));
    const boton = botones.current[tiempo];
    boton?.focus({ preventScroll: true });
    const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    boton?.scrollIntoView({ behavior: reducido ? 'auto' : 'smooth', block: 'center' });
  }

  const frase = proxima
    ? `Sigue ${INFO_TIEMPO[proxima.tiempo].conArticulo}, hacia las ${textoHora(INFO_TIEMPO[proxima.tiempo].hora)}.`
    : todas
      ? 'Registraste todas las comidas de hoy.'
      : 'Por hoy no quedan comidas en el plan. Descansa.';

  return (
    <>
      <header className={estilos.cabecera} data-luz={luzDe(hora)}>
        <div className={estilos.saludo}>
          <h1 className={estilos.fecha}>{diaYFecha(ahora)}</h1>
          <p className={estilos.frase}>{frase}</p>
        </div>
        <Horizonte
          comidas={menu.comidas}
          hora={hora}
          proxima={proxima?.tiempo ?? null}
          estadoDe={(t) => registroDe(diario, fecha, t)}
          alElegir={irA}
        />
      </header>

      <div className={estilos.cuerpo}>
        <div className={estilos.principal}>
          <div className={estilos.menu}>
            <label htmlFor="menu-de-hoy">Menú de hoy</label>
            <select
              id="menu-de-hoy"
              className={estilos.selector}
              value={menu.numero}
              onChange={(e) => {
                setManual({});
                setMensaje(null);
                guardar.mutate(elegirMenu(fecha, Number(e.target.value)));
              }}
            >
              {plan.dias.map((d) => (
                <option key={d.numero} value={d.numero}>
                  Día {d.numero}: {d.nombre}
                </option>
              ))}
            </select>
          </div>

          {guardar.isError && (
            <Aviso titulo="No pudimos guardar el cambio">
              Revisa que el navegador permita guardar datos de este sitio e intenta de nuevo.
            </Aviso>
          )}

          <ul className={estilos.comidas}>
            {menu.comidas.map((comida) => {
              const { tiempo } = comida;
              const decir = (texto: string) => setMensaje({ tiempo, texto });
              return (
                <ComidaDelDia
                  key={`${menu.numero}-${tiempo}`}
                  comida={comida}
                  porciones={porcionesDe(catalogo, comida.porciones, {
                    diario, fecha, dia: menu.numero, tiempo,
                  })}
                  estado={registroDe(diario, fecha, tiempo)}
                  mensaje={mensaje?.tiempo === tiempo ? mensaje.texto : ''}
                  esProxima={tiempo === proxima?.tiempo}
                  abierta={estaAbierta(tiempo)}
                  refBoton={(el) => {
                    botones.current[tiempo] = el;
                  }}
                  opcionesDe={(id) => alternativas(catalogo, paciente, id)}
                  alAlternar={() => setManual((m) => ({ ...m, [tiempo]: !estaAbierta(tiempo) }))}
                  alRegistrar={(estado) =>
                    guardar.mutate(registrar(fecha, menu.numero, tiempo, estado), {
                      onSuccess: (nuevo) => {
                        if (!estado) {
                          decir('Quitaste el registro.');
                          setManual((m) => ({ ...m, [tiempo]: true }));
                          return;
                        }
                        const sigue = proximaComida(menu.comidas, nuevo, fecha, hora);
                        decir(
                          sigue
                            ? `Registrado. La próxima comida es ${INFO_TIEMPO[sigue.tiempo].conArticulo}.`
                            : 'Registrado.',
                        );
                        setManual((m) => ({ ...m, [tiempo]: false }));
                        botones.current[tiempo]?.focus({ preventScroll: true });
                      },
                    })
                  }
                  alCambiar={(indice, alimentoId) =>
                    guardar.mutate(reemplazar(fecha, menu.numero, tiempo, indice, alimentoId), {
                      onSuccess: () =>
                        decir(alimentoId ? 'Cambio guardado solo por hoy.' : 'Volviste al alimento del plan.'),
                    })
                  }
                />
              );
            })}
          </ul>
        </div>

        <aside className={estilos.lateral} aria-label="Durante el día">
          <Agua
            vasos={diario.agua[fecha] ?? 0}
            sugeridos={paciente.vasosDeAgua}
            alCambiar={(vasos) => guardar.mutate(ponerAgua(fecha, vasos))}
          />
          <p className={estilos.enlaces}>
            ¿Falta algo en casa? <Link to="/compras">Revisa la lista de compras</Link> o{' '}
            <Link to="/intercambios">busca un intercambio</Link>.
          </p>
        </aside>
      </div>
    </>
  );
}
