/* ==========================================================================
   Textos de la interfaz (ES / EU / EN)
   - Todo lo que sea `[COMPLETAR]` lo rellenas tú, en cada idioma.
   - Los textos en euskera y en inglés son una primera versión: revísalos.
   ========================================================================== */
(function () {
  'use strict';

  var STR = {
    es: {
      'skip': 'Saltar al contenido',
      'nav.label': 'Principal',
      'nav.inicio': 'Inicio',
      'nav.galeria': 'Galería',
      'nav.proyecto': 'Proyecto',
      'lang.label': 'Idioma',

      'title.inicio': 'Esaldiak Oihukatu',
      'title.galeria': 'Galería — Esaldiak Oihukatu',
      'title.proyecto': 'Proyecto — Esaldiak Oihukatu',

      'hero.sub': 'Proyecto para impulsar el euskera en las redes sociales.',
      'inicio.ultimas': 'Últimas piezas',
      'inicio.ver': 'Ver toda la galería',

      'galeria.h1': 'Galería',
      'galeria.filtro': 'Filtrar por categoría',
      'galeria.todas': 'Todas',

      'estado.cargando': 'Cargando piezas…',
      'estado.error': 'No se han podido cargar las piezas. Vuelve a intentarlo en unos minutos.',
      'estado.vacio': 'Todavía no hay piezas publicadas.',
      'estado.vertical': 'No se ha podido generar la versión vertical. Prueba con la cuadrada.',

      'pieza.descargar': 'Descargar',
      'pieza.cuadrada': 'Cuadrada',
      'pieza.vertical': 'Vertical',
      'pieza.opciones': 'Opciones de descarga: {title}',
      'pieza.generica': 'Pieza {id}',
      'pieza.cuadrada.aria': 'Descargar versión cuadrada: {title}',
      'pieza.vertical.aria': 'Descargar versión vertical: {title}',

      'banda.titulo': 'Sigue el proyecto en Instagram',
      'banda.cta': 'Abrir @esaldiak_oihukatu',

      'proyecto.h1': 'Proyecto',
      'proyecto.sobre': 'Sobre el proyecto',
      'proyecto.sobre.p1': 'Esaldiak Oihukatu es mi rincón para sacar nuestras frases a la luz: un lugar donde las palabras en euskera se convierten en ilustración para compartir con el mundo.',
      'proyecto.sobre.p2': 'La historia empezó buscando fondos de pantalla en Pinterest. Me encantaba lo que veía, pero echaba de menos verlas en nuestro idioma. Así que decidí dejar de buscar y empezar a crear.',
      'proyecto.sobre.p3': 'Espero de corazón que estas pequeñas láminas os acompañen y os gusten tanto como a mí crearlas.',
      'proyecto.licencia': 'Licencia',
      'proyecto.licencia.intro': 'Las piezas se publican con la licencia Creative Commons BY-NC-ND 4.0. Puedes descargarlas y compartirlas si cumples estas condiciones:',
      'proyecto.by': 'Atribución: da crédito al proyecto.',
      'proyecto.nc': 'No comercial: no puedes usar las piezas con fines comerciales.',
      'proyecto.nd': 'Sin obras derivadas: comparte las piezas sin modificarlas.',
      'proyecto.licencia.enlace': 'Leer la licencia completa',
      'proyecto.atribucion': 'Atribución sugerida',
      'proyecto.atribucion.texto': 'Título de la pieza — Goizane, Esaldiak Oihukatu (@esaldiak_oihukatu), CC BY-NC-ND 4.0. https://goizanetdev.github.io/esaldiak-oihukatu/',
      'proyecto.instagram': 'Encuentra el proyecto en Instagram:',

      'footer.licencia': 'Contenido bajo licencia'
    },

    eu: {
      'skip': 'Edukira joan',
      'nav.label': 'Nagusia',
      'nav.inicio': 'Hasiera',
      'nav.galeria': 'Galeria',
      'nav.proyecto': 'Proiektua',
      'lang.label': 'Hizkuntza',

      'title.inicio': 'Esaldiak Oihukatu',
      'title.galeria': 'Galeria — Esaldiak Oihukatu',
      'title.proyecto': 'Proiektua — Esaldiak Oihukatu',

      'hero.sub': 'Euskera sareetan bultzatzeko proiektua.',
      'inicio.ultimas': 'Azken piezak',
      'inicio.ver': 'Galeria osoa ikusi',

      'galeria.h1': 'Galeria',
      'galeria.filtro': 'Kategoriaren arabera iragazi',
      'galeria.todas': 'Guztiak',

      'estado.cargando': 'Piezak kargatzen…',
      'estado.error': 'Ezin izan dira piezak kargatu. Saiatu berriro minutu batzuen buruan.',
      'estado.vacio': 'Oraindik ez dago piezarik argitaratuta.',
      'estado.vertical': 'Ezin izan da bertsio bertikala sortu. Saiatu karratuarekin.',

      'pieza.descargar': 'Deskargatu',
      'pieza.cuadrada': 'Karratua',
      'pieza.vertical': 'Bertikala',
      'pieza.opciones': '{title}: deskargatzeko aukerak',
      'pieza.generica': '{id}. pieza',
      'pieza.cuadrada.aria': 'Bertsio karratua deskargatu: {title}',
      'pieza.vertical.aria': 'Bertsio bertikala deskargatu: {title}',

      'banda.titulo': 'Jarraitu proiektua Instagramen',
      'banda.cta': 'Ireki @esaldiak_oihukatu',

      'proyecto.h1': 'Proiektua',
      'proyecto.sobre': 'Proiektuari buruz',
      'proyecto.sobre.p1': 'Esaldiak Oihukatu gure esaldiak argitara ateratzeko nire txokoa da: euskarazko hitzak munduarekin partekatzeko ilustrazio bihurtzen diren lekua.',
      'proyecto.sobre.p2': 'Istorioa Pinteresten mugikorreko atzealdeak bilatzen hasi zen. Ikusten nuena asko gustatzen zitzaidan, baina gure hizkuntzan ikustea faltan botatzen nuen. Beraz, bilatzeari utzi eta sortzen hastea erabaki nuen.',
      'proyecto.sobre.p3': 'Bihotz-bihotzez espero dut lamina txiki hauek lagun izatea eta niri sortzea gustatu zaidan bezainbeste gustatzea zuei ere.',
      'proyecto.licencia': 'Lizentzia',
      'proyecto.licencia.intro': 'Piezak Creative Commons BY-NC-ND 4.0 lizentziarekin argitaratzen dira. Deskargatu eta parteka ditzakezu, baldintza hauek betez gero:',
      'proyecto.by': 'Aitortu: eman proiektuari kreditua.',
      'proyecto.nc': 'Ez komertziala: piezak ezin dira helburu komertzialetarako erabili.',
      'proyecto.nd': 'Lan eratorririk ez: partekatu piezak aldatu gabe.',
      'proyecto.licencia.enlace': 'Lizentzia osoa irakurri',
      'proyecto.atribucion': 'Proposatutako aitortza',
      'proyecto.atribucion.texto': 'Piezaren izenburua — Goizane, Esaldiak Oihukatu (@esaldiak_oihukatu), CC BY-NC-ND 4.0. https://goizanetdev.github.io/esaldiak-oihukatu/',
      'proyecto.instagram': 'Proiektua Instagramen aurkituko duzu:',

      'footer.licencia': 'Edukia lizentzia honen pean:'
    },

    en: {
      'skip': 'Skip to content',
      'nav.label': 'Main',
      'nav.inicio': 'Home',
      'nav.galeria': 'Gallery',
      'nav.proyecto': 'Project',
      'lang.label': 'Language',

      'title.inicio': 'Esaldiak Oihukatu',
      'title.galeria': 'Gallery — Esaldiak Oihukatu',
      'title.proyecto': 'Project — Esaldiak Oihukatu',

      'hero.sub': 'A project to promote Basque on social media.',
      'inicio.ultimas': 'Latest pieces',
      'inicio.ver': 'View the full gallery',

      'galeria.h1': 'Gallery',
      'galeria.filtro': 'Filter by category',
      'galeria.todas': 'All',

      'estado.cargando': 'Loading pieces…',
      'estado.error': 'The pieces could not be loaded. Please try again in a few minutes.',
      'estado.vacio': 'No pieces published yet.',
      'estado.vertical': 'The vertical version could not be generated. Try the square one.',

      'pieza.descargar': 'Download',
      'pieza.cuadrada': 'Square',
      'pieza.vertical': 'Vertical',
      'pieza.opciones': 'Download options: {title}',
      'pieza.generica': 'Piece {id}',
      'pieza.cuadrada.aria': 'Download square version: {title}',
      'pieza.vertical.aria': 'Download vertical version: {title}',

      'banda.titulo': 'Follow the project on Instagram',
      'banda.cta': 'Open @esaldiak_oihukatu',

      'proyecto.h1': 'Project',
      'proyecto.sobre': 'About the project',
      'proyecto.sobre.p1': 'Esaldiak Oihukatu is my corner for bringing our phrases into the light: a place where words in Basque become illustrations to share with the world.',
      'proyecto.sobre.p2': 'It all began with a search for wallpapers on Pinterest. I loved what I saw, but I missed seeing them in our language. So I decided to stop searching and start creating.',
      'proyecto.sobre.p3': 'I sincerely hope these little illustrations keep you company and that you enjoy them as much as I enjoy creating them.',
      'proyecto.licencia': 'License',
      'proyecto.licencia.intro': 'The pieces are published under the Creative Commons BY-NC-ND 4.0 license. You may download and share them if you meet these conditions:',
      'proyecto.by': 'Attribution: credit the project.',
      'proyecto.nc': 'Non-commercial: you may not use the pieces for commercial purposes.',
      'proyecto.nd': 'No derivatives: share the pieces unmodified.',
      'proyecto.licencia.enlace': 'Read the full license',
      'proyecto.atribucion': 'Suggested attribution',
      'proyecto.atribucion.texto': 'Title of the piece — Goizane, Esaldiak Oihukatu (@esaldiak_oihukatu), CC BY-NC-ND 4.0. https://goizanetdev.github.io/esaldiak-oihukatu/',
      'proyecto.instagram': 'Find the project on Instagram:',

      'footer.licencia': 'Content licensed under'
    }
  };

  var STORE_KEY = 'esaldiak.lang';

  function detect() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q === 'es' || q === 'eu' || q === 'en') return q;
    try {
      var s = localStorage.getItem(STORE_KEY);
      if (s === 'es' || s === 'eu' || s === 'en') return s;
    } catch (e) { /* sin almacenamiento: seguimos */ }
    var nav = (navigator.language || '').toLowerCase();
    return nav.indexOf('eu') === 0 ? 'eu' : nav.indexOf('en') === 0 ? 'en' : 'es';
  }

  var lang = detect();

  function t(key, vars) {
    var s = (STR[lang] && STR[lang][key]) || STR.es[key] || key;
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        s = s.split('{' + k + '}').join(vars[k]);
      });
    }
    return s;
  }

  function apply() {
    document.documentElement.lang = lang;

    var titleKey = document.body.getAttribute('data-title');
    if (titleKey) document.title = t(titleKey);

    document.querySelectorAll('[data-i18n]').forEach(function (n) {
      n.textContent = t(n.getAttribute('data-i18n'));
    });

    // data-i18n-attr="aria-label:nav.label;title:otra.clave"
    document.querySelectorAll('[data-i18n-attr]').forEach(function (n) {
      n.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var p = pair.split(':');
        if (p.length === 2) n.setAttribute(p[0].trim(), t(p[1].trim()));
      });
    });

    document.querySelectorAll('.idioma button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang));
    });
  }

  function set(next) {
    if (next !== 'es' && next !== 'eu' && next !== 'en') return;
    lang = next;
    try { localStorage.setItem(STORE_KEY, lang); } catch (e) { /* idem */ }
    apply();
    document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  }

  window.I18N = {
    t: t,
    apply: apply,
    set: set,
    get lang() { return lang; }
  };
})();
