# AdelgazApp

Demo web para seguir con calma un plan de alimentación: el día, los intercambios, las compras y el progreso entre controles.

**Todos los datos son ficticios.** El paciente de ejemplo es Jose Bernal. El login es simulado y no protege nada. No subas historias clínicas, PDF ni datos de personas reales.

## Empezar

Necesitas Node 22.12 o superior. El archivo `.nvmrc` pide Node 24.

```bash
nvm use
```

```bash
npm install
```

```bash
npm run dev
```

## Comandos

| Comando | Qué hace |
|---|---|
| `npm run dev` | Abre el demo en desarrollo |
| `npm run build` | Revisa los tipos y genera el sitio en `dist/` |
| `npm test` | Pruebas de reglas, datos y la pantalla Hoy |
| `npm run e2e` | Recorridos y accesibilidad en celular y escritorio |
| `npm run capturas` | Capturas de cada pantalla; requiere `npm run preview -- --port 4173` |

## Dónde está cada cosa

| Carpeta | Contenido |
|---|---|
| `public/data` | JSON ficticios |
| `src/styles` | Colores, tipografía y luz del paisaje |
| `src/features` | Una carpeta por sección; cada componente con su `.module.css` |
| `src/domain` | Esquemas y reglas, sin React |
| `src/data` | Lectura de JSON y guardado en el navegador |
| `src/shared` | Componentes comunes |

Los estilos usan Tailwind con `@apply` dentro de archivos CSS. Los componentes no llevan clases de Tailwind.

El [plan](docs/PLAN.md) explica el alcance y las decisiones.
