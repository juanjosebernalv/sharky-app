import { X } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link } from 'react-router';
import { useActualizarDiario, useCompras, useDiario } from '../../data/consultas';
import { agregarCompra, marcarCompra, nuevaLista, quitarCompra } from '../../domain/diario';
import { Aviso } from '../../shared/ui/Aviso';
import { Boton } from '../../shared/ui/Boton';
import { Consultas } from '../../shared/ui/Consultas';
import { Pagina } from '../../shared/ui/Pagina';
import estilos from './Compras.module.css';

export function Compras() {
  const guardar = useActualizarDiario();
  const [soloPendientes, setSoloPendientes] = useState(false);
  const [confirmar, setConfirmar] = useState(false);
  const [nuevo, setNuevo] = useState('');

  function agregar(e: FormEvent) {
    e.preventDefault();
    const nombre = nuevo.trim();
    if (!nombre) return;
    guardar.mutate(agregarCompra(`propio-${Date.now()}`, nombre), { onSuccess: () => setNuevo('') });
  }

  return (
    <Consultas de={[useCompras(), useDiario()]}>
      {(lista, diario) => {
        const marcados = new Set(diario.compras.marcados);
        const categorias = [
          ...lista.categorias,
          ...(diario.compras.propios.length
            ? [{ id: 'propios', nombre: 'Agregados por ti', productos: diario.compras.propios }]
            : []),
        ];
        const productos = categorias.flatMap((c) => c.productos);
        const listos = productos.filter((p) => marcados.has(p.id)).length;
        const visibles = categorias
          .map((c) => ({
            ...c,
            productos: soloPendientes ? c.productos.filter((p) => !marcados.has(p.id)) : c.productos,
          }))
          .filter((c) => c.productos.length > 0);

        return (
          <Pagina
            titulo="Compras"
            intro={
              <>
                Lo que necesitas para los cuatro menús. Antes de elegir marcas, mira las{' '}
                <Link to="/recomendaciones" className={estilos.enlace}>recomendaciones</Link>.
              </>
            }
          >
            <div className={estilos.barra}>
              <p role="status" className={estilos.cuenta}>
                <strong>{listos}</strong> de {productos.length} en el carrito
              </p>
              <label className={estilos.filtro}>
                <input
                  type="checkbox"
                  className={estilos.casilla}
                  checked={soloPendientes}
                  onChange={(e) => setSoloPendientes(e.target.checked)}
                />
                Ver solo lo que falta
              </label>
            </div>

            {guardar.isError && (
              <Aviso titulo="No pudimos guardar el cambio">Intenta de nuevo.</Aviso>
            )}
            {visibles.length === 0 && (
              <Aviso tono="neutro" titulo="Ya tienes todo en el carrito">
                Quita el filtro para ver la lista completa.
              </Aviso>
            )}

            <div className={estilos.categorias}>
              {visibles.map((c) => (
                <fieldset key={c.id} className={estilos.categoria}>
                  <legend className={estilos.nombre}>{c.nombre}</legend>
                  <ul className={estilos.productos}>
                    {c.productos.map((p) => (
                      <li key={p.id} className={estilos.fila}>
                        <label className={estilos.producto}>
                          <input
                            type="checkbox"
                            className={estilos.casilla}
                            checked={marcados.has(p.id)}
                            onChange={(e) => guardar.mutate(marcarCompra(p.id, e.target.checked))}
                          />
                          <span>{p.nombre}</span>
                        </label>
                        {c.id === 'propios' && (
                          <button
                            type="button"
                            className={estilos.quitar}
                            aria-label={`Quitar ${p.nombre}`}
                            onClick={() => guardar.mutate(quitarCompra(p.id))}
                          >
                            <X aria-hidden />
                          </button>
                        )}
                      </li>
                    ))}
                  </ul>
                </fieldset>
              ))}
            </div>

            <form className={estilos.agregar} onSubmit={agregar}>
              <label className={estilos.campo}>
                Agregar un producto
                <input
                  className={estilos.entrada}
                  value={nuevo}
                  maxLength={60}
                  onChange={(e) => setNuevo(e.target.value)}
                />
              </label>
              <Boton type="submit" variante="secundario" disabled={!nuevo.trim()}>Agregar</Boton>
            </form>

            {listos > 0 && (
              <div className={estilos.reinicio}>
                {confirmar ? (
                  <>
                    <p>Se quitarán las marcas de {listos} {listos === 1 ? 'producto' : 'productos'}.</p>
                    <Boton
                      onClick={() => guardar.mutate(nuevaLista, { onSuccess: () => setConfirmar(false) })}
                    >
                      Empezar lista nueva
                    </Boton>
                    <Boton variante="texto" onClick={() => setConfirmar(false)}>Cancelar</Boton>
                  </>
                ) : (
                  <Boton variante="texto" onClick={() => setConfirmar(true)}>Empezar lista nueva</Boton>
                )}
              </div>
            )}
          </Pagina>
        );
      }}
    </Consultas>
  );
}
