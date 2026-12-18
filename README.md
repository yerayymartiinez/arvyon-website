# ARVYON — AI & Automation Studio

Página web corporativa de **ARVYON**, un estudio especializado en inteligencia artificial, automatizaciones y sistemas digitales para negocios.

## Tecnologías

- HTML5
- CSS3 (Custom Properties, Grid, Flexbox)
- JavaScript (Vanilla ES6)
- Tipografías autoalojadas: Zalando Sans Expanded (títulos) y Funnel Sans (texto)

## Estructura

```
├── index.html
├── aviso-legal.html, privacidad.html, cookies.html
├── css/styles.css
├── js/script.js
├── api/contact.js   (función de Vercel que envía el formulario)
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

El formulario valida en el navegador y envía los datos a `api/contact.js`, una función de Vercel que reenvía cada solicitud por Gmail (con límite anti-spam y campo trampa). Las solicitudes llegan a **info.arvyon@gmail.com** con el asunto «Solicitud de presupuesto — nombre»; al pulsar «Responder» se contesta directamente a quien escribió. La función solo se ejecuta en Vercel.

Variables de entorno en Vercel (Settings → Environment Variables, entornos Production y Preview):

| Variable | Qué es | Estado |
|---|---|---|
| `GMAIL_USER` | Cuenta Gmail que envía los correos | `info.arvyon@gmail.com`, ya configurada |
| `CONTACT_TO` | Dirección que recibe las solicitudes (opcional; por defecto `GMAIL_USER`) | `info.arvyon@gmail.com`, ya configurada |
| `GMAIL_APP_PASSWORD` | Contraseña de aplicación de esa cuenta (16 caracteres, no la contraseña normal) | Pendiente: la añade el titular de la cuenta |

Cómo crear y guardar la contraseña de aplicación:

1. Entra en tu cuenta de Google con info.arvyon@gmail.com y activa la verificación en dos pasos (Cuenta de Google → Seguridad). Sin ella, Google no deja crear contraseñas de aplicación.
2. Abre https://myaccount.google.com/apppasswords, escribe un nombre como «Web ARVYON» y pulsa «Crear». Copia la contraseña de 16 letras que aparece.
3. En Vercel, en el proyecto `arvyon-website`: Settings → Environment Variables → Add. Nombre `GMAIL_APP_PASSWORD`, pega la contraseña como valor, marca «Sensitive» y los entornos Production y Preview.
4. Vuelve a desplegar para que la función la lea: Deployments → el último despliegue → ⋯ → Redeploy. Un push nuevo también sirve.

Mientras falte la contraseña, el formulario responde con un aviso que invita a escribir directamente a info.arvyon@gmail.com, así que no se pierde ninguna solicitud sin que el visitante lo sepa.

Nunca guardes estos valores en el código: el repositorio es público.

## Antes de publicar (cumplimiento legal)

Las páginas `aviso-legal.html`, `privacidad.html` y `cookies.html` están redactadas, pero los datos del titular los tienes que completar tú (LSSI-CE, art. 10). Los campos pendientes aparecen resaltados en amarillo. Para listarlos:

```bash
npm run check:legal
```

Debe terminar sin pendientes antes de hacer pública la web. Si algún día añades cookies, analítica, mapas, vídeos incrustados u otros recursos de terceros, hay que actualizar la política de cookies y añadir un banner de consentimiento. Estos textos son una base y conviene que los revise un profesional.

## Licencia

© 2026 ARVYON. Todos los derechos reservados.

## Preparación 2027 (redesign-web)

- Se incorpora Desarrollo web y reservas al selector de servicios y al formulario. Incluye una demo interactiva local: no recoge datos ni crea citas reales.
- Los presupuestos y el soporte se acuerdan según el alcance, sin prometer precios ni plazos universales.
- Pendiente antes de publicar: confirmar la situación legal y fiscal, completar los datos reales del titular con asesoramiento, verificar el envío de correo en un entorno autorizado y revisar móvil y escritorio. No guardar datos personales ni credenciales en este repositorio.
