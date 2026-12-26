// Démonstrations de la page. Sans JavaScript, la page reste complète (écran en français, exemple « Ménage demandé »).
(function () {
  'use strict';
  var tous = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var cocher = function (groupe, b) { groupe.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); };

  // Langue de l'écran d'accueil : textes repris de l'application.
  var T = {
    en: { bv: 'Welcome to your room', dh: 'DATE & TIME', me: 'WEATHER', tc: 'EXCHANGE RATE', to: 'ALL', fa: 'Favourites', f1: 'Do not disturb', f2: 'Housekeeping', f3: 'Cancel', f4: 'Room ready', ra: 'RADIO', tv: 'TV', fi: 'MOVIES', se: 'SERIES', sv: 'SERVICES' },
    it: { bv: 'Benvenuto nella tua camera', dh: 'DATA E ORA', me: 'METEO', tc: 'TASSO DI CAMBIO', to: 'TUTTI', fa: 'Preferiti', f1: 'Non disturbare', f2: 'Pulizia camera', f3: 'Annulla', f4: 'Camera pronta', ra: 'RADIO', tv: 'TV', fi: 'FILM', se: 'SERIE', sv: 'SERVIZI' },
    de: { bv: 'Willkommen in Ihrem Zimmer', dh: 'DATUM & UHRZEIT', me: 'WETTER', tc: 'WECHSELKURS', to: 'ALLE', fa: 'Favoriten', f1: 'Bitte nicht stören', f2: 'Zimmerreinigung', f3: 'Abbrechen', f4: 'Zimmer bereit', ra: 'RADIO', tv: 'TV', fi: 'FILME', se: 'SERIEN', sv: 'DIENSTE' },
    es: { bv: 'Bienvenido a tu habitación', dh: 'FECHA Y HORA', me: 'TIEMPO', tc: 'TIPO DE CAMBIO', to: 'TODOS', fa: 'Favoritos', f1: 'No molestar', f2: 'Limpieza de habitación', f3: 'Cancelar', f4: 'Habitación lista', ra: 'RADIO', tv: 'TV', fi: 'PELÍCULAS', se: 'SERIES', sv: 'SERVICIOS' },
    ru: { bv: 'Добро пожаловать в ваш номер', dh: 'ДАТА И ВРЕМЯ', me: 'ПОГОДА', tc: 'КУРС ВАЛЮТ', to: 'ВСЕ', fa: 'Избранное', f1: 'Не беспокоить', f2: 'Уборка номера', f3: 'Отмена', f4: 'Номер готов', ra: 'РАДИО', tv: 'ТВ', fi: 'ФИЛЬМЫ', se: 'СЕРИАЛЫ', sv: 'УСЛУГИ' }
  };
  var textes = tous('#tv [data-t]');
  T.fr = {};
  textes.forEach(function (e) { T.fr[e.getAttribute('data-t')] = e.textContent; });
  var langues = tous('.langues button');
  langues.forEach(function (b) {
    b.addEventListener('click', function () {
      var d = T[b.getAttribute('data-l')];
      textes.forEach(function (e) { e.textContent = d[e.getAttribute('data-t')]; });
      cocher(langues, b);
    });
  });

  // Touches F1 à F4 : état de la chambre dans l'application du personnel.
  var etats = { 1: ['rouge', 'Ne pas déranger'], 2: ['vert', 'Ménage demandé'], 3: ['gris', 'Aucune demande'], 4: ['bleu', 'Chambre prête'] };
  var touches = tous('.telecommande button');
  touches.forEach(function (b) {
    b.addEventListener('click', function () {
      var e = etats[b.getAttribute('data-f')];
      document.getElementById('pastille').className = 'p ' + e[0];
      document.getElementById('etat').textContent = e[1];
      cocher(touches, b);
    });
  });
  cocher(touches, touches[1]);

  // Couleur de fond de l'application.
  var fond = document.querySelector('#tel > div');
  var teintes = tous('.teintes button');
  teintes.forEach(function (b) {
    b.addEventListener('click', function () {
      fond.style.setProperty('--fond', b.getAttribute('data-c'));
      fond.style.setProperty('--txt', b.getAttribute('data-e'));
      cocher(teintes, b);
    });
  });

  tous('.langues[hidden],.teintes[hidden]').forEach(function (e) { e.hidden = false; });
})();
