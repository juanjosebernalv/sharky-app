const HOJAS = [-98, -78, -60, -43, -27, -13, 0, 13, 27, 43, 60, 78, 98];

/** Silueta de la planta propia del páramo: tronco grueso con hojas secas y roseta erguida. */
export function Frailejon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 60 80" aria-hidden="true">
      <path d="M20 80 18 72l3 1-4-9 4 1-4-9 5 1-3-8h22l-3 8 5-1-4 9 4-1-4 9 3-1-2 8Z" />
      {HOJAS.map((giro) => (
        <path key={giro} d="M30 50C26 38 27 20 30 8c3 12 4 30 0 42Z" transform={`rotate(${giro} 30 50)`} />
      ))}
    </svg>
  );
}
