import { useEffect, useState } from 'react';

const medir = () => Math.min(1, Math.max(0.42, window.innerWidth / 1200));

/** En pantallas angostas caben menos montañas, para que no se vean comprimidas. */
export function useEscalaPaisaje(): number {
  const [escala, setEscala] = useState(medir);
  useEffect(() => {
    const poner = () => setEscala(medir());
    window.addEventListener('resize', poner);
    return () => window.removeEventListener('resize', poner);
  }, []);
  return escala;
}
