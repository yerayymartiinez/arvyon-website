# ARVYON — AI & Automation Studio

Página web corporativa de **ARVYON**, un estudio especializado en inteligencia artificial, automatizaciones y sistemas digitales para negocios.

## Tecnologías

- HTML5
- CSS3 (Custom Properties, Grid, Flexbox)
- JavaScript (Vanilla ES6)
- Tipografías autoalojadas: Bricolage Grotesque (títulos) y Schibsted Grotesk (texto)

## Estructura

```
├── index.html
├── css/styles.css
├── js/script.js
└── assets/
    ├── fonts/   (woff2 autoalojadas)
    └── img/     (logo, marca, favicon, imagen para redes)
```

> `arvyon-web/` es una copia antigua de la web. La versión actual es la de la raíz.

## Ejecutar en local

Abrir `index.html` directamente en el navegador. No requiere servidor ni proceso de compilación.

Para desarrollo con recarga automática se puede utilizar cualquier servidor estático:

```bash
# Con Python
python -m http.server 8000

# Con Node.js (npx)
npx serve .
```

## Despliegue

El proyecto es estático y se puede publicar en cualquier servicio de hosting:

- **GitHub Pages** — directamente desde la rama `main`.
- **Netlify** — conectando el repositorio.
- **Vercel** — importando el proyecto.

## Formulario de contacto

El formulario valida los campos en el navegador. Por defecto, al enviar abre el programa de correo del visitante con el mensaje redactado hacia `info@arvyon.com`.

Para recibir las solicitudes directamente, crea un formulario en un servicio como [Formspree](https://formspree.io) y pega su URL en `FORM_ENDPOINT` al principio de la sección «Formulario de contacto» de `js/script.js`.

## Licencia

© 2026 ARVYON. Todos los derechos reservados.
