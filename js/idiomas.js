/* Idiomas: el español es el original y la clave de cada traducción.
   El idioma sale de ?lang=xx o de la última elección. Los textos están en js/idiomas/xx.js
   y la pestaña Traducciones de la planilla puede agregar o corregir. */
(function () {
  'use strict';
  var LISTA = { es: 'Español', en: 'English', pt: 'Português', fr: 'Français', it: 'Italiano', zh: '中文' };
  var COL = { en: 'ingles', pt: 'portugues', fr: 'frances', it: 'italiano', zh: 'chino' };
  var q = new URLSearchParams(location.search), pedido = q.get('lang'), guardado = null;
  try { guardado = localStorage.getItem('eyes-idioma'); } catch (e) {}
  var lang = LISTA[pedido] ? pedido : LISTA[guardado] ? guardado : 'es';
  if (LISTA[pedido]) { try { localStorage.setItem('eyes-idioma', lang); } catch (e) {} }
  document.documentElement.lang = { es: 'es-AR', pt: 'pt-BR', zh: 'zh-CN' }[lang] || lang;
  if (lang !== 'es') document.write('<script src="js/idiomas/' + lang + '.js"><\/script>');

  var extra = {}, faltan = {}, originales = new WeakMap();
  function limpio(t) { return String(t).replace(/\s+/g, ' ').trim(); }
  /* t('Ver {n} productos', {n: 5}) */
  function t(texto, datos) {
    if (texto == null || texto === '') return texto;
    var k = limpio(texto), r = String(texto);
    if (lang !== 'es') { var d = extra[k] || (window.EYES_IDIOMA || {})[k]; if (d) r = d; else if (/[a-záéíóúñ]{3}/i.test(k)) faltan[k] = 1; }
    return datos ? r.replace(/\{(\w+)\}/g, function (_, c) { return datos[c]; }) : r;
  }
  function hay(k) { return extra[k] || (window.EYES_IDIOMA || {})[k]; }
  /* Traduce lo que ya viene escrito en el HTML. */
  function pagina() {
    if (lang === 'es') return;
    var w = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) {
      if (/^(SCRIPT|STYLE|NOSCRIPT)$/.test(n.parentNode.nodeName)) continue;
      var o = originales.get(n) || limpio(n.nodeValue);
      if (o && hay(o)) { originales.set(n, o); n.nodeValue = n.nodeValue.replace(/^(\s*)[\s\S]*?(\s*)$/, function (_, a, b) { return a + hay(o) + b; }); }
    }
    Array.prototype.forEach.call(document.querySelectorAll('[alt],[aria-label],[placeholder],meta[content]'), function (e) {
      var m = originales.get(e) || {};
      ['alt', 'aria-label', 'placeholder', 'content'].forEach(function (a) {
        var o = m[a] || e.getAttribute(a); if (o && hay(limpio(o))) { m[a] = o; e.setAttribute(a, hay(limpio(o))); }
      });
      originales.set(e, m);
    });
    var c = document.querySelector('link[rel=canonical]');
    if (c && c.href.indexOf('lang=') < 0) c.href += '?lang=' + lang;
  }
  function planilla(filas) {
    extra = {};
    filas.forEach(function (f) { if (f.espanol && f[COL[lang]]) extra[limpio(f.espanol)] = f[COL[lang]]; });
  }
  function selector() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-idioma]'), function (s) {
      Object.keys(LISTA).forEach(function (k) { var o = document.createElement('option'); o.value = k; o.textContent = LISTA[k]; o.lang = k; s.appendChild(o); });
      s.value = lang;
      s.addEventListener('change', function () { var u = new URL(location.href); u.searchParams.set('lang', s.value); location.assign(u.href); });
    });
  }
  window.EyesIdioma = { lang: lang, lista: LISTA, t: t, si: function (k) { return (lang !== 'es' && hay(k)) || k; }, pagina: pagina, planilla: planilla, selector: selector, faltan: function () { return Object.keys(faltan); } };
})();
