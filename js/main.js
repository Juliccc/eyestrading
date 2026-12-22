/* Comportamiento común a todas las páginas. Expone window.Eyes para catalogo.js y sheets.js. */
(function () {
  'use strict';
  var I = window.EyesIdioma, T = I.t;
  var cfg = window.EYES_CONFIG, cat = window.EYES_CATALOGO, oyentes = [];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function el(tag, attrs, hijos) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (attrs[k] == null || attrs[k] === false) return;
      // texto se traduce; lit va tal cual
      if (k === 'texto') n.textContent = T(attrs[k]); else if (k === 'lit') n.textContent = attrs[k]; else n.setAttribute(k, attrs[k]);
    });
    (hijos || []).forEach(function (h) { if (h) n.appendChild(h); });
    return n;
  }
  function slug(t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function urlSegura(u) { return /^https?:\/\//i.test(u || ''); }

  /* ---------- WhatsApp ---------- */
  var tel = cfg.whatsapp, mensaje = cfg.mensaje;
  function waUrl(msg) { return 'https://wa.me/' + tel.replace(/\D/g, '') + '?text=' + encodeURIComponent(msg || T(mensaje)); }
  /* Mensaje en el idioma del visitante, con la versión en español para quien atiende. */
  function msg(plantilla, datos) {
    var es = plantilla.replace(/\{(\w+)\}/g, function (_, c) { return datos[c]; });
    return I.lang === 'es' ? es : T(plantilla, datos) + '\n\n[ES] ' + es;
  }
  function enlazarWa(raiz) {
    $$('[data-wa]', raiz).forEach(function (a) { a.href = waUrl(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });
  }
  function icono() {
    var NS = 'http://www.w3.org/2000/svg', s = document.createElementNS(NS, 'svg'), u = document.createElementNS(NS, 'use');
    s.setAttribute('aria-hidden', 'true'); u.setAttribute('href', '#i-wa'); s.appendChild(u); return s;
  }

  /* ---------- Video ---------- */
  function leerVideo(u) {
    u = (u || '').trim();
    if (!urlSegura(u)) return null;
    var m = u.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/i);
    if (m) return { ver: u, embed: 'https://www.youtube-nocookie.com/embed/' + m[1] + '?autoplay=1&rel=0', poster: 'https://i.ytimg.com/vi/' + m[1] + '/hqdefault.jpg' };
    m = u.match(/vimeo\.com\/(?:video\/)?(\d+)/i);
    if (m) return { ver: u, embed: 'https://player.vimeo.com/video/' + m[1] + '?autoplay=1' };
    if (/\.(mp4|webm)(\?|$)/i.test(u)) return { archivo: u };
    return null;
  }
  function reproductor(url, titulo) {
    titulo = titulo || 'Eyes Trading';
    var d = leerVideo(url);
    if (!d) { if (url) console.warn('[Eyes] Link de video no reconocido:', url); return null; }
    var marco = el('div', { class: 'video' });
    if (d.archivo) { marco.appendChild(el('video', { src: d.archivo, controls: '', preload: 'metadata', title: titulo })); return marco; }
    var b = el('button', { type: 'button', 'aria-label': T('Reproducir video') + ': ' + titulo }, [d.poster && el('img', { src: d.poster, alt: '', loading: 'lazy' }), el('span', { class: 'play' })]);
    b.addEventListener('click', function () {
      // Abierto con doble clic (file://) YouTube bloquea el reproductor: se abre en otra pestaña.
      if (location.protocol === 'file:') { window.open(d.ver, '_blank', 'noopener'); return; }
      var f = el('iframe', { src: d.embed, title: titulo, allow: 'autoplay; encrypted-media; fullscreen; picture-in-picture', allowfullscreen: '', referrerpolicy: 'strict-origin-when-cross-origin' });
      marco.replaceChildren(f); f.focus();
    });
    marco.appendChild(b);
    return marco;
  }

  /* ---------- Contenido ---------- */
  function imagen(u) {
    var m = (u || '').match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?.*?id=)([\w-]+)/);
    if (m) return 'https://drive.google.com/thumbnail?id=' + m[1] + '&sz=w900';
    return urlSegura(u) || /^img\/[\w ./()-]+$/.test(u || '') ? u : '';
  }
  function foto(x) { var v = leerVideo(x.video); return imagen(x.imagen) || (v && v.poster) || ''; }
  function ruta(marca, tipo, modelo) { return 'catalogo.html#/' + [marca, tipo, modelo].filter(Boolean).map(slug).join('/'); }
  function esFoto(src) { return !/\/(rinieri|lacruz)\//.test(src); }

  function tarjeta(m) {
    var src = foto(m);
    return el('a', { class: 'card', href: ruta(m.marca, m.tipo, m.modelo) }, [
      el('span', { class: 'card__i' + (src && esFoto(src) ? ' card__i--foto' : '') }, [src && el('img', { src: src, alt: '', loading: 'lazy' }), leerVideo(m.video) && el('span', { class: 'tag', texto: 'Con video' })]),
      el('span', { class: 'card__b' }, [el('small', { lit: m.marca }), el('strong', { texto: m.modelo }), el('span', { texto: m.nombre })])]);
  }
  function marcaPanel(b) {
    var n = cat.maquinas.filter(function (m) { return slug(m.marca) === slug(b.marca); }), src = imagen(b.imagen) || (n[0] ? foto(n[0]) : '');
    return el('a', { class: 'brand', href: ruta(b.marca) }, [src && el('img', { src: src, alt: '', loading: 'lazy' }),
      el('span', { class: 'brand__b' }, [b.etiqueta && el('small', { texto: b.etiqueta }), el('strong', { lit: b.marca }), el('span', { texto: b.descripcion }),
        el('em', { lit: n.length === 1 ? T('Ver 1 producto') : T('Ver {n} productos', { n: n.length }) })])]);
  }
  function pintarMarcas() {
    $$('[data-marcas]').forEach(function (c) { c.replaceChildren.apply(c, cat.marcas.map(marcaPanel)); });
    $$('[data-submarcas]').forEach(function (c) { c.replaceChildren.apply(c, cat.marcas.map(function (b) { return el('li', {}, [el('a', { href: ruta(b.marca), lit: b.marca })]); })); });
    $$('[data-destacadas]').forEach(function (c) {
      var d = cat.maquinas.filter(function (m) { return /^s/i.test(m.destacada || ''); });
      if (!d.length) d = cfg.destacadas.map(function (n) { return cat.maquinas.filter(function (m) { return slug(m.modelo) === slug(n); })[0]; }).filter(Boolean);
      if (!d.length) d = cat.maquinas;
      c.replaceChildren.apply(c, d.slice(0, 4).map(tarjeta));
    });
  }
  /* Recibe marcas, tipos y/o maquinas, y actualiza todo lo que dependa del catálogo. */
  function catalogo(parte) {
    Object.keys(parte).forEach(function (k) { cat[k] = parte[k]; });
    pintarMarcas(); opciones();
    oyentes.forEach(function (f) { f(); });
  }
  function mostrarSeccion(id, si) {
    var s = document.getElementById(id); if (s) s.hidden = !si;
    $$('[data-nav="' + id + '"]').forEach(function (a) { a.hidden = !si; });
  }
  function videos(lista) {
    var caja = $('#lista-videos'); if (!caja) return;
    var v = lista.filter(function (x) { return leerVideo(x.url); })[0];
    caja.replaceChildren(); $('.band').hidden = !v;
    if (v) caja.appendChild(reproductor(v.url, T(v.titulo)));
  }
  function preguntas(lista) {
    var c = $('#lista-preguntas'); if (!c) return; c.replaceChildren();
    lista.forEach(function (q) { if (q.pregunta && q.respuesta) c.appendChild(el('details', {}, [el('summary', { texto: q.pregunta }), el('p', { texto: q.respuesta })])); });
    mostrarSeccion('preguntas', c.children.length > 0);
  }
  function testimonios(lista) {
    var c = $('#lista-testimonios'); if (!c) return; c.replaceChildren();
    lista.forEach(function (t) {
      if (t.testimonio && t.nombre) c.appendChild(el('figure', {}, [el('blockquote', { texto: t.testimonio }), el('figcaption', {}, [el('strong', { lit: t.nombre }), t.empresa && el('span', { lit: t.empresa })])]));
    });
    mostrarSeccion('testimonios', c.children.length > 0);
  }
  function ajustes(a) {
    ['titular', 'bajada'].forEach(function (k) { var n = $('[data-ajuste="' + k + '"]'); if (n && a[k]) n.textContent = T(a[k]); });
    if (a.whatsapp && a.whatsapp.replace(/\D/g, '').length >= 10) { tel = a.whatsapp; $$('[data-tel]').forEach(function (n) { n.textContent = tel; }); }
    if (a.mensaje_whatsapp) mensaje = a.mensaje_whatsapp;
    var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a.email || '');
    $$('[data-mail]').forEach(function (m) { m.hidden = !ok; if (ok) { m.textContent = a.email; m.href = 'mailto:' + a.email; } });
    $$('.contact__mail,[data-mail-li]').forEach(function (n) { n.hidden = !ok; });
    enlazarWa();
  }

  /* ---------- Menú ---------- */
  var burger = $('.burger'), nav = $('#nav');
  function menu(abrir) { nav.classList.toggle('is-open', abrir); burger.setAttribute('aria-expanded', String(abrir)); }
  burger.addEventListener('click', function () { menu(!nav.classList.contains('is-open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) menu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('is-open')) { menu(false); burger.focus(); } });

  /* ---------- Formulario ---------- */
  var form = $('#form'), pedido = '';
  try { pedido = decodeURIComponent(location.hash.slice(1)); } catch (e) {}
  function opciones() {
    if (!form) return;
    var s = form.interes, antes = s.value || pedido, lista = [];
    cat.marcas.forEach(function (b) { lista.push(b.marca); });
    lista.push('EnergyEyes', 'Importar o exportar', 'Otra consulta');
    if (antes && lista.indexOf(antes) < 0) lista.unshift(antes);
    s.replaceChildren.apply(s, [el('option', { value: '', texto: 'Elegí una opción' })].concat(lista.map(function (x) { return el('option', { value: x, texto: x }); })));
    s.value = antes;
  }
  if (form) {
    var validar = function (c) { var mal = !c.value.trim(); c.setAttribute('aria-invalid', String(mal)); document.getElementById('e-' + c.name).hidden = !mal; return !mal; };
    var campos = $$('input,select,textarea', form);
    campos.forEach(function (c) { c.addEventListener('input', function () { if (c.getAttribute('aria-invalid') === 'true') validar(c); }); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var malos = campos.filter(function (c) { return !validar(c); });
      if (malos.length) { malos[0].focus(); return; }
      window.open(waUrl(msg('Hola Eyes Trading, soy {nombre}. Me interesa: {interes}.', { nombre: form.nombre.value.trim(), interes: form.interes.value }) + '\n\n' + form.consulta.value.trim()), '_blank', 'noopener');
    });
  }

  $('#anio').textContent = new Date().getFullYear();
  var ultimo = {};
  function recordar(n, f) { return function (x) { ultimo[n] = x; f(x); }; }
  function repintar() { I.pagina(); catalogo({}); Object.keys(ultimo).forEach(function (n) { window.Eyes[n](ultimo[n]); }); enlazarWa(); }
  window.Eyes = { repintar: repintar, datos: cat, el: el, slug: slug, foto: foto, esFoto: esFoto, ruta: ruta, tarjeta: tarjeta, marcaPanel: marcaPanel, esVideo: leerVideo, reproductor: reproductor, msg: msg, icono: icono, enlazarWa: enlazarWa,
    alCambiar: function (f) { oyentes.push(f); }, catalogo: catalogo, videos: recordar('videos', videos), preguntas: recordar('preguntas', preguntas), testimonios: recordar('testimonios', testimonios), ajustes: recordar('ajustes', ajustes) };
  I.selector(); I.pagina(); catalogo({}); window.Eyes.videos(cfg.videos); enlazarWa();
})();
