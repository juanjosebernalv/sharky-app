---
name: AdelgazApp
description: El plan de alimentación como un paisaje de páramo que se recorre, sin metas ni calificaciones.
colors:
  niebla: "oklch(0.962 0.012 205)"
  nube: "oklch(0.993 0.004 205)"
  bruma: "oklch(0.915 0.022 205)"
  linea: "oklch(0.85 0.026 205)"
  borde: "oklch(0.58 0.045 205)"
  tinta: "oklch(0.27 0.045 205)"
  tinta-suave: "oklch(0.44 0.04 205)"
  pino: "oklch(0.42 0.072 192)"
  pino-hondo: "oklch(0.3 0.055 198)"
  pino-claro: "oklch(0.89 0.045 190)"
  frailejon: "oklch(0.86 0.14 95)"
  arcilla: "oklch(0.47 0.12 35)"
  arcilla-clara: "oklch(0.94 0.03 40)"
typography:
  display:
    fontFamily: "'Alegreya Sans', 'Gill Sans', 'Segoe UI', sans-serif"
    fontSize: "2.625rem"
    fontWeight: 800
    lineHeight: 1.05
  headline:
    fontFamily: "'Alegreya Sans', 'Gill Sans', 'Segoe UI', sans-serif"
    fontSize: "2rem"
    fontWeight: 800
    lineHeight: 1.12
  title:
    fontFamily: "'Alegreya Sans', 'Gill Sans', 'Segoe UI', sans-serif"
    fontSize: "1.5625rem"
    fontWeight: 700
    lineHeight: 1.25
  subtitle:
    fontFamily: "'Alegreya Sans', 'Gill Sans', 'Segoe UI', sans-serif"
    fontSize: "1.3125rem"
    fontWeight: 700
    lineHeight: 1.35
  body:
    fontFamily: "'Alegreya Sans', 'Gill Sans', 'Segoe UI', sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "'Alegreya Sans', 'Gill Sans', 'Segoe UI', sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.4
  caption:
    fontFamily: "'Alegreya Sans', 'Gill Sans', 'Segoe UI', sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.35
rounded:
  md: "0.375rem"
  control: "0.625rem"
  panel: "1rem"
  full: "9999px"
spacing:
  "1": "0.25rem"
  "3": "0.75rem"
  "5": "1.25rem"
  "10": "2.5rem"
  "12": "3rem"
components:
  button-primary:
    backgroundColor: "{colors.pino}"
    textColor: "{colors.nube}"
    rounded: "{rounded.control}"
    padding: "8px 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.pino-hondo}"
  button-secondary:
    backgroundColor: "{colors.nube}"
    textColor: "{colors.pino-hondo}"
    rounded: "{rounded.control}"
    padding: "8px 20px"
    height: "44px"
  button-secondary-hover:
    backgroundColor: "{colors.pino-claro}"
  button-text:
    textColor: "{colors.pino}"
    padding: "8px"
    height: "44px"
  button-text-hover:
    textColor: "{colors.pino-hondo}"
  registro-opcion:
    backgroundColor: "{colors.nube}"
    textColor: "{colors.pino-hondo}"
    rounded: "{rounded.control}"
    height: "48px"
  registro-opcion-pressed:
    backgroundColor: "{colors.pino}"
    textColor: "{colors.nube}"
  input:
    backgroundColor: "{colors.nube}"
    textColor: "{colors.tinta}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "0 12px"
    height: "44px"
  segmented-item:
    textColor: "{colors.tinta-suave}"
    rounded: "{rounded.md}"
    height: "44px"
  segmented-item-active:
    backgroundColor: "{colors.nube}"
    textColor: "{colors.pino-hondo}"
  nav-link:
    backgroundColor: "{colors.pino-hondo}"
    textColor: "{colors.pino-claro}"
    rounded: "{rounded.control}"
    height: "48px"
  nav-link-hover:
    backgroundColor: "{colors.pino}"
  nav-link-active:
    backgroundColor: "{colors.pino-claro}"
    textColor: "{colors.pino-hondo}"
  hora-proxima:
    backgroundColor: "{colors.frailejon}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.md}"
    width: "80px"
  chip-menu-de-hoy:
    backgroundColor: "{colors.frailejon}"
    textColor: "{colors.tinta}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "4px 16px"
  chip-estado:
    backgroundColor: "{colors.pino-claro}"
    textColor: "{colors.pino-hondo}"
    rounded: "{rounded.full}"
    padding: "4px 12px"
  panel-grafica:
    backgroundColor: "{colors.nube}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.panel}"
    padding: "28px"
