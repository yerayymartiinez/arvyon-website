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
