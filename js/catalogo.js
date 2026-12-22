/* Catálogo: marca > tipo de máquina > modelo. La dirección (#/rinieri/intercepas/el) se puede compartir. */
(function () {
  'use strict';
  var T = window.EyesIdioma.t, E = window.Eyes, el = E.el, slug = E.slug, D = E.datos;
  var vista = document.getElementById('vista'), migas = document.getElementById('migas'), arbol = document.getElementById('arbol'), buscar = document.getElementById('buscar');
  function igual(a, b) { return slug(a) === slug(b); }
  function maquinas(marca, tipo) { return D.maquinas.filter(function (m) { return igual(m.marca, marca) && (!tipo || igual(m.tipo, tipo)); }); }
  function tipos(marca) {
    var orden = [];
    D.tipos.forEach(function (t) { if (igual(t.marca, marca) && maquinas(marca, t.tipo).length) orden.push(t); });
    maquinas(marca).forEach(function (m) { if (!orden.some(function (t) { return igual(t.tipo, m.tipo); })) orden.push({ marca: marca, tipo: m.tipo, descripcion: '' }); });
    return orden;
  }
  function cuenta(n) { return n === 1 ? T('1 modelo') : T('{n} modelos', { n: n }); }
  function version(v) { return v.split(' · ').map(window.EyesIdioma.si).join(' · '); }
  function rango(v) { return v.replace(/(\d)-(\d)/, '$1–$2'); }
  function columna(c) { var u = c.match(/^(.*?)\s*\(([^)]+)\)$/); return u ? { n: T(u[1]), u: u[2] } : { n: T(c), u: '' }; }
  function norma(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function grilla(clase, hijos) { return el('div', { class: clase }, hijos); }

  function pintarArbol(b, t, m) {
    arbol.replaceChildren.apply(arbol, D.marcas.map(function (x) {
      var abierta = b && igual(b.marca, x.marca);
      return el('div', { class: 'tree__m' }, [
        el('a', { href: E.ruta(x.marca), class: 'tree__a', 'aria-current': abierta && !t ? 'page' : null, lit: x.marca }),
        abierta && el('ul', {}, tipos(x.marca).map(function (y) {
          var en = t && igual(t.tipo, y.tipo);
          return el('li', {}, [el('a', { href: E.ruta(x.marca, y.tipo), 'aria-current': en && !m ? 'page' : null, class: en ? 'on' : null, texto: y.tipo }),
            en && el('ul', {}, maquinas(x.marca, y.tipo).map(function (z) { return el('li', {}, [el('a', { href: E.ruta(x.marca, y.tipo, z.modelo), 'aria-current': m === z ? 'page' : null, texto: z.modelo })]); }))]);
        }))]);
    }));
  }
  function pintarMigas(partes) {
    migas.replaceChildren(el('ol', {}, partes.map(function (p, i) {
      return el('li', {}, [i === partes.length - 1 ? el('span', { 'aria-current': 'page', lit: p[0] }) : el('a', { href: p[1], lit: p[0] })]);
    })));
  }

  function ficha(m) {
    var filas = (m.ficha || '').split(/\r?\n/).map(function (f) { return f.split('|').map(function (c) { return c.trim(); }); }).filter(function (f) { return f.length > 1; });
    var cab = filas.shift(), video = E.reproductor(m.video, T(m.modelo) + ' ' + T(m.nombre)), src = E.foto(m), nombre = m.marca + ' ' + T(m.modelo);
    var wa = el('a', { class: 'btn btn--wa', 'data-wa': '', href: 'contacto.html' }, [E.icono(), el('span', { texto: 'Consultar por WhatsApp' })]);
    var cot = el('a', { class: 'btn btn--out', texto: 'Pedir cotización' });
    function elegir(v) {
      var q = nombre + (v ? ' (' + v + ')' : '');
      wa.dataset.wa = E.msg('Hola, quiero consultar por {x}.', { x: q }); cot.href = 'contacto.html#' + encodeURIComponent(q); E.enlazarWa(vista);
    }
    var foto = src && el('div', { class: 'pic' + (E.esFoto(src) ? ' pic--foto' : '') }, [el('img', { src: src, alt: nombre + ', ' + T(m.nombre) })]);
    var car = (m.caracteristicas || '').split(/;|\n/).map(function (c) { return c.trim(); }).filter(Boolean);
    var tec = null;
    if (cab && filas.length) {
      var dl = el('dl', { class: 'spec', 'aria-live': 'polite' }), chips = el('div', { class: 'chips', role: 'group', 'aria-label': T('Versión') });
      var usar = function (f, b) {
        dl.replaceChildren.apply(dl, cab.slice(1).map(function (c, i) {
          var u = columna(c);
          return el('div', {}, [el('dt', { lit: u.n }), el('dd', { lit: rango(f[i + 1] || '-') }, [u.u && el('small', { lit: ' ' + u.u })])]);
        }));
        Array.prototype.forEach.call(chips.children, function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        elegir(f[0]);
      };
      filas.forEach(function (f) { var b = el('button', { type: 'button', lit: version(f[0]) }); b.addEventListener('click', function () { usar(f, b); }); chips.appendChild(b); });
      tec = el('section', { class: 'tec' }, [el('h2', { texto: 'Ficha técnica' }), el('p', { texto: filas.length > 1 ? 'Elegí una versión para ver sus datos.' : '' }), chips, dl,
        filas.length > 1 && el('details', { class: 'all' }, [el('summary', { texto: 'Comparar todas las versiones' }), el('div', { class: 'scroll', tabindex: '0', role: 'region', 'aria-label': T('Tabla de versiones') }, [el('table', {}, [
          el('thead', {}, [el('tr', {}, cab.map(function (c) { var u = columna(c); return el('th', { scope: 'col', lit: u.n + (u.u ? ' (' + u.u + ')' : '') }); }))]),
          el('tbody', {}, filas.map(function (f) { return el('tr', {}, f.map(function (c, i) { return el(i ? 'td' : 'th', { scope: i ? null : 'row', lit: i ? rango(c) : version(c) }); })); }))])])])]);
      usar(filas[0], chips.children[0]);
    }
    var otras = maquinas(m.marca, m.tipo).filter(function (x) { return x !== m; }).slice(0, 3);
    vista.replaceChildren(
      el('div', { class: 'ficha' }, [
        el('div', { class: 'ficha__m' }, [video || foto]),
        el('div', { class: 'ficha__t' }, [el('p', { class: 'kicker', lit: m.marca + ' · ' + T(m.tipo) }), el('h1', { texto: m.modelo }), el('p', { class: 'sub-h', texto: m.nombre }), el('p', { texto: m.resumen }), el('div', { class: 'actions' }, [wa, cot])])]),
      el('div', { class: 'ficha ficha--2' }, [car.length ? el('section', {}, [el('h2', { texto: 'Características' }), el('ul', { class: 'ticks' }, car.map(function (c) { return el('li', { texto: c }); }))]) : null, video && m.imagen ? foto : null]),
      tec || '', otras.length ? el('section', { class: 'tec' }, [el('h2', { lit: T('Más en {x}', { x: T(m.tipo) }) }), grilla('grid', otras.map(E.tarjeta))]) : '');
    if (!tec) elegir('');
    E.enlazarWa(vista);
  }

  function pintar(mover) {
    var q = buscar.value.trim(), r = [];
    try { r = decodeURIComponent(location.hash).replace(/^#\/?/, '').split('/').filter(Boolean); } catch (e) {}
    var b = D.marcas.filter(function (x) { return slug(x.marca) === r[0]; })[0];
    var t = b && tipos(b.marca).filter(function (x) { return slug(x.tipo) === r[1]; })[0];
    var m = t && maquinas(b.marca, t.tipo).filter(function (x) { return slug(x.modelo) === r[2]; })[0];
    pintarArbol(b, t, m);
    var p = [[T('Catálogo'), 'catalogo.html#/']];
    if (q) {
      var zh = window.EyesIdioma.lang === 'zh', pal = norma(q).split(/\s+/), res = D.maquinas.filter(function (x) {
        var s = ' ' + norma([x.marca, x.tipo, x.modelo, x.nombre, x.resumen, T(x.tipo), T(x.modelo), T(x.nombre), T(x.resumen)].join(' ')).replace(/[^\p{L}\p{N}]+/gu, ' ');
        return pal.every(function (w) { return s.indexOf(zh ? w : ' ' + w) > -1; });
      });
      p.push([T('Búsqueda')]); pintarMigas(p);
      vista.replaceChildren(el('h1', { lit: res.length ? T('Resultados para “{q}”', { q: q }) : T('No encontramos “{q}”', { q: q }) }),
        res.length ? el('p', { class: 'lead', lit: cuenta(res.length) }) : el('p', { class: 'lead', texto: 'Probá con otra palabra o escribinos: quizás podamos conseguirla.' }),
        res.length ? grilla('grid', res.map(E.tarjeta)) : el('a', { class: 'btn btn--wa', 'data-wa': E.msg('Hola, busco: {x}', { x: q }), href: 'contacto.html' }, [E.icono(), el('span', { texto: 'Consultar por WhatsApp' })]));
      E.enlazarWa(vista); return;
    }
    if (b) p.push([b.marca, E.ruta(b.marca)]);
    if (t) p.push([T(t.tipo), E.ruta(b.marca, t.tipo)]);
    if (m) p.push([T(m.modelo)]);
    pintarMigas(p);
    if (m) ficha(m);
    else if (t) vista.replaceChildren(el('h1', { texto: t.tipo }), el('p', { class: 'lead', lit: [T(t.descripcion), b.marca].filter(Boolean).join(' · ') }), grilla('grid', maquinas(b.marca, t.tipo).map(E.tarjeta)));
    else if (b) vista.replaceChildren(el('h1', { lit: b.marca }), el('p', { class: 'lead', texto: b.descripcion }), grilla('types', tipos(b.marca).map(function (x) {
      var ms = maquinas(b.marca, x.tipo), src = E.foto(ms[0]);
      return el('a', { class: 'type', href: E.ruta(b.marca, x.tipo) }, [el('span', { class: 'type__i' + (src && E.esFoto(src) ? ' type__i--foto' : '') }, [src && el('img', { src: src, alt: '', loading: 'lazy' })]),
        el('span', { class: 'type__b' }, [el('strong', { texto: x.tipo }), x.descripcion && el('span', { texto: x.descripcion }), el('em', { lit: cuenta(ms.length) })])]);
    })));
    else vista.replaceChildren(el('h1', { texto: 'Catálogo de máquinas' }), el('p', { class: 'lead', texto: 'Elegí una marca, después el tipo de máquina y el modelo.' }), grilla('brands', D.marcas.map(E.marcaPanel)));
    document.title = (m ? m.marca + ' ' + T(m.modelo) + ', ' + T(m.nombre) : t ? T(t.tipo) + ' ' + b.marca : b ? b.marca : T('Catálogo de máquinas')) + ' | Eyes Trading';
    if (mover) { window.scrollTo(0, 0); vista.focus({ preventScroll: true }); }
  }
  window.addEventListener('hashchange', function () { buscar.value = ''; pintar(true); });
  buscar.addEventListener('input', function () { pintar(false); });
  E.alCambiar(function () { pintar(false); });
  pintar(false);
})();
