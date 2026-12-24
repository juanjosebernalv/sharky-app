import { Aviso } from '../shared/ui/Aviso';
import { Boton } from '../shared/ui/Boton';
import estilos from './ErrorDeRuta.module.css';

export function ErrorDeRuta() {
  return (
    <main className={estilos.pagina}>
      <Aviso
        titulo="Algo no cargó bien"
        accion={<Boton onClick={() => window.location.reload()}>Volver a cargar</Boton>}
      >
        Tus registros siguen guardados en este navegador.
      </Aviso>
    </main>
  );
}
