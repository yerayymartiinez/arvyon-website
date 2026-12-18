/* ========================================================
   ARVYON — AI & Automation Studio
   ======================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ==========================================================
     CABECERA: fondo al hacer scroll + menú móvil + sección activa
     ========================================================== */
  (function header() {
    var el = $('#header'), toggle = $('#menuToggle'), nav = $('#mainNav');
    if (!el) return;

    function onScroll() { el.classList.toggle('is-scrolled', window.scrollY > 8); }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    if (!toggle || !nav) return;
    function setMenu(open) {
      nav.classList.toggle('is-open', open);
      el.classList.toggle('is-solid', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      document.documentElement.classList.toggle('is-locked', open);
    }
    toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
    $$('a', nav).concat($$('.hdr__cta', el)).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); }
    });
    window.matchMedia('(min-width: 1180px)').addEventListener('change', function () { setMenu(false); });

    var links = $$('.hdr__list a');
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    /* Se observan todas las secciones, también portada y contacto, que no
       tienen enlace: al llegar a ellas no queda marcada ninguna otra. */
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          links.forEach(function (a) { a.removeAttribute('aria-current'); });
          var a = map[en.target.id];
          if (a) a.setAttribute('aria-current', 'true');
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      $$('main > section[id]').forEach(function (s) { io.observe(s); });
    }
  })();

  /* ==========================================================
     ESCENA DE LA PORTADA: una solicitud entra, la IA la lee y
     sale resuelta. Ejemplo ilustrativo que se repite en bucle,
     con botón para pausarlo. Sin animación si se pide
     movimiento reducido: se muestra el estado final.
     ========================================================== */
  (function scene() {
    var stage = $('#sceneStage');
    if (!stage) return;
    var svg = $('#sceneWires'), packet = $('#scenePacket'), pauseBtn = $('#scenePause');
    var inbox = $('.win--inbox', stage), ia = $('.win--ia', stage), iaBody = $('.ia', stage);
    var iaStatus = $('#iaStatus'), count = $('#inboxCount');
    var msgs = $$('.msg', stage), outs = $$('.win--out', stage);
    var fields = {};
    $$('[data-ia]', stage).forEach(function (n) { fields[n.getAttribute('data-ia')] = n; });
    var NS = 'http://www.w3.org/2000/svg';

    var steps = [
      { quote: 'Presupuesto para reformar el local', what: 'Un presupuesto', data: 'Reforma de un local', act: 'Crea el contacto y una tarea' },
      { quote: '¿Tenéis hueco el jueves por la tarde?', what: 'Una cita', data: 'Jueves, por la tarde', act: 'Propone las 17:30 y la confirma' },
      { quote: 'Pedido web 2047: 2 unidades, envío a Valencia', what: 'Un pedido nuevo', data: '2 unidades, a Valencia', act: 'Genera la factura y la envía' }
    ];
    var pending = ['3 sin responder', '2 sin responder', '1 sin responder'];

    var wiresIn = [], wiresOut = [], timers = [], running = false, paused = false, idx = 0;

    function svgEl(name, attrs) {
      var n = document.createElementNS(NS, name);
      Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
      return n;
    }
    /* Posición de un elemento respecto a la escena (sin transformaciones) */
    function box(node) {
      var x = 0, y = 0, n = node;
      while (n && n !== stage) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
      return { x: x, y: y, w: node.offsetWidth, h: node.offsetHeight };
    }
    /* Tramo en ángulo recto con esquinas redondeadas, como un esquema */
    function route(x1, y1, x2, y2, xm) {
      var r = Math.min(10, Math.abs(y2 - y1) / 2, Math.abs(xm - x1), Math.abs(x2 - xm));
      if (Math.abs(y2 - y1) < 1) return 'M' + x1 + ' ' + y1 + 'H' + x2;
      var sy = y2 > y1 ? 1 : -1, sx1 = xm > x1 ? 1 : -1, sx2 = x2 > xm ? 1 : -1;
      return 'M' + x1 + ' ' + y1 + 'H' + (xm - sx1 * r) +
        'Q' + xm + ' ' + y1 + ' ' + xm + ' ' + (y1 + sy * r) +
        'V' + (y2 - sy * r) +
        'Q' + xm + ' ' + y2 + ' ' + (xm + sx2 * r) + ' ' + y2 + 'H' + x2;
    }
    function routeV(x1, y1, x2, y2, ym) {
      var r = Math.min(10, Math.abs(x2 - x1) / 2, Math.abs(ym - y1), Math.abs(y2 - ym));
      if (Math.abs(x2 - x1) < 1) return 'M' + x1 + ' ' + y1 + 'V' + y2;
      var sx = x2 > x1 ? 1 : -1, sy1 = ym > y1 ? 1 : -1, sy2 = y2 > ym ? 1 : -1;
      return 'M' + x1 + ' ' + y1 + 'V' + (ym - sy1 * r) +
        'Q' + x1 + ' ' + ym + ' ' + (x1 + sx * r) + ' ' + ym +
        'H' + (x2 - sx * r) +
        'Q' + x2 + ' ' + ym + ' ' + x2 + ' ' + (ym + sy2 * r) + 'V' + y2;
    }

    var mqMid = window.matchMedia('(max-width: 73.74rem)'), mqNarrow = window.matchMedia('(max-width: 47.99rem)');
    function layout() { return mqNarrow.matches ? 'narrow' : mqMid.matches ? 'mid' : 'wide'; }

    /* En tablet y móvil los resultados forman una baraja: delante, el último resuelto */
    var order = [2, 1, 0];
    function deal(front) {
      if (front !== undefined) { order = [front].concat(order.filter(function (n) { return n !== front; })); }
      order.forEach(function (n, depth) {
        outs[n].classList.remove('d0', 'd1', 'd2');
        outs[n].classList.add('d' + depth);
      });
    }

    function build() {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      wiresIn = []; wiresOut = [];
      var mode = layout();
      var bi = box(inbox), ba = box(ia), paths = { inp: [], out: [] }, ports = [];

      if (mode === 'narrow') {
        var cx = Math.round(ba.x + ba.w / 2), deckTop = box(outs[order[0]]).y;
        msgs.forEach(function () { paths.inp.push('M' + cx + ' ' + (bi.y + bi.h) + 'V' + ba.y); });
        outs.forEach(function () { paths.out.push('M' + cx + ' ' + (ba.y + ba.h) + 'V' + (deckTop - 24)); });
        ports.push([cx, bi.y + bi.h], [cx, ba.y], [cx, ba.y + ba.h]);
      } else {
        var entry = Math.round(ba.y + (mode === 'mid' ? 64 : ba.h / 2));
        var xbus = Math.round(bi.x + bi.w + (ba.x - bi.x - bi.w) * 0.6);
        msgs.forEach(function (m) {
          var bm = box(m), y = Math.round(bm.y + bm.h / 2);
          paths.inp.push(route(bi.x + bi.w, y, ba.x, entry, xbus));
          ports.push([bi.x + bi.w, y]);
        });
        ports.push([ba.x, entry]);
        if (mode === 'mid') {
          var ox = Math.round(ba.x + ba.w / 2), oy = ba.y + ba.h, top = box(outs[order[0]]).y - 24;
          outs.forEach(function () { paths.out.push('M' + ox + ' ' + oy + 'V' + top); });
          ports.push([ox, oy]);
        } else {
          var sx = ba.x + ba.w, sy = entry;
          outs.forEach(function (o) {
            var bo = box(o);
            if (bo.x > sx + 24) {
              var y = Math.round(Math.max(bo.y + 22, Math.min(sy, bo.y + bo.h - 22)));
              paths.out.push(route(sx, sy, bo.x, y, Math.round(sx + (bo.x - sx) * 0.5)));
              ports.push([bo.x, y]);
            } else {
              var tx = Math.round(bo.x + Math.min(bo.w * 0.3, 96)), by = ba.y + ba.h;
              paths.out.push(routeV(tx, by, tx, bo.y, Math.round((by + bo.y) / 2)));
              ports.push([tx, bo.y], [tx, by]);
            }
          });
          ports.push([sx, sy]);
        }
      }

      paths.inp.forEach(function (d) { svg.appendChild(svgEl('path', { d: d, 'class': 'wire' })); });
      paths.out.forEach(function (d) { svg.appendChild(svgEl('path', { d: d, 'class': 'wire' })); });
      paths.inp.forEach(function (d) { var p = svgEl('path', { d: d, 'class': 'wire wire--lit wire--in' }); svg.appendChild(p); wiresIn.push(p); });
      paths.out.forEach(function (d) { var p = svgEl('path', { d: d, 'class': 'wire wire--lit wire--out' }); svg.appendChild(p); wiresOut.push(p); });
      ports.forEach(function (pt) { svg.appendChild(svgEl('circle', { cx: pt[0], cy: pt[1], r: 3.5, 'class': 'wire-node' })); });
    }

    function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
    function clearTimers() { timers.forEach(clearTimeout); timers = []; }

    function travel(path, ms, cb) {
      var len = path.getTotalLength(), t0 = null;
      if (!len) { cb(); return; }
      packet.style.opacity = '1';
      function frame(ts) {
        if (!running) { packet.style.opacity = '0'; return; }
        if (t0 === null) t0 = ts;
        var k = Math.min(1, (ts - t0) / ms), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
        var pt = path.getPointAtLength(len * e);
        packet.style.transform = 'translate(' + pt.x + 'px,' + pt.y + 'px)';
        if (k < 1) requestAnimationFrame(frame); else { packet.style.opacity = '0'; cb(); }
      }
      requestAnimationFrame(frame);
    }

    function setCount(n) {
      if (n > 0) { count.textContent = pending[3 - n]; count.className = 'pill pill--manual'; }
      else { count.textContent = 'Todo al día'; count.className = 'pill pill--done'; }
    }
    function setIa(s) {
      fields.quote.textContent = s.quote;
      fields.what.textContent = s.what;
      fields.data.textContent = s.data;
      fields.act.textContent = s.act;
    }
    function reset() {
      msgs.forEach(function (m) { m.classList.remove('is-done', 'is-active'); });
      outs.forEach(function (o) { o.classList.remove('is-done', 'is-active'); });
      iaBody.classList.add('is-reading');
      iaStatus.textContent = 'En espera';
      setCount(3);
      deal(2);
    }
    function lit(list, i, on) { if (list[i]) list[i].classList.toggle('is-on', on); }

    function play() {
      if (!running) return;
      var i = idx % steps.length;
      if (i === 0 && msgs[0].classList.contains('is-done')) {
        /* Fin de la jornada: todo resuelto. Se vuelve a empezar. */
        reset();
        later(play, 900);
        return;
      }
      var s = steps[i];
      msgs[i].classList.add('is-active');
      lit(wiresIn, i, true);
      travel(wiresIn[i], 950, function () {
        if (!running) return;
        iaBody.classList.add('is-reading');
        iaStatus.textContent = 'Leyendo…';
        later(function () {
          setIa(s);
          iaBody.classList.remove('is-reading');
        }, 220);
        later(function () {
          iaStatus.textContent = 'Hecho';
          lit(wiresOut, i, true);
          travel(wiresOut[i], 950, function () {
            if (!running) return;
            outs[i].classList.add('is-done');
            deal(i);
            msgs[i].classList.remove('is-active');
            msgs[i].classList.add('is-done');
            setCount(2 - i);
            later(function () { lit(wiresIn, i, false); lit(wiresOut, i, false); }, 700);
            idx++;
            later(play, i === steps.length - 1 ? 3200 : 1700);
          });
        }, 1500);
      });
    }

    function start() {
      if (running || paused || reduceMotion) return;
      running = true;
      play();
    }
    function stop() {
      running = false;
      clearTimers();
      packet.style.opacity = '0';
    }

    build();
    var rz;
    window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(build, 150); });
    window.addEventListener('load', build);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(build);

    if (reduceMotion) return; /* El HTML ya muestra el estado final */

    reset();
    pauseBtn.hidden = false;
    var pauseLabel = $('span', pauseBtn), pauseIcon = $('use', pauseBtn);
    pauseBtn.addEventListener('click', function () {
      paused = !paused;
      pauseBtn.setAttribute('aria-pressed', String(paused));
      pauseLabel.textContent = paused ? 'Reanudar animación' : 'Pausar animación';
      pauseIcon.setAttribute('href', paused ? '#i-play' : '#i-pause');
      if (paused) stop(); else start();
    });

    var visible = false;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) {
        visible = en[0].isIntersecting;
        if (visible && !document.hidden) later(start, running ? 0 : 1400); else stop();
      }, { threshold: 0.2 }).observe(stage);
    } else {
      visible = true;
      later(start, 1400);
    }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop(); else if (visible) start();
    });
  })();

  /* ==========================================================
     SERVICIOS: índice con vista previa en escritorio y acordeón
     en móvil. Siempre hay uno abierto. Sin JavaScript se ven
     los cuatro desplegados.
     ========================================================== */
  (function services() {
    var root = $('#svc');
    if (!root) return;
    var btns = $$('.svc__btn', root);
    var panels = btns.map(function (b) { return document.getElementById(b.getAttribute('aria-controls')); });

    function open(i) {
      btns.forEach(function (b, k) {
        var on = k === i;
        b.setAttribute('aria-expanded', String(on));
        if (on) b.setAttribute('aria-disabled', 'true'); else b.removeAttribute('aria-disabled');
        panels[k].classList.toggle('is-open', on);
      });
    }
    btns.forEach(function (b, i) {
      b.addEventListener('click', function () {
        if (b.getAttribute('aria-expanded') === 'true') return;
        /* En el acordeón, si se cierra un panel de arriba, la página no salta */
        var before = b.getBoundingClientRect().top;
        open(i);
        var shift = b.getBoundingClientRect().top - before;
        if (Math.abs(shift) > 1) {
          var html = document.documentElement, prev = html.style.scrollBehavior;
          html.style.scrollBehavior = 'auto';
          window.scrollBy(0, shift);
          html.style.scrollBehavior = prev;
        }
      });
    });
    root.classList.add('is-enhanced');
    open(0);
  })();

  /* ==========================================================
     CÓMO FUNCIONA: el escenario sigue al paso que se lee.
     Escritorio: el escenario queda fijo y cambia al bajar.
     Móvil: el recorrido se reproduce una vez al aparecer.
     Con movimiento reducido en móvil se ve el estado final.
     ========================================================== */
  (function journey() {
    var stage = $('#howStage'), list = $('#howSteps');
    if (!stage || !list) return;
    var steps = $$('.how__step', list);
    var wide = window.matchMedia('(min-width: 60rem)');
    var current = 0, played = false, timers = [], ticking = false;

    function set(n) {
      if (n === current) return;
      current = n;
      stage.setAttribute('data-step', String(n));
      steps.forEach(function (s, i) {
        s.classList.toggle('is-current', i + 1 === n);
        s.classList.toggle('is-past', i + 1 < n);
      });
    }
    function fromScroll() {
      var line = window.innerHeight * 0.55, n = 1;
      steps.forEach(function (s, i) { if (s.getBoundingClientRect().top < line) n = i + 1; });
      set(n);
    }
    function onScroll() {
      if (ticking || !wide.matches) return;
      ticking = true;
      requestAnimationFrame(function () { ticking = false; fromScroll(); });
    }
    function mode() {
      timers.forEach(clearTimeout); timers = [];
      list.classList.toggle('is-synced', wide.matches);
      if (wide.matches) fromScroll();
      else set(reduceMotion || played || !('IntersectionObserver' in window) ? 4 : 1);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    wide.addEventListener('change', mode);
    mode();

    if (!reduceMotion && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (en) {
        if (!en[0].isIntersecting || wide.matches || played) return;
        played = true;
        [2, 3, 4].forEach(function (n, k) {
          timers.push(setTimeout(function () { set(n); }, 600 + k * 1100));
        });
      }, { threshold: 0.4 });
      io.observe(stage);
    }
  })();

  /* ==========================================================
     ANTES Y DESPUÉS: palanca. Los botones llevan aria-pressed;
     la pista también se puede pulsar con el ratón.
     ========================================================== */
  (function compare() {
    var list = $('#cmp');
    if (!list) return;
    var btns = $$('.switch__btn'), lever = $('.lever'), track = $('.lever__track');
    function setMode(mode) {
      list.setAttribute('data-mode', mode);
      if (lever) lever.setAttribute('data-mode', mode);
      btns.forEach(function (x) {
        var on = x.getAttribute('data-mode') === mode;
        x.classList.toggle('is-on', on);
        x.setAttribute('aria-pressed', String(on));
      });
    }
    btns.forEach(function (b) {
      b.addEventListener('click', function () { setMode(b.getAttribute('data-mode')); });
    });
    if (track) {
      track.addEventListener('click', function () {
        setMode(list.getAttribute('data-mode') === 'auto' ? 'manual' : 'auto');
      });
    }
    list.classList.add('is-enhanced');
    setMode(list.getAttribute('data-mode') || 'manual');
  })();

  /* ==========================================================
     PROCESO: la escalera se dibuja una vez al llegar a ella.
     Si ya está a la vista al cargar, o se pide movimiento
     reducido, se muestra directamente.
     ========================================================== */
  (function stairs() {
    var list = $('#steps');
    if (!list || reduceMotion || !('IntersectionObserver' in window)) return;
    if (list.getBoundingClientRect().top < window.innerHeight) return;
    list.classList.add('is-armed');
    var io = new IntersectionObserver(function (en) {
      if (!en[0].isIntersecting) return;
      list.classList.add('is-drawn');
      io.disconnect();
    }, { threshold: 0.3 });
    io.observe(list);
  })();

  /* ==========================================================
     SERVICIOS: "Hablar de esto" preselecciona el servicio
     ========================================================== */
  (function webDemo() {
    var status = $('#webDemoStatus'), buttons = $('[data-demo-time]');
    if (!status || !buttons.length) return;
    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        buttons.forEach(function (other) { other.setAttribute('aria-pressed', String(other === button)); });
        status.textContent = 'Cita simulada confirmada a las ' + button.getAttribute('data-demo-time') + '. No se ha realizado ninguna reserva real.';
      });
    });
  })();

  (function servicePreset() {
    var select = $('#servicio');
    var names = { automatizacion: 'Automatización de procesos', ia: 'Soluciones con IA', gestion: 'Gestión de clientes', integraciones: 'Integraciones digitales', web: 'Desarrollo web y reservas' };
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
  var CONTACT_EMAIL = 'info.arvyon@gmail.com';
  /* Enlace para los avisos: el <wbr> deja cortar delante de la @ en pantallas estrechas */
  var MAIL_LINK = '<a href="mailto:' + CONTACT_EMAIL + '">' + CONTACT_EMAIL.replace('@', '<wbr>@') + '</a>';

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
        say('Hemos abierto tu programa de correo con el mensaje listo. Pulsa enviar allí. Si no se abre, escríbenos a ' + MAIL_LINK + '.', '');
        return;
      }

      btn.disabled = true; btnText.textContent = 'Enviando…'; say('', '');
      fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(data) })
        .then(function (r) { if (!r.ok) throw new Error(r.status); form.reset(); say('Solicitud enviada. Te responderemos por correo lo antes posible.', 'ok'); })
        .catch(function () { say('No hemos podido enviar la solicitud. Inténtalo de nuevo o escríbenos a ' + MAIL_LINK + '.', 'error'); })
        .then(function () { btn.disabled = false; btnText.textContent = 'Enviar solicitud'; });
    });
  })();
})();
