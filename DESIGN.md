---
name: ARVYON
description: Estudio de IA y automatización para pymes. Menos tareas manuales. Más crecimiento.
colors:
  tinta: "#05060A"
  tinta-2: "#0A0C12"
  tinta-3: "#11141D"
  tinta-4: "#181C27"
  cal: "#EEF0F3"
  cal-2: "#E3E6EC"
  papel: "#FFFFFF"
  azul: "#176BFF"
  azul-claro: "#5B95FF"
  azul-tinta: "#0F56D9"
  violeta: "#713CFF"
  violeta-claro: "#A58BFF"
  violeta-tinta: "#5B2BE0"
  ambar: "#F2B33D"
  filo-cola: "#0B9AF3"
  filo-azul: "#1782FB"
  filo-medio: "#5A5FF8"
  filo-punta: "#6B3BF6"
  texto: "#F3F4F7"
  texto-2: "#C3C8D4"
  texto-3: "#8F96A8"
  texto-osc: "#05060A"
  texto-osc-2: "#3B4050"
  texto-osc-3: "#5A6071"
  error: "#FF7A8C"
  pendiente: "#FFD84D"
  pendiente-texto: "#1A1400"
typography:
  display:
    fontFamily: "Zalando Sans Expanded, Zalando Sans Expanded Respaldo, Arial, sans-serif"
    fontSize: "min(clamp(2rem, 1rem + 4.5vw, 5.25rem), 12.5vw)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  statement:
    fontFamily: "Zalando Sans Expanded, Zalando Sans Expanded Respaldo, Arial, sans-serif"
    fontSize: "min(clamp(2rem, 1rem + 4vw, 4.5rem), 12.5vw)"
    fontWeight: 650
    lineHeight: 1.04
    letterSpacing: "-0.032em"
  headline:
    fontFamily: "Zalando Sans Expanded, Zalando Sans Expanded Respaldo, Arial, sans-serif"
    fontSize: "min(clamp(1.875rem, 1.2rem + 2.6vw, 3.5rem), 10vw)"
    fontWeight: 650
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  subhead:
    fontFamily: "Zalando Sans Expanded, Zalando Sans Expanded Respaldo, Arial, sans-serif"
    fontSize: "min(clamp(1.5rem, 1.1rem + 1.1vw, 2.25rem), 8.4vw)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Zalando Sans Expanded, Zalando Sans Expanded Respaldo, Arial, sans-serif"
    fontSize: "min(clamp(1.1875rem, 1.02rem + 0.7vw, 1.5rem), 7.8vw)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Funnel Sans, Funnel Sans Respaldo, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 1.03rem + 0.4vw, 1.3125rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Funnel Sans, Funnel Sans Respaldo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: "Funnel Sans, Funnel Sans Respaldo, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Funnel Sans, Funnel Sans Respaldo, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.35
    fontFeature: "\"tnum\" 1"
  ui:
    fontFamily: "Funnel Sans, Funnel Sans Respaldo, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.4
  micro:
    fontFamily: "Funnel Sans, Funnel Sans Respaldo, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1
rounded:
  none: "0px"
  xs: "2px"
  sm: "6px"
  md: "10px"
  pill: "999px"
spacing:
  1: "4px"
  2: "8px"
  3: "12px"
  4: "16px"
  5: "24px"
  6: "32px"
  7: "48px"
  8: "64px"
  9: "96px"
  10: "128px"
  section: "clamp(88px, 11vw, 168px)"
components:
  button-primary:
    backgroundColor: "{colors.azul}"
    textColor: "{colors.papel}"
    rounded: "{rounded.xs}"
    padding: "0 26px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.azul-tinta}"
    textColor: "{colors.papel}"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.texto}"
    rounded: "{rounded.xs}"
    padding: "0 22px"
    height: "52px"
  input:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.texto}"
    rounded: "{rounded.xs}"
    padding: "14px 16px"
  app-panel:
    backgroundColor: "{colors.tinta-3}"
    textColor: "{colors.texto}"
    rounded: "{rounded.md}"
  status-pill:
    backgroundColor: "{colors.tinta-4}"
    textColor: "{colors.texto-2}"
    rounded: "{rounded.pill}"
    padding: "3px 10px"
---

# Design System: ARVYON

## Overview

**Creative North Star: «El filo»**

