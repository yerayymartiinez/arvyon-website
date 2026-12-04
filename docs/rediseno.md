# Rediseño visual de ARVYON — auditoría y dirección

Documento de trabajo del rediseño (diciembre de 2026). Recoge la auditoría de la web anterior, las tres direcciones que se plantearon y por qué se eligió una. El sistema resultante está en [`DESIGN.md`](../DESIGN.md).

---

## 1. Auditoría de la web anterior

Capturas reales a 390, 820 y 1440 px (página completa y primer pantallazo), además de 844 × 390 en horizontal.

**Lo que funcionaba y se conserva**

- El titular «Menos tareas manuales. Más crecimiento.» es directo y fuerte.
- La idea de la demo (una solicitud entra y sale resuelta) explica el servicio mejor que cualquier párrafo.
- El interruptor «Sin automatizar / Con ARVYON» es una buena interacción: deja comparar en vez de prometer.
- Proceso con entregable por fase, preguntas frecuentes útiles y un formulario sólido (consentimiento, validación, campo trampa).

**Lo genérico, plano o flojo**

1. **Una sola composición repetida.** Casi todas las secciones son «título grande arriba a la izquierda + párrafo gris + contenido debajo». El ritmo no cambia en toda la página.
2. **Todo es texto sobre negro azulado.** Solo hay una sección clara y ninguna de color. Sin imagen, sin producto, sin materia: la página no se ve, se lee.
3. **La demo parece un esquema, no un producto.** Cajas idénticas con icono y dos líneas, unidas por curvas finas. No hay nada que un dueño de pyme reconozca como suyo (un WhatsApp de un cliente, una factura, una cita).
4. **La identidad se queda en el logo.** El trazo diagonal del logo aparece solo como una franja translúcida arriba a la derecha. El degradado azul→violeta se usa como relleno de botones, que es exactamente el tic decorativo que hay que evitar.
5. **Tipografía sin relación con la marca.** Bricolage Grotesque (estrecha, con remates de tinta) no tiene nada que ver con el logotipo, ancho y geométrico. Además se ha vuelto muy habitual en webs generadas.
6. **Copy de relleno en varios puntos.** «Soluciones tecnológicas diseñadas para transformar la forma en que trabaja tu negocio», «un método claro y eficiente para transformar tus procesos», «Soluciones a medida / Tecnología accesible / Soporte continuo» son frases que valen para cualquier agencia.
7. **Servicios planos.** Cuatro filas iguales con icono de trazo y un «Por ejemplo» con barra lateral de color (otro tic). Ningún servicio se ve.
8. **Proceso en cuatro columnas iguales** con números huecos: el patrón más visto de la categoría.
9. **Antes y después sin contraste visual.** El interruptor cambia un texto por otro; a la derecha queda medio ancho vacío y nada transmite el alivio de pasar a automático.
10. **Móvil y horizontal.** En 390 px la demo empieza por debajo del primer pantallazo y las tarjetas se reducen a iconos con una palabra. En 844 × 390 el titular ocupa toda la pantalla y no se ve ningún botón.
11. **El logotipo de la cabecera es un PNG de 95 KB** mostrado a 30 px de alto: el «AI & Automation Studio» es ilegible.
12. **La demo en bucle no se puede pausar** (WCAG 2.2.2 exige poder detener el movimiento automático que dura más de cinco segundos).

---

## 2. Tres direcciones

Antes de elegir se listaron siete mundos visuales del día a día de un dueño de pyme, ordenados por resonancia: (1) la lista de tareas que se tacha, (2) la propia interfaz de bandeja, CRM y agenda, (3) el registro de entrada y salida con sello, (4) el plano de metro, (5) el panel de salidas de una estación, (6) el tique del TPV y (7) el cuadro eléctrico de automáticos. El sorteo de impeccable asignó el nº 7 para romper el sesgo del primer puesto (el servicio de sorteo no era accesible desde este entorno, así que corrió en modo degradado, sin rivales de catálogo). Se desarrollaron tres direcciones realmente distintas: la nº 1, la nº 3 y la nº 7.

### A · «Filo»: el trazo que tacha

El gesto del logo, el trazo diagonal que cruza la «A», se convierte en la herramienta de la página: tacha las tareas manuales y separa el antes del después. Todo lo demás es sobrio, preciso y real: fragmentos de interfaz con datos verosímiles.

