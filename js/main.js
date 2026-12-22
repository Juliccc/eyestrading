/* Comportamiento de la página. Expone window.Eyes para que sheets.js actualice el contenido. */
(function () {
  'use strict';
  var cfg = window.EYES_CONFIG;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function el(tag, attrs, hijos) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'texto') n.textContent = attrs[k]; else n.setAttribute(k, attrs[k]);
    });
    (hijos || []).forEach(function (h) { if (h) n.appendChild(h); });
    return n;
  }
  function urlSegura(u) { return /^https?:\/\//i.test(u || ''); }

  /* ---------- WhatsApp ---------- */
  var tel = cfg.whatsapp, mensaje = cfg.mensaje;
  function waUrl(msg) { return 'https://wa.me/' + tel.replace(/\D/g, '') + '?text=' + encodeURIComponent(msg || mensaje); }
  function enlazarWa(raiz) {
    $$('[data-wa]', raiz).forEach(function (a) {
      a.href = waUrl(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener';
    });
  }

  /* ---------- Videos ---------- */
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
  function mostrarSeccion(id, si) {
    document.getElementById(id).hidden = !si;
    $$('[data-nav="' + id + '"]').forEach(function (a) { a.hidden = !si; });
  }
  function videos(lista) {
    var caja = $('#lista-videos'); caja.textContent = '';
    lista.forEach(function (v) {
      var d = leerVideo(v.url);
      if (!d) { console.warn('[Eyes] Link de video no reconocido:', v.url); return; }
      var titulo = v.titulo || 'Video de Eyes Trading', marco;
      if (d.archivo) {
        marco = el('div', { class: 'video' }, [el('video', { src: d.archivo, controls: '', preload: 'metadata', title: titulo })]);
      } else {
        marco = el('div', { class: 'video' });
        var b = el('button', { type: 'button', 'aria-label': 'Reproducir: ' + titulo }, [
          d.poster && el('img', { src: d.poster, alt: '', loading: 'lazy' }), el('span', { class: 'play' })]);
        b.addEventListener('click', function () {
          // Abierto con doble clic (file://) YouTube bloquea el reproductor: se abre en otra pestaña.
          if (location.protocol === 'file:') { window.open(d.ver, '_blank', 'noopener'); return; }
          var f = el('iframe', { src: d.embed, title: titulo, allow: 'autoplay; encrypted-media; fullscreen; picture-in-picture', allowfullscreen: '', referrerpolicy: 'strict-origin-when-cross-origin' });
          marco.replaceChildren(f); f.focus();
        });
        marco.appendChild(b);
      }
      caja.appendChild(el('figure', {}, [marco, el('figcaption', {}, [
        el('strong', { texto: titulo }), v.descripcion && el('span', { texto: v.descripcion })])]));
    });
    mostrarSeccion('videos', caja.children.length > 0);
  }

  /* ---------- Productos, preguntas, testimonios, ajustes ---------- */
  function imagen(u) {
    var m = (u || '').match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?.*?id=)([\w-]+)/);
    if (m) return 'https://drive.google.com/thumbnail?id=' + m[1] + '&sz=w900';
    return urlSegura(u) || /^img\/[\w .()-]+$/.test(u || '') ? u : '';
  }
  function productos(lista) {
    $$('[data-productos]').forEach(function (caja) {
      var division = caja.dataset.productos;
      caja.textContent = '';
      lista.filter(function (p) { return p.nombre && (p.division || '').toLowerCase().replace(/\s/g, '') === division.toLowerCase(); })
        .forEach(function (p) {
          var src = imagen(p.imagen);
          caja.appendChild(el('article', { class: 'card' }, [
            src && el('img', { src: src, alt: p.nombre, loading: 'lazy', width: 450, height: 400 }),
            el('div', { class: 'card__b' }, [
              el('h3', { texto: p.nombre }), p.descripcion && el('p', { texto: p.descripcion }),
              el('a', { 'data-wa': 'Hola, quiero consultar por ' + p.nombre + ' (' + division + ').', href: '#contacto', texto: 'Consultar' })])]));
        });
      enlazarWa(caja);
    });
  }
  function preguntas(lista) {
    var caja = $('#lista-preguntas'); caja.textContent = '';
    lista.forEach(function (q) {
      if (q.pregunta && q.respuesta) caja.appendChild(el('details', {}, [el('summary', { texto: q.pregunta }), el('p', { texto: q.respuesta })]));
    });
    mostrarSeccion('preguntas', caja.children.length > 0);
  }
  function testimonios(lista) {
    var caja = $('#lista-testimonios'); caja.textContent = '';
    lista.forEach(function (t) {
      if (t.testimonio && t.nombre) caja.appendChild(el('figure', {}, [el('blockquote', { texto: t.testimonio }),
        el('figcaption', {}, [el('strong', { texto: t.nombre }), t.empresa && el('span', { texto: t.empresa })])]));
    });
    mostrarSeccion('testimonios', caja.children.length > 0);
  }
  function ajustes(a) {
    ['titular', 'bajada'].forEach(function (k) { if (a[k]) $('[data-ajuste="' + k + '"]').textContent = a[k]; });
    if (a.whatsapp && a.whatsapp.replace(/\D/g, '').length >= 10) { tel = a.whatsapp; $('[data-tel]').textContent = tel; }
    if (a.mensaje_whatsapp) mensaje = a.mensaje_whatsapp;
    var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a.email || ''), m = $('[data-mail]');
    if (ok) { m.textContent = a.email; m.href = 'mailto:' + a.email; }
    $('.contact__mail').hidden = !ok;
    enlazarWa();
  }

  /* ---------- Interfaz ---------- */
  var burger = $('.burger'), nav = $('#nav');
  function menu(abrir) { nav.classList.toggle('is-open', abrir); burger.setAttribute('aria-expanded', String(abrir)); }
  burger.addEventListener('click', function () { menu(!nav.classList.contains('is-open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) menu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('is-open')) { menu(false); burger.focus(); } });

  var tabs = $$('[role="tab"]');
  function elegir(t, foco) {
    tabs.forEach(function (x) {
      var on = x === t; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
    });
    if (foco) t.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { elegir(t); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); elegir(tabs[(i + d + tabs.length) % tabs.length], true); }
    });
  });

  var form = $('#form');
  function validar(c) {
    var mal = !c.value.trim();
    c.setAttribute('aria-invalid', String(mal)); document.getElementById('e-' + c.name).hidden = !mal;
    return !mal;
  }
  var campos = $$('input,select,textarea', form);
  campos.forEach(function (c) { c.addEventListener('input', function () { if (c.getAttribute('aria-invalid') === 'true') validar(c); }); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var malos = campos.filter(function (c) { return !validar(c); });
    if (malos.length) { malos[0].focus(); return; }
    window.open(waUrl('Hola Eyes Trading, soy ' + form.nombre.value.trim() + '.\nDivisión: ' + form.servicio.value + '\nConsulta: ' + form.consulta.value.trim()), '_blank', 'noopener');
  });

  $('#anio').textContent = new Date().getFullYear();
  videos(cfg.videos);
  enlazarWa();
  window.Eyes = { videos: videos, productos: productos, preguntas: preguntas, testimonios: testimonios, ajustes: ajustes };
})();