Todo sale del logo: una «A» afilada cruzada por un trazo diagonal que va del azul al violeta. En la web ese trazo deja de ser decoración y pasa a ser la herramienta: tacha lo que se hacía a mano y separa el antes del después. Aparece a dos escalas, enorme cruzando la escena principal y diminuto tachando cada tarea resuelta, y nunca en otro sitio.

Alrededor del filo todo es sobrio y verificable. Las ilustraciones son fragmentos de interfaz con datos verosímiles (una bandeja, una ficha de CRM, una cita, una factura), siempre rotulados como ejemplo. El ritmo de la página alterna tres suelos: tinta casi negra, cal clara y un campo azul a sangre. Cada sección tiene una composición propia; nada se repite por inercia.

El sistema rechaza lo que define a la categoría: grafos de nodos con brillo sobre azul marino, tarjetas de cristal, degradados de fondo, halos de color, etiquetas en mayúsculas encima de cada título y rejillas de tarjetas iguales.

**Key Characteristics:**
- Un solo gesto de marca, el filo, usado con intención.
- Interfaces dibujadas en HTML/CSS/SVG con datos rotulados como ejemplo.
- Titulares anchos y geométricos que riman con el logotipo; texto estrecho y muy legible.
- Tres suelos (tinta, cal, azul) que marcan el ritmo de la página.
- Movimiento escaso y con significado: la carga de la escena principal, el recorrido de una solicitud al bajar y el interruptor de antes y después.

## Colors

Negro profundo y azul de marca, con el violeta reservado a la IA y un ámbar cálido que marca lo que todavía se hace a mano.