---

# Design System: AdelgazApp

## Overview

**Creative North Star: "El páramo al amanecer"**

El día es un paisaje que se recorre, no una meta que se cumple. En Hoy, un horizonte de montañas ocupa todo el ancho: el sol marca la hora y cada comida es un punto sobre la ladera. Las demás secciones conservan una franja baja del mismo paisaje, con la misma luz, para que toda la app ocurra en el mismo lugar y a la misma hora.

Debajo del horizonte el tono es práctico. Las listas van escritas sobre la niebla, separadas por líneas finas, con texto grande y medidas caseras en negrita. Se leen de pie y a un brazo de distancia. La calma sale del aire, del verde azul frío y de tener un solo acento cálido en la interfaz, no de adornos.

El mundo rechaza anillos de progreso, rachas, tableros de calorías y rojos que juzguen lo que la persona comió o pesó. Registrar «Hoy no» tiene el mismo peso visual que registrar «La seguí».

**Key Characteristics:**
- Paisaje de montañas en capas, con luz que cambia según la hora en toda la app.
- Fondo de niebla fría y clara; pino hondo en la navegación de escritorio.
- Un solo acento cálido, el amarillo frailejón, reservado para el ahora.
- Listas abiertas con líneas finas; un único panel blanco, el de la gráfica de Progreso.
- Una sola familia humanista, Alegreya Sans, en tamaños generosos.
- Superficies planas, sin sombras.

## Colors

Una paleta fría de niebla y pino, interrumpida por una sola flor amarilla. Los valores viven en `src/styles/tokens.css`; la luz del paisaje, en `src/styles/paisaje.css`.

### Primary
- **Pino** (`pino`, oklch(0.42 0.072 192)): acción y selección. Botón primario, enlaces, registro marcado, casilla marcada, línea de la gráfica y anillo de foco.
- **Pino hondo** (`pino-hondo`, oklch(0.3 0.055 198)): barra lateral de escritorio, texto de botones secundarios y de elementos seleccionados, hover del botón primario.
- **Pino claro** (`pino-claro`, oklch(0.89 0.045 190)): sección activa en la navegación, hover de controles claros, etiqueta de comida registrada, agua en los vasos y texto sobre pino hondo.

### Secondary
- **Amarillo frailejón** (`frailejon`, oklch(0.86 0.14 95)): el ahora. Sol, punto y hora de la próxima comida, y etiqueta «Es tu menú de hoy». Cuando lleva texto encima, va en tinta.

### Tertiary
- **Arcilla** (`arcilla`, oklch(0.47 0.12 35)) y **Arcilla clara** (`arcilla-clara`, oklch(0.94 0.03 40)): texto y fondo de los avisos de falla del sistema, como no poder cargar o guardar.

### Neutral
- **Niebla** (`niebla`, oklch(0.962 0.012 205)): fondo de toda la app.
- **Nube** (`nube`, oklch(0.993 0.004 205)): interior de controles, barra inferior del celular, panel de la gráfica y texto sobre pino.
- **Bruma** (`bruma`, oklch(0.915 0.022 205)): hover de filas, riel de los selectores segmentados, aviso neutro y barras de carga.
- **Línea** (`linea`, oklch(0.85 0.026 205)): separadores de listas y tablas. No delimita controles.
- **Borde** (`borde`, oklch(0.58 0.045 205)): contorno de botones secundarios, campos, casillas y vasos. Contraste de 3,8:1 sobre niebla.
- **Tinta** (`tinta`, oklch(0.27 0.045 205)): texto principal.
- **Tinta suave** (`tinta-suave`, oklch(0.44 0.04 205)): horas, gramos, descripciones y ayudas. Contraste de 6,9:1 sobre niebla.