- **Paleta:** Tinta `#05060A` (fondo principal), Cal `#EEF0F3` (secciones claras), Azul ARVYON `#176BFF` (acción y campo de color a sangre), Violeta ARVYON `#713CFF` (solo el paso de la IA y la cola del trazo), Ámbar `#F2B33D` (lo que hoy se hace a mano).
- **Tipografía:** Zalando Sans Expanded para titulares (ancha y geométrica, rima con el logotipo) y Funnel Sans para texto e interfaz (más estrecha, cifras tabulares limpias).
- **Composición del primer pantallazo:**

```
┌───────────────────────────────────────────────────────────────────────┐
│ [A ARVYON]          Servicios  Cómo funciona  …   [Solicitar presupuesto]│
│                                                                       │
│ Menos tareas manuales.                                                │
│ Más crecimiento.                    Diseñamos sistemas… [Solicitar] [Ver]│
│                                                                       │
│ ┌ Entra ──────────────┐                          ╱‾‾ (cola violeta)    │
│ │ ✉ Marta · Presup… ──┼──┐   ┌ La IA entiende ┐ ╱   ┌ Sale ─────────┐  │
│ │ ◯ Laura · ¿hueco…  ─┼──┼──▶│ Cita · jueves  │╱───▶│ Agenda 17:30 ✓│  │
│ │ ▤ Pedido #2047    ──┼──┘   └────────────────┘     │ Factura ✓     │  │
│ └─────────────────────┘        ╱ (trazo azul)       └───────────────┘  │
└───────────────────────────────────────────────────────────────────────┘
```

- **Elemento memorable:** el trazo de la marca cruza la escena y, a su paso, cada solicitud queda tachada en la bandeja y aparece resuelta al otro lado.
- **Tono:** decidido, preciso, tranquilo.
- **Contra los tics de IA:** el degradado azul→violeta existe solo dentro del trazo (es el material del logo), nunca como fondo, halo ni botón. Sin tarjetas iguales: cada fragmento es una interfaz distinta. Sin etiquetas en mayúsculas. Riesgo: que el negro con azul derive en «web oscura de IA» → se compensa con un campo azul a sangre, secciones claras y cero brillos.
- **Contra la identidad:** es la que más sale del logo. Usa su gesto, sus colores y su anchura de letra.

### B · «Registro»: entrada y salida

Toda oficina española sella lo que entra y lo que sale con número y fecha. Cada solicitud recibe su asiento de registro y sale sellada como resuelta.

- **Paleta:** Papel `#F6F7F9` (fondo principal), Tinta `#0A0B0F`, Tinta de sello azul `#176BFF`, Tinta de sello violeta `#713CFF`, Carbón `#1B1E2B` (secciones oscuras, como el papel de calco).
- **Tipografía:** Archivo ancho para titulares (robusta, administrativa) y Golos Text para texto.
- **Composición del primer pantallazo:**

```
┌───────────────────────────────────────────────────────────────────────┐
│ ARVYON                                         [Solicitar presupuesto] │
│ Menos tareas manuales.         ┌──────────────────────────┐            │
│ Más crecimiento.               │ Registro de entrada 0347 │ ← sello    │
│                                │ Correo · 09:02 · Marta   │   azul     │
│ Diseñamos sistemas…            │ «Presupuesto reforma…»   │            │
│ [Solicitar presupuesto]        │      ╔══ RESUELTO ══╗    │ ← sello    │
│                                │      ╚═ 09:03 ══════╝    │   violeta  │
│                                └──────────────────────────┘            │
└───────────────────────────────────────────────────────────────────────┘
```

- **Elemento memorable:** el sello que cae sobre cada documento con su número y su hora.
- **Tono:** ordenado, tranquilizador.
- **Contra los tics de IA:** evita el negro con neón, pero los sellos y el papel tienden a la nostalgia de atrezo y rozan el tópico de «papel crema».
- **Contra la identidad:** débil. El logo vive sobre negro y su letra es futurista; además, el registro de entrada evoca la lentitud de la administración, lo contrario de lo que vende ARVYON.

### C · «Instalación»: el cuadro de automáticos (asignada por el sorteo)

ARVYON como el instalador que deja el negocio cableado. Cada tarea es un interruptor del cuadro con su etiqueta escrita; pasarla a automático es bajar la palanca.

- **Paleta:** Carcasa grafito `#121418`, Módulo `#2A2E37`, Blanco técnico `#E9EBEF`, Azul `#176BFF` (posición automático), Violeta `#713CFF` (la corriente de la IA), Ámbar piloto `#FFB547` (posición manual).
- **Tipografía:** Hubot Sans ancha para titulares (técnica) y Onest para texto.
- **Composición del primer pantallazo:**

