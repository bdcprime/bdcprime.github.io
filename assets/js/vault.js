/* ==========================================================================
   Private vault — ultra edition

   IMPORTANT, read once: this is a curtain, not a safe. The page is static, so
   the PIN, the folder password and the photo paths are visible in the page
   source, and any photo can be opened by its direct URL. It keeps things from
   casual eyes. It is not protection against a technical visitor.

   Edit the block below to change the numbers, add folders or add photos.
   ========================================================================== */

window.BC_VAULT = {
  pin: "9265",
  folders: [
    {
      id: "photos",
      name: "Photos",
      nameGu: "ફોટા",
      password: "1234",
      items: [
        // "private/photos/family-01.jpg",
        // { src: "private/photos/family-02.jpg", caption: "Diwali 2026" }
      ]
    }
  ]
};

(function () {
  'use strict';

  var VAULT = window.BC_VAULT || { pin: '', folders: [] };

  var T = {
    en: {
      button: 'Private vault',
      kicker: 'Private',
      pinTitle: 'Enter your PIN',
      pinHint: 'Four digits. The vault opens on the last one.',
      unlock: 'Unlock',
      wrongPin: 'Wrong PIN. Try again.',
      foldersTitle: 'Your folders',
      foldersHint: 'Choose a folder. Each one asks for its own password.',
      locked: 'Locked',
      photos: 'photos',
      folder: 'folder',
      passwordTitle: 'Password for',
      passwordHint: 'This folder needs its own password.',
      open: 'Open folder',
      passwordPlaceholder: 'Password',
      wrongPassword: 'Wrong password. Try again.',
      back: 'Back to folders',
      emptyTitle: 'No photos yet',
      emptyText: 'Add image files to private/photos/ and list them in assets/js/vault.js — each one appears here straight away.',
      close: 'Close',
      closePhoto: 'Close photo',
      pinLabel: 'PIN digit'
    },
    gu: {
      button: 'ખાનગી વૉલ્ટ',
      kicker: 'ખાનગી',
      pinTitle: 'તમારો પિન દાખલ કરો',
      pinHint: 'ચાર આંકડા. છેલ્લા આંકડા પર વૉલ્ટ ખુલી જશે.',
      unlock: 'ખોલો',
      wrongPin: 'ખોટો પિન. ફરી પ્રયત્ન કરો.',
      foldersTitle: 'તમારા ફોલ્ડર્સ',
      foldersHint: 'એક ફોલ્ડર પસંદ કરો. દરેક પોતાનો પાસવર્ડ માંગશે.',
      locked: 'લોક',
      photos: 'ફોટા',
      folder: 'ફોલ્ડર',
      passwordTitle: 'પાસવર્ડ —',
      passwordHint: 'આ ફોલ્ડરને પોતાનો પાસવર્ડ જોઈએ.',
      open: 'ફોલ્ડર ખોલો',
      passwordPlaceholder: 'પાસવર્ડ',
      wrongPassword: 'ખોટો પાસવર્ડ. ફરી પ્રયત્ન કરો.',
      back: 'ફોલ્ડર્સ પર પાછા',
      emptyTitle: 'હજુ કોઈ ફોટા નથી',
      emptyText: 'private/photos/ માં ઇમેજ ફાઇલો ઉમેરો અને assets/js/vault.js માં તેમની યાદી બનાવો — દરેક ફોટો તરત જ અહીં દેખાશે.',
      close: 'બંધ કરો',
      closePhoto: 'ફોટો બંધ કરો',
      pinLabel: 'પિન આંકડો'
    }
  };

  function lang() {
    return document.documentElement.getAttribute('lang') === 'gu' ? 'gu' : 'en';
  }
  function t(key) {
    var pack = T[lang()] || T.en;
    return pack[key] || T.en[key] || key;
  }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  var ICON_LOCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4.5" y="10.5" width="15" height="10" rx="2.6"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/><circle cx="12" cy="15.4" r="1.3"/></svg>';
  var ICON_FOLDER = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 7.6A2.1 2.1 0 0 1 5.6 5.5h3.5l2 2.4h7.3a2.1 2.1 0 0 1 2.1 2.1v7.3a2.1 2.1 0 0 1-2.1 2.1H5.6a2.1 2.1 0 0 1-2.1-2.1z"/></svg>';
  var ICON_CLOSE = '<svg viewBox="0 0 24 24" aria-hidden="true" style="width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var ICON_BACK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13 8H4M7.5 4l-4 4 4 4"/></svg>';

  var btn, root, scroll, panel, lastFocus = null;
  var state = { view: 'pin', folder: null };

  function build() {
    btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'vault-btn';
    btn.setAttribute('aria-label', t('button'));
    btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = ICON_LOCK;
    btn.addEventListener('click', open);
    document.body.appendChild(btn);

    root = document.createElement('div');
    root.className = 'vault';
    root.setAttribute('data-level', '1');
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-labelledby', 'vault-title');
    root.innerHTML = '<div class="vault__panel"><div class="vault__scroll" id="vault-scroll"></div></div>';
    root.addEventListener('click', function (e) { if (e.target === root) close(); });
    document.body.appendChild(root);
    scroll = root.querySelector('#vault-scroll');

    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      var lb = document.querySelector('.vault-lightbox');
      if (lb) { lb.remove(); return; }
      if (root.classList.contains('is-open')) close();
    });
  }

  function open() {
    lastFocus = document.activeElement;
    state = { view: 'pin', folder: null };
    render();
    root.classList.add('is-open');
    btn.setAttribute('aria-expanded', 'true');
    setTimeout(focusFirst, 60);
  }

  function close() {
    root.classList.remove('is-open');
    btn.setAttribute('aria-expanded', 'false');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function focusFirst() {
    var el = scroll.querySelector('input');
    if (el) el.focus();
  }

  function level(n) {
    root.setAttribute('data-level', String(n));
  }

  function head(titleKey, sub, withMark) {
    var rail = '<div class="vault__rail" aria-hidden="true">' +
      '<span class="vault__dot' + (state.view === 'pin' ? ' is-on' : '') + '"></span>' +
      '<span class="vault__dot' + (state.view === 'folders' || state.view === 'password' ? ' is-on' : '') + '"></span>' +
      '<span class="vault__dot' + (state.view === 'photos' ? ' is-on' : '') + '"></span>' +
      '</div>';
    return '' +
      '<div class="vault__head">' +
        '<div>' +
          (withMark ? '<span class="vault__mark">' + ICON_LOCK + '</span>' : '') +
          '<p class="vault__kicker">' + esc(t('kicker')) + '</p>' +
          '<h2 class="vault__title" id="vault-title">' + esc(titleKey) + '</h2>' +
        '</div>' +
        '<button type="button" class="vault__close" data-close aria-label="' + esc(t('close')) + '">' + ICON_CLOSE + '</button>' +
      '</div>' +
      (sub ? '<p class="vault__hint">' + esc(sub) + '</p>' : '') +
      rail;
  }

  function render() {
    if (state.view === 'pin') { level(1); return renderPin(); }
    if (state.view === 'folders') { level(2); return renderFolders(); }
    if (state.view === 'password') { level(2); return renderPassword(); }
    level(3); return renderPhotos();
  }

  function wireClose() {
    var b = scroll.querySelector('[data-close]');
    if (b) b.addEventListener('click', close);
  }

  /* --- level 1: PIN ------------------------------------------------------ */
  function renderPin() {
    var boxes = '';
    for (var i = 0; i < 4; i++) {
      boxes += '<input class="pin__box" type="tel" inputmode="numeric" autocomplete="off" ' +
        'maxlength="1" data-pin="' + i + '" aria-label="' + esc(t('pinLabel')) + ' ' + (i + 1) + '">';
    }

    scroll.innerHTML = head(t('pinTitle'), t('pinHint'), true) +
      '<form class="vault__form" novalidate>' +
        '<div class="pin">' + boxes + '</div>' +
        '<p class="vault__msg" role="status" aria-live="polite"></p>' +
        '<button type="submit" class="vault__cta">' + esc(t('unlock')) + '</button>' +
      '</form>';
    wireClose();

    var form = scroll.querySelector('form');
    var inputs = Array.prototype.slice.call(scroll.querySelectorAll('.pin__box'));
    var msg = scroll.querySelector('.vault__msg');

    function value() {
      return inputs.map(function (el) { return el.value; }).join('');
    }

    function submitIfFull() {
      if (value().length === 4) check();
    }

    function check() {
      if (value() === String(VAULT.pin)) {
        msg.textContent = '';
        msg.classList.add('is-ok');
        state.view = 'folders';
        render();
      } else {
        msg.classList.remove('is-ok');
        msg.textContent = t('wrongPin');
        inputs.forEach(function (el) { el.value = ''; el.classList.remove('is-filled'); });
        inputs[0].focus();
        root.classList.add('is-shaking');
        setTimeout(function () { root.classList.remove('is-shaking'); }, 420);
      }
    }

    inputs.forEach(function (el, idx) {
      el.addEventListener('input', function () {
        el.value = el.value.replace(/\D/g, '').slice(0, 1);
        el.classList.toggle('is-filled', !!el.value);
        if (el.value && idx < inputs.length - 1) inputs[idx + 1].focus();
        submitIfFull();
      });
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Backspace' && !el.value && idx > 0) {
          inputs[idx - 1].focus();
          inputs[idx - 1].value = '';
          inputs[idx - 1].classList.remove('is-filled');
        }
      });
      el.addEventListener('paste', function (e) {
        var text = (e.clipboardData || window.clipboardData).getData('text') || '';
        var digits = text.replace(/\D/g, '').slice(0, 4);
        if (!digits) return;
        e.preventDefault();
        digits.split('').forEach(function (d, i) {
          if (inputs[i]) { inputs[i].value = d; inputs[i].classList.add('is-filled'); }
        });
        inputs[Math.min(digits.length, 3)].focus();
        submitIfFull();
      });
    });

    form.addEventListener('submit', function (e) { e.preventDefault(); check(); });
    setTimeout(function () { if (inputs[0]) inputs[0].focus(); }, 40);
  }

  /* --- level 2: folders -------------------------------------------------- */
  function folderName(f) {
    return (lang() === 'gu' && f && f.nameGu) ? f.nameGu : (f ? f.name : '');
  }

  function renderFolders() {
    var cards = (VAULT.folders || []).map(function (f, i) {
      var count = (f.items || []).length;
      return '' +
        '<button type="button" class="vault-folder" data-folder="' + i + '">' +
          '<span class="vault-folder__top">' +
            '<span class="vault-folder__icon">' + ICON_FOLDER + '</span>' +
            '<svg class="vault-folder__lock" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2.4"/><path d="M8.5 11V8.6a3.5 3.5 0 0 1 7 0V11"/></svg>' +
          '</span>' +
          '<span class="vault-folder__name">' + esc(folderName(f)) + '</span>' +
          '<span class="vault-folder__meta">' + esc(t('locked')) + ' · ' + count + ' ' + esc(t('photos')) + '</span>' +
        '</button>';
    }).join('');

    scroll.innerHTML = head(t('foldersTitle'), t('foldersHint'), false) +
      '<div class="vault__folders">' + cards + '</div>';
    wireClose();

    Array.prototype.forEach.call(scroll.querySelectorAll('[data-folder]'), function (el) {
      el.addEventListener('click', function () {
        state.folder = VAULT.folders[Number(el.getAttribute('data-folder'))];
        state.view = 'password';
        render();
      });
    });
  }

  /* --- level 2b: folder password ---------------------------------------- */
  function renderPassword() {
    var f = state.folder || {};
    scroll.innerHTML = head(t('passwordTitle') + ' ' + folderName(f), t('passwordHint'), false) +
      '<form class="vault__form" novalidate>' +
        '<div class="vault__field">' +
          '<input class="vault__input" type="password" autocomplete="off" placeholder="' +
            esc(t('passwordPlaceholder')) + '" aria-label="' + esc(t('passwordPlaceholder')) + '">' +
        '</div>' +
        '<p class="vault__msg" role="status" aria-live="polite"></p>' +
        '<button type="submit" class="vault__cta">' + esc(t('open')) + '</button>' +
      '</form>' +
      '<a href="#" class="vault__back" data-back>' + ICON_BACK + esc(t('back')) + '</a>';
    wireClose();

    scroll.querySelector('[data-back]').addEventListener('click', function (e) {
      e.preventDefault();
      state.view = 'folders'; state.folder = null; render();
    });

    var form = scroll.querySelector('form');
    var input = scroll.querySelector('.vault__input');
    var msg = scroll.querySelector('.vault__msg');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (input.value.trim() === String(f.password)) {
        state.view = 'photos';
        render();
      } else {
        msg.textContent = t('wrongPassword');
        input.value = '';
        input.focus();
        root.classList.add('is-shaking');
        setTimeout(function () { root.classList.remove('is-shaking'); }, 420);
      }
    });
    setTimeout(function () { input.focus(); }, 40);
  }

  /* --- level 3: photos --------------------------------------------------- */
  function renderPhotos() {
    var f = state.folder || {};
    var items = (f.items || []).map(function (it) {
      return (typeof it === 'string') ? { src: it, caption: '' } : it;
    });

    var body;
    if (!items.length) {
      body = '<div class="vault__empty"><b>' + esc(t('emptyTitle')) + '</b>' + esc(t('emptyText')) + '</div>';
    } else {
      body = '<div class="vault__gallery">' + items.map(function (it, i) {
        return '<button type="button" class="vault-photo" data-photo="' + i + '" aria-label="' +
          esc(it.caption || ('Photo ' + (i + 1))) + '">' +
          '<img src="' + esc(it.src) + '" alt="' + esc(it.caption || '') + '" loading="lazy"></button>';
      }).join('') + '</div>';
    }

    scroll.innerHTML = head(folderName(f), items.length ? items.length + ' ' + t('photos') : '', false) + body +
      '<a href="#" class="vault__back" data-back>' + ICON_BACK + esc(t('back')) + '</a>';
    wireClose();

    scroll.querySelector('[data-back]').addEventListener('click', function (e) {
      e.preventDefault();
      state.view = 'folders'; state.folder = null; render();
    });

    Array.prototype.forEach.call(scroll.querySelectorAll('[data-photo]'), function (el) {
      el.addEventListener('click', function () { lightbox(items[Number(el.getAttribute('data-photo'))]); });
    });
  }

  function lightbox(item) {
    var box = document.createElement('div');
    box.className = 'vault-lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.innerHTML = '<button type="button" class="vault-lightbox__close" aria-label="' +
      esc(t('closePhoto')) + '">' + ICON_CLOSE + '</button>' +
      '<img src="' + esc(item.src) + '" alt="' + esc(item.caption || '') + '">';
    box.addEventListener('click', function (e) {
      if (e.target === box || e.target.closest('.vault-lightbox__close')) box.remove();
    });
    document.body.appendChild(box);
    box.querySelector('button').focus();
  }

  function init() {
    if (!VAULT || !VAULT.folders) return;
    build();

    /* follow the site language if it changes while the vault is open */
    var lastLang = lang();
    if (window.MutationObserver) {
      new MutationObserver(function () {
        if (lang() === lastLang) return;
        lastLang = lang();
        btn.setAttribute('aria-label', t('button'));
        if (root.classList.contains('is-open')) render();
      }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
