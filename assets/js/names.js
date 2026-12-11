/* Aovani — name report interactivity: filter, search, wake-word speech test. */
(function () {
  "use strict";

  /* ---- filter + search ---------------------------------------------------- */
  var cards = Array.prototype.slice.call(document.querySelectorAll(".card"));
  var chips = Array.prototype.slice.call(document.querySelectorAll(".chip"));
  var q = document.getElementById("q");
  var count = document.getElementById("count");
  var empty = document.getElementById("empty");
  var total = cards.length;
  var filter = "all";

  function apply() {
    var term = (q && q.value ? q.value : "").trim().toLowerCase();
    var shown = 0;

    cards.forEach(function (card) {
      var okCat = filter === "all" || card.dataset.cat === filter;
      var okTerm = !term || (card.dataset.n + " " + card.dataset.g + " " + card.dataset.e + " " +
        card.textContent).toLowerCase().indexOf(term) !== -1;
      var show = okCat && okTerm;
      card.hidden = !show;
      if (show) shown++;
    });

    if (count) count.textContent = shown + " / " + total + " નામ";
    if (empty) empty.hidden = shown !== 0;
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chips.forEach(function (c) { c.classList.remove("is-on"); });
      chip.classList.add("is-on");
      filter = chip.dataset.f || "all";
      apply();
    });
  });

  if (q) q.addEventListener("input", apply);
  apply();

  /* ---- wake-word speech test --------------------------------------------- */
  var out = document.getElementById("wake-out");
  var buttons = Array.prototype.slice.call(document.querySelectorAll(".wake"));
  var synth = window.speechSynthesis || null;
  var voices = [];

  function loadVoices() {
    if (!synth) return;
    voices = synth.getVoices().filter(function (v) { return /^[a-z]{2}/i.test(v.lang); });
  }
  if (synth) {
    loadVoices();
    if (typeof synth.onvoiceschanged !== "undefined") synth.onvoiceschanged = loadVoices;
  }

  function pickVoice(lang) {
    if (!voices.length) loadVoices();
    var base = lang.split("-")[0];
    var exact = voices.filter(function (v) { return v.lang.toLowerCase() === lang.toLowerCase(); });
    if (exact.length) return exact[0];
    var loose = voices.filter(function (v) { return v.lang.toLowerCase().indexOf(base) === 0; });
    return loose[0] || null;
  }

  /* Each audition runs through the name in the three target languages so the
     user hears how the same word lands in Gujarati, Hindi and English. */
  var script = {
    "Aovani": [
      { text: "Aovani, aaavo vaani.", lang: "en-IN" },
      { text: "आओ वाणी", lang: "hi-IN" },
      { text: "આઓ વાણી", lang: "gu-IN" }
    ],
    "Aovani, suno": [
      { text: "Aovani, suno.", lang: "hi-IN" },
      { text: "Aovani, સુણો.", lang: "gu-IN" }
    ],
    "Hey Aovani": [
      { text: "Hey Aovani.", lang: "en-US" },
      { text: "હે આઓવાણી.", lang: "gu-IN" }
    ]
  };

  function speakLine(line, done) {
    if (!synth || typeof SpeechSynthesisUtterance === "undefined") return done();
    var u = new SpeechSynthesisUtterance(line.text);
    var v = pickVoice(line.lang);
    if (v) u.voice = v;
    u.lang = line.lang;
    u.rate = 0.92;
    u.pitch = 1.02;
    u.onend = done;
    u.onerror = done;
    synth.speak(u);
  }

  function runQueue(lines, label, btn) {
    var i = 0;
    function next() {
      if (i >= lines.length) {
        btn.classList.remove("is-live");
        if (out) out.textContent = "કેવું લાગ્યું? વધુ નરમ કે વધુ ટૂંકું નામ પણ ટ્રાય કરો.";
        return;
      }
      var line = lines[i++];
      if (out) out.textContent = "બોલી રહ્યું છે — " + label + " (" + line.lang + ")";
      speakLine(line, next);
    }
    next();
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.dataset.say;
      var lines = script[key] || [{ text: key, lang: "en-US" }];
      buttons.forEach(function (b) { b.classList.remove("is-live"); });
      btn.classList.add("is-live");

      if (!synth) {
        if (out) out.textContent = "આ બ્રાઉઝરમાં ઉચ્ચાર સાંભળવાની સુવિધા નથી.";
        return;
      }
      synth.cancel();
      runQueue(lines, key, btn);
    });
  });
})();
