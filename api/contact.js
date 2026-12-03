/* ARVYON — Función de contacto (Vercel, Node.js)
 * Recibe el formulario de la web y lo envía por correo con Gmail.
 *
 * Variables de entorno (Vercel → Settings → Environment Variables):
 *   GMAIL_USER          cuenta Gmail que envía (la de la contraseña de aplicación)
 *   GMAIL_APP_PASSWORD  contraseña de aplicación de 16 caracteres (NO la contraseña normal)
 *   CONTACT_TO          dirección que recibe las solicitudes (por defecto, GMAIL_USER)
 */
const nodemailer = require('nodemailer');

const MAX = { nombre: 120, empresa: 160, email: 200, servicio: 80, mensaje: 4000 };
const hits = new Map(); /* límite sencillo por IP, por instancia */

function clean(v, max) {
  return String(v == null ? '' : v).replace(/\r/g, '').trim().slice(0, max);
}
function oneLine(v, max) { return clean(v, max).replace(/\s+/g, ' '); }
function esc(s) {
  return s.replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
}
function limited(ip) {
  var now = Date.now(), list = (hits.get(ip) || []).filter(function (t) { return now - t < 10 * 60 * 1000; });
  list.push(now); hits.set(ip, list);
  return list.length > 5;
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'Método no permitido' }); }

  var body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  body = body || {};

  /* Campo trampa: si un bot lo rellena, respondemos OK sin enviar nada */
  if (clean(body.web, 50)) return res.status(200).json({ ok: true });

  var ip = String((req.headers['x-forwarded-for'] || '').split(',')[0] || 'anon').trim();
  if (limited(ip)) return res.status(429).json({ error: 'Demasiados envíos. Inténtalo más tarde.' });

  var d = {
    nombre: oneLine(body.nombre, MAX.nombre),
    empresa: oneLine(body.empresa, MAX.empresa),
    email: oneLine(body.email, MAX.email),
    servicio: oneLine(body.servicio, MAX.servicio),
    mensaje: clean(body.mensaje, MAX.mensaje)
  };
  if (!d.nombre || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email) || body.consent !== true) return res.status(400).json({ error: 'Datos no válidos' });

  var user = process.env.GMAIL_USER, pass = process.env.GMAIL_APP_PASSWORD, to = process.env.CONTACT_TO || user;
  if (!user || !pass) { console.error('Faltan GMAIL_USER o GMAIL_APP_PASSWORD'); return res.status(500).json({ error: 'Servicio de correo no configurado' }); }

  var transporter = nodemailer.createTransport({ service: 'gmail', auth: { user: user, pass: pass.replace(/\s+/g, '') } });

  var text = 'Nueva solicitud desde la web de ARVYON\n\n' +
    'Nombre: ' + d.nombre + '\nEmpresa: ' + (d.empresa || '—') + '\nCorreo: ' + d.email +
    '\nServicio: ' + (d.servicio || '—') + '\n\nMensaje:\n' + (d.mensaje || '—') +
    '\n\nConsentimiento: aceptó la política de privacidad el ' + new Date().toISOString();
  var html = '<h2 style="margin:0 0 16px">Nueva solicitud desde la web</h2>' +
    '<table cellpadding="6" style="border-collapse:collapse;font:15px/1.5 system-ui,sans-serif">' +
    '<tr><td><b>Nombre</b></td><td>' + esc(d.nombre) + '</td></tr>' +
    '<tr><td><b>Empresa</b></td><td>' + esc(d.empresa || '—') + '</td></tr>' +
    '<tr><td><b>Correo</b></td><td><a href="mailto:' + esc(d.email) + '">' + esc(d.email) + '</a></td></tr>' +
    '<tr><td><b>Servicio</b></td><td>' + esc(d.servicio || '—') + '</td></tr>' +
    '<tr><td><b>Consentimiento</b></td><td>Aceptó la política de privacidad (' + new Date().toISOString() + ')</td></tr></table>' +
    '<p style="font:15px/1.6 system-ui,sans-serif;white-space:pre-wrap;margin-top:16px">' + esc(d.mensaje || '—') + '</p>';

  try {
    await transporter.sendMail({
      from: '"Web ARVYON" <' + user + '>',
      to: to,
      replyTo: d.nombre.replace(/["<>]/g, '') + ' <' + d.email + '>',
      subject: 'Solicitud de presupuesto — ' + d.nombre,
      text: text,
      html: html
    });
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Error enviando correo:', err && err.message);
    return res.status(502).json({ error: 'No se pudo enviar el correo' });
  }
};
