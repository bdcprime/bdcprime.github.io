/* ==========================================================================
   Site behaviour — language, catalogue, navigation, copy buttons.
   Vanilla JS, no dependencies. Everything here does a real job.
   ========================================================================== */
(function () {
  'use strict';

  var SITE = window.BC_SITE || { hasLiveApps: false, notifyEmail: '', notifySubject: '' };

  var I18N = {
    en: {
      'meta.title': 'Bhavesh Chaudhary — Android apps, direct APK',
      'meta.desc': 'Small, fast, offline-first Android apps by Bhavesh Chaudhary, distributed directly as APK files. No ads, no trackers, no store queue.',
      'skip': 'Skip to content',
      'nav.apps': 'Apps',
      'nav.how': 'How I build',
      'nav.about': 'About',
      'nav.contact': 'Contact',
      'hero.badge': 'Android apps · direct APK',
      'hero.title1': 'Small apps.',
      'hero.title2': 'Serious craft.',
      'hero.sub': "I'm Bhavesh. I build small, fast Android apps that work offline, and ship them straight from this page. No store queue, no ads, no trackers.",
      'hero.cta1': 'See the apps',
      'hero.cta2': 'Write to me',
      'hero.pill1': 'Offline first',
      'hero.pill2': 'No ads, no trackers',
      'hero.pill3': 'Direct APK',
      'status.chip': 'In development',
      'status.chip.live': 'Available now',
      'status.name': 'First app',
      'status.k1': 'Status',
      'status.v1': 'First release in build',
      'status.k2': 'Target',
      'status.k3': 'Promise',
      'status.v3': 'Offline-first · under 10 MB · no ads',
      'apps.eyebrow': 'The catalogue',
      'apps.title': 'Every app, one card.',
      'apps.sub': 'Version, size and the SHA-256 of every build are listed here, so you can check the file you downloaded is the file I published.',
      'guide.title': 'How to install an APK safely',
      'guide.s1': 'Download the .apk file from this page.',
      'guide.s2': 'Check its SHA-256 against the one on the card — if they match, the file is untouched.',
      'guide.s3': 'Open the file and allow "Install unknown apps" for your browser once.',
      'how.eyebrow': 'How I build',
      'how.title': 'Fewer features. Better feel.',
      'how.sub': 'Four rules that decide what ships and what gets cut.',
      'how.c1t': 'Weight first',
      'how.c1b': "Small APKs and fast cold starts. If a screen needs a splash animation to hide the loading, it isn't finished.",
      'how.c2t': 'Offline by default',
      'how.c2b': 'The core screens work with the network off. Syncing is a bonus, never a crutch.',
      'how.c3t': 'No dark patterns',
      'how.c3b': "No forced sign-ups, no fake urgency, no ad you can't close. If a feature only works by trapping you, it gets cut.",
      'how.c4t': 'Direct download',
      'how.c4b': 'APKs come from this page with a published checksum. No gatekeeper decides whether you get to run my app.',
      'about.eyebrow': 'About',
      'about.title': 'One person, whole product.',
      'about.p1': "I'm Bhavesh Chaudhary. I design and build Android apps in Kotlin and Jetpack Compose, from Gujarat, India — the interface, the code and the release.",
      'about.p2': 'I distribute them directly as APK files instead of through a store, so there is no advertising, no tracking and nothing between you and the build.',
      'link.email': 'Email',
      'contact.eyebrow': 'Contact',
      'contact.title': 'Say hello.',
      'contact.sub': 'Have feedback, a bug report, or an app idea? Write to me directly.',
      'contact.copy': 'Copy',
      'contact.copied': 'Copied',
      'footer.meta': 'Hand-built · Hosted on GitHub Pages',
      'cta.soon.header': 'Upcoming app',
      'cta.soon.hero': 'Preview first app',
      'cta.live.header': 'Get the APK',
      'cta.live.hero': 'Get the APK',
      'app.soon': 'Coming soon',
      'app.live': 'Available',
      'app.version': 'Version',
      'app.size': 'Size',
      'app.android': 'Android',
      'app.released': 'Released',
      'app.sha': 'SHA-256',
      'app.copySha': 'Copy SHA-256',
      'app.details': 'Permissions and changelog',
      'app.permissions': 'Permissions',
      'app.changelog': 'Changelog',
      'app.noPermissions': 'No special permissions',
      'app.download': 'Download APK',
      'app.notify': 'Notify me by email',
      'app.notUploaded': 'APK not uploaded yet',
      'app.copyDone': 'Copied',
      'dl.eyebrow': 'Downloads',
      'dl.title': 'Get the APK',
      'dl.sub': 'Direct download — no store, no account. Every build is listed with its size and Android version.',
      'dl.note': 'Android may ask once to allow "Install unknown apps" for your browser. Then open the downloaded file and tap Install.',
      'dl.download': 'Download',
      'dl.empty': 'No builds are published yet. The first one appears here the moment it is ready.',
      'dl.badge': 'APK'
    },

    gu: {
      'meta.title': 'ભાવેશ ચૌધરી — એન્ડ્રોઇડ એપ્સ, સીધું APK',
      'meta.desc': 'ભાવેશ ચૌધરીની નાની, ઝડપી, ઓફલાઇન ચાલતી એન્ડ્રોઇડ એપ્સ — સીધા APK તરીકે. ના જાહેરાત, ના ટ્રેકર.',
      'skip': 'મુખ્ય ભાગ પર જાઓ',
      'nav.apps': 'એપ્સ',
      'nav.how': 'કેવી રીતે બનાવું',
      'nav.about': 'મારા વિશે',
      'nav.contact': 'સંપર્ક',
      'hero.badge': 'એન્ડ્રોઇડ એપ્સ · સીધું APK',
      'hero.title1': 'નાની એપ્સ.',
      'hero.title2': 'ગંભીર કારીગરી.',
      'hero.sub': 'હું ભાવેશ. નાની, ઝડપી એન્ડ્રોઇડ એપ્સ બનાવું છું જે ઓફલાઇન ચાલે, અને તે સીધી આ પેજ પરથી આપું છું. ના સ્ટોરની કતાર, ના જાહેરાત, ના ટ્રેકર.',
      'hero.cta1': 'એપ્સ જુઓ',
      'hero.cta2': 'મને લખો',
      'hero.pill1': 'ઓફલાઇન પહેલા',
      'hero.pill2': 'ના જાહેરાત, ના ટ્રેકર',
      'hero.pill3': 'સીધું APK',
      'status.chip': 'બની રહી છે',
      'status.chip.live': 'હવે ઉપલબ્ધ',
      'status.name': 'પહેલી એપ',
      'status.k1': 'સ્થિતિ',
      'status.v1': 'પહેલી આવૃત્તિ બની રહી છે',
      'status.k2': 'લક્ષ્ય',
      'status.k3': 'વચન',
      'status.v3': 'ઓફલાઇન · 10 MB થી ઓછું · ના જાહેરાત',
      'apps.eyebrow': 'કેટલોગ',
      'apps.title': 'દરેક એપ, એક કાર્ડ.',
      'apps.sub': 'દરેક બિલ્ડનું વર્ઝન, કદ અને SHA-256 અહીં આપેલું છે, જેથી તમે ચકાસી શકો કે તમે ડાઉનલોડ કરેલી ફાઇલ એ જ છે જે મેં પ્રકાશિત કરી.',
      'guide.title': 'APK સુરક્ષિત રીતે કેવી રીતે ઇન્સ્ટોલ કરવું',
      'guide.s1': 'આ પેજ પરથી .apk ફાઇલ ડાઉનલોડ કરો.',
      'guide.s2': 'કાર્ડ પર આપેલા SHA-256 સાથે તેની સરખામણી કરો — જો મેળ ખાય, તો ફાઇલ બદલાઈ નથી.',
      'guide.s3': 'ફાઇલ ખોલો અને એક વાર તમારા બ્રાઉઝર માટે "અજાણી એપ્સ ઇન્સ્ટોલ કરવા દો" ચાલુ કરો.',
      'how.eyebrow': 'કેવી રીતે બનાવું',
      'how.title': 'ઓછા ફીચર્સ. સારો અનુભવ.',
      'how.sub': 'ચાર નિયમ નક્કી કરે છે કે શું રિલીઝ થશે અને શું કપાશે.',
      'how.c1t': 'હલકી એપ પહેલા',
      'how.c1b': 'નાનું APK અને ઝડપી શરૂઆત. જો સ્ક્રીનને લોડિંગ છુપાવવા સ્પ્લેશ એનિમેશનની જરૂર પડે, તો એ કામ અધૂરું છે.',
      'how.c2t': 'ઓફલાઇન ડિફોલ્ટ',
      'how.c2b': 'નેટવર્ક બંધ હોય તો પણ મુખ્ય સ્ક્રીન ચાલે. સિંક બોનસ છે, આધાર નહીં.',
      'how.c3t': 'ના ડાર્ક પેટર્ન',
      'how.c3b': 'ના ફરજિયાત સાઇન-અપ, ના ખોટી ઉતાવળ, ના એવી જાહેરાત જે બંધ ન થાય. જે ફીચર ફક્ત ફસાવીને ચાલે, એ કપાય.',
      'how.c4t': 'સીધું ડાઉનલોડ',
      'how.c4b': 'APK આ પેજ પરથી જ આવે, ચેકસમ સાથે. કોઈ ગેટકીપર નક્કી નહીં કરે કે તમે મારી એપ ચલાવી શકો કે નહીં.',
      'about.eyebrow': 'મારા વિશે',
      'about.title': 'એક વ્યક્તિ, આખું પ્રોડક્ટ.',
      'about.p1': 'હું ભાવેશ ચૌધરી. ગુજરાત, ભારતમાંથી કોટલિન અને જેટપેક કમ્પોઝમાં એન્ડ્રોઇડ એપ્સ ડિઝાઇન અને બનાવું છું — ઇન્ટરફેસ, કોડ અને રિલીઝ.',
      'about.p2': 'હું તેને સ્ટોરને બદલે સીધા APK ફાઇલ તરીકે આપું છું, જેથી કોઈ જાહેરાત નહીં, કોઈ ટ્રેકિંગ નહીં, અને તમારા અને બિલ્ડ વચ્ચે કંઈ નહીં.',
      'link.email': 'ઇમેઇલ',
      'contact.eyebrow': 'સંપર્ક',
      'contact.title': 'નમસ્તે કહો.',
      'contact.sub': 'પ્રતિસાદ, બગ રિપોર્ટ કે એપનો આઇડિયા છે? મને સીધું લખો.',
      'contact.copy': 'કોપી',
      'contact.copied': 'કોપી થયું',
      'footer.meta': 'હાથે બનેલી · GitHub Pages પર હોસ્ટ',
      'cta.soon.header': 'આવનારી એપ',
      'cta.soon.hero': 'પહેલી એપ જુઓ',
      'cta.live.header': 'APK મેળવો',
      'cta.live.hero': 'APK મેળવો',
      'app.soon': 'ટૂંક સમયમાં',
      'app.live': 'ઉપલબ્ધ',
      'app.version': 'વર્ઝન',
      'app.size': 'કદ',
      'app.android': 'એન્ડ્રોઇડ',
      'app.released': 'રિલીઝ',
      'app.sha': 'SHA-256',
      'app.copySha': 'SHA-256 કોપી કરો',
      'app.details': 'પરમિશન અને ચેન્જલોગ',
      'app.permissions': 'પરમિશન',
      'app.changelog': 'ચેન્જલોગ',
      'app.noPermissions': 'કોઈ ખાસ પરમિશન નહીં',
      'app.download': 'APK ડાઉનલોડ કરો',
      'app.notify': 'ઇમેઇલથી જાણ કરો',
      'app.notUploaded': 'APK હજુ અપલોડ થયું નથી',
      'app.copyDone': 'કોપી થયું',
      'dl.eyebrow': 'ડાઉનલોડ',
      'dl.title': 'APK મેળવો',
      'dl.sub': 'સીધું ડાઉનલોડ — ના સ્ટોર, ના એકાઉન્ટ. દરેક બિલ્ડ તેના કદ અને એન્ડ્રોઇડ વર્ઝન સાથે સૂચિબદ્ધ છે.',
      'dl.note': 'Android એક વાર તમારા બ્રાઉઝર માટે "અજાણી એપ્સ ઇન્સ્ટોલ કરવા દો" પૂછી શકે છે. પછી ડાઉનલોડ કરેલી ફાઇલ ખોલો અને Install દબાવો.',
      'dl.download': 'ડાઉનલોડ',
      'dl.empty': 'હજુ કોઈ બિલ્ડ પ્રકાશિત થયું નથી. પહેલું બિલ્ડ તૈયાર થતાં જ અહીં દેખાશે.',
      'dl.badge': 'APK'
    }
  };

  var LANG_KEY = 'bc-lang';
  var lang = 'en';

  function t(key) {
    var pack = I18N[lang] || I18N.en;
    return pack[key] !== undefined ? pack[key] : (I18N.en[key] || key);
  }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function pick(obj, base) {
    var gu = base + 'Gu';
    return (lang === 'gu' && obj[gu]) ? obj[gu] : obj[base];
  }

  /* --- language --------------------------------------------------------- */
  function detectLang() {
    try {
      var saved = localStorage.getItem(LANG_KEY);
      if (saved === 'en' || saved === 'gu') return saved;
    } catch (e) { /* storage blocked */ }
    return ((navigator.language || 'en').toLowerCase().indexOf('gu') === 0) ? 'gu' : 'en';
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

    applyCta();
    renderApps();
    renderShowcase();
    renderDownloads();
  }

  /* --- calls to action follow the catalogue state ------------------------ */
  function applyCta() {
    var live = !!SITE.hasLiveApps;
    var label = t(live ? 'cta.live.header' : 'cta.soon.header');
    var heroLabel = t(live ? 'cta.live.hero' : 'cta.soon.hero');

    var header = document.querySelector('[data-cta="header"]');
    if (header) header.textContent = label;
    var drawer = document.querySelector('[data-cta="drawer"]');
    if (drawer) drawer.textContent = label;
    var hero = document.querySelector('[data-cta="hero"] span');
    if (hero) hero.textContent = heroLabel;
  }

  /* --- hero showcase: the first live app, front and centre --------------- */
  function liveApp() {
    var list = Array.isArray(window.BC_APPS) ? window.BC_APPS : [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].status === 'live') return list[i];
    }
    return null;
  }

  function renderShowcase() {
    var name = document.querySelector('[data-sc-name]');
    if (!name) return;
    var app = liveApp();
    if (!app) return;

    var iconBox = document.querySelector('[data-sc-icon]');
    var initials = document.querySelector('[data-sc-initials]');
    var tag = document.querySelector('[data-sc-tag]');
    var v = document.querySelector('[data-sc-version]');
    var sz = document.querySelector('[data-sc-size]');
    var an = document.querySelector('[data-sc-android]');

    /* the app name never translates — it is a product name */
    name.textContent = app.name || name.textContent;
    if (tag) tag.textContent = pick(app, 'tagline') || tag.textContent;
    if (v && app.version) v.textContent = app.version;
    if (sz && app.apkSize) sz.textContent = app.apkSize;
    if (an && app.minAndroid) an.textContent = String(app.minAndroid).replace(/^Android\s*/i, '');

    if (initials) {
      initials.textContent = (app.initials || String(app.name || 'A').slice(0, 2)).toUpperCase();
    }
    if (iconBox && app.iconUrl) {
      var img = iconBox.querySelector('img');
      if (!img) {
        img = document.createElement('img');
        img.alt = '';
        img.addEventListener('error', function () { img.remove(); });
        iconBox.appendChild(img);
      }
      if (img.getAttribute('src') !== app.iconUrl) img.src = app.iconUrl;
    }
  }

  /* --- catalogue -------------------------------------------------------- */
  function iconTile(app) {
    var latin = String(app.name || 'A');
    var initials = (app.initials || latin.replace(/[^A-Za-z0-9]/g, '').slice(0, 2) || 'A').toUpperCase();
    var c1 = app.icon || '#7C5CFF';
    var c2 = app.icon2 || '#35D6F0';
    var img = app.iconUrl
      ? '<img src="' + esc(app.iconUrl) + '" alt="" loading="lazy" onerror="this.remove()" ' +
        'style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">'
      : '';
    return '<span class="app__icon" style="position:relative;overflow:hidden;background:linear-gradient(135deg,' +
      esc(c1) + ',' + esc(c2) + ')" aria-hidden="true"><span>' + esc(initials) + '</span>' + img + '</span>';
  }

  function featureList(app) {
    var items = (lang === 'gu' && app.featuresGu && app.featuresGu.length) ? app.featuresGu : (app.features || []);
    if (!items.length) return '';
    return '<ul class="app__features">' + items.map(function (f) {
      return '<li>' + esc(f) + '</li>';
    }).join('') + '</ul>';
  }

  function appCard(app) {
    var live = app.status === 'live';
    var name = app.name || pick(app, 'name');
    var tagline = pick(app, 'tagline');
    var meta = [];

    if (live) {
      if (app.version) meta.push('<span>' + esc(t('app.version')) + ' ' + esc(app.version) + '</span>');
      if (app.apkSize) meta.push('<span>' + esc(app.apkSize) + '</span>');
      if (app.minAndroid) meta.push('<span>' + esc(app.minAndroid) + '</span>');
    } else {
      var rel = pick(app, 'release');
      if (rel) meta.push('<span>' + esc(rel) + '</span>');
      if (app.minAndroid) meta.push('<span>' + esc(app.minAndroid) + '</span>');
    }

    var action;
    if (live && app.apkUrl) {
      action = '<a class="btn btn--primary" href="' + esc(encodeURI(app.apkUrl)) + '" download rel="noopener" data-apk="' +
        esc(encodeURI(app.apkUrl)) + '">' + esc(t('app.download')) + '</a>';
    } else if (live) {
      action = '<span class="btn btn--ghost" aria-disabled="true">' + esc(t('app.soon')) + '</span>';
    } else {
      var subject = encodeURIComponent(SITE.notifySubject || 'Notify me');
      action = '<a class="btn btn--primary" href="mailto:' + esc(SITE.notifyEmail) + '?subject=' + subject + '">' +
        esc(t('app.notify')) + '</a>';
    }

    var sha = '';
    if (live && app.sha256) {
      sha = '<div class="sha">' +
        '<span class="sha__label">' + esc(t('app.sha')) + '</span>' +
        '<code class="sha__value">' + esc(app.sha256) + '</code>' +
        '<button type="button" class="btn btn--ghost btn--xs" data-copy-sha="' + esc(app.sha256) + '">' +
        esc(t('app.copySha')) + '</button>' +
        '</div>';
    }

    var details = '';
    if (live && ((app.permissions && app.permissions.length) || (app.changelog && app.changelog.length))) {
      var permList = (lang === 'gu' && app.permissionsGu && app.permissionsGu.length) ? app.permissionsGu : (app.permissions || []);
      var logList = (lang === 'gu' && app.changelogGu && app.changelogGu.length) ? app.changelogGu : (app.changelog || []);
      var perms = permList.length
        ? '<ul class="steps">' + permList.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>'
        : '<p class="muted">' + esc(t('app.noPermissions')) + '</p>';
      var log = logList.length
        ? '<ul class="steps">' + logList.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>'
        : '';
      details = '<div class="guide" data-collapse>' +
        '<button type="button" class="guide__toggle" aria-expanded="false"><span>' + esc(t('app.details')) +
        '</span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4"/></svg></button>' +
        '<div class="guide__body" hidden>' +
          '<h4>' + esc(t('app.permissions')) + '</h4>' + perms +
          (log ? '<h4>' + esc(t('app.changelog')) + '</h4>' + log : '') +
        '</div></div>';
    }

    return '<article class="app" id="app-' + esc(app.id || '') + '">' +
      '<div class="app__head">' + iconTile(app) +
        '<div class="app__id"><h3 class="app__name">' + esc(name) + '</h3>' +
        '<span class="chip chip--' + (live ? 'live' : 'soon') + '">' + esc(t(live ? 'app.live' : 'app.soon')) + '</span></div>' +
      '</div>' +
      '<p class="app__tagline">' + esc(tagline) + '</p>' +
      featureList(app) +
      (meta.length ? '<p class="app__meta">' + meta.join('<i aria-hidden="true">·</i>') + '</p>' : '') +
      sha + details +
      '<div class="app__foot">' + action + '</div>' +
      '</article>';
  }

  function renderApps() {
    var grid = document.getElementById('apps-grid');
    if (!grid) return;
    var list = Array.isArray(window.BC_APPS) ? window.BC_APPS : [];
    if (!list.length) { grid.innerHTML = ''; return; }
    grid.innerHTML = list.map(appCard).join('');

    /* verify each APK exists before offering it */
    var links = grid.querySelectorAll('[data-apk]');
    for (var i = 0; i < links.length; i++) {
      (function (link) {
        if (location.protocol === 'file:') return;
        fetch(link.getAttribute('data-apk'), { method: 'HEAD' }).then(function (res) {
          if (res.ok) return;
          link.removeAttribute('href');
          link.removeAttribute('download');
          link.className = 'btn btn--ghost';
          link.setAttribute('aria-disabled', 'true');
          link.textContent = t('app.notUploaded');
        }).catch(function () { /* offline — leave the link */ });
      })(links[i]);
    }
  }

  /* --- downloads list ---------------------------------------------------- */
  function fmtDate(d) {
    if (!d) return '';
    var parts = String(d).split('-');
    if (parts.length !== 3) return d;
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    var m = months[Number(parts[1]) - 1] || '';
    return Number(parts[2]) + ' ' + m + ' ' + parts[0];
  }

  function renderDownloads() {
    var list = document.getElementById('files');
    if (!list) return;
    var apps = (Array.isArray(window.BC_APPS) ? window.BC_APPS : []).filter(function (a) {
      return a.status === 'live' && a.apkUrl;
    });

    if (!apps.length) {
      list.innerHTML = '<li class="files__empty">' + esc(t('dl.empty')) + '</li>';
      return;
    }

    list.innerHTML = apps.map(function (app) {
      var bits = [];
      if (app.apkSize) bits.push(app.apkSize);
      if (app.minAndroid) bits.push(app.minAndroid);
      var when = fmtDate(app.releaseDate);
      if (when) bits.push(when);
      var label = (app.name || '') + (app.version ? ' ' + app.version : '');

      var ini = (app.initials || String(app.name || 'A').slice(0, 2)).toUpperCase();
      var icon = app.iconUrl
        ? '<span class="file__icon" aria-hidden="true">' +
            '<span class="file__initials">' + esc(ini) + '</span>' +
            '<img src="' + esc(app.iconUrl) + '" alt="" loading="lazy" onerror="this.remove()">' +
          '</span>'
        : '<span class="file__icon" aria-hidden="true">' +
            '<span class="file__initials">' + esc(ini) + '</span>' +
          '</span>';

      return '<li class="file">' + icon +
        '<span class="file__main">' +
          '<span class="file__name">' + esc(label) +
            ' <span class="file__badge">' + esc(t('dl.badge')) + '</span></span>' +
          (bits.length ? '<span class="file__meta">' + esc(bits.join(' · ')) + '</span>' : '') +
        '</span>' +
        '<a class="btn btn--primary btn--sm file__btn" href="' + esc(encodeURI(app.apkUrl)) +
          '" download rel="noopener" data-apk="' + esc(encodeURI(app.apkUrl)) + '">' +
          '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v8M4.6 7.4 8 10.8l3.4-3.4M3 13h10"/></svg>' +
          esc(t('dl.download')) + '</a>' +
      '</li>';
    }).join('');

    /* verify each file really exists before offering it */
    var links = list.querySelectorAll('[data-apk]');
    for (var i = 0; i < links.length; i++) {
      (function (link) {
        if (location.protocol === 'file:') return;
        fetch(link.getAttribute('data-apk'), { method: 'HEAD' }).then(function (res) {
          if (res.ok) return;
          link.removeAttribute('href');
          link.removeAttribute('download');
          link.className = 'btn btn--ghost btn--sm file__btn';
          link.setAttribute('aria-disabled', 'true');
          link.textContent = t('app.notUploaded');
        }).catch(function () { /* offline — leave it */ });
      })(links[i]);
    }
  }

  /* --- collapsible blocks ----------------------------------------------- */
  function initCollapse() {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('.guide__toggle') : null;
      if (!btn) return;
      var body = btn.parentNode.querySelector('.guide__body');
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      if (body) body.hidden = open;
    });
  }

  /* --- copy buttons ----------------------------------------------------- */
  function copyText(text, done) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { if (legacy(text)) done(); });
    } else if (legacy(text)) {
      done();
    }
    function legacy(value) {
      var area = document.createElement('textarea');
      area.value = value;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '-1000px';
      document.body.appendChild(area);
      area.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
      document.body.removeChild(area);
      return ok;
    }
  }

  function initCopy() {
    var btn = document.getElementById('copy-mail');
    var status = document.getElementById('copy-status');

    if (btn) {
      var label = btn.querySelector('[data-i18n]');
      var timer = null;
      btn.addEventListener('click', function () {
        copyText(btn.getAttribute('data-copy') || '', function () {
          btn.classList.add('is-done');
          if (label) label.textContent = t('contact.copied') + ' ✓';
          if (status) status.textContent = t('contact.copied') + ' ✓';
          if (timer) clearTimeout(timer);
          timer = setTimeout(function () {
            btn.classList.remove('is-done');
            if (label) label.textContent = t('contact.copy');
            if (status) status.textContent = '';
          }, 2000);
        });
      });
    }

    /* SHA-256 copy inside app cards */
    document.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-copy-sha]') : null;
      if (!b) return;
      var original = b.textContent;
      copyText(b.getAttribute('data-copy-sha'), function () {
        b.textContent = t('app.copyDone') + ' ✓';
        b.classList.add('is-done');
        setTimeout(function () {
          b.textContent = original;
          b.classList.remove('is-done');
        }, 2000);
      });
    });
  }

  /* --- navigation ------------------------------------------------------- */
  function initNav() {
    var nav = document.getElementById('nav');
    var toggle = document.getElementById('nav-toggle');
    var drawer = document.getElementById('nav-drawer');

    function onScroll() {
      if (nav) nav.classList.toggle('is-stuck', window.scrollY > 4);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    if (toggle && drawer) {
      toggle.addEventListener('click', function () {
        var open = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', open ? 'false' : 'true');
        drawer.hidden = open;
      });
      drawer.addEventListener('click', function (e) {
        if (e.target.tagName === 'A') {
          toggle.setAttribute('aria-expanded', 'false');
          drawer.hidden = true;
        }
      });
    }

    var links = document.querySelectorAll('.nav__links a[href^="#"]');
    var sections = [];
    for (var i = 0; i < links.length; i++) {
      var el = document.querySelector(links[i].getAttribute('href'));
      if (el) sections.push({ link: links[i], el: el });
    }
    if (!sections.length || !('IntersectionObserver' in window)) return;

    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        sections.forEach(function (s) { s.link.classList.toggle('is-active', s.el === entry.target); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s.el); });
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
    initCollapse();
    initCopy();
    applyLang(detectLang(), false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
