import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { sesion } from '../../data';
import {
  useActualizarDiario, useDiario, usePaciente, useRestablecerDiario,
} from '../../data/consultas';
import { guardarNotas } from '../../domain/diario';
import type { Diario, Paciente } from '../../domain/esquemas';
import { fechaLarga, fechaLocal } from '../../domain/fechas';
import { Boton } from '../../shared/ui/Boton';
import { Consultas } from '../../shared/ui/Consultas';
import { Pagina } from '../../shared/ui/Pagina';
import estilos from './Perfil.module.css';

export function Perfil() {
  return (
    <Consultas de={[usePaciente(), useDiario()]}>
      {(paciente, diario) => <Contenido paciente={paciente} diario={diario} />}
    </Consultas>
  );
}

function Contenido({ paciente, diario }: { paciente: Paciente; diario: Diario }) {
  const navegar = useNavigate();
  const guardar = useActualizarDiario();
  const restablecer = useRestablecerDiario();
  const [notas, setNotas] = useState(diario.notasConsulta);
  const [confirmar, setConfirmar] = useState(false);
  const citaPasada = paciente.proximaCita < fechaLocal(new Date());
  const lista = (nombres: string[], vacio = 'Nada') => (nombres.length ? nombres.join(', ') : vacio);
  const sinGuardar = notas !== diario.notasConsulta;

  let aviso = '';
  if (guardar.isError) aviso = 'No pudimos guardar tus notas. Intenta de nuevo.';
  else if (sinGuardar) aviso = 'Tienes cambios sin guardar.';
  else if (guardar.isSuccess) aviso = 'Notas guardadas.';

  return (
    <Pagina titulo={paciente.nombre} intro={paciente.objetivo}>
      <div className={estilos.columnas}>
        <section aria-labelledby="consulta">
          <h2 id="consulta" className={estilos.titulo}>
            {citaPasada ? 'Última cita registrada' : 'Próxima consulta'}
          </h2>
          <p className={estilos.cita}>
            <strong>{fechaLarga(paciente.proximaCita)}</strong>, {paciente.profesional}
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              guardar.mutate(guardarNotas(notas));
            }}
          >
            <label htmlFor="notas" className={estilos.etiqueta}>¿Qué quieres preguntar o contar?</label>
            <textarea
              id="notas"
              rows={5}
              maxLength={1000}
              className={estilos.notas}
              aria-describedby="notas-ayuda"
              value={notas}
              onChange={(e) => setNotas(e.target.value)}
            />
            <p id="notas-ayuda" className={estilos.ayuda}>
              Se guarda solo en este navegador. Evita escribir datos de salud reales.
            </p>
            <div className={estilos.acciones}>
              <Boton type="submit" disabled={!sinGuardar || guardar.isPending}>Guardar notas</Boton>
              <p role="status" className={estilos.ayuda}>{aviso}</p>
            </div>
          </form>
        </section>

        <section aria-labelledby="gustos">
          <h2 id="gustos" className={estilos.titulo}>Alimentación</h2>
          <dl className={estilos.datos}>
            <div><dt>Prefieres</dt><dd>{lista(paciente.preferidos)}</dd></div>
            <div><dt>No comes</dt><dd>{lista(paciente.rechazados.map((r) => r.nombre))}</dd></div>
            <div><dt>Alergias</dt><dd>{lista(paciente.alergias.map((r) => r.nombre), 'Ninguna')}</dd></div>
          </dl>
          <p className={estilos.ayuda}>
            No te sugerimos como reemplazo lo que no comes ni lo que te da alergia.
          </p>
          <ul className={estilos.enlaces}>
            <li><Link to="/intercambios">Intercambios</Link></li>
            <li><Link to="/recomendaciones">Recomendaciones</Link></li>
          </ul>
        </section>
      </div>

      <section aria-labelledby="demo" className={estilos.demo}>
        <h2 id="demo" className={estilos.titulo}>Sobre este demo</h2>
        <p className={estilos.texto}>
          Los datos son ficticios y tus cambios viven en este navegador. Puedes borrarlos y volver a
          empezar.
        </p>
        <div className={estilos.acciones}>
          {confirmar ? (
            <>
              <p className={estilos.texto}>Se borrarán registros, cambios, compras y notas.</p>
              <Boton
                onClick={() =>
                  restablecer.mutate(undefined, {
                    onSuccess: () => {
                      setNotas('');
                      guardar.reset();
                      setConfirmar(false);
                    },
                  })
                }
              >
                Borrar y restablecer
              </Boton>
              <Boton variante="texto" onClick={() => setConfirmar(false)}>Cancelar</Boton>
            </>
          ) : (
            <Boton variante="secundario" onClick={() => setConfirmar(true)}>Restablecer demo</Boton>
          )}
          <Boton
            variante="texto"
            onClick={() => {
              sesion.salir();
              void navegar('/entrar');
            }}
          >
            Cerrar sesión
          </Boton>
          {restablecer.isSuccess && !confirmar && (
            <p role="status" className={estilos.ayuda}>El demo quedó como al inicio.</p>
          )}
        </div>
      </section>
    </Pagina>
  );
}
