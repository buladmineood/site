// Статистика на посещенията (Google Tag Manager и Google Analytics).
// Нищо от Google не се зарежда, преди посетителят да е приел. Рекламните
// разрешения остават отказани и след съгласие.
(function () {
  'use strict';

  var KONTEYNER = 'GTM-PCQCMM27';
  var MARKER = 'G-38X1E8LZHK';
  var KLYUCH = 'buladmin-statistika';
  var SROK = 365 * 24 * 60 * 60 * 1000;
  var pusnata = false;
  var lenta = null;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  function izbor() {
    try {
      var z = JSON.parse(localStorage.getItem(KLYUCH));
      if (z && (z.izbor === 'da' || z.izbor === 'ne') && Date.now() - z.koga < SROK) return z.izbor;
    } catch (e) { /* без запазен избор питаме отново */ }
    return '';
  }

  function zapazi(stoynost) {
    try { localStorage.setItem(KLYUCH, JSON.stringify({ izbor: stoynost, koga: Date.now() })); } catch (e) { /* частен режим */ }
  }

  function pusni() {
    if (pusnata) return;
    pusnata = true;
    gtag('consent', 'default', {
      ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied'
    });
    gtag('consent', 'update', { analytics_storage: 'granted' });
    // Бисквитките важат само за този сайт, а не за портала и другите услуги, и до една година.
    gtag('set', { cookie_domain: location.hostname, cookie_expires: SROK / 1000, allow_google_signals: false, allow_ad_personalization_signals: false });
    gtag('js', new Date());
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + KONTEYNER;
    document.head.appendChild(s);
  }

  function iztriyBiskvitki() {
    var domeyni = ['', '; domain=' + location.hostname, '; domain=.' + location.hostname.split('.').slice(-2).join('.')];
    document.cookie.split(';').forEach(function (b) {
      var ime = b.split('=')[0].trim();
      if (!/^_g(a|id|at|cl)/.test(ime)) return;
      domeyni.forEach(function (d) { document.cookie = ime + '=; Max-Age=0; path=/' + d; });
    });
  }

  function reshi(stoynost) {
    zapazi(stoynost);
    skriy();
    if (stoynost === 'da') { pusni(); return; }
    window['ga-disable-' + MARKER] = true;
    iztriyBiskvitki();
    // Вече заредената програма на Google се спира само с ново отваряне на страницата.
    if (pusnata) location.reload();
  }

  function skriy() {
    if (!lenta) return;
    lenta.remove();
    lenta = null;
  }

  function buton(tekst, stoynost) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn btn--ghost btn--small';
    b.textContent = tekst;
    b.addEventListener('click', function () { reshi(stoynost); });
    return b;
  }

  function pokazhi(fokus) {
    skriy();
    lenta = document.createElement('section');
    lenta.className = 'saglasie';
    lenta.setAttribute('aria-label', 'Избор за статистика');
    var p = document.createElement('p');
    p.append('Може ли да броим посещенията с Google Analytics? Така виждаме кои страници са полезни. Сайтът работи еднакво и без това. ');
    var a = document.createElement('a');
    a.href = '/biskvitki/';
    a.textContent = 'Какво се събира';
    p.append(a);
    var d = document.createElement('div');
    d.className = 'saglasie__butoni';
    d.append(buton('Приемам', 'da'), buton('Отказвам', 'ne'));
    lenta.append(p, d);
    document.body.append(lenta);
    if (fokus) d.firstChild.focus();
  }

  document.querySelectorAll('[data-statistika]').forEach(function (b) {
    b.hidden = false;
    b.addEventListener('click', function () { pokazhi(true); });
  });

  if (izbor() === 'da') pusni();
  else if (!izbor()) pokazhi(false);
})();