```
┌───────────────────────────────────────────────────────────────────────┐
│ ARVYON                                         [Solicitar presupuesto] │
│ Menos tareas manuales. Más crecimiento.                                │
│ ┌──────────────────────── cuadro ─────────────────────────┐            │
│ │ [▮] Consultas  [▮] Datos  [▯] Facturas  [▯] Citas  [▯]   │ manual/auto│
│ │  auto           auto       manual        manual          │            │
│ └──────────────── esquema unifilar debajo ─────────────────┘            │
└───────────────────────────────────────────────────────────────────────┘
```

- **Elemento memorable:** las palancas que pasan una a una de «manual» a «automático».
- **Tono:** técnico, de oficio.
- **Contra los tics de IA:** original y nada habitual en la categoría.
- **Contra la identidad y el brief:** falla en dos hechos concretos. Un cuadro eléctrico reparte o corta corriente, no recibe una solicitud y la lleva resuelta a otra herramienta, así que no puede contar la idea que el brief obliga a mantener («una solicitud entra y sale resuelta»). Y en España «saltar el automático» significa que algo ha fallado. El trazo del logo tampoco tiene sitio en un cuadro.

---

## 3. Elección: «Filo»

Se construye la dirección A. Es la única que nace del propio logo, cuenta el mecanismo del servicio (lo manual se tacha, lo resuelto aparece) y une el titular fijo con la escena: «Menos tareas manuales» se ve, no solo se lee. La asignación del sorteo (C) se descarta por los dos motivos de hecho de arriba, pero su disciplina se incorpora a A:

- **Del cuadro (C):** un vocabulario de estado físico y legible. El interruptor de antes y después se comporta como una palanca real con dos posiciones rotuladas, y las líneas de flujo se dibujan como un esquema técnico (trazo fino, ángulos limpios, nodos claros) en vez de curvas con brillo.
- **Del registro (B):** cada solicitud de la demo lleva su hora y su referencia en cifras tabulares, como un asiento, lo que da verosimilitud sin inventar datos del negocio.

Si al construirla resultara genérica, el plan era cambiarla. Las comprobaciones con capturas de cada fase están en el historial de commits.

---

## 4. Resultado y entrega

El rediseño está en la rama `redesign-web`, sin fusionar con `main` y sin publicar. Cada fase es un commit que explica el porqué.

**Qué cambió**

- **Dirección y sistema.** `DESIGN.md` con los tokens y las reglas; tipografías nuevas autoalojadas (Zalando Sans Expanded para titulares, Funnel Sans para texto) con respaldos de métricas ajustadas, para que la carga no mueva la página.
- **Fase A, portada.** El titular a escala de cartel y una escena con interfaces dibujadas: tres solicitudes (correo, WhatsApp, formulario) entran, la IA las lee y el filo de la marca las tacha mientras aparecen resueltas en agenda, CRM y facturación. Se puede pausar y, con movimiento reducido, queda en su estado final.
- **Fase B, resto de secciones.** Una composición distinta en cada una sobre tres suelos (tinta, cal y campo azul): índice de servicios con interfaz de ejemplo, recorrido de «Cómo funciona» ligado al scroll, palanca de «Antes y después» que tacha lo manual, escalera del proceso, declaración de «Nosotros» (con un hueco para la foto que después ocupó una ilustración; ver el apartado 5), preguntas y contacto. El formulario conserva ids, campos, casilla, campo trampa y envío a `/api/contact`.
- **Fase C, pie y legales.** Pie con firma de marca; legales maquetadas como documento sobre cal, con el contenido y los campos amarillos intactos.
- **Fase D, pulido.** Grano casi imperceptible, alto contraste del sistema, nueva imagen para compartir (1200 × 630) y logo cuadrado para el JSON-LD.
- **Revisión crítica.** Crítica de impeccable (31/40) y sus cuatro problemas prioritarios resueltos: el filo cortado en seco, el botón de presupuesto ausente de la barra entre 480 y 1179 px, el indicador de sección que mentía y el orden del escenario en móvil. Después, aguante del texto del navegador ampliado al 150–200 % sin desbordes.

**Decisiones difíciles**

- La dirección asignada por el sorteo (el cuadro eléctrico) se descartó por los dos motivos de hecho del apartado 3.
- La crítica de impeccable se hizo en un solo contexto, sin agentes paralelos: esta sesión no los lanza sin que se pidan. Tampoco hubo entrevista de `init`; `PRODUCT.md` se redactó a partir del brief.
- La cabecera usa el logotipo sin «AI & Automation Studio»: a 34 px de alto era ilegible. El lema vive en el pie.
- Se mantienen los seis enlaces de la navegación, porque son las secciones reales. Por debajo de 480 px el botón de presupuesto vive en el menú, no en la barra.
- «CRM» sigue en el texto de los ejemplos por ser copy del cliente; para un dueño de pyme sería más claro «tu lista de clientes».
- Los ejemplos siguen rotulados como ilustrativos y no hay cifras, clientes, testimonios ni premios inventados.
- Las skills de diseño usadas (impeccable, ui-ux-pro-max) no se suben al repositorio de la web.

