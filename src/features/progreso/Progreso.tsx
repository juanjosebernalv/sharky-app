import { useState } from 'react';
import { Link } from 'react-router';
import { useControles, usePaciente } from '../../data/consultas';
import { fechaCorta, fechaLarga } from '../../domain/fechas';
import { conUnidad, describirCambio, MEDIDAS, numero, type ClaveMedida } from '../../domain/medidas';
import { Aviso } from '../../shared/ui/Aviso';
import { Consultas } from '../../shared/ui/Consultas';
import { Pagina } from '../../shared/ui/Pagina';
import { Grafica } from './Grafica';
import estilos from './Progreso.module.css';

const PRINCIPALES: ClaveMedida[] = ['peso', 'cintura', 'grasa'];

export function Progreso() {
  const [clave, setClave] = useState<ClaveMedida>('peso');
  const medida = MEDIDAS.find((m) => m.clave === clave)!;

  return (
    <Consultas de={[useControles(), usePaciente()]}>
      {(sinOrden, paciente) => {
        const controles = sinOrden.toSorted((a, b) => a.fecha.localeCompare(b.fecha));
        const primero = controles[0];
        const ultimo = controles.at(-1);
        if (!primero || !ultimo) {
          return (
            <Pagina titulo="Progreso">
              <Aviso tono="neutro" titulo="Aún no hay controles">
                Aquí verás tus medidas después de la primera consulta.
              </Aviso>
            </Pagina>
          );
        }
        const de = (c: typeof primero) => medida.valor(c, paciente.tallaCm);
        return (
          <Pagina
            titulo="Progreso"
            intro="Tus medidas en cada control con la nutricionista. Entre una consulta y otra es normal que varíen."
          >
            <section className={estilos.vista} aria-label="Evolución">
              <div role="group" aria-label="Medida" className={estilos.medidas}>
                {MEDIDAS.filter((m) => PRINCIPALES.includes(m.clave)).map((m) => (
                  <button
                    key={m.clave}
                    type="button"
                    className={estilos.medida}
                    aria-pressed={clave === m.clave}
                    onClick={() => setClave(m.clave)}
                  >
                    {m.nombre}
                  </button>
                ))}
              </div>
              <p className={estilos.lectura} role="status">
                <strong>{conUnidad(de(ultimo), medida)}</strong> el {fechaLarga(ultimo.fecha)}.{' '}
                {controles.length > 1 &&
                  `${describirCambio(de(primero), de(ultimo), medida)} desde el ${fechaLarga(primero.fecha)}.`}
              </p>
              <Grafica controles={controles} medida={medida} tallaCm={paciente.tallaCm} />
            </section>

            <h2 className={estilos.subtitulo}>Todas las medidas</h2>
            <div
              className={estilos.desborde}
              tabIndex={0}
              role="region"
              aria-label="Tabla de medidas por control"
            >
              <table className={estilos.tabla}>
                <thead>
                  <tr>
                    <th scope="col">Medida</th>
                    {controles.map((c) => (
                      <th key={c.fecha} scope="col">{fechaCorta(c.fecha)}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {MEDIDAS.map((m) => (
                    <tr key={m.clave}>
                      <th scope="row">
                        {m.nombre}
                        {m.unidad && <span className={estilos.unidad}>{m.unidad}</span>}
                      </th>
                      {controles.map((c) => (
                        <td key={c.fecha}>{numero(m.valor(c, paciente.tallaCm), m.decimales)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={estilos.nota}>
              Estas cifras no son un diagnóstico. Si algo te inquieta,{' '}
              <Link to="/perfil">anótalo para tu próxima consulta</Link>.
            </p>
          </Pagina>
        );
      }}
    </Consultas>
  );
}
