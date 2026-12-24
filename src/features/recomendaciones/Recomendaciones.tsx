import { useRecomendaciones } from '../../data/consultas';
import { Consultas } from '../../shared/ui/Consultas';
import { Pagina } from '../../shared/ui/Pagina';
import estilos from './Recomendaciones.module.css';

export function Recomendaciones() {
  return (
    <Consultas de={[useRecomendaciones()]}>
      {({ temas }) => (
        <Pagina
          titulo="Recomendaciones"
          intro="Ideas sencillas para elegir en el supermercado, cocinar y comer por fuera."
        >
          <div className={estilos.temas}>
            {temas.map((t) => (
              <section key={t.id} className={estilos.tema}>
                <div>
                  <h2 className={estilos.titulo}>{t.titulo}</h2>
                  <p className={estilos.resumen}>{t.resumen}</p>
                </div>
                <ul className={estilos.consejos}>
                  {t.consejos.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </Pagina>
      )}
    </Consultas>
  );
}
