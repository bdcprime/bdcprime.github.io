/* ==========================================================================
   Site behaviour — bilingual copy, app rendering, nav, reveal, clipboard.
   Vanilla JS, no dependencies. Every element here does a real job.
   ========================================================================== */
(function () {
  'use strict';

  /* --- copy ------------------------------------------------------------- */
  var I18N = {
    en: {
      'meta.title': 'Bhavesh Chaudhary — Android apps, direct APK',
      'meta.desc': 'Bhavesh Chaudhary builds Android apps and ships them directly. One page per app, versioned APKs, no store queue and no middlemen.',
      'skip': 'Skip to content',
      'nav.apps': 'Apps',
      'nav.how': 'How I build',
      'nav.about': 'About',
      'nav.contact': 'Contact',
      'nav.cta': 'Get the APK',
      'hero.badge': 'Android apps · direct APK',
      'hero.title1': 'Small apps.',
      'hero.title2': 'Serious craft.',
      'hero.sub': "I'm Bhavesh. I design and build Android apps on my own, one at a time. Every app gets its own page here with a direct APK download — no store queue, no middlemen, nothing between you and the build.",
      'hero.cta1': 'See the apps',
      'hero.cta2': 'Write to me',
      'hero.pill1': 'APK straight from this site',
      'hero.pill2': 'No trackers, no ads',
      'hero.pill3': 'Built in Gujarat',
      'device.chip': 'First build loading',
      'apps.eyebrow': 'The catalogue',
      'apps.title': 'Every app, one page.',
      'apps.sub': 'Each card below opens that app’s own page with screenshots, version notes and the APK file. The list grows as builds are finished.',
      'apps.emptyTitle': 'Slot one is open.',
      'apps.emptyText': 'The first app is being finished now. It will appear right here with its own page and a direct APK. Want the build the day it drops? Write to me.',
      'apps.emptyCta': 'Email me when it’s ready',
      'apps.download': 'Download APK',
      'apps.comingSoon': 'Coming soon',
      'apps.notUploaded': 'APK not uploaded yet',
      'apps.version': 'Version',
      'apps.android': 'Android',
      'how.eyebrow': 'How I build',
      'how.title': 'Fewer features. Better feel.',
      'how.sub': 'Four rules that decide what ships and what gets cut.',
      'how.c1t': 'Weight first',
      'how.c1b': 'Small APKs and fast cold starts. If a screen needs a splash animation to hide the loading, it isn’t finished.',
      'how.c2t': 'Offline by default',
      'how.c2b': 'The core screens work with the network off. Syncing is a bonus, never a crutch.',
      'how.c3t': 'No dark patterns',
      'how.c3b': 'No forced sign-ups, no fake urgency, no ad you can’t close. If a feature only works by trapping you, it gets cut.',
      'how.c4t': 'Direct download',
      'how.c4b': 'APKs come from this site, versioned and checksummed. No gatekeeper decides whether you get to run my app.',
      'about.eyebrow': 'About',
      'about.title': 'One person, whole product.',
      'about.p1': "I'm Bhavesh Chaudhary. I build Android apps on my own — the interface, the code and the release. This site is the entire catalogue: one page per app, every version kept, and nothing standing between you and the download.",
      'about.p2': 'I work in Kotlin and Jetpack Compose, ship APKs from this repository, and keep the site itself hand-written — no page builder, no third-party widget, no tracker.',
      'about.f1k': 'Based in',
      'about.f1v': 'Gujarat, India',
      'about.f2k': 'Building with',
      'about.f3k': 'Hosting',
      'contact.eyebrow': 'Contact',
      'contact.title': 'Say hello.',
      'contact.sub': 'Bug reports, feature ideas, or a request for the next build — the inbox is mine and I read all of it.',
      'contact.copy': 'Copy',
      'contact.copied': 'Copied',
      'contact.note': 'No contact form on purpose — a form without a backend just eats your message. This opens your mail app with the address filled in.',
      'footer.meta': 'Hand-built · Hosted on GitHub Pages'
    },

    gu: {
      'meta.title': 'ભાવેશ ચૌધરી — એન્ડ્રોઇડ એપ્સ, સીધું APK',
      'meta.desc': 'ભાવેશ ચૌધરી એન્ડ્રોઇડ એપ્સ બનાવે છે અને સીધી રિલીઝ કરે છે. દરેક એપ માટે એક પેજ, વર્ઝનવાળા APK, ના સ્ટોરની કતાર.',
      'skip': 'મુખ્ય ભાગ પર જાઓ',
      'nav.apps': 'એપ્સ',
      'nav.how': 'કેવી રીતે બનાવું',
      'nav.about': 'મારા વિશે',
      'nav.contact': 'સંપર્ક',
      'nav.cta': 'APK મેળવો',
      'hero.badge': 'એન્ડ્રોઇડ એપ્સ · સીધું APK',
      'hero.title1': 'નાની એપ્સ.',
      'hero.title2': 'ગંભીર કારીગરી.',
      'hero.sub': 'હું ભાવેશ. એન્ડ્રોઇડ એપ્સ જાતે ડિઝાઇન અને બનાવું છું — એક વખતે એક. દરેક એપને અહીં પોતાનું પેજ મળે છે, સીધા APK ડાઉનલોડ સાથે. ના સ્ટોરની કતાર, ના વચેટિયા — તમારા અને બિલ્ડ વચ્ચે કંઈ નહીં.',
      'hero.cta1': 'એપ્સ જુઓ',
      'hero.cta2': 'મને લખો',
      'hero.pill1': 'APK સીધું આ સાઇટથી',
      'hero.pill2': 'ના ટ્રેકર, ના જાહેરાત',
      'hero.pill3': 'ગુજરાતમાં બનેલું',
      'device.chip': 'પહેલું બિલ્ડ તૈયાર થાય છે',
      'apps.eyebrow': 'કેટલોગ',
      'apps.title': 'દરેક એપ, એક પેજ.',
      'apps.sub': 'નીચેનું દરેક કાર્ડ એ એપના પોતાના પેજ સાથે જોડાય છે — સ્ક્રીનશોટ, વર્ઝન નોંધ અને APK ફાઇલ. બિલ્ડ પૂરા થશે તેમ યાદી વધશે.',
      'apps.emptyTitle': 'પહેલી જગ્યા ખાલી છે.',
      'apps.emptyText': 'પહેલી એપ પૂરી થઈ રહી છે. તે અહીં જ પોતાના પેજ અને સીધા APK સાથે આવશે. રિલીઝના દિવસે જ બિલ્ડ જોઈએ? મને લખો.',
      'apps.emptyCta': 'તૈયાર થાય ત્યારે ઇમેઇલ કરો',
      'apps.download': 'APK ડાઉનલોડ કરો',
      'apps.comingSoon': 'ટૂંક સમયમાં',
      'apps.notUploaded': 'APK હજુ અપલોડ થયું નથી',
      'apps.version': 'વર્ઝન',
      'apps.android': 'એન્ડ્રોઇડ',
      'how.eyebrow': 'કેવી રીતે બનાવું',
      'how.title': 'ઓછા ફીચર્સ. સારો અનુભવ.',
      'how.sub': 'ચાર નિયમ નક્કી કરે છે કે શું રિલીઝ થશે અને શું કપાશે.',
      'how.c1t': 'હલકી એપ પહેલા',
      'how.c1b': 'નાનું APK અને ઝડપી કોલ્ડ સ્ટાર્ટ. જો સ્ક્રીનને લોડિંગ છુપાવવા સ્પ્લેશ એનિમેશનની જરૂર પડે, તો એ કામ અધૂરું છે.',
      'how.c2t': 'ઓફલાઇન ડિફોલ્ટ',
      'how.c2b': 'નેટવર્ક બંધ હોય તો પણ મુખ્ય સ્ક્રીન ચાલે. સિંક બોનસ છે, આધાર નહીં.',
      'how.c3t': 'ના ડાર્ક પેટર્ન',
      'how.c3b': 'ના ફરજિયાત સાઇન-અપ, ના ખોટી ઉતાવળ, ના એવી જાહેરાત જે બંધ ન થાય. જે ફીચર ફક્ત ફસાવીને ચાલે, એ કપાય.',
      'how.c4t': 'સીધું ડાઉનલોડ',
      'how.c4b': 'APK આ સાઇટથી જ આવે — વર્ઝન અને ચેકસમ સાથે. કોઈ ગેટકીપર નક્કી નહીં કરે કે તમે મારી એપ ચલાવી શકો કે નહીં.',
      'about.eyebrow': 'મારા વિશે',
      'about.title': 'એક વ્યક્તિ, આખું પ્રોડક્ટ.',
      'about.p1': 'હું ભાવેશ ચૌધરી. એન્ડ્રોઇડ એપ્સ જાતે બનાવું છું — ઇન્ટરફેસ, કોડ અને રિલીઝ. આ સાઇટ આખું કેટલોગ છે: દરેક એપ માટે એક પેજ, દરેક વર્ઝન સાચવેલું, અને ડાઉનલોડ વચ્ચે બીજું કંઈ નહીં.',
      'about.p2': 'કોટલિન અને જેટપેક કમ્પોઝમાં કામ કરું છું, APK આ જ રિપોઝિટરીમાંથી રિલીઝ કરું છું, અને સાઇટ પોતે હાથે લખેલી રાખું છું — ના પેજ બિલ્ડર, ના થર્ડ-પાર્ટી વિજેટ, ના ટ્રેકર.',
      'about.f1k': 'રહેવાસ',
      'about.f1v': 'ગુજરાત, ભારત',
      'about.f2k': 'કામ કરું છું',
      'about.f3k': 'હોસ્ટિંગ',
      'contact.eyebrow': 'સંપર્ક',
      'contact.title': 'નમસ્તે કહો.',
      'contact.sub': 'બગ રિપોર્ટ, ફીચર આઇડિયા કે આગલા બિલ્ડની વિનંતી — ઇનબોક્સ મારો છે અને બધું વાંચું છું.',
      'contact.copy': 'કોપી',
      'contact.copied': 'કોપી થયું',
      'contact.note': 'સંપર્ક ફોર્મ જાણી જોઈને નથી — બેકએન્ડ વગરનું ફોર્મ તમારો સંદેશ ખાઈ જાય. આ બટન તમારી મેઇલ એપ ખોલશે, સરનામું ભરેલું હશે.',
      'footer.meta': 'હાથે બનેલી · GitHub Pages પર હોસ્ટ'
    }
  };

  var LANG_KEY = 'bc-lang';
  var lang = 'en';

  function t(key) {
    var pack = I18N[lang] || I18N.en;
    return pack[key] !== undefined ? pack[key] : (I18N.en[key] || key);
  }

  /* --- language --------------------------------------------------------- */
  function detectLang() {
    try {
      var saved = localStorage.getItem(LANG_KEY);
      if (saved === 'en' || saved === 'gu') return saved;
    } catch (e) { /* storage blocked — fall through */ }
    var nav = (navigator.language || 'en').toLowerCase();
    return nav.indexOf('gu') === 0 ? 'gu' : 'en';
  }

  function applyLang(next, persist) {
    lang = (next === 'gu') ? 'gu' : 'en';
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('data-lang', lang);

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      var val = I18N[lang][key];
      if (val !== undefined) nodes[i].textContent = val;
    }

    document.title = t('meta.title');
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('meta.desc'));

    var btns = document.querySelectorAll('[data-set-lang]');
    for (var b = 0; b < btns.length; b++) {
      var on = btns[b].getAttribute('data-set-lang') === lang;
      btns[b].classList.toggle('is-active', on);
      btns[b].setAttribute('aria-pressed', on ? 'true' : 'false');
    }

    if (persist) {
      try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* ignore */ }
    }

    renderApps();
  }

  /* --- apps ------------------------------------------------------------- */
  function esc(str) {
    return String(str === undefined || str === null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function appCard(app) {
    var name = (lang === 'gu' && app.nameGu) ? app.nameGu : app.name;
    var tag = (lang === 'gu' && app.taglineGu) ? app.taglineGu : app.tagline;
    var initials = (app.initials || String(name).slice(0, 2)).toUpperCase();
    var c1 = app.icon || '#7C5CFF';
    var c2 = app.icon2 || '#35D6F0';
    var meta = [];
    if (app.version) meta.push('v' + app.version);
    if (app.minAndroid) meta.push(t('apps.android') + ' ' + app.minAndroid);

    var tags = (app.tags || []).map(function (x) {
      return '<li>' + esc(x) + '</li>';
    }).join('');

    var action;
    if (app.apk) {
      action = '<a class="btn btn--primary btn--sm" href="' + esc(encodeURI(app.apk)) +
        '" download rel="noopener" data-apk="' + esc(encodeURI(app.apk)) + '">' +
        esc(t('apps.download')) + '</a>';
    } else {
      action = '<span class="btn btn--ghost btn--sm" aria-disabled="true">' +
        esc(t('apps.comingSoon')) + '</span>';
    }

    return '' +
      '<article class="app-card" id="app-' + esc(app.id || '') + '">' +
        '<div class="app-card__top">' +
          '<span class="app-card__icon" style="background:linear-gradient(135deg,' + esc(c1) + ',' + esc(c2) + ')" aria-hidden="true">' + esc(initials) + '</span>' +
          '<div>' +
            '<h3 class="app-card__name">' + esc(name) + '</h3>' +
            '<span class="app-card__ver">' + esc(meta.join(' · ')) + '</span>' +
          '</div>' +
        '</div>' +
        '<p class="app-card__tag">' + esc(tag) + '</p>' +
        (tags ? '<ul class="app-card__tags">' + tags + '</ul>' : '') +
        '<div class="app-card__foot">' +
          '<span class="app-card__size">' + esc(app.size || '') + '</span>' +
          action +
        '</div>' +
      '</article>';
  }

  function renderApps() {
    var grid = document.getElementById('apps-grid');
    var empty = document.getElementById('apps-empty');
    if (!grid) return;

    var list = Array.isArray(window.BC_APPS) ? window.BC_APPS : [];

    if (!list.length) {
      grid.innerHTML = '';
      grid.hidden = true;
      if (empty) empty.hidden = false;
      return;
    }

    grid.hidden = false;
    if (empty) empty.hidden = true;
    grid.innerHTML = list.map(appCard).join('');

    /* Verify each APK really exists before offering it as a download. */
    var links = grid.querySelectorAll('[data-apk]');
    for (var i = 0; i < links.length; i++) {
      (function (link) {
        if (location.protocol === 'file:') return; /* no HEAD check on file:// */
        fetch(link.getAttribute('data-apk'), { method: 'HEAD' })
          .then(function (res) {
            if (res.ok) return;
            link.removeAttribute('href');
            link.removeAttribute('download');
            link.classList.remove('btn--primary');
            link.classList.add('btn--ghost');
            link.setAttribute('aria-disabled', 'true');
            link.textContent = t('apps.notUploaded');
          })
          .catch(function () { /* offline or blocked — leave the link as it is */ });
      })(links[i]);
    }
  }

  /* --- nav -------------------------------------------------------------- */
  function initNav() {
    var nav = document.getElementById('nav');
    var toggle = document.getElementById('nav-toggle');
    var menu = document.getElementById('mobile-menu');

    function onScroll() {
      if (!nav) return;
      nav.classList.toggle('is-stuck', window.scrollY > 8);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    if (toggle && menu) {
      toggle.addEventListener('click', function () {
        var open = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', open ? 'false' : 'true');
        menu.hidden = open;
      });
      menu.addEventListener('click', function (e) {
        if (e.target.tagName === 'A') {
          toggle.setAttribute('aria-expanded', 'false');
          menu.hidden = true;
        }
      });
    }

    /* Active section in the nav */
    var links = document.querySelectorAll('.nav__links a[href^="#"]');
    var sections = [];
    for (var i = 0; i < links.length; i++) {
      var target = document.querySelector(links[i].getAttribute('href'));
      if (target) sections.push({ link: links[i], el: target });
    }
    if (!sections.length || !('IntersectionObserver' in window)) return;

    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        sections.forEach(function (s) {
          s.link.classList.toggle('is-active', s.el === entry.target);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach(function (s) { spy.observe(s.el); });
  }

  /* --- reveal ----------------------------------------------------------- */
  function initReveal() {
    var nodes = document.querySelectorAll('[data-reveal]');
    if (!nodes.length) return;

    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      for (var i = 0; i < nodes.length; i++) nodes[i].classList.add('is-in');
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

    for (var n = 0; n < nodes.length; n++) io.observe(nodes[n]);
  }

  /* --- pointer spotlight ------------------------------------------------ */
  function initSpotlight() {
    if (!window.matchMedia || !window.matchMedia('(pointer: fine)').matches) return;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    var root = document.documentElement;
    var queued = false;
    var x = 0, y = 0;

    document.body.classList.add('has-pointer');
    window.addEventListener('pointermove', function (e) {
      x = e.clientX; y = e.clientY;
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () {
        root.style.setProperty('--mx', x + 'px');
        root.style.setProperty('--my', y + 'px');
        queued = false;
      });
    }, { passive: true });
  }

  /* --- clipboard -------------------------------------------------------- */
  function initCopy() {
    var btn = document.getElementById('copy-mail');
    if (!btn) return;
    var label = btn.querySelector('[data-i18n]');
    var timer = null;

    function flash() {
      if (!label) return;
      btn.classList.add('is-done');
      label.textContent = t('contact.copied');
      if (timer) clearTimeout(timer);
      timer = setTimeout(function () {
        btn.classList.remove('is-done');
        label.textContent = t('contact.copy');
      }, 1800);
    }

    function legacyCopy(text) {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '-1000px';
      document.body.appendChild(area);
      area.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(area);
      return ok;
    }

    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy') || '';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(flash, function () {
          if (legacyCopy(text)) flash();
        });
      } else if (legacyCopy(text)) {
        flash();
      }
    });
  }

  /* --- boot ------------------------------------------------------------- */
  function init() {
    var year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();

    var switcher = document.querySelectorAll('[data-set-lang]');
    for (var i = 0; i < switcher.length; i++) {
      switcher[i].addEventListener('click', function () {
        applyLang(this.getAttribute('data-set-lang'), true);
      });
    }

    initNav();
    initReveal();
    initSpotlight();
    initCopy();
    applyLang(detectLang(), false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