**Comprobado al cerrar**

- Cuatro páginas en diez tamaños, de 360 a 1920 px y 844 × 390 en horizontal: sin desbordes horizontales ni errores de consola, también con movimiento reducido.
- Texto del navegador al 150 % y al 200 % de 320 a 1440 px: sin desbordes. Con el texto a tamaño normal, de 360 a 1920 px la portada es idéntica píxel a píxel a la versión anterior al ajuste.
- `impeccable detect` sin avisos en los archivos y en la página renderizada a 390, 820, 1440 y 1920 px.
- CLS de la portada por debajo de 0,001. En las legales, a 390 px y con las fuentes retrasadas 1,5 s a propósito, 0,025: el título pasa de una a dos líneas cuando llega la fuente.
- Formulario: validación, consentimiento y envío comprobados contra una respuesta simulada de `/api/contact`.
- `npm run check:legal` sigue fallando mientras haya campos pendientes, como debe.

**Lo que tiene que aportar ARVYON**

1. La contraseña de aplicación de info.arvyon@gmail.com, guardada en Vercel como `GMAIL_APP_PASSWORD` (pasos en el README). Sin ella el formulario no puede enviar.
2. Los datos del titular para los campos amarillos de las legales: nombre o razón social, NIF/CIF, domicilio y, si procede, inscripción en el Registro Mercantil.
3. Casos reales y, si los hay, testimonios con permiso, para sustituir los ejemplos ilustrativos.
4. El logotipo oficial en SVG; ahora se usan PNG y WebP a 2× y 3×.
5. Opcional: una referencia de plazo o precio para «¿Cuánto tarda y cuánto cuesta?».

La foto de equipo ya no hace falta: ver el apartado 5.

**Antes de publicar**

- La carpeta `arvyon-web/` (la web antigua) sigue en el repositorio y carga Google Fonts. Conviene borrarla o excluirla del despliegue (`.vercelignore`) para que todo se sirva desde el propio proyecto.
- `DESIGN.md`, `PRODUCT.md` y `docs/` se publicarían junto a la web tal como está el proyecto; se pueden excluir de la misma forma.

## 5. Ajustes tras la entrega

- **«Nosotros» sin foto de equipo.** Por decisión del cliente no habrá foto, así que el hueco lo ocupa una ilustración propia en SVG: el trabajo a mano es un hilo ámbar que da vueltas, el filo lo corta y al otro lado sigue una sola línea hasta un nodo resuelto. Es el título de la sección («simplificar el trabajo, no complicarlo») dibujado, con los colores que el sistema ya usa para lo manual (ámbar) y lo resuelto (azul). No se mueve, es decorativa para los lectores de pantalla porque el pie de figura dice lo mismo con palabras, y en alto contraste pasa a los colores del sistema.
- **Correo de la empresa.** info.arvyon@gmail.com sustituye a info@arvyon.com en toda la web: preguntas, contacto, pie, datos estructurados, avisos del formulario y las tres legales. La dirección es más larga y, con la letra al 200 % en móvil, desbordaba el bloque de contacto; ahora puede cortar delante de la arroba, que es donde se cortan las direcciones.
- **Formulario conectado.** `api/contact.js` ya enviaba por Gmail; faltaba configurarlo. En Vercel quedan `GMAIL_USER` y `CONTACT_TO` con info.arvyon@gmail.com, en Production y Preview. Falta la contraseña de aplicación (`GMAIL_APP_PASSWORD`), que solo puede crear el titular de la cuenta; los pasos están en el README. La web publicada hoy sale de `main`, es la antigua y no incluye la función: en producción, el formulario funcionará cuando se publique esta rama.

**Comprobado**

- La función, en local y con un transporte simulado (no sale ningún correo): una solicitud válida va de «Web ARVYON» a info.arvyon@gmail.com con «Responder» dirigido al visitante; con el campo trampa relleno responde como si todo fuera bien, pero no envía nada; sin consentimiento devuelve 400 y sin contraseña 500, y el formulario muestra entonces el aviso con el correo.
- Los avisos del formulario, el bloque de contacto, el pie y las legales con la dirección nueva: sin desbordes de 320 a 1440 px con la letra al 100, 150 y 200 %.
