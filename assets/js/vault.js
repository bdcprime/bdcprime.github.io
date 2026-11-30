/* ==========================================================================
   Private vault
   A lock button in the corner, a PIN gate, a folder gate, then the photos.

   IMPORTANT, read this once: this is a curtain, not a safe. The page is
   static, so the PIN, the folder password and the photo file paths are all
   visible to anyone who opens the page source, and a photo can be opened
   directly by its address. It keeps your things away from casual eyes on a
   shared phone or a friend holding it. It is not protection against someone
   technical. Never put anything genuinely secret in here.

   To change the numbers or add photos, edit the block just below.
   ========================================================================== */

window.BC_VAULT = {
  pin: "9265",              // step 1 — the PIN that opens the vault
  folders: [
    {
      id: "photos",
      name: "Photos",
      nameGu: "ફોટા",
      password: "1234",     // step 2 — the password for this folder
      items: [
        // Add one line per photo. Put the files in  private/photos/
        // "private/photos/family-01.jpg",
        // "private/photos/family-02.jpg",
        // or with a caption:
        // { src: "private/photos/family-01.jpg", caption: "Diwali 2026" }
      ]
    }
  ]
};

(function () {
  'use strict';

  var VAULT = window.BC_VAULT || { pin: "", folders: [] };

  var T = {
    en: {
      button: 'Private',
      kicker: 'Private',
      pinTitle: 'Enter the PIN',
      pinHint: 'Four digits. Then press Unlock.',
      pinPlaceholder: 'PIN',
      unlock: 'Unlock',
      wrongPin: 'Wrong PIN. Try again.',
      foldersTitle: 'Folders',
      foldersHint: 'Choose a folder. Each one asks for its own password.',
      locked: 'Locked',
      items: 'photos',
      passwordTitle: 'Password for',
      passwordHint: 'Enter this folder’s password.',
      passwordPlaceholder: 'Password',
      open: 'Open',
      wrongPassword: 'Wrong password. Try again.',
      back: 'Back to folders',
      emptyTitle: 'No photos yet.',
      emptyText: 'Add image files to private/photos/ and list them in assets/js/vault.js — each photo appears here straight away.',
      close: 'Close',
      closePhoto: 'Close photo'
    },
    gu: {
      button: 'ખાનગી',
      kicker: 'ખાનગી',
      pinTitle: 'પિન દાખલ કરો',
      pinHint: 'ચાર આંકડા. પછી Unlock દબાવો.',
      pinPlaceholder: 'પિન',
      unlock: 'ખોલો',
      wrongPin: 'ખોટો પિન. ફરી પ્રયત્ન કરો.',
      foldersTitle: 'ફોલ્ડર્સ',
      foldersHint: 'એક ફોલ્ડર પસંદ કરો. દરેક પોતાનો પાસવર્ડ માંગશે.',
      locked: 'લોક',
      items: 'ફોટા',
      passwordTitle: 'પાસવર્ડ —',
      passwordHint: 'આ ફોલ્ડરનો પાસવર્ડ દાખલ કરો.',
      passwordPlaceholder: 'પાસવર્ડ',
      open: 'ખોલો',
      wrongPassword: 'ખોટો પાસવર્ડ. ફરી પ્રયત્ન કરો.',
      back: 'ફોલ્ડર્સ પર પાછા',
      emptyTitle: 'હજુ કોઈ ફોટા નથી.',
      emptyText: 'private/photos/ માં ઇમેજ ફાઇલો ઉમેરો અને assets/js/vault.js માં તેમની યાદી બનાવો — દરેક ફોટો તરત જ અહીં દેખાશે.',
      close: 'બંધ કરો',
      closePhoto: 'ફોટો બંધ કરો'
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

  var ICON_LOCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg>';
  var ICON_FOLDER = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 7.5A2 2 0 0 1 5.5 5.5h3.6l2 2.4h7.4a2 2 0 0 1 2 2v7.6a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/></svg>';
  var ICON_CLOSE = '<svg viewBox="0 0 24 24" aria-hidden="true" style="width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round"><path d="M6 6l12 12M18 6L6 18"/></svg>';

  var btn, root, panel, lastFocus = null;
  var state = { view: 'pin', folder: null };

  function build() {
    btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'vault-btn';
    btn.setAttribute('aria-label', 'Private');
    btn.innerHTML = ICON_LOCK;
    btn.addEventListener('click', open);
    document.body.appendChild(btn);

    root = document.createElement('div');
    root.className = 'vault';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-labelledby', 'vault-title');
    root.innerHTML = '<div class="vault__panel" id="vault-panel"></div>';
    root.addEventListener('click', function (e) { if (e.target === root) close(); });
    document.body.appendChild(root);
    panel = root.querySelector('#vault-panel');

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        var lb = document.querySelector('.vault-lightbox');
        if (lb) { lb.remove(); return; }
        if (root.classList.contains('is-open')) close();
      }
    });
  }

  function open() {
    lastFocus = document.activeElement;
    state = { view: 'pin', folder: null };
    render();
    root.classList.add('is-open');
    btn.setAttribute('aria-expanded', 'true');
    var input = panel.querySelector('input');
    if (input) input.focus();
  }

  function close() {
    root.classList.remove('is-open');
    btn.setAttribute('aria-expanded', 'false');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function head(titleKey, sub) {
    return '' +
      '<div class="vault__head">' +
        '<div>' +
          '<p class="vault__kicker">' + esc(t('kicker')) + '</p>' +
          '<h2 class="vault__title" id="vault-title">' + esc(titleKey) + '</h2>' +
        '</div>' +
        '<button type="button" class="vault__close" data-close aria-label="' + esc(t('close')) + '">' + ICON_CLOSE + '</button>' +
      '</div>' +
      (sub ? '<p class="vault__hint">' + esc(sub) + '</p>' : '');
  }

  function render() {
    panel.innerHTML = '';
    if (state.view === 'pin') return renderPin();
    if (state.view === 'folders') return renderFolders();
    if (state.view === 'password') return renderPassword();
    if (state.view === 'photos') return renderPhotos();
  }

  function wireClose() {
    var b = panel.querySelector('[data-close]');
    if (b) b.addEventListener('click', close);
  }

  function renderPin() {
    panel.innerHTML = head(t('pinTitle'), t('pinHint')) +
      '<form class="vault__form" novalidate>' +
        '<div class="vault__field">' +
          '<input class="vault__input" type="password" inputmode="numeric" autocomplete="off" ' +
            'maxlength="12" placeholder="' + esc(t('pinPlaceholder')) + '" aria-label="' + esc(t('pinTitle')) + '">' +
          '<button type="submit" class="btn btn--primary btn--sm">' + esc(t('unlock')) + '</button>' +
        '</div>' +
        '<p class="vault__msg" role="status" aria-live="polite"></p>' +
      '</form>';
    wireClose();
    var form = panel.querySelector('form');
    var input = panel.querySelector('input');
    var msg = panel.querySelector('.vault__msg');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (input.value.trim() === String(VAULT.pin)) {
        state.view = 'folders';
        render();
      } else {
        msg.textContent = t('wrongPin');
        input.value = '';
        input.focus();
        root.classList.add('is-shaking');
        setTimeout(function () { root.classList.remove('is-shaking'); }, 400);
      }
    });
    input.focus();
  }

  function renderFolders() {
    var cards = (VAULT.folders || []).map(function (f, i) {
      var name = (lang() === 'gu' && f.nameGu) ? f.nameGu : f.name;
      var count = (f.items || []).length;
      return '' +
        '<button type="button" class="vault-folder" data-folder="' + i + '">' +
          '<span class="vault-folder__icon">' + ICON_FOLDER + '</span>' +
          '<span class="vault-folder__name">' + esc(name) + '</span>' +
          '<span class="vault-folder__meta">' + esc(t('locked')) + ' · ' + count + ' ' + esc(t('items')) + '</span>' +
        '</button>';
    }).join('');

    panel.innerHTML = head(t('foldersTitle'), t('foldersHint')) +
      '<div class="vault__folders">' + cards + '</div>';
    wireClose();

    Array.prototype.forEach.call(panel.querySelectorAll('[data-folder]'), function (el) {
      el.addEventListener('click', function () {
        state.folder = VAULT.folders[Number(el.getAttribute('data-folder'))];
        state.view = 'password';
        render();
      });
    });
  }

  function folderName(f) {
    return (lang() === 'gu' && f && f.nameGu) ? f.nameGu : (f ? f.name : '');
  }

  function renderPassword() {
    var f = state.folder || {};
    panel.innerHTML = head(t('passwordTitle') + ' ' + folderName(f), t('passwordHint')) +
      '<form class="vault__form" novalidate>' +
        '<div class="vault__field">' +
          '<input class="vault__input" type="password" autocomplete="off" ' +
            'placeholder="' + esc(t('passwordPlaceholder')) + '" aria-label="' + esc(t('passwordPlaceholder')) + '">' +
          '<button type="submit" class="btn btn--primary btn--sm">' + esc(t('open')) + '</button>' +
        '</div>' +
        '<p class="vault__msg" role="status" aria-live="polite"></p>' +
      '</form>' +
      '<a href="#" class="vault__back" data-back>' + esc(t('back')) + '</a>';
    wireClose();
    panel.querySelector('[data-back]').addEventListener('click', function (e) {
      e.preventDefault();
      state.view = 'folders'; state.folder = null; render();
    });
    var form = panel.querySelector('form');
    var input = panel.querySelector('input');
    var msg = panel.querySelector('.vault__msg');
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
        setTimeout(function () { root.classList.remove('is-shaking'); }, 400);
      }
    });
    input.focus();
  }

  function renderPhotos() {
    var f = state.folder || {};
    var items = (f.items || []).map(function (it) {
      return (typeof it === 'string') ? { src: it, caption: '' } : it;
    });

    var body;
    if (!items.length) {
      body = '<div class="vault__empty"><b>' + esc(t('emptyTitle')) + '</b><br>' + esc(t('emptyText')) + '</div>';
    } else {
      body = '<div class="vault__gallery">' + items.map(function (it, i) {
        return '<button type="button" class="vault-photo" data-photo="' + i + '" aria-label="' +
          esc(it.caption || 'Photo ' + (i + 1)) + '">' +
          '<img src="' + esc(it.src) + '" alt="' + esc(it.caption || '') + '" loading="lazy"></button>';
      }).join('') + '</div>';
    }

    panel.innerHTML = head(folderName(f), items.length ? items.length + ' ' + t('items') : '') + body +
      '<a href="#" class="vault__back" data-back>' + esc(t('back')) + '</a>';
    wireClose();
    panel.querySelector('[data-back]').addEventListener('click', function (e) {
      e.preventDefault();
      state.view = 'folders'; state.folder = null; render();
    });

    Array.prototype.forEach.call(panel.querySelectorAll('[data-photo]'), function (el) {
      el.addEventListener('click', function () {
        var it = items[Number(el.getAttribute('data-photo'))];
        lightbox(it);
      });
    });
  }

  function lightbox(item) {
    var box = document.createElement('div');
    box.className = 'vault-lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.innerHTML = '<button type="button" class="vault-lightbox__close" aria-label="' + esc(t('closePhoto')) + '">' + ICON_CLOSE + '</button>' +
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
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', t('button'));

    /* Follow the site's language switch: re-label the button, and redraw an
       open vault, so its strings are never stuck in the other language. */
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