### Luz del paisaje

El cielo, cinco tonos de ladera y la niebla entre capas cambian con la hora. Estos son los extremos de cada luz; la escala completa está en `src/styles/paisaje.css`.

| Luz | Horas | Cielo alto | Cielo bajo | Ladera del frente |
|---|---|---|---|---|
| Amanecer | 6 a 9 | oklch(0.86 0.045 235) | oklch(0.95 0.055 88) | oklch(0.42 0.072 192) |
| Día | 9 a 16:30 | oklch(0.87 0.045 222) | oklch(0.955 0.018 205) | oklch(0.42 0.072 192) |
| Atardecer | 16:30 a 18 | oklch(0.8 0.055 255) | oklch(0.9 0.07 65) | oklch(0.42 0.072 192) |
| Noche | 18 a 6 | oklch(0.27 0.055 250) | oklch(0.46 0.06 235) | oklch(0.265 0.047 202) |

De noche el sol pasa a ser una luna pálida, oklch(0.95 0.03 97), y el texto sobre el cielo cambia de tinta a nube.

### Named Rules
**The Ahora Rule.** El amarillo frailejón señala el momento presente: el sol, la próxima comida y el menú de hoy. Fuera de eso solo aparece como señal pasajera del sistema: selección de texto y foco sobre superficies oscuras. Si un elemento amarillo no responde «¿qué es ahora?», cambia de color.

**The Sin Juicio Rule.** Ningún color califica una comida, una medida ni un cambio de peso. La arcilla se usa solo cuando falla la app, y los tres estados de registro comparten el mismo estilo.

**The Luz Rule.** Todo paisaje recibe `data-luz` según la hora: el horizonte de Hoy, la franja de las demás secciones y la entrada. Esa luz no sale del paisaje; los controles y las listas conservan siempre la paleta clara.

## Typography

**Display Font:** Alegreya Sans (con Gill Sans, Segoe UI y sans-serif de respaldo)
**Body Font:** Alegreya Sans, la misma familia
**Label/Mono Font:** Alegreya Sans; no hay fuente monoespaciada

Una sola familia humanista, de trazo caligráfico, da calidez sin perder claridad. La jerarquía sale del tamaño y del peso (400, 500, 700 y 800), sin mayúsculas sostenidas ni tracking modificado.

### Hierarchy
- **Display** (800, 2.625rem, 1.05): fecha de Hoy y título de sección desde 1024 px. También el nombre en la entrada, que crece a 3.5rem desde 640 px.
- **Headline** (800, 2rem, 1.12): fecha de Hoy y título de sección por debajo de 1024 px.
- **Title** (700, 1.5625rem, 1.25): subtítulos de sección, nombre del menú y cifra destacada dentro de una frase.
- **Subtitle** (700, 1.3125rem, 1.35): tiempos de comida, categorías de compras y valores de la gráfica. En peso 400, la frase que acompaña la fecha.
- **Body** (400, 1.125rem, 1.5): texto general y alimentos. La medida casera va en negrita. Los párrafos se limitan a 60 o 62 caracteres.
- **Label** (700, 1rem, 1.4): etiquetas de campos, horas y medidas de Progreso. En peso 400 y tinta suave, gramos y ayudas.
- **Caption** (500, 0.875rem, 1.35): navegación del celular, horas del horizonte y unidades. Es el tamaño mínimo.

### Named Rules
**The Medida de Casa Rule.** La medida casera va primero y en negrita; los gramos la siguen en tamaño label y tinta suave. Nunca al revés.

**The Cifras Alineadas Rule.** Todos los números usan cifras de altura uniforme (`lining-nums`); en horas de la lista, gramos en columna y tablas se suma `tabular-nums`.

## Layout

El contenido vive en una columna centrada de 64rem como máximo, con márgenes laterales de 20 px que pasan a 40 px desde 1024 px. La cabecera de Hoy y la franja de las demás secciones rompen esa columna y ocupan todo el ancho disponible.

