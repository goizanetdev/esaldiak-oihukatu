/* ==========================================================================
   Esaldiak Oihukatu — galería
   Lee la hoja de Google Sheets publicada como CSV y pinta las piezas.
   Columnas esperadas: ID, Título, Fecha, Image_ID, Categoria
   (Image_ID puede ser el enlace de Drive, el ID a secas o un enlace con ?id=)
   Las filas sin imagen se ignoran.
   ========================================================================== */
(function () {
  'use strict';

  var CONFIG = {
    CSV_URL: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSZCYXKUUGDmzaWngBiYCZkLlTB1gteT8jQY9Rx0ZxMATToTUOP8Aye2wV94IZoAjbYw0fz6y9FP0Yu/pub?output=csv',
    THUMB_W: 720,     // ancho de las miniaturas de la galería
    FULL_W: 1080,     // ancho de la imagen base para generar la vertical
    LATEST: 6         // piezas que se muestran en Inicio
  };

  var I18N = window.I18N;
  var t = I18N.t;

  /* ---------- Utilidades ---------- */

  function el(tag, attrs) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k];
      if (v === false || v === null || v === undefined) return;
      if (k === 'class') n.className = v;
      else n.setAttribute(k, v === true ? '' : v);
    });
    Array.prototype.slice.call(arguments, 2).forEach(function (c) {
      if (c === null || c === undefined || c === false) return;
      n.append(c.nodeType ? c : document.createTextNode(c));
    });
    return n;
  }

  function norm(s) {
    return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase().replace(/[^a-z0-9]/g, '');
  }

  function parseCSV(text) {
    if (text.charCodeAt(0) === 0xFEFF) text = text.slice(1);
    var rows = [], row = [], cur = '', q = false, i, c;
    for (i = 0; i < text.length; i++) {
      c = text[i];
      if (q) {
        if (c === '"') {
          if (text[i + 1] === '"') { cur += '"'; i++; } else { q = false; }
        } else { cur += c; }
      } else if (c === '"') {
        q = true;
      } else if (c === ',') {
        row.push(cur); cur = '';
      } else if (c === '\n' || c === '\r') {
        if (c === '\r' && text[i + 1] === '\n') i++;
        row.push(cur); cur = ''; rows.push(row); row = [];
      } else {
        cur += c;
      }
    }
    if (cur !== '' || row.length) { row.push(cur); rows.push(row); }
    return rows;
  }

  function driveId(v) {
    v = (v || '').trim();
    if (!v) return '';
    var m = v.match(/\/d\/([\w-]{10,})/) || v.match(/[?&]id=([\w-]{10,})/);
    if (m) return m[1];
    return /^[\w-]{20,}$/.test(v) ? v : '';
  }

  function imageUrls(id, w) {
    return [
      'https://lh3.googleusercontent.com/d/' + id + '=w' + w,
      'https://drive.google.com/thumbnail?id=' + id + '&sz=w' + w
    ];
  }

  function downloadUrl(id) {
    return 'https://drive.google.com/uc?export=download&id=' + id;
  }

  function fmtDate(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || '');
    if (!m) return s || '';
    try {
      return new Intl.DateTimeFormat(I18N.lang, { year: 'numeric', month: 'long', day: 'numeric' })
        .format(new Date(+m[1], +m[2] - 1, +m[3]));
    } catch (e) { return s; }
  }

  function toast(msg) {
    var n = el('div', { class: 'aviso', role: 'status' }, msg);
    document.body.appendChild(n);
    setTimeout(function () { n.remove(); }, 6000);
  }

  /* ---------- Datos ---------- */

  function loadPieces() {
    return fetch(CONFIG.CSV_URL, { cache: 'no-cache' })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.text();
      })
      .then(function (text) {
        var rows = parseCSV(text);
        if (!rows.length) return [];
        var head = rows[0].map(norm);
        var col = function (name) { return head.indexOf(name); };
        var ix = { id: col('id'), title: col('titulo'), date: col('fecha'), img: col('imageid'), cat: col('categoria') };
        var get = function (r, i) { return i > -1 && r[i] !== undefined ? r[i].trim() : ''; };

        return rows.slice(1).map(function (r) {
          return {
            id: get(r, ix.id),
            title: get(r, ix.title),
            date: get(r, ix.date),
            imageId: driveId(get(r, ix.img)),
            category: get(r, ix.cat).toLowerCase()
          };
        }).filter(function (p) { return p.imageId; })
          .sort(function (a, b) {
            return (b.date || '').localeCompare(a.date || '') || (Number(b.id) - Number(a.id));
          });
      });
  }

  /* ---------- Descarga vertical (1080×1920, fondo desenfocado) ---------- */

  function loadImage(urls) {
    return new Promise(function (resolve, reject) {
      var i = 0;
      (function next() {
        if (i >= urls.length) return reject(new Error('sin imagen'));
        var img = new Image();
        img.crossOrigin = 'anonymous';
        img.referrerPolicy = 'no-referrer';
        img.onload = function () { resolve(img); };
        img.onerror = function () { i++; next(); };
        img.src = urls[i];
      })();
    });
  }

  function saveBlob(blob, name) {
    var url = URL.createObjectURL(blob);
    var a = el('a', { href: url, download: name });
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 10000);
  }

  function makeVertical(p, btn) {
    btn.disabled = true;
    return loadImage(imageUrls(p.imageId, CONFIG.FULL_W))
      .then(function (img) {
        var W = 1080, H = 1920;
        var c = document.createElement('canvas');
        c.width = W; c.height = H;
        var ctx = c.getContext('2d');
        var cover = Math.max(W / img.width, H / img.height);

        if ('filter' in ctx) {
          var s = cover * 1.15;
          ctx.filter = 'blur(40px)';
          ctx.drawImage(img, (W - img.width * s) / 2, (H - img.height * s) / 2, img.width * s, img.height * s);
          ctx.filter = 'none';
        } else {
          // Safari antiguo: sin ctx.filter, se desenfoca reduciendo y ampliando
          var sc = document.createElement('canvas');
          sc.width = 54; sc.height = 96;
          var s2 = Math.max(54 / img.width, 96 / img.height);
          sc.getContext('2d').drawImage(img, (54 - img.width * s2) / 2, (96 - img.height * s2) / 2, img.width * s2, img.height * s2);
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(sc, 0, 0, W, H);
        }

        var fh = img.height * (W / img.width);
        ctx.drawImage(img, 0, (H - fh) / 2, W, fh);

        return new Promise(function (res, rej) {
          c.toBlob(function (b) { b ? res(b) : rej(new Error('blob')); }, 'image/png');
        });
      })
      .then(function (blob) {
        saveBlob(blob, 'esaldiak-oihukatu-' + (p.id || p.imageId) + '-vertical.png');
      })
      .catch(function () { toast(t('estado.vertical')); })
      .then(function () { btn.disabled = false; });
  }

  /* ---------- Pieza ---------- */

  function label(p) { return p.title || t('pieza.generica', { id: p.id }); }

  function pieza(p) {
    var name = label(p);
    var canHover = window.matchMedia('(hover: hover)').matches;

    var img = el('img', { alt: name, loading: 'lazy', decoding: 'async', width: '720', height: '720', referrerpolicy: 'no-referrer' });
    var urls = imageUrls(p.imageId, CONFIG.THUMB_W), n = 0;
    img.addEventListener('error', function () { n++; if (n < urls.length) img.src = urls[n]; });
    img.src = urls[0];

    // Con ratón, el corte se abre con hover/foco (CSS). Al tacto, con un toque.
    var ver = canHover
      ? el('div', { class: 'pieza__ver' }, img)
      : el('button', { class: 'pieza__ver', type: 'button', 'aria-expanded': 'false', 'aria-label': t('pieza.opciones', { title: name }) }, img);

    var vertical = el('button', { class: 'btn', type: 'button', 'aria-label': t('pieza.vertical.aria', { title: name }) }, t('pieza.vertical'));
    vertical.addEventListener('click', function () { makeVertical(p, vertical); });

    var cuadrada = el('a', {
      class: 'btn', href: downloadUrl(p.imageId), target: '_blank', rel: 'noopener',
      'aria-label': t('pieza.cuadrada.aria', { title: name })
    }, t('pieza.cuadrada'));

    var corte = el('div', { class: 'pieza__corte' },
      el('p', { class: 'pieza__descargar' }, t('pieza.descargar')),
      el('div', { class: 'pieza__acciones' }, cuadrada, vertical));

    var marco = el('div', { class: 'pieza__marco' }, ver, corte);
    if (!canHover) {
      ver.addEventListener('click', function () {
        var open = marco.classList.toggle('is-open');
        ver.setAttribute('aria-expanded', String(open));
      });
    }

    var date = fmtDate(p.date);
    var meta = el('p', { class: 'pieza__meta' },
      date ? el('span', {}, date) : null,
      p.category ? el('span', { class: 'pieza__cat' }, p.category) : null);

    return el('li', {},
      el('article', { class: 'pieza' },
        marco,
        el('div', { class: 'pieza__pie' },
          p.title ? el('h3', { class: 'pieza__titulo' }, p.title) : null,
          date || p.category ? meta : null)));
  }

  document.addEventListener('click', function (e) {
    document.querySelectorAll('.pieza__marco.is-open').forEach(function (m) {
      if (!m.contains(e.target)) {
        m.classList.remove('is-open');
        var b = m.querySelector('button.pieza__ver');
        if (b) b.setAttribute('aria-expanded', 'false');
      }
    });
  });

  /* ---------- Montaje en la página ---------- */

  function mount(host) {
    var mode = host.getAttribute('data-piezas');       // 'todas' | 'ultimas'
    var estado = document.getElementById('estado');
    var filtros = document.getElementById('filtros');
    var state = { pieces: [], cat: 'all', loaded: false, status: 'estado.cargando', error: false };

    function paintStatus() {
      if (!estado) return;
      estado.textContent = state.status ? t(state.status) : '';
      estado.classList.toggle('estado--error', state.error);
    }

    function paintFilters() {
      if (!filtros) return;
      filtros.replaceChildren();
      var cats = [];
      state.pieces.forEach(function (p) { if (p.category && cats.indexOf(p.category) < 0) cats.push(p.category); });
      cats.sort();
      if (cats.length < 2) { filtros.hidden = true; return; }
      filtros.hidden = false;
      [['all', t('galeria.todas')]].concat(cats.map(function (c) { return [c, c]; }))
        .forEach(function (pair) {
          var b = el('button', { type: 'button', 'aria-pressed': String(state.cat === pair[0]) }, pair[1]);
          b.addEventListener('click', function () { state.cat = pair[0]; render(); });
          filtros.appendChild(b);
        });
    }

    function render() {
      var list = state.pieces;
      if (mode === 'ultimas') {
        list = list.slice(0, CONFIG.LATEST);
      } else {
        paintFilters();
        if (state.cat !== 'all') list = list.filter(function (p) { return p.category === state.cat; });
      }
      state.status = state.pieces.length ? null : 'estado.vacio';
      state.error = false;
      paintStatus();
      host.replaceChildren.apply(host, list.map(pieza));
    }

    paintStatus();
    loadPieces()
      .then(function (pieces) { state.pieces = pieces; state.loaded = true; render(); })
      .catch(function () { state.status = 'estado.error'; state.error = true; paintStatus(); });

    document.addEventListener('langchange', function () {
      if (state.loaded) render(); else paintStatus();
    });
  }

  /* ---------- Arranque ---------- */

  function init() {
    I18N.apply();
    document.querySelectorAll('.idioma button').forEach(function (b) {
      b.addEventListener('click', function () { I18N.set(b.getAttribute('data-lang')); });
    });
    var host = document.querySelector('[data-piezas]');
    if (host) mount(host);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
