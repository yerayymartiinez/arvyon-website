# Product

<!-- impeccable:product-schema 1 -->

> Redactado a partir del brief del rediseño y del código existente (diciembre de 2026). Lo marcado como *[inferido]* no lo ha confirmado el titular.

## Platform

web

## Users

Dueños y gerentes de pymes españolas *[inferido: de 1 a unas 50 personas; reformas, clínicas, gestorías, comercios, academias, inmobiliarias, talleres]* que pierden horas cada semana en tareas repetitivas: contestar correos y WhatsApp, copiar datos de un programa a otro, preparar facturas y presupuestos, confirmar citas y montar informes. No son técnicos, deciden rápido y muchas veces miran la web desde el móvil.

## Product Purpose

ARVYON es un estudio de inteligencia artificial y automatización. Analiza cómo trabaja el negocio, conecta las herramientas que ya usa (correo, WhatsApp, CRM, facturación, agenda, hojas de cálculo, tienda online) y añade IA donde aporta, para que las tareas manuales se hagan solas.

Éxito de la web: en segundos el visitante entiende qué hace ARVYON, percibe un equipo serio y de nivel, y pide presupuesto con el formulario.

## Positioning

Trabajo a medida sobre las herramientas que el cliente ya tiene (no le obliga a cambiar), explicado en lenguaje claro, con un entregable concreto en cada fase y soporte después de la entrega. El mecanismo que lo resume: una solicitud entra (correo, WhatsApp, formulario) y sale resuelta (CRM, factura, agenda).

## Operating Context

Web corporativa en español de España, con tuteo. El contacto llega por el formulario (función `api/contact.js`, que reenvía por Gmail) o por correo a info.arvyon@gmail.com.

## Capabilities and Constraints

- HTML, CSS y JS puros, sin proceso de compilación. Despliegue en Vercel con una función serverless.
- Sin cookies, sin almacenamiento local, sin analítica y sin recursos de terceros: tipografías e imágenes se sirven desde el propio sitio.
- Formulario: ids, campos, campo trampa, casilla de consentimiento, validación y envío a `/api/contact` fijos.
- Páginas legales con datos del titular pendientes (`class="todo"`); `npm run check:legal` debe fallar mientras existan.

## Brand Commitments

- Nombre ARVYON. Logo en `assets/img`: una «A» afilada cruzada por un trazo diagonal azul→violeta y un logotipo de letras anchas y geométricas.
- Colores de marca: negro profundo, azul `#176BFF`, violeta `#713CFF`.
- Titular fijo: «Menos tareas manuales. Más crecimiento.» y su propuesta de valor.
- Voz: clara, concreta, sin florituras ni jerga técnica.

## Evidence on Hand

No hay clientes, casos de éxito, cifras, testimonios, premios ni logotipos de terceros. No se inventan: si una sección los necesita, se deja un bloque de ejemplo rotulado como tal. Los ejemplos de automatización son ilustrativos y así se rotulan.

## Product Principles

1. Claridad antes que espectáculo: un dueño de pyme lo entiende sin saber de IA.
2. Demostrar con escenas concretas de su día a día, no prometer.
3. Se respeta lo que ya usa: conectamos, no sustituimos.
4. Confianza: privacidad, transparencia y nada inventado.

## Accessibility & Inclusion

WCAG 2.2 AA: contraste suficiente, foco visible por teclado, HTML semántico, textos alternativos y `prefers-reduced-motion` respetado.