- **Navegación:** hasta 1023 px, barra inferior fija con cinco destinos. Desde 1024 px, columna lateral de 15rem con siete. En el celular, Intercambios y Recomendaciones dejan marcada la sección desde la que se llega: Mi plan y Compras.
- **Paisaje:** el horizonte de Hoy mide 160 px de alto en celular y 224 px en escritorio, debajo de la fecha. La franja de las demás secciones mide 56 y 80 px.
- **Hoy:** una columna en celular; desde 1024 px, comidas a la izquierda y una columna de 16rem para el agua.
- **Listas largas:** Compras se reparte en dos columnas desde 640 px e Intercambios desde 1024 px. Mi plan y Recomendaciones ponen el título a la izquierda y el detalle a la derecha desde 768 px.
- **Ritmo:** base de 4 px. Las filas interactivas miden al menos 48 px, y 64 px en las comidas de Hoy; 12 px separan elementos vecinos y entre 40 y 48 px separan bloques.
- **Áreas táctiles:** 44 px como mínimo en botones, campos y enlaces de lista.

## Elevation & Depth

No hay sombras. La profundidad existe solo en el paisaje, donde las montañas se funden hacia su base como si hubiera niebla entre capas. En la interfaz, los planos se distinguen por tono: niebla de fondo, bruma para hover y rieles, nube para lo que se toca. La barra inferior y la barra fija de Compras se separan con una línea de 1 px.

### Named Rules
**The Lista sobre Niebla Rule.** Las listas y tablas se escriben directamente sobre el fondo con líneas de 1 px. El único panel blanco es el de la gráfica de Progreso, porque allí se lee una figura y no una lista.

## Shapes

Las formas de la interfaz son suaves y las del paisaje, orgánicas.

- **Controles** (10 px): botones, campos, riel segmentado y enlaces de la barra lateral.
- **Interior de un control** (6 px): opción segmentada y hora de la próxima comida.
- **Paneles y avisos** (16 px).
- **Círculos y píldoras:** sol, puntos del día, botones de agua y etiquetas de estado.
- **Trazos:** 1 px en líneas y contornos, 1.5 px en casillas, 2 px en puntos del horizonte y en la gráfica.
- **Iconos:** Lucide de trazo, a 20 o 24 px. En la navegación siempre acompañan un texto.
- **Paisaje:** cuatro capas de montaña generadas en SVG, con siluetas de frailejón en Hoy y en la entrada. En pantallas angostas caben menos montañas, para que no se compriman.

## Components

Los estilos de cada componente viven en su propio archivo `.module.css`. Tailwind v4 se usa solo mediante `@apply`, con `@reference` a `src/styles/app.css`; el TSX no lleva clases de Tailwind.

### Buttons
Tranquilos y firmes: planos, en negrita, sin movimiento al presionar.
- **Shape:** esquinas suaves (10 px), alto mínimo de 44 px y relleno de 8 por 20 px.
- **Primary:** pino con texto nube; hover en pino hondo.
- **Secondary:** nube con borde de 1 px y texto pino hondo; hover en pino claro.
- **Text:** pino con subrayado de 1 px a 4 px del texto; en hover el subrayado pasa a 2 px. Es la forma de «Cambiar» y de las acciones menores.
- **Focus:** contorno pino de 3 px separado 2 px. Sobre la barra lateral y el horizonte el contorno es frailejón; en el botón de entrada, nube.
- **Disabled:** opacidad de 55 % y cursor no permitido.
- **Transición:** color en 200 ms.

### Registro de comida
Tres opciones iguales en una fila: «La seguí», «La adapté» y «Hoy no».
- **Style:** contorno, fondo y texto del botón secundario, a 48 px de alto, en tres columnas con 8 px entre ellas.
- **Selected:** pino con texto nube, idéntico en las tres. Tocar de nuevo quita el registro.

### Chips
- **Estado:** píldora pino claro con texto pino hondo; dice cómo se registró la comida.
- **Menú de hoy:** píldora frailejón con texto en tinta; aparece solo en el menú vigente.

