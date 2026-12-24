export type Luz = 'amanecer' | 'dia' | 'atardecer' | 'noche';

export function luzDe(hora: number): Luz {
  if (hora >= 6 && hora < 9) return 'amanecer';
  if (hora >= 9 && hora < 16.5) return 'dia';
  if (hora >= 16.5 && hora < 18) return 'atardecer';
  return 'noche';
}
