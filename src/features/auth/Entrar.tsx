import { useNavigate } from 'react-router';
import { sesion } from '../../data';
import { horaDecimal } from '../../domain/comidas';
import { luzDe } from '../../shared/luz';
import { Boton } from '../../shared/ui/Boton';
import { Paisaje } from '../../shared/ui/Paisaje';
import { useEscalaPaisaje } from '../../shared/ui/usePaisaje';
import { useEffect, useState } from 'react';
import estilos from './Entrar.module.css';

export function Entrar() {
  const navegar = useNavigate();
  const escala = useEscalaPaisaje();
  const [error, setError] = useState(false);

  useEffect(() => {
    document.title = 'Entrar · AdelgazApp';
  }, []);

  function entrar() {
    try {
      sesion.entrar();
      void navegar('/hoy');
    } catch {
      setError(true);
    }
  }

  return (
    <main className={estilos.pagina} data-luz={luzDe(horaDecimal(new Date()))}>
      <div className={estilos.texto}>
        <h1 className={estilos.titulo}>AdelgazApp</h1>
        <p className={estilos.frase}>Tu plan de alimentación, una comida a la vez.</p>
      </div>
      <div className={estilos.paisaje}>
        <Paisaje escala={escala} conPlantas />
      </div>
      <div className={estilos.acceso}>
        <Boton className={estilos.boton} onClick={entrar}>
          Entrar como Jose Bernal
        </Boton>
        {error && (
          <p role="alert" className={estilos.error}>
            Tu navegador no permite guardar datos. Activa el almacenamiento del sitio e intenta de nuevo.
          </p>
        )}
        <p className={estilos.nota}>
          Este es un demo con datos ficticios. No pide contraseña y no protege información: no
          escribas datos de salud reales.
        </p>
      </div>
    </main>
  );
}