### Cards / Containers
- **Panel de la gráfica:** nube, 16 px de radio y relleno de 16 px, o 28 px desde 640 px. Sin borde ni sombra.
- **Avisos:** 16 px de radio y relleno de 16 por 20 px. Arcilla clara para fallas y bruma para mensajes neutros, con título y, si la hay, una acción.
- **Todo lo demás:** listas abiertas sobre niebla.

### Inputs / Fields
- **Style:** fondo nube, borde de 1 px, 10 px de radio y alto mínimo de 44 o 48 px. La etiqueta va siempre visible, encima o al lado.
- **Select:** nativo, con flecha propia de trazo pino hondo.
- **Checkbox:** 20 px, 5 px de radio; marcada, se llena de pino con un visto blanco. En Compras, el nombre del producto también la marca.
- **Producto comprado:** texto tachado en tinta suave.

### Selector segmentado
Riel bruma con 4 px de relleno; la opción activa pasa a nube con texto pino hondo. Se usa para los cuatro días del plan y las tres medidas de Progreso.

### Navigation
- **Escritorio:** columna pino hondo, icono y texto en pino claro, 48 px por enlace. Hover en pino; activa en pino claro con texto pino hondo y negrita.
- **Celular:** barra nube con línea superior, icono sobre texto y 64 px de alto. La sección activa lleva una píldora pino claro detrás del icono.

### Horizonte
La pieza que identifica la app. El sol, o la luna de noche, se ubica según la hora real, y cada comida es un botón sobre la ladera.
- **Pendiente:** círculo pino hondo con borde nube.
- **Próxima:** círculo frailejón lleno.
- **Registrada:** círculo nube con un visto.
- **Comportamiento:** tocar un punto abre esa comida en la lista y lleva el foco a ella. El nombre accesible incluye comida, hora y estado.
- **Motion:** el sol se desplaza en 1 s con `cubic-bezier(0.22, 1, 0.36, 1)`.

### Comida del día
Fila desplegable de al menos 64 px con hora, nombre, plato y flecha. La próxima se muestra abierta y su hora va sobre frailejón. Al abrir aparecen primero el registro y luego las porciones, cada una con «Cambiar» si tiene alternativas de su mismo grupo.

### Agua
Dos botones redondos de 48 px alrededor de la cuenta y una fila de vasos con contorno. Cada vaso se llena con pino claro desde abajo en 400 ms. Es un conteo, sin celebración al completarlo.

### Gráfica de progreso
Una línea pino de 2 px entre controles, con cada valor y fecha rotulados y sin eje vertical. La precede una frase que explica la cifra; la tabla completa queda debajo, sobre niebla.

## Do's and Don'ts

### Do:
- **Do** reservar `frailejon` para el ahora: sol, próxima comida y menú de hoy.
- **Do** separar filas con líneas de 1 px en `linea` directamente sobre `niebla`.
- **Do** usar `borde` en el contorno de botones, campos y casillas; `linea` es demasiado tenue para eso.
- **Do** dar a los tres estados de registro el mismo tamaño, forma y color.
- **Do** mostrar la medida casera en negrita antes de los gramos.
- **Do** mantener áreas táctiles de 44 px o más y el foco visible de 3 px.
- **Do** pasar `data-luz` a todo paisaje nuevo, para que la hora sea la misma en cada pantalla.
- **Do** escribir los estilos en el `.module.css` del componente con `@apply`, y los colores y la tipografía compartidos en `src/styles/tokens.css`.
- **Do** respetar `prefers-reduced-motion`: `base.css` reduce animaciones y transiciones a 0.01 ms.

### Don't:
- **Don't** usar anillos de progreso, rachas, medallas ni tableros de calorías.
- **Don't** usar rojo, verde o arcilla para juzgar una comida, un peso o una tendencia.
- **Don't** meter listas o tablas en tarjetas blancas; el panel `nube` es de la gráfica de Progreso.
- **Don't** agregar sombras; la separación es por tono o por línea.
- **Don't** escribir clases de Tailwind en TSX.
- **Don't** usar texto de menos de 0.875rem ni `frailejon` como color de texto sobre `niebla` (contraste de 1,4:1).
- **Don't** llevar los colores de `data-luz` a controles, listas o navegación.