### Primary
- **Azul ARVYON** (#176BFF): acción principal (botones, enlaces activos), estado «resuelto» en las demos y campo de color a sangre de la sección de antes y después. Blanco sobre azul: 4,58:1.
- **Azul claro** (#5B95FF): texto y trazos azules sobre fondo oscuro (6,9:1 sobre tinta).
- **Azul tinta** (#0F56D9): texto azul y hover del botón sobre fondos claros (5,5:1 sobre cal).

### Secondary
- **Violeta ARVYON** (#713CFF): el paso de la IA en las demos (leer, entender, decidir) y la cola del filo. Nunca como fondo ni como relleno de botón.
- **Violeta claro** (#A58BFF) y **violeta tinta** (#5B2BE0): texto violeta sobre oscuro y sobre claro.

### Tertiary
- **Ámbar** (#F2B33D): solo para lo manual o pendiente («A mano», «Sin responder»). Siempre con texto tinta encima cuando es relleno (10,9:1). Es el único color cálido del sistema y por eso no se usa para nada más.

### Filo
- **Cola** (#0B9AF3), **azul** (#1782FB), **medio** (#5A5FF8) y **punta** (#6B3BF6): los colores medidos sobre el trazo del logo, de la cola a la punta. Solo existen dentro del trazo de marca (`assets/img/filo.svg`, el tachado y la imagen para redes).

### Funcional
- **Pendiente** (#FFD84D sobre #1A1400): marca los datos del titular que faltan en las páginas legales (`.todo`). Desaparece cuando se completan.

### Neutral
- **Tinta** (#05060A): suelo principal. **Tinta 2/3/4** (#0A0C12, #11141D, #181C27): capas de superficie, paneles de interfaz y estados.
- **Cal** (#EEF0F3) y **Cal 2** (#E3E6EC): suelo y líneas de las secciones claras. **Papel** (#FFFFFF): paneles de interfaz sobre cal.
- **Texto** (#F3F4F7), **Texto 2** (#C3C8D4), **Texto 3** (#8F96A8): titulares, cuerpo y secundario sobre oscuro.
- **Texto oscuro** (#05060A), **2** (#3B4050), **3** (#5A6071): lo mismo sobre claro.
- **Error** (#FF7A8C): validación del formulario sobre oscuro.

### Named Rules
**La regla del filo.** El degradado azul→violeta existe solo dentro del trazo de marca (la escena principal, el tachado y la imagen para redes). Nunca como fondo, halo, texto ni botón.

**La regla de los tres suelos.** Cada sección pisa uno de tres suelos: tinta, cal o azul. Dos secciones seguidas no comparten suelo salvo que una continúe a la otra.

## Typography

**Display Font:** Zalando Sans Expanded (con Zalando Sans Expanded Respaldo, Arial, sans-serif)
**Body Font:** Funnel Sans (con Funnel Sans Respaldo, system-ui, sans-serif)

**Character:** Una grotesca ancha y geométrica para hablar alto, de la misma familia visual que el logotipo, y una grotesca estrecha y franca para explicar. El contraste de anchura hace el trabajo que en otros sistemas hace el color.

Ambas se sirven desde `assets/fonts` como WOFF2 variables completos (sin recortar), con su licencia OFL al lado. Los «Respaldo» no son fuentes nuevas: son Arial con `size-adjust` y métricas verticales ajustadas a cada familia (119 % para la de titulares, 99,6 % y 94 % para la de texto), para que el cambio de fuente al cargar no mueva el texto.

### Hierarchy
- **Display** (700, clamp 2 → 5,25 rem, 0,98): solo el titular de la portada; en móvil ocupa tres líneas y «Más crecimiento.» nunca se parte; desde tablet, una frase por línea.
- **Statement** (650, clamp 2 → 4,5 rem, 1,04): la declaración de «Sobre nosotros». Nunca supera al titular de la portada.
- **Headline** (650, clamp 1,875 → 3,5 rem, 1,02): títulos de sección.
- **Subhead** (600, clamp 1,5 → 2,25 rem, 1,1): el índice de servicios.
- **Title** (600, clamp 1,19 → 1,5 rem, 1,15): títulos de servicio, fase, pregunta y paso.
- **Lead** (400, clamp 1,125 → 1,31 rem, 1,5): entradillas, máximo 34 em de ancho.
- **Body** (400, 1,0625 rem, 1,6): texto corrido, máximo unos 65 caracteres por línea.
- **Small** (400, 0,9375 rem, 1,55): navegación, notas y texto secundario.
- **Label** (500, 0,875 rem): rótulos de interfaz, siempre en minúscula de frase y con cifras tabulares.
- **UI** (400, 0,8125 rem) y **Micro** (600, 0,75 rem): solo dentro de las interfaces dibujadas (bandeja, agenda, facturas) y en etiquetas de estado.

Los cinco estilos en la fuente de titulares llevan además un tope proporcional al ancho (display y statement 12,5 vw, headline 10 vw, subhead 8,4 vw, title 7,8 vw). Con el texto a tamaño normal nunca actúa; con el texto del navegador ampliado al 150–200 % en un móvil, impide que la palabra más larga de cada estilo («automatización», «implementación», unos 9 em) se salga de la pantalla. Por la misma razón, en móvil los botones pueden pasar a dos líneas y las retículas de una columna usan `minmax(0, 1fr)`.

### Named Rules
**La regla sin antetítulo.** Ningún título lleva una etiqueta pequeña encima, y no hay rótulos en mayúsculas espaciadas. El título se sostiene solo.

**La regla de las cifras.** Horas, importes, referencias y fechas van siempre con cifras tabulares (`font-variant-numeric: tabular-nums`).

## Layout

Contenedor de 1280 px con márgenes laterales de clamp(20 px, 4 vw, 48 px). Retícula de 12 columnas implícita; las secciones la rompen a propósito con columnas asimétricas (5/7, 4/8) y solapes. Espaciado en base 4: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Separación vertical de sección: clamp(88 px, 11 vw, 168 px); siempre más aire encima de un título que debajo.

Cada sección tiene una composición distinta: escena a todo el ancho (portada), índice con vista previa (servicios), escenario fijo con pasos que avanzan al bajar (cómo funciona; en una columna el escenario va antes que los pasos: primero se ve y luego se explica), filas con palanca sobre campo azul (antes y después), escalera ascendente siguiendo el ángulo del filo (proceso), declaración tipográfica junto a una ilustración del enredo que corta el filo (sobre nosotros), dos columnas con título fijo (preguntas) y formulario como panel de entrada (contacto). El pie es una firma sobria sobre tinta: logotipo completo, índice de la página que arranca a la altura del panel del formulario y letra pequeña. Las páginas legales son documentos sobre cal, con el título fijo a la izquierda y el texto a 66 caracteres de ancho; los datos pendientes del titular siguen en amarillo.

Puntos de corte: 1280 px (contacto a dos columnas), 1180 px (menú completo; por debajo el CTA sigue en la barra hasta 480 px y, más estrecho, vive al pie del menú), 1024 px (la escalera del proceso pasa a lista vertical), 960 px (columnas a una), 768 px (firma e índice del pie lado a lado), 640 px (móvil). Todo se prueba de 360 a 1920 px y en horizontal en móvil.

## Elevation & Depth

Profundidad por capas, no por brillo. Las sombras siempre llevan desplazamiento y desenfoque suave; nunca hay halos de color sin desplazamiento. En la escena principal las capas lejanas se oscurecen y se desenfocan ligeramente, y cada panel tiene un filo de luz de 1 px en su borde superior, como luz rasante.

### Shadow Vocabulary
- **Panel sobre tinta** (`box-shadow: inset 0 1px 0 rgba(255,255,255,.06), 0 12px 32px -16px rgba(0,0,0,.7)`): paneles de interfaz en reposo.
- **Panel flotante** (`box-shadow: inset 0 1px 0 rgba(255,255,255,.08), 0 30px 60px -28px rgba(0,0,0,.85), 0 4px 12px -4px rgba(0,0,0,.5)`): la capa delantera de una escena.
- **Panel sobre cal** (`box-shadow: 0 1px 2px rgba(15,20,35,.06), 0 18px 36px -20px rgba(15,20,35,.28)`): interfaces sobre fondo claro.

### Named Rules
**La regla de la luz rasante.** La luz viene de arriba: borde superior 1 px más claro, sombra hacia abajo. Nada brilla desde dentro.

## Shapes

Esquinas casi rectas para el sitio (2 px en botones y campos, 0 en secciones) y redondeadas solo donde imitan una aplicación real (10 px en paneles, 6 px en etiquetas, píldoras en estados). El botón principal lleva un corte diagonal de 12 px en su esquina superior derecha, al ángulo del filo. Líneas de 1 px; las líneas de flujo se dibujan como un esquema técnico, con tramos rectos y codos de radio pequeño.

## Components

- **Botón principal:** azul ARVYON, texto blanco, 52 px de alto, esquina cortada. Hover: azul tinta y la flecha avanza 3 px. Foco: anillo de 2 px azul claro con separación de 3 px.
- **Botón secundario:** sin relleno, borde de 1 px, mismo alto. Hover: borde más claro.
- **Campos:** suelo tinta, borde de 1 px, 2 px de radio. Foco: borde azul claro y anillo de 3 px. Error: borde y mensaje en rojo claro bajo el campo.
- **Panel de interfaz (demos):** tinta 3 o papel según el suelo, 10 px de radio, borde de 1 px y sombra de su suelo. Siempre con datos verosímiles y la nota «Ejemplo ilustrativo» cerca.
- **Píldora de estado:** ámbar = a mano o pendiente; violeta = la IA trabajando; azul = resuelto.
- **Tachado de marca:** trazo fino con el degradado del filo que cruza una tarea manual al resolverse; se dibuja de izquierda a derecha.
- **Palanca (antes y después):** dos posiciones rotuladas, «Sin automatizar» y «Con ARVYON», con estado anunciado (`aria-pressed`).
- **Ilustración de «Nosotros»:** SVG propio y quieto, en un marco 3:2 sobre tinta 2. El trabajo a mano es un hilo ámbar que da vueltas; el filo lo corta y al otro lado sigue una sola línea blanca hasta un nodo azul resuelto. Es decorativa (`aria-hidden`) porque el pie de figura dice lo mismo con palabras. En alto contraste, el hilo pasa a `GrayText` y la línea a `CanvasText`. Ocupa el sitio de la foto de equipo, que no se usa por decisión del cliente.

## Do's and Don'ts

- **Sí:** usar el filo solo como herramienta (tachar, separar, cruzar la escena).
- **Sí:** mostrar el trabajo hecho con interfaces y datos concretos, rotulados como ejemplo.
- **Sí:** respetar `prefers-reduced-motion` mostrando el estado final de cada demo.
- **Sí:** animar solo `transform` y `opacity`.
- **No:** degradados azul→violeta de fondo, halos, focos radiales ni brillos.
- **No:** etiquetas en mayúsculas sobre los títulos ni una palabra del titular en otro color.
- **No:** tarjetas iguales con icono en cuadrado degradado, ni rejillas de 3–4 columnas iguales por defecto.
- **No:** numerar lo que no es una secuencia real (solo el proceso y el recorrido van numerados).
- **No:** inventar clientes, cifras, testimonios, premios ni logotipos.
- **No:** Inter, Roboto, Space Grotesk, Instrument Sans, Geist ni Plus Jakarta.
