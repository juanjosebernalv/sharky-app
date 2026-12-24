import { useEffect, useState } from 'react';

/** Hora actual, renovada cada medio minuto y al volver a la pestaña. */
export function useAhora(): Date {
  const [ahora, setAhora] = useState(() => new Date());
  useEffect(() => {
    const poner = () => setAhora(new Date());
    const id = setInterval(poner, 30_000);
    document.addEventListener('visibilitychange', poner);
    return () => {
      clearInterval(id);
      document.removeEventListener('visibilitychange', poner);
    };
  }, []);
  return ahora;
}
