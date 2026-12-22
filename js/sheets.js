/* Lee el contenido desde Google Sheets, sin servidor ni claves.
   Cada pestaña se valida por sus encabezados: si algo falla, queda el contenido de respaldo. */
(function () {
  'use strict';
  var valor = (window.EYES_CONFIG.planilla || '').trim();
  if (!valor) return;
  var m = valor.match(/\/spreadsheets\/d\/([\w-]{20,})/);
  var id = m ? m[1] : (/^[\w-]{20,}$/.test(valor) ? valor : '');
  if (!id || /\/d\/e\//.test(valor)) { console.warn('[Eyes] El link de la planilla en js/config.js no es válido.'); return; }

  var CACHE = 'eyes-planilla-' + id;
  var PESTANAS = {
    Videos: { columnas: ['url'], usar: function (f) { window.Eyes.videos(f); } },
    Productos: { columnas: ['division', 'nombre'], usar: function (f) { window.Eyes.productos(f); } },
    Preguntas: { columnas: ['pregunta', 'respuesta'], usar: function (f) { window.Eyes.preguntas(f); } },
    Testimonios: { columnas: ['nombre', 'testimonio'], usar: function (f) { window.Eyes.testimonios(f); } },
    Ajustes: { columnas: ['clave', 'valor'], usar: function (f) {
      var a = {}; f.forEach(function (x) { a[x.clave.toLowerCase()] = x.valor; }); window.Eyes.ajustes(a);
    } }
  };

  function normal(t) { return String(t || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }

  function filas(resp, columnas) {
    if (!resp || resp.status === 'error' || !resp.table) return null;
    var cols = resp.table.cols.map(function (c) { return normal(c.label); });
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
  Object.keys(PESTANAS).forEach(function (n) {
    if (guardado[n]) PESTANAS[n].usar(guardado[n]);
    pedir(n).then(function (resp) {
      var f = filas(resp, PESTANAS[n].columnas);
      if (!f) { console.warn('[Eyes] No se pudo leer la pestaña "' + n + '". Revisá que exista, sus encabezados y que la planilla sea pública.'); return; }
      if (JSON.stringify(f) === JSON.stringify(guardado[n])) return;
      PESTANAS[n].usar(f);
      guardado[n] = f;
      try { localStorage.setItem(CACHE, JSON.stringify(guardado)); } catch (e) {}
    });
  });
})();
