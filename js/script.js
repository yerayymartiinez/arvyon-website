/* ========================================================
   ARVYON — AI & Automation Studio
   ======================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ==========================================================
     CABECERA: sombra al hacer scroll + menú móvil + sección activa
     ========================================================== */
  (function header() {
    var el = $('#header'), toggle = $('#menuToggle'), nav = $('#mainNav');
    if (!el) return;

    function onScroll() { el.classList.toggle('is-scrolled', window.scrollY > 8); }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    function setMenu(open) {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    }
    toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
    $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    window.matchMedia('(min-width: 861px)').addEventListener('change', function () { setMenu(false); });

    var links = $$('.header__list a');
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          links.forEach(function (a) { a.removeAttribute('aria-current'); });
          var a = map[en.target.id];
          if (a) a.setAttribute('aria-current', 'true');
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
    }
  })();

  /* ==========================================================
     DEMO EN DIRECTO: una solicitud entra, la IA la entiende,
     y sale resuelta. Es ilustrativa y se repite en bucle.
     ========================================================== */
  (function flowDemo() {
    var root = $('#flow');
    if (!root) return;
    var stage = $('#flowStage'), svg = $('#flowLines'), engine = $('#engine'),
        status = $('#engineStatus'), log = $('#flowLog');
    var ins = $$('[data-in]', root), outs = $$('[data-out]', root);
    var NS = 'http://www.w3.org/2000/svg';

    var idleSub = outs.map(function (n) { return $('.node__s', n).textContent; });

    var scenarios = [
      { i: 0, o: 0, read: 'Presupuesto para reforma de local', intent: 'Oportunidad de venta, prioridad alta',
        done: 'Contacto y tarea creados en el CRM', outSub: 'Contacto creado' },
      { i: 1, o: 2, read: '«¿Tenéis hueco el jueves por la tarde?»', intent: 'Quiere reservar una cita',
        done: 'Cita confirmada y recordatorio programado', outSub: 'Cita confirmada' },
      { i: 2, o: 1, read: 'Nuevo pedido desde la web', intent: 'Datos del pedido extraídos',
        done: 'Factura generada y enviada al cliente', outSub: 'Factura enviada' }
    ];

    var inPaths = [], outPaths = [], packet, timers = [], running = false, clock = 9 * 60 + 2;

    function el(name, attrs) {
      var n = document.createElementNS(NS, name);
      Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
      return n;
    }
    function center(node, side) {
      var s = stage.getBoundingClientRect(), r = node.getBoundingClientRect();
      var vertical = window.matchMedia('(max-width: 860px)').matches;
      if (vertical) return { x: r.left - s.left + r.width / 2, y: (side === 'bottom' ? r.bottom : r.top) - s.top };
      return { x: (side === 'right' ? r.right : r.left) - s.left, y: r.top - s.top + r.height / 2 };
    }
    function curve(a, b) {
      var vertical = window.matchMedia('(max-width: 860px)').matches;
      if (vertical) { var my = (a.y + b.y) / 2; return 'M' + a.x + ',' + a.y + ' C' + a.x + ',' + my + ' ' + b.x + ',' + my + ' ' + b.x + ',' + b.y; }
      var mx = (a.x + b.x) / 2; return 'M' + a.x + ',' + a.y + ' C' + mx + ',' + a.y + ' ' + mx + ',' + b.y + ' ' + b.x + ',' + b.y;
    }

    function build() {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      inPaths = []; outPaths = [];
      var vertical = window.matchMedia('(max-width: 860px)').matches;
      var core = engine;
      ins.forEach(function (n) {
        var p = el('path', { d: curve(center(n, vertical ? 'bottom' : 'right'), center(core, vertical ? 'top' : 'left')) });
        svg.appendChild(p); inPaths.push(p);
      });
      outs.forEach(function (n) {
        var p = el('path', { d: curve(center(core, vertical ? 'bottom' : 'right'), center(n, vertical ? 'top' : 'left')) });
        svg.appendChild(p); outPaths.push(p);
      });
      var g = el('g', { opacity: 0 });
      g.appendChild(el('circle', { r: 11, fill: 'rgba(77,142,255,.28)' }));
      g.appendChild(el('circle', { r: 4.5, fill: '#fff' }));
      svg.appendChild(g); packet = g;
    }

    function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
    function clearTimers() { timers.forEach(clearTimeout); timers = []; }

    function stamp() {
      clock += 1 + Math.floor(Math.random() * 3);
      var h = Math.floor(clock / 60) % 24, m = clock % 60;
      return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m;
    }
    function addLog(text, ok) {
      var li = document.createElement('li');
      if (ok) li.className = 'is-ok';
      li.innerHTML = '<time></time><svg class="i" aria-hidden="true"><use href="#i-' + (ok ? 'check' : 'arrow') + '"/></svg><span></span>';
      $('time', li).textContent = stamp();
      $('span', li).textContent = text;
      log.appendChild(li);
      while (log.children.length > 4) log.removeChild(log.firstChild);
    }

    function travel(path, ms, cb) {
      if (reduceMotion) { cb(); return; }
      var len = path.getTotalLength(), t0 = null;
      packet.setAttribute('opacity', 1);
      function step(ts) {
        if (!running) return;
        if (t0 === null) t0 = ts;
        var k = Math.min(1, (ts - t0) / ms), e = 1 - Math.pow(1 - k, 3);
        var pt = path.getPointAtLength(len * e);
        packet.setAttribute('transform', 'translate(' + pt.x + ',' + pt.y + ')');
        if (k < 1) requestAnimationFrame(step); else { packet.setAttribute('opacity', 0); cb(); }
      }
      requestAnimationFrame(step);
    }

    function reset() {
      ins.forEach(function (n) { n.classList.remove('is-active'); });
      outs.forEach(function (n, i) { n.classList.remove('is-done'); $('.node__s', n).textContent = idleSub[i]; });
      inPaths.concat(outPaths).forEach(function (p) { p.setAttribute('class', ''); });
      engine.classList.remove('is-working');
      status.textContent = 'En espera';
      packet && packet.setAttribute('opacity', 0);
    }

    var idx = 0;
    function play() {
      if (!running) return;
      var s = scenarios[idx % scenarios.length]; idx++;
      reset();
      ins[s.i].classList.add('is-active');
      inPaths[s.i].setAttribute('class', 'is-on');
      var inLabel = $('.node__t', ins[s.i]).textContent;
      addLog(inLabel + ': ' + s.read, false);
      travel(inPaths[s.i], 900, function () {
        if (!running) return;
        engine.classList.add('is-working');
        status.textContent = 'Entendiendo la solicitud…';
        later(function () {
          addLog('IA: ' + s.intent, false);
          status.textContent = s.intent;
          outPaths[s.o].setAttribute('class', 'is-on');
          travel(outPaths[s.o], 900, function () {
            if (!running) return;
            engine.classList.remove('is-working');
            status.textContent = 'Resuelto';
            outPaths[s.o].setAttribute('class', 'is-done');
            outs[s.o].classList.add('is-done');
            $('.node__s', outs[s.o]).textContent = s.outSub;
            addLog(s.done, true);
            later(play, 2600);
          });
        }, 1100);
      });
    }

    function staticState() {
      reset();
      scenarios.forEach(function (s) {
        addLog($('.node__t', ins[s.i]).textContent + ': ' + s.read, false);
        addLog(s.done, true);
      });
      while (log.children.length > 4) log.removeChild(log.firstChild);
      outs.forEach(function (n, i) { n.classList.add('is-done'); });
      outPaths.forEach(function (p) { p.setAttribute('class', 'is-done'); });
      status.textContent = 'Resuelto';
    }

    function start() { if (running || reduceMotion) return; running = true; play(); }
    function stop() { running = false; clearTimers(); }

    build();
    if (reduceMotion) { staticState(); }
    var rz; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(build, 120); });
    window.addEventListener('load', build);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(build);

    if ('IntersectionObserver' in window && !reduceMotion) {
      new IntersectionObserver(function (en) { en[0].isIntersecting && !document.hidden ? start() : stop(); }, { threshold: 0.25 }).observe(root);
      document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); });
    } else if (!reduceMotion) { start(); }
  })();

  /* ==========================================================
     ANTES Y DESPUÉS: interruptor
     ========================================================== */
  (function compare() {
    var list = $('#cmp');
    if (!list) return;
    var btns = $$('.switch__btn');
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var mode = b.getAttribute('data-mode');
        list.setAttribute('data-mode', mode);
        btns.forEach(function (x) {
          var on = x === b;
          x.classList.toggle('is-on', on);
          x.setAttribute('aria-pressed', String(on));
        });
      });
    });
  })();

  /* ==========================================================
     SERVICIOS: "Hablar de esto" preselecciona el servicio
     ========================================================== */
  (function servicePreset() {
    var select = $('#servicio');
    var names = { automatizacion: 'Automatización de procesos', ia: 'Soluciones con IA', gestion: 'Gestión de clientes', integraciones: 'Integraciones digitales' };
    $$('[data-service]').forEach(function (a) {
      a.addEventListener('click', function () { if (select) select.value = names[a.getAttribute('data-service')] || ''; });
    });
  })();

  /* ==========================================================
     FORMULARIO DE CONTACTO
     ----------------------------------------------------------
     Las solicitudes se envían a la función /api/contact (carpeta api/),
     que las reenvía por Gmail. Si FORM_ENDPOINT se deja vacío, se abre
     el programa de correo del visitante con el mensaje ya redactado.
     ========================================================== */
  var FORM_ENDPOINT = '/api/contact';
  var CONTACT_EMAIL = 'info@arvyon.com';

  (function contactForm() {
    var form = $('#contactForm');
    if (!form) return;
    var statusEl = $('#formStatus'), btn = $('#submitBtn'), btnText = $('.btn__text', btn);
    var nombre = $('#nombre'), email = $('#email'), consent = $('#consent');

    function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
    function setInvalid(input, bad) {
      var f = input.closest('.field, .consent-wrap');
      f.classList.toggle('is-invalid', bad);
      input.setAttribute('aria-invalid', String(bad));
    }
    function say(msg, kind) { statusEl.className = 'form__status' + (kind ? ' is-' + kind : ''); statusEl.innerHTML = msg; }

    nombre.addEventListener('input', function () { if (nombre.value.trim()) setInvalid(nombre, false); });
    email.addEventListener('input', function () { if (validEmail(email.value.trim())) setInvalid(email, false); });
    consent.addEventListener('change', function () { if (consent.checked) setInvalid(consent, false); });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var okName = !!nombre.value.trim(), okMail = validEmail(email.value.trim()), okConsent = consent.checked;
      setInvalid(nombre, !okName); setInvalid(email, !okMail); setInvalid(consent, !okConsent);
      if (!okName || !okMail || !okConsent) { (!okName ? nombre : !okMail ? email : consent).focus(); say('', ''); return; }

      var data = {
        nombre: nombre.value.trim(),
        empresa: $('#empresa').value.trim(),
        email: email.value.trim(),
        servicio: $('#servicio').value,
        mensaje: $('#mensaje').value.trim(),
        consent: true,
        web: form.elements['web'] ? form.elements['web'].value : ''
      };
      if (form.elements['web'] && form.elements['web'].value) return; /* spam */

      if (!FORM_ENDPOINT) {
        var body = 'Nombre: ' + data.nombre + '\nEmpresa: ' + data.empresa + '\nCorreo: ' + data.email +
                   '\nServicio: ' + (data.servicio || '—') + '\n\n' + data.mensaje + '\n\n(Acepto la política de privacidad de ARVYON.)';
        window.location.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent('Solicitud de presupuesto — ' + data.nombre) + '&body=' + encodeURIComponent(body);
        say('Hemos abierto tu programa de correo con el mensaje listo. Pulsa enviar allí. Si no se abre, escríbenos a <a href="mailto:' + CONTACT_EMAIL + '">' + CONTACT_EMAIL + '</a>.', '');
        return;
      }

      btn.disabled = true; btnText.textContent = 'Enviando…'; say('', '');
      fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(data) })
        .then(function (r) { if (!r.ok) throw new Error(r.status); form.reset(); say('Solicitud enviada. Te responderemos por correo lo antes posible.', 'ok'); })
        .catch(function () { say('No hemos podido enviar la solicitud. Inténtalo de nuevo o escríbenos a <a href="mailto:' + CONTACT_EMAIL + '">' + CONTACT_EMAIL + '</a>.', 'error'); })
        .then(function () { btn.disabled = false; btnText.textContent = 'Enviar solicitud'; });
    });
  })();
})();
