// Google Analytics за id.buladmin.eu. id отваря тази страница в скрита рамка, само след съгласие. Тя е на друг
// адрес, затова програмата на Google не вижда страницата за вход, паролите и бисквитките на id. Знае само
// това, което ѝ се подава след #: коя страница е отворена и случаен номер на браузъра.
(function () {
  const [, stranitsa, chovek, seans] = /^#(vhod|profil|izhod|lichni-danni)&(\d+\.\d+)&(\d+)$/.exec(location.hash) || [];
  if (!stranitsa || window.top === window) return;
  const IMENA = { vhod: 'Вход', profil: 'Моят профил', izhod: 'Изход', 'lichni-danni': 'Лични данни' };
  // Без бисквитки: програмата на Google ги пише само тук, в паметта на рамката.
  const biskvitki = {};
  Object.defineProperty(document, 'cookie', {
    get: () => Object.entries(biskvitki).map((x) => x.join('=')).join('; '),
    set: (x) => { const [, ime, st] = /^([^=]*)=([^;]*)/.exec(x) || []; if (ime) biskvitki[ime.trim()] = st; },
  });
  // Изпраща се само отварянето на страницата. Останалото (превъртане, закъснели съобщения след отказ) се спира.
  const spri = (adres) => /\/collect\b/.test(adres) && !/[?&]en=page_view\b/.test(adres);
  const fetchIstinski = window.fetch.bind(window), beacon = navigator.sendBeacon.bind(navigator);
  window.fetch = (x, o) => (spri(String(x.url || x)) ? Promise.resolve(new Response(null, { status: 204 })) : fetchIstinski(x, o));
  navigator.sendBeacon = (x, o) => spri(String(x)) || beacon(x, o);
  window.dataLayer = [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
  gtag('set', {
    page_location: `https://id.buladmin.eu/${stranitsa}/`, page_title: IMENA[stranitsa], page_referrer: '',
    client_id: chovek, session_id: seans, client_storage: 'none', allow_google_signals: false, allow_ad_personalization_signals: false,
  });
  gtag('js', new Date());
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-M69JT9DB';
  document.head.append(s);
})();
