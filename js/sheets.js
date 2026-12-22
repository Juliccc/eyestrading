/* Lee el contenido desde Google Sheets, sin servidor ni claves.
   Cada pestaña se valida por sus encabezados: si algo falla, queda el contenido de respaldo. */
(function () {
  'use strict';
  var valor = (window.EYES_CONFIG.planilla || '').trim();
  var revisar = /[?&]revisar\b/.test(location.search), panel = null;
  if (revisar) panel = abrirPanel();
  if (!valor) { if (panel) panel.fin('no', 'Todavía no hay ninguna planilla conectada', 'Pegá el link en js/config.js, entre las comillas de "planilla".'); return; }
  var m = valor.match(/\/spreadsheets\/d\/([\w-]{20,})/);
  var id = m ? m[1] : (/^[\w-]{20,}$/.test(valor) ? valor : '');
  if (!id || /\/d\/e\//.test(valor)) {
    console.warn('[Eyes] El link de la planilla en js/config.js no es válido.');
    if (panel) panel.fin('no', 'El link de la planilla no es válido', 'Copialo desde la barra del navegador con la planilla abierta. No sirve el de "Publicar en la web".');
    return;
  }

  var CACHE = 'eyes-planilla-v2-' + id;
  var PESTANAS = {
    Videos: { columnas: ['url'], usar: function (f) { window.Eyes.videos(f); } },
    Marcas: { columnas: ['marca'], usar: function (f) { if (f.length) window.Eyes.catalogo({ marcas: f }); } },
    Tipos: { columnas: ['marca', 'tipo'], usar: function (f) { window.Eyes.catalogo({ tipos: f }); } },
    Maquinas: { columnas: ['marca', 'tipo', 'modelo'], usar: function (f) { if (f.length) window.Eyes.catalogo({ maquinas: f.filter(function (m) { return m.marca && m.tipo && m.modelo; }) }); } },
    Traducciones: { columnas: ['espanol', 'ingles'], usar: function (f) { window.EyesIdioma.planilla(f); window.Eyes.repintar(); } },
    Preguntas: { columnas: ['pregunta', 'respuesta'], usar: function (f) { window.Eyes.preguntas(f); } },
    Testimonios: { columnas: ['nombre', 'testimonio'], usar: function (f) { window.Eyes.testimonios(f); } },
    Ajustes: { columnas: ['clave', 'valor'], usar: function (f) {
      var a = {}; f.forEach(function (x) { a[x.clave.toLowerCase()] = x.valor; }); window.Eyes.ajustes(a);
    } }
  };

  function normal(t) { return String(t || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }

  function filas(resp, columnas) {
    if (!resp || resp.status === 'error' || !resp.table) return null;
    var cols = resp.table.cols.map(function (c) { return normal(c.label).replace(/ .*/, ''); });
    // Si la pestaña no existe, Google devuelve la primera: por eso se controlan los encabezados.
    if (!columnas.every(function (c) { return cols.indexOf(c) > -1; })) return null;
    return resp.table.rows.map(function (r) {
      var o = {};
      cols.forEach(function (c, i) {
        var x = r.c && r.c[i];
        if (c) o[c] = x && x.v != null ? String(typeof x.v === 'string' ? x.v : (x.f || x.v)).trim() : '';
      });
      return o;
    }).filter(function (o) {
      return ['no', 'false', 'falso'].indexOf(normal(o.mostrar)) < 0 && columnas.some(function (c) { return o[c]; });
    });
  }

  function pedir(nombre) {
    return new Promise(function (listo) {
      var cb = '__eyes_' + nombre, s = document.createElement('script'), t;
      function fin(r) { clearTimeout(t); window[cb] = function () {}; s.remove(); listo(r); }
      window[cb] = fin;
      t = setTimeout(function () { fin(null); }, 8000);
      s.onerror = function () { fin(null); };
      s.src = 'https://docs.google.com/spreadsheets/d/' + id + '/gviz/tq?headers=1&sheet=' + encodeURIComponent(nombre) +
        '&tqx=responseHandler:' + cb + '&_=' + Date.now();
      document.head.appendChild(s);
    });
  }

  // Primero lo último guardado (sin parpadeo), después lo actual.
  var guardado = {};
  try { guardado = JSON.parse(localStorage.getItem(CACHE)) || {}; } catch (e) {}
  function guardar() { try { localStorage.setItem(CACHE, JSON.stringify(guardado)); } catch (e) {} }
  var esperas = Object.keys(PESTANAS).map(function (n) {
    if (guardado[n]) PESTANAS[n].usar(guardado[n]);
    return pedir(n).then(function (resp) {
      var f = filas(resp, PESTANAS[n].columnas);
      if (panel) panel.fila(n, f, resp);
      if (!f) { console.warn('[Eyes] No se pudo leer la pestaña "' + n + '". Para ver el detalle abrí la página con ?revisar al final.'); return false; }
      if (JSON.stringify(f) !== JSON.stringify(guardado[n])) { PESTANAS[n].usar(f); guardado[n] = f; guardar(); }
      return true;
    });
  });
  if (panel) Promise.all(esperas).then(function (r) {
    var ok = r.filter(Boolean).length;
    if (!ok) panel.fin('no', 'La planilla no responde', 'Revisá que esté compartida como "Cualquier persona con el enlace: Lector".');
    else if (ok < r.length) panel.fin('medio', 'Conectada, con pestañas para revisar', 'Las que fallan muestran el contenido de respaldo.');
    else panel.fin('si', 'La planilla está conectada y funciona', 'Lo que ves en la web sale de Google Sheets.');
  });

  /* Panel de control: se abre agregando ?revisar a la dirección. Los visitantes no lo ven. */
  function abrirPanel() {
    var el = function (t, x, c) { var n = document.createElement(t); if (x) n.textContent = x; if (c) n.className = c; return n; };
    var caja = el('section', '', 'rev'), tit = el('h2', 'Revisando la planilla…'), sub = el('p'), ul = el('ul'), b = el('button', 'Cerrar', 'btn btn--green btn--sm');
    caja.setAttribute('role', 'status'); caja.lang = 'es'; b.type = 'button';
    b.addEventListener('click', function () { caja.remove(); });
    [tit, sub, ul, b].forEach(function (n) { caja.appendChild(n); }); document.body.appendChild(caja);
    function linea(ok, texto) { ul.appendChild(el('li', texto, ok ? 'si' : 'no')); }
    return {
      fila: function (n, f, resp) {
        if (!f) { linea(false, n + ': ' + (!resp ? 'no respondió' : resp.status === 'error' ? 'sin permiso para leerla' : 'no existe o cambiaron los encabezados')); return; }
        linea(true, n + ': ' + f.length + (f.length === 1 ? ' fila visible' : ' filas visibles'));
        if (n === 'Maquinas' || n === 'Videos') f.forEach(function (x) {
          var u = x.video || x.url; if (u && !window.Eyes.esVideo(u)) linea(false, 'Link de video no reconocido en ' + (x.modelo || x.titulo || n) + ': ' + u);
        });
      },
      fin: function (c, t, s) {
        tit.textContent = t; sub.textContent = s; caja.classList.add('rev--' + c);
        var D = window.Eyes.datos, propios = D.marcas.map(function (x) { return x.marca; }).concat(D.maquinas.map(function (x) { return x.modelo; }), 'EnergyEyes', 'Eyes Trading', 'Bio-Star Ø');
        var f = window.EyesIdioma.faltan().filter(function (x) { return propios.indexOf(x) < 0 && !propios.some(function (p) { return p && x.indexOf(p) > -1 && x.length < p.length + 14; }); });
        if (window.EyesIdioma.lang !== 'es' && f.length) linea(false, 'En esta página faltan ' + f.length + ' traducciones: ' + f.slice(0, 6).join(' / '));
      }
    };
  }
})();
