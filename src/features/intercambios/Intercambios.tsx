import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { useCatalogo, usePaciente } from '../../data/consultas';
import { medida, normalizar } from '../../domain/intercambios';
import { Aviso } from '../../shared/ui/Aviso';
import { Boton } from '../../shared/ui/Boton';
import { Consultas } from '../../shared/ui/Consultas';
import { Pagina } from '../../shared/ui/Pagina';
import estilos from './Intercambios.module.css';

export function Intercambios() {
  const [parametros, setParametros] = useSearchParams();
  const [busqueda, setBusqueda] = useState('');
  const elegido = parametros.get('grupo') ?? '';

  return (
    <Consultas de={[useCatalogo(), usePaciente()]}>
      {(catalogo, paciente) => {
        const texto = normalizar(busqueda);
        const evitados = new Set(
          [...paciente.rechazados, ...paciente.alergias].map((a) => a.alimentoId),
        );
        const grupos = catalogo.grupos
          .filter((g) => !elegido || g.id === elegido)
          .map((g) => ({
            ...g,
            alimentos: g.alimentos.filter((a) => normalizar(a.nombre).includes(texto)),
          }))
          .filter((g) => g.alimentos.length > 0);

        return (
          <Pagina
            titulo="Intercambios"
            intro="Puedes cambiar un alimento por otro del mismo grupo. Cada medida equivale a un intercambio."
          >
            <div className={estilos.filtros}>
              <label className={estilos.campo}>
                Buscar alimento
                <input
                  type="search"
                  className={estilos.entrada}
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                />
              </label>
              <label className={estilos.campo}>
                Grupo
                <select
                  className={estilos.entrada}
                  value={elegido}
                  onChange={(e) =>
                    setParametros(e.target.value ? { grupo: e.target.value } : {}, { replace: true })
                  }
                >
                  <option value="">Todos los grupos</option>
                  {catalogo.grupos.map((g) => (
                    <option key={g.id} value={g.id}>{g.nombre}</option>
                  ))}
                </select>
              </label>
            </div>

            {grupos.length === 0 && (
              <Aviso
                tono="neutro"
                titulo={busqueda ? `No encontramos "${busqueda}"` : 'Ese grupo no existe'}
                accion={
                  <Boton
                    variante="secundario"
                    onClick={() => {
                      setBusqueda('');
                      setParametros({}, { replace: true });
                    }}
                  >
                    Ver todos los alimentos
                  </Boton>
                }
              >
                Si no está en la lista, pregúntale a tu nutricionista antes de cambiarlo.
              </Aviso>
            )}

            <div className={estilos.grupos}>
              {grupos.map((g) => (
                <section key={g.id} aria-labelledby={`grupo-${g.id}`} className={estilos.grupo}>
                  <h2 id={`grupo-${g.id}`} className={estilos.nombre}>{g.nombre}</h2>
                  <p className={estilos.descripcion}>{g.descripcion}</p>
                  <ul className={estilos.alimentos}>
                    {g.alimentos.map((a) => {
                      const m = medida(a, 1);
                      return (
                        <li key={a.id} className={estilos.alimento}>
                          <span>
                            {a.nombre}
                            {evitados.has(a.id) && (
                              <span className={estilos.evitado}>No lo comes</span>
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
