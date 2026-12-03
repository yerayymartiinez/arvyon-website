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

El formulario valida en el navegador y envía los datos a `api/contact.js`, una función de Vercel que reenvía cada solicitud por Gmail (con límite anti-spam y campo trampa).

Variables de entorno necesarias en Vercel (Settings → Environment Variables):

| Variable | Qué es |
|---|---|
| `GMAIL_USER` | Cuenta Gmail que envía los correos |
| `GMAIL_APP_PASSWORD` | Contraseña de aplicación de esa cuenta (16 caracteres, no la contraseña normal) |
| `CONTACT_TO` | Dirección que recibe las solicitudes (opcional; por defecto `GMAIL_USER`) |

Nunca guardes estos valores en el código: el repositorio es público.

## Antes de publicar (cumplimiento legal)

Las páginas `aviso-legal.html`, `privacidad.html` y `cookies.html` están redactadas, pero los datos del titular los tienes que completar tú (LSSI-CE, art. 10). Los campos pendientes aparecen resaltados en amarillo. Para listarlos:

```bash
npm run check:legal
```

Debe terminar sin pendientes antes de hacer pública la web. Si algún día añades cookies, analítica, mapas, vídeos incrustados u otros recursos de terceros, hay que actualizar la política de cookies y añadir un banner de consentimiento. Estos textos son una base y conviene que los revise un profesional.

## Licencia

© 2026 ARVYON. Todos los derechos reservados.
